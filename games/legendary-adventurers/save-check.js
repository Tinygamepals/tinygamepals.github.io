(function(root){
'use strict';
// Deliberately independent of profiles.js and both apps: those can write saves.
const MAIN='legendary-adventurers-v1',BOARD='legendary-adventurers-bonus-v1',META='legendary-adventurers-profiles-v1';
const keyFor=(base,id)=>id==='p1'?base:base+':profile:'+id;
function collect(storage,engine,catalog,boardEngine){
 const report={reportVersion:1,storage:'readable',profileMetadata:null,profiles:[],otherAdventureKeys:[]};
 const read=key=>{const raw=storage.getItem(key);if(raw===null)return{status:'missing'};try{return{status:'present',bytes:raw.length,value:JSON.parse(raw),raw};}catch(_){return{status:'invalid-json',bytes:raw.length};}};
 try{
  const meta=read(META);report.profileMetadata={status:meta.status,active:meta.value?.active??null,slots:Array.isArray(meta.value?.profiles)?meta.value.profiles.map(p=>p?.id??null):[]};
  const known=new Set([META]);
  for(const id of ['p1','p2','p3']){
   const mainKey=keyFor(MAIN,id),boardKey=keyFor(BOARD,id);known.add(mainKey);known.add(boardKey);
   const main=read(mainKey),boards=read(boardKey),restored=main.status==='present'?engine.restore(main.raw,catalog.campaigns):null;
   const save={key:mainKey,status:main.status,characters:main.bytes??0};
   if(main.status==='present'){
    save.version=main.value?.version??null;save.loadable=!!restored;
    save.recordedCheckpoints=main.value?.ledger&&typeof main.value.ledger==='object'?Object.keys(main.value.ledger).length:0;
    save.completedAdventureIDs=Array.isArray(main.value?.completed)?main.value.completed.filter(Number.isInteger):[];
    save.positions=main.value?.positions&&typeof main.value.positions==='object'?Object.fromEntries(Object.entries(main.value.positions).filter(([k,v])=>/^\d+$/.test(k)&&Number.isInteger(v))):{};
    save.stars=restored?engine.stars(restored,undefined,catalog.campaigns):null;
    save.status=!restored?'cannot-load':save.stars===0&&save.completedAdventureIDs.length===0&&Object.values(save.positions).every(n=>n===0)?'empty':'has-progress';
   }
   const boardSave={key:boardKey,status:boards.status,characters:boards.bytes??0,recordedBoards:0,loadableBoards:0,solvedAdventureIDs:[]};
   if(boards.status==='present'){
    const entries=boards.value?.entries;
    boardSave.recordedBoards=entries&&typeof entries==='object'?Object.keys(entries).length:0;
    for(const room of catalog.rooms){const data=entries?.[room.id];if(!data)continue;const valid=boardEngine.restore(room,JSON.stringify(data));if(valid){boardSave.loadableBoards++;if(valid.solved)boardSave.solvedAdventureIDs.push(catalog.byRoom(room.id).id);}}
   }
   report.profiles.push({id,main:save,boards:boardSave});
  }
  for(let i=0;i<storage.length;i++){const key=storage.key(i);if(key&&key.startsWith('legendary-adventurers')&&!known.has(key))report.otherAdventureKeys.push(key);}
  report.otherAdventureKeys.sort();
 }catch(_){report.storage='unavailable';}
 return report;
}
if(typeof module!=='undefined'){module.exports={collect};return;}
const $=id=>document.getElementById(id);
function show(){
 let report;try{report=collect(root.localStorage,root.AdventureEngine,root.AdventureCatalog,root.BonusEngine);}catch(_){report={reportVersion:1,storage:'unavailable',profiles:[]};}
 const p=report.profiles[0]?.main;
 $('saveSummary').textContent=report.storage!=='readable'?'This browser is not allowing access to stored progress.':!p?'The save check could not finish.':p.status==='missing'?'No Player 1 save was found on this site in this browser.':p.status==='empty'?'Player 1’s save exists, but it has no completed challenges recorded.':p.status==='has-progress'?`Player 1’s save contains ${p.stars} stars and ${p.completedAdventureIDs.length} completed adventures.`:'Player 1’s saved data exists, but the game cannot load it.';
 $('saveReport').value=JSON.stringify(report,null,2);$('copyStatus').textContent='';
}
$('refreshReport').addEventListener('click',show);
$('copyReport').addEventListener('click',async()=>{const field=$('saveReport');try{await navigator.clipboard.writeText(field.value);$('copyStatus').textContent='Report copied. Paste it into our chat.';}catch(_){field.focus();field.select();field.setSelectionRange(0,field.value.length);$('copyStatus').textContent='Select and copy the report below, then paste it into our chat.';}});
show();
})(typeof window!=='undefined'?window:globalThis);
