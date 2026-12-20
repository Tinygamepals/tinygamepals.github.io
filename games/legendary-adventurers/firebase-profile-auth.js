(function(root){
'use strict';
// One named Firebase app per normalized name lets the SDK own each persisted session.
// Local development may opt into the Auth emulator; production uses Firebase Auth.
function create(config){
 let sdk;const sessions=new Map();
 async function session(key){
  if(sessions.has(key))return sessions.get(key);
  const pending=(async()=>{
   sdk ||= Promise.all([
    import('https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js'),
    import('https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js')
   ]);
   const [app,auth]=await sdk,name='la-profile-'+key;
   const instance=app.getApps().find(a=>a.name===name)||app.initializeApp(config.firebase,name);
   const client=auth.initializeAuth(instance,{persistence:[auth.indexedDBLocalPersistence,auth.browserLocalPersistence]});
   if(config.emulator)auth.connectAuthEmulator(client,config.emulator,{disableWarnings:true});
   await client.authStateReady();
   return {client,auth};
  })();
  sessions.set(key,pending);
  try{return await pending;}catch(e){sessions.delete(key);throw e;}
 }
 return {
  async restore(key){const {client}=await session(key);return client.currentUser;},
  async register(key,email,name,pin){const {client,auth}=await session(key);const {user}=await auth.createUserWithEmailAndPassword(client,email,pin);try{await auth.updateProfile(user,{displayName:name});}catch(e){try{await auth.deleteUser(user);}catch(_){await auth.signOut(client);}throw e;}return user;},
  async login(key,email,pin){const {client,auth}=await session(key);return (await auth.signInWithEmailAndPassword(client,email,pin)).user;},
  async remove(key){const {client,auth}=await session(key);await auth.signOut(client);},
  async observe(key,callback){const {client,auth}=await session(key);return auth.onAuthStateChanged(client,callback);}
 };
}
root.FirebaseProfileAuth={create};
})(window);
