#!/usr/bin/env node
// Run only in an authenticated owner Cloud Shell. Never commit the input/output files.
const fs=require('node:fs');
const {prepareFollowUp,isValidRef}=require('../games/legendary-adventurers/adventure-creator.js');
async function main(){
 const [command,arg]=process.argv.slice(2);
 if(!['read','select','published'].includes(command)||!arg)throw Error('Usage: node scripts/select_adventure_idea.cjs read <ref> | select <form.json> | published <ref> <adventure-id>');
 const input=command==='select'?JSON.parse(fs.readFileSync(arg,'utf8')):null;
 const ref=input?.submissionRef??arg;
 if(!isValidRef(ref))throw Error('Invalid submission reference.');
 const form=input?prepareFollowUp(input.followUpForm):null;
 const {initializeApp,applicationDefault}=require('firebase-admin/app');
 const {getFirestore,FieldValue}=require('firebase-admin/firestore');
 const app=initializeApp({credential:applicationDefault(),projectId:'tiny-game-pals'}),db=getFirestore(app);
 // Small family project: scan submission references with Admin SDK rather than adding a public lookup or extra index.
 const snap=await db.collectionGroup('submissions').get();
 const matches=snap.docs.filter(d=>d.id===ref&&d.ref.path.split('/').length===4&&d.ref.path.startsWith('users/')&&d.data().submissionRef===ref);
 if(matches.length!==1)throw Error('Expected exactly one matching submission, found '+matches.length+'.');
 const doc=matches[0],uid=doc.ref.parent.parent.id;
 if(command==='read'){console.log(JSON.stringify({ownerUid:uid,...doc.data()},null,2));return;}
 if(command==='select'){
  await db.runTransaction(async tx=>{
   const current=(await tx.get(doc.ref)).data();
   if(!current||!['submitted',undefined].includes(current.status))throw Error('Only a submitted idea may be selected.');
   tx.update(doc.ref,{status:'selected',followUpForm:form,selectedAt:FieldValue.serverTimestamp()});
  });
  console.log('Selected '+ref+'; the owner will see an invitation.');return;
 }
 const id=Number(process.argv[4]);
 const campaign=require('../games/legendary-adventurers/adventure-content.js').find(c=>c.id===id);
 if(!campaign||campaign.ownerUid!==uid||campaign.submissionRef!==ref)throw Error('The adventure definition must match this submission and owner.');
 await db.runTransaction(async tx=>{
  const current=(await tx.get(doc.ref)).data();
  if(current?.status!=='in_creation')throw Error('The owner must complete Form 2 before publishing.');
  tx.update(doc.ref,{status:'published',publishedAdventureId:id,publishedAt:FieldValue.serverTimestamp()});
 });
 console.log('Marked '+ref+' published.');
}
main().catch(error=>{console.error(error.message);process.exitCode=1;});
