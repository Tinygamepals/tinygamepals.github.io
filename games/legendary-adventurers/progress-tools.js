(function(root){
'use strict';
const FORMAT='legendary-adventurers-progress',MAX_BYTES=5000000;
function validate(text,E,C,B){
 if(typeof text!=='string'||text.length>MAX_BYTES)throw Error('Choose a progress file smaller than 5 MB.');
 let file;try{file=JSON.parse(text);}catch(_){throw Error('This file is not valid JSON. Your progress has not changed.');}
 if(!file||file.format!==FORMAT||file.version!==1)throw Error('Choose a Legendary Adventurers progress export.');
 const main=E.restore(JSON.stringify(file.main),C.campaigns);if(!main)throw Error('The adventure save in this file could not be validated. Your progress has not changed.');
 const boards=file.boards;if(!boards||boards.version!==1||!boards.entries||typeof boards.entries!=='object'||Array.isArray(boards.entries))throw Error('The puzzle-board save in this file could not be validated.');
 const clean={version:1,entries:{}};if(boards.catalogVersion!==undefined){if(![1,2].includes(boards.catalogVersion))throw Error('Unsupported adventure catalog version.');clean.catalogVersion=boards.catalogVersion;}
 for(const [id,value]of Object.entries(boards.entries)){const p=C.rooms.find(p=>p.id===id),s=p&&B.restore(p,JSON.stringify(value));if(!s)throw Error('A saved puzzle board in this file could not be validated. Your progress has not changed.');clean.entries[id]=s;}
 return{main,boards:clean,profileName:Array.from(String(file.profileName||'Unnamed profile')).slice(0,48).join('')};
}
function pack(main,boards,profileName){return{format:FORMAT,version:1,profileName,exportedAt:new Date().toISOString(),main:structuredClone(main),boards:structuredClone(boards)};}
function packProfiles(profiles){return{format:FORMAT,version:2,exportedAt:new Date().toISOString(),profiles:structuredClone(profiles)};}
function readProfiles(text,E,C,B,legacyId='p1'){
 if(typeof text!=='string'||text.length>15000000)throw Error('Choose a progress file smaller than 15 MB.');
 let file;try{file=JSON.parse(text);}catch(_){throw Error('This file is not valid JSON. Your profiles have not changed.');}
 if(file?.format!==FORMAT)throw Error('Choose a Legendary Adventurers progress export.');
 if(file.version===1){const old=validate(text,E,C,B);return[{id:legacyId,name:Array.from(old.profileName.trim()).slice(0,24).join(''),main:old.main,boards:old.boards}];}
 if(file.version!==2||!Array.isArray(file.profiles)||file.profiles.length<1||file.profiles.length>3||new Set(file.profiles.map(p=>p?.id)).size!==file.profiles.length)throw Error('The file must contain one to three different profiles.');
 return file.profiles.map(p=>{if(!p||!['p1','p2','p3'].includes(p.id)||typeof p.name!=='string'||!p.name.trim())throw Error('A profile in the file has an invalid name or slot.');const name=Array.from(p.name.trim()).slice(0,24).join(''),valid=validate(JSON.stringify(pack(p.main,p.boards,name)),E,C,B);return{id:p.id,name,main:valid.main,boards:valid.boards};});
}
function completion(main,c){return c.scenes.map((_,i)=>`${c.id}:history`in main.ledger||`${c.id}:${i}`in main.ledger);}
function edit(main,boards,c,flags){
 if(!Array.isArray(flags)||flags.length!==c.scenes.length||flags.some(v=>typeof v!=='boolean'))throw Error('Choose a completion status for each challenge.');
 const next=structuredClone(main),nextBoards=structuredClone(boards),prefix=c.id+':';
 next.expandedProgressVersion=1;next.manualCompletions={...(next.manualCompletions||{})};
 // Expand historical completions into the same original checkpoints used by normal play.
 delete next.ledger[prefix+'history'];
 c.scenes.forEach((scene,i)=>{const key=prefix+i;if(flags[i]){next.ledger[key]=scene.reward;next.manualCompletions[key]=true;}else{delete next.ledger[key];delete next.manualCompletions[key];}});
 next.defects=next.defects.filter(key=>!c.scenes.some((_,i)=>!flags[i]&&key===prefix+i));
 next.completed=next.completed.filter(id=>id!==c.id);const first=flags.indexOf(false);
 if(first===-1){next.completed.push(c.id);next.positions[c.id]=c.scenes.length;}else next.positions[c.id]=first;
 c.scenes.forEach((scene,i)=>{const id=scene.puzzle.roomID;if(id&&!flags[i]&&nextBoards.entries[id])nextBoards.entries[id].solved=false;});
 return{main:next,boards:nextBoards};
}
const api={FORMAT,MAX_BYTES,MAX_FILE_BYTES:15000000,validate,pack,packProfiles,readProfiles,completion,edit};if(typeof module!=='undefined')module.exports=api;else root.ProgressTools=api;
})(typeof window!=='undefined'?window:globalThis);
