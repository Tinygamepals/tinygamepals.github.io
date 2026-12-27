(function(root){
'use strict';
// One named Firebase app per normalized name lets the SDK own each persisted session.
// Local development may opt into the Auth emulator; production uses Firebase Auth.
function create(config){
 let sdk,dbSDK;const sessions=new Map(),databases=new Map();
 // SDK downloads can fail while the browser is online. Preserve the actual failure and identify the affected service.
 const sdkError=(e,service)=>root.FirebaseProfiles.atStage(e,service,'Load SDK','sdk-load-failed');
 function loadSDK(){return sdk ||= Promise.all([
  import('https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js'),
  import('https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js')
 ]).catch(e=>{sdk=undefined;throw sdkError(e,'Firebase Auth');});}
 async function session(key){
  if(sessions.has(key))return sessions.get(key);
  const pending=(async()=>{
   const [app,auth]=await loadSDK(),name='la-profile-'+key;
   const instance=app.getApps().find(a=>a.name===name)||app.initializeApp(config.firebase,name);
   const client=auth.initializeAuth(instance,{persistence:[auth.indexedDBLocalPersistence,auth.browserLocalPersistence]});
   if(config.emulator)auth.connectAuthEmulator(client,config.emulator,{disableWarnings:true});
   await client.authStateReady();
   return {client,auth,instance};
  })();
  sessions.set(key,pending);
  try{return await pending;}catch(e){sessions.delete(key);throw root.FirebaseProfiles.atStage(e,'Firebase Auth','Restore session');}
 }
 async function cloud(key,uid){
  const {client,instance}=await session(key);
  if(client.currentUser?.uid!==uid)throw Object.assign(Error('Profile changed.'),{code:'auth/session-mismatch'});
  const f=await (dbSDK ||= import('https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js').catch(e=>{dbSDK=undefined;throw sdkError(e,'Firebase Firestore');}));
  if(!databases.has(key)){
   const db=f.getFirestore(instance);
   if(config.emulator)f.connectFirestoreEmulator(db,'127.0.0.1',8080);
   databases.set(key,db);
  }
  const db=databases.get(key),progress=f.doc(db,'users',uid,'games','legendary-adventurers');
  const profile=f.doc(db,'users',uid),admin=f.doc(db,'admins',uid);
  const submission=ref=>f.doc(db,'users',uid,'submissions',ref);
  const ideaQuota=f.doc(db,'users',uid,'creator','quota');
  const quotaHistory=data=>data?{lastAt:data.lastAt?.toMillis(),thirdAt:data.thirdAt?.toMillis()}:null;
  const check=()=>{if(client.currentUser?.uid!==uid)throw Error('Profile changed.');};
  return {
   async isAdmin(){check();return (await f.getDocFromServer(admin)).data()?.role==='admin';},
   async sync(local,merge){
    check();
    return f.runTransaction(db,async tx=>{
     check();const [remote,owner]=await Promise.all([tx.get(progress),tx.get(profile)]);
     const prior=remote.exists()?remote.data():{schemaVersion:1,imaginaryIslandUnlocked:false,adventures:{}},next=merge(local,prior);
     if(!owner.exists())tx.set(profile,{profileName:client.currentUser.displayName,createdAt:f.serverTimestamp()});
     if(!remote.exists()||!root.FirebaseProgress.same(prior,next))tx.set(progress,next);
     check();return next;
    });
   },
   async getPublication(c){
    check();const snap=await f.getDocFromServer(f.doc(db,'users',c.ownerUid,'submissions',c.submissionRef));check();
    return root.AdventureCatalog.submissionPublication(c,snap.data());
   },
   async publishAdventure(c){
    check();const ref=f.doc(db,'users',c.ownerUid,'submissions',c.submissionRef);
    return f.runTransaction(db,async tx=>{
     const snap=await tx.get(ref);check();const status=root.AdventureCatalog.submissionPublication(c,snap.data());
     if(status==='in_creation')tx.update(ref,{status:'published',publishedAdventureId:c.id,publishedAt:f.serverTimestamp()});
     else if(status!=='published')throw Error('Submission is not ready for this release.');
     return 'published';
    });
   },
   async getSubmissionQuota(){check();const snap=await f.getDocFromServer(ideaQuota);check();return quotaHistory(snap.data());},
   async submit(draft){
    check();const ref=submission(draft.submissionRef),C=root.AdventureCreator;
    await C.saveAndNotify(draft,()=>f.runTransaction(db,async tx=>{
     const existing=await tx.get(ref);check();
     // Idempotent retries do not consume a second quota slot, even at the limit.
     if(existing.exists())return false;
     const quota=(await tx.get(ideaQuota)).data();check();
     const limit=C.submissionLimit(quotaHistory(quota));
     if(limit)throw Object.assign(Error(C.submissionLimitMessage(limit)),{creatorLimit:limit});
     // Both writes are indivisible; security rules validate history and server time.
     tx.set(ideaQuota,{lastRef:draft.submissionRef,lastAt:f.serverTimestamp(),previousAt:quota?.lastAt??null,thirdAt:quota?.previousAt??null});
     tx.set(ref,{...draft,createdAt:f.serverTimestamp()});
     return true;
    }),{notify:!config.emulator,username:client.currentUser.displayName});
   },
   async findSubmission(ref){check();return (await f.getDocFromServer(submission(ref))).exists();},
   async listFollowUps(){
    check();
    const query=f.query(f.collection(db,'users',uid,'submissions'),f.where('status','==','selected'));
    const result=await f.getDocsFromServer(query);check();
    return result.docs.map(doc=>root.AdventureCreator.followUpIdea(doc.data())).filter(Boolean);
   },
   async getFollowUp(ref){
    check();const snap=await f.getDocFromServer(submission(ref));check();
    return root.AdventureCreator.followUpIdea(snap.data());
   },
   async submitFollowUp(idea,answers){
    check();const C=root.AdventureCreator,ref=submission(idea.submissionRef);
    const cleaned=C.validateFollowUpAnswers(idea.followUpForm,answers);
    await C.saveFollowUpAndNotify(idea,cleaned,()=>f.runTransaction(db,async tx=>{
     const snap=await tx.get(ref);check();const prior=snap.data();
     // A retry after an ambiguous response must never write or notify twice.
     if(prior?.status==='in_creation'||prior?.status==='published')return false;
     const current=C.followUpIdea(prior);
     if(!current||JSON.stringify(current.followUpForm)!==JSON.stringify(idea.followUpForm))throw Error('Story choices changed. Reopen the invitation.');
     tx.update(ref,{status:'in_creation',followUpAnswers:C.encodeFollowUpAnswers(idea.followUpForm,cleaned),followUpCompletedAt:f.serverTimestamp()});
     return true;
    }),{notify:!config.emulator,username:client.currentUser.displayName});
   }
  };
 }
 return {
  cloud,
  checkConnection:()=>root.FirebaseProfiles.withDeadline(loadSDK(),4000,'Firebase Auth','Load SDK'),
  async restore(key){const {client}=await session(key);return client.currentUser;},
  async register(key,email,name,pin){const {client,auth}=await root.FirebaseProfiles.withDeadline(session(key));const {user}=await auth.createUserWithEmailAndPassword(client,email,pin);try{await auth.updateProfile(user,{displayName:name});}catch(e){try{await auth.deleteUser(user);}catch(_){await auth.signOut(client);}throw e;}return user;},
  async login(key,email,pin){const {client,auth}=await root.FirebaseProfiles.withDeadline(session(key));return (await auth.signInWithEmailAndPassword(client,email,pin)).user;},
  async remove(key){const {client,auth}=await root.FirebaseProfiles.withDeadline(session(key));await auth.signOut(client);},
  async observe(key,callback){const {client,auth}=await session(key);return auth.onAuthStateChanged(client,callback);}
 };
}
root.FirebaseProfileAuth={create};
})(window);

