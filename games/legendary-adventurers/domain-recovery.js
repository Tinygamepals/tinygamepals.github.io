(function(root){
'use strict';
const SOURCE='https://euv921.github.io',DESTINATION='https://tinygamepals.github.io/games/legendary-adventurers/recover.html',FORMAT='legendary-adventurers-domain-recovery-v1',MAIN='legendary-adventurers-v1',BOARD='legendary-adventurers-bonus-v1',BACKUP='legendary-adventurers-domain-recovery-backup-v1';
function capture(storage,origin){if(origin!==SOURCE)throw Error('Open this recovery page on euv921.github.io in the browser you previously used.');const main=storage.getItem(MAIN),boards=storage.getItem(BOARD);if(main===null&&boards===null)throw Error('No Player 1 progress was found on this old domain in this browser. Try the browser or device you used before the move.');return{format:FORMAT,source:SOURCE,main,boards};}
function parse(text){if(typeof text!=='string'||text.length>2000000)throw Error('This recovery copy is too large or is not text.');let p;try{p=JSON.parse(text);}catch(_){throw Error('The recovery copy is not valid JSON.');}if(!p||p.format!==FORMAT||p.source!==SOURCE||!(p.main===null||typeof p.main==='string')||!(p.boards===null||typeof p.boards==='string'))throw Error('This is not a recovery copy from the old game domain.');return p;}
function prepare(payload,storage,E,C,B){
 const p=parse(JSON.stringify(payload));let main=p.main,state=main===null?null:E.restore(main,C.campaigns),boardData=null;
 if(main!==null&&!state)throw Error('The old adventure save exists but could not be validated. Nothing has been replaced. Keep the recovery copy so we can investigate.');
 if(p.boards!==null){try{boardData=JSON.parse(p.boards);}catch(_){throw Error('The old puzzle-board save is unreadable. Nothing has been replaced.');}if(!boardData||boardData.version!==1||!boardData.entries||typeof boardData.entries!=='object'||Array.isArray(boardData.entries))throw Error('The old puzzle-board save has an unsupported format. Nothing has been replaced.');for(const [id,data] of Object.entries(boardData.entries)){const room=C.rooms.find(r=>r.id===id);if(!room||!B.restore(room,JSON.stringify(data)))throw Error('An old puzzle board could not be validated. Nothing has been replaced.');}}
 // A surviving board can recover only its own verified completion, never an invented story completion.
 if(!state){state=E.fresh();for(const room of C.rooms){const data=boardData?.entries[room.id],valid=data&&B.restore(room,JSON.stringify(data));if(valid?.solved){const c=C.byRoom(room.id);const i=c.scenes.findIndex(s=>s.puzzle.roomID===room.id);state=E.complete(state,c.id,i,c.scenes[i].reward);const first=c.scenes.findIndex((_,j)=>!(c.id+':'+j in state.ledger));state.positions[c.id]=first<0?c.scenes.length:first;if(first<0)state.completed.push(c.id);}}state=E.restore(JSON.stringify(state),C.campaigns);main=JSON.stringify(state);}
 const stars=E.stars(state,undefined,C.campaigns);if(!stars&&!Object.keys(state.locals).length&&!Object.keys(state.hints).length&&!Object.values(state.positions).some(n=>n>0)&&!Object.keys(boardData?.entries||{}).length)throw Error('This old save does not contain progress to recover. Nothing has been replaced.');
 const before={main:storage.getItem(MAIN),boards:storage.getItem(BOARD)};
 const already=before.main===main&&(p.boards===null||before.boards===p.boards);
 if(!already){
  if(before.main!==null){const current=E.restore(before.main,C.campaigns);if(!current||Object.keys(current.ledger).length||current.completed.length||Object.values(current.positions).some(n=>n>0)||['locals','hints','attempts'].some(k=>Object.keys(current[k]).length))throw Error('Player 1 already has progress on the new site. It will not be overwritten. Keep this recovery copy and ask for help merging the saves.');}
  if(before.boards!==null){let current;try{current=JSON.parse(before.boards);}catch(_){}if(!current||!current.entries||Object.keys(current.entries).length)throw Error('Player 1 already has puzzle boards on the new site. They will not be overwritten.');}
 }
 return{main,boards:p.boards,before,already,stars,completed:state.completed.length,positions:{...state.positions}};
}
function apply(plan,storage){
 if(plan.already)return;
 if(storage.getItem(MAIN)!==plan.before.main||storage.getItem(BOARD)!==plan.before.boards)throw Error('The new-site save changed after the preview. Check it again before recovering.');
 // Keep the previous destination values, including missing keys, before any replacement.
 if(storage.getItem(BACKUP)===null)storage.setItem(BACKUP,JSON.stringify(plan.before));
 try{if(plan.boards!==null)storage.setItem(BOARD,plan.boards);storage.setItem(MAIN,plan.main);if(storage.getItem(MAIN)!==plan.main||(plan.boards!==null&&storage.getItem(BOARD)!==plan.boards))throw Error('Save verification failed.');}
 catch(_){let restored=true;for(const [key,value]of [[MAIN,plan.before.main],[BOARD,plan.before.boards]])try{if(value===null)storage.removeItem(key);else storage.setItem(key,value);}catch(_){restored=false;}throw Error(restored?'Recovery could not be saved. The previous new-site data has been restored; the old-domain save is untouched.':'Recovery could not finish. Keep both copies; the prior new-site data is preserved in the recovery backup. The old-domain save is untouched.');}
}
const api={SOURCE,DESTINATION,FORMAT,MAIN,BOARD,BACKUP,capture,parse,prepare,apply};if(typeof module!=='undefined')module.exports=api;else root.AdventureDomainRecovery=api;
})(typeof window!=='undefined'?window:globalThis);
