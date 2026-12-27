#!/usr/bin/env node
// One-time owner migration after quota rules deploy and before the new client is released.
const {initializeApp,applicationDefault}=require('firebase-admin/app');
const {getFirestore}=require('firebase-admin/firestore');
async function main(){
 const db=getFirestore(initializeApp({credential:applicationDefault(),projectId:'tiny-game-pals'}));
 const snap=await db.collectionGroup('submissions').get(),byUser=new Map();
 for(const doc of snap.docs){
  const path=doc.ref.path.split('/'),data=doc.data();
  if(path.length!==4||path[0]!=='users'||data.submissionRef!==doc.id)continue;
  if(!data.createdAt||typeof data.createdAt.toMillis!=='function')throw Error('A submission is missing its creation timestamp.');
  const uid=path[1],list=byUser.get(uid)||[];
  list.push({ref:doc.id,at:data.createdAt});
  byUser.set(uid,list);
 }
 const compare=(a,b)=>a.seconds-b.seconds||a.nanoseconds-b.nanoseconds;
 for(const [uid,list] of byUser){
  list.sort((a,b)=>compare(b.at,a.at));
  const [first,second,third]=list,ref=db.doc('users/'+uid+'/creator/quota');
  await db.runTransaction(async tx=>{
   const latest=(await tx.get(ref)).data()?.lastAt;
   // Never replace newer submissions if the migration is repeated during concurrent use.
   if(latest&&compare(latest,first.at)>0)throw Error('New submission detected during backfill; run the migration again.');
   tx.set(ref,{lastRef:first.ref,lastAt:first.at,previousAt:second?.at??null,thirdAt:third?.at??null});
  });
 }
 console.log('Backfilled Form 1 quota for '+byUser.size+' profiles.');
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
