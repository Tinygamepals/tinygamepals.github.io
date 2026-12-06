(function(root){
'use strict';
const META='legendary-adventurers-profiles-v1',BASES=['legendary-adventurers-v1','legendary-adventurers-bonus-v1'],IDS=['p1','p2','p3'];
const keyFor=(key,id)=>BASES.includes(key)&&id!=='p1'?`${key}:profile:${id}`:key;
const clean=name=>Array.from(String(name||'').trim()).slice(0,24).join('');
function create(raw,options={}){
 let available=true,error='',meta,writeBlocked=false;
 function recover(){const profiles=IDS.filter(id=>BASES.some(key=>raw.getItem(keyFor(key,id))!==null)).map(id=>({id,name:'Player '+(IDS.indexOf(id)+1)}));if(!profiles.length)profiles.push({id:'p1',name:'Player 1'});return{version:1,active:profiles[0].id,profiles};}
 function read(){let parsed;try{parsed=JSON.parse(raw.getItem(META)||'null');}catch(_){parsed=null;}
  if(!parsed||parsed.version!==1||!Array.isArray(parsed.profiles)||parsed.profiles.length<1||parsed.profiles.length>3||new Set(parsed.profiles.map(p=>p?.id)).size!==parsed.profiles.length||parsed.profiles.some(p=>!p||!IDS.includes(p.id)||typeof p.name!=='string'||!clean(p.name))||!parsed.profiles.some(p=>p.id===parsed.active))return recover();
  const out={version:1,active:parsed.active,profiles:parsed.profiles.map(p=>({id:p.id,name:clean(p.name)}))};
  // Recover an orphaned slot instead of ever treating its progress as a blank profile.
  for(const id of IDS)if(!out.profiles.some(p=>p.id===id)&&BASES.some(key=>raw.getItem(keyFor(key,id))!==null))out.profiles.push({id,name:'Player '+(IDS.indexOf(id)+1)});
  return out;
 }
 let loaded=false;try{meta=read();loaded=true;const text=JSON.stringify(meta);if(raw.getItem(META)!==text)raw.setItem(META,text);}catch(_){available=false;error='Browser storage is unavailable. Profiles cannot be changed or saved here.';if(!loaded)meta={version:1,active:'p1',profiles:[{id:'p1',name:'Player 1'}]};}

 // A page stays bound to its original profile, even if another tab switches profiles.
 const bound=meta.active,revisionKey=id=>'legendary-adventurers-import-revision-v1:profile:'+id;
 const recoveryPrefix='consolidation-recovery-required-';
 let boundRevision=null;try{boundRevision=raw.getItem(revisionKey(bound));}catch(_){}
 if(boundRevision?.startsWith(recoveryPrefix)){writeBlocked=true;available=false;error='A progress update needs recovery. Saving is paused; the original records remain in this profile’s migration backup.';}
 function writable(recovery=false){if(writeBlocked&&!recovery)throw Error(error);if(raw.getItem(revisionKey(bound))!==boundRevision){available=false;error='This profile was imported or deleted in another tab. Reload before saving more progress.';throw Error(error);}}

 function commit(next){try{raw.setItem(META,JSON.stringify(next));meta=next;return{ok:true};}catch(_){available=false;error='This browser could not save the profile change. Your current profile is unchanged.';return{ok:false,error};}}
 function latest(recovery=false){if(!available&&!(recovery&&writeBlocked))return null;try{return read();}catch(_){available=false;error='Browser storage is unavailable. Your current profile is unchanged.';return null;}}
 const storage={getItem(key){if(!BASES.includes(key))throw Error('Unknown adventure progress key');return raw.getItem(keyFor(key,bound));},setItem(key,value){if(!BASES.includes(key))throw Error('Unknown adventure progress key');writable();raw.setItem(keyFor(key,bound),value);}};
 // Imports and manual edits replace both save records together, bound to this page's profile.
 storage.replace=function(main,boards){writable();
  const keys=BASES.map(key=>keyFor(key,bound)),before=keys.map(key=>raw.getItem(key)),backup=`legendary-adventurers-progress-backup-v1:profile:${bound}`;
  raw.setItem(backup,JSON.stringify({version:1,main:before[0],boards:before[1]}));
  try{raw.setItem(keys[1],boards);raw.setItem(keys[0],main);if(raw.getItem(keys[0])!==main||raw.getItem(keys[1])!==boards)throw Error('Save verification failed');}
  catch(_){let restored=true;keys.forEach((key,i)=>{try{if(before[i]===null)raw.removeItem(key);else raw.setItem(key,before[i]);}catch(_){restored=false;}});throw Error(restored?'The change could not be saved. Your previous progress was restored.':'The change could not finish. Your previous progress is kept in this profile’s backup.');}
 };
 storage.repairExpansion=function(main,expected){writable();
  const key=keyFor(BASES[0],bound),before=raw.getItem(key),backup=`legendary-adventurers-expanded-progress-backup-v1:profile:${bound}`;
  if(before!==expected)throw Error('Your save changed in another tab. Reload before updating expanded progress.');
  if(raw.getItem(backup)===null)raw.setItem(backup,JSON.stringify({version:1,main:before,boards:raw.getItem(keyFor(BASES[1],bound))}));
  try{raw.setItem(key,main);if(raw.getItem(key)!==main)throw Error('Save verification failed');}
  catch(_){try{if(before===null)raw.removeItem(key);else raw.setItem(key,before);}catch(_){}throw Error('The corrected progress could not be saved. Your previous save is kept in this profile’s expansion backup.');}
 };
 storage.pauseWrites=function(message){writeBlocked=true;available=false;error=message;};
 // Consolidations preserve exact source bytes before any record/revision writes.
 const migrations=typeof module!=='undefined'?require('./consolidations.js'):root.AdventureConsolidations;
 function migrationDependencies(){return{
  E:typeof module!=='undefined'?require('./engine.js'):root.AdventureEngine,
  C:options.catalog||(typeof module!=='undefined'?require('./adventure-catalog.js'):root.AdventureCatalog),
  B:typeof module!=='undefined'?require('./bonus-engine.js'):root.BonusEngine
 };}
 function validBoards(text,C,B){
  if(text===null)return;
  const data=JSON.parse(text);
  if(!data||data.version!==1||!data.entries||typeof data.entries!=='object'||Array.isArray(data.entries)||data.catalogVersion!==undefined&&![1,2].includes(data.catalogVersion))throw Error('Invalid saved puzzle boards');
  for(const [id,value]of Object.entries(data.entries)){const room=C.rooms.find(r=>r.id===id);if(!room||!B.restore(room,JSON.stringify(value)))throw Error('Invalid saved puzzle board');}
 }
 storage.planConsolidation=function(main,expected,expectedBoards=storage.getItem(BASES[1])){
  writable();const {E,C,B}=migrationDependencies(),defs=options.definitions||migrations.applicable(C.campaigns);
  migrations.validate(C.campaigns,defs);
  const old=JSON.parse(expected),next=E.restore(main,C.campaigns,defs),intended=E.restore(expected,C.campaigns,defs);
  if(!next||!intended||JSON.stringify(next)!==main||JSON.stringify(intended)!==main)throw Error('Invalid consolidation result');
  validBoards(expectedBoards,C,B);
  const pending=migrations.pending(old,next,defs);
  if(!pending.length)throw Error('No consolidation is pending');
  const keys=BASES.map(base=>keyFor(base,bound)),rev=revisionKey(bound),before=[expected,expectedBoards,raw.getItem(rev)];
  if(raw.getItem(keys[0])!==expected||raw.getItem(keys[1])!==expectedBoards)throw Error('Your save changed in another tab. Reload before updating adventure stories.');
  return Object.freeze({main,boards:expectedBoards,keys:Object.freeze(keys),rev,before:Object.freeze(before),backups:Object.freeze(defs.filter(d=>pending.includes(d.id)).map(d=>migrations.backupKey(d,bound)))});
 };
 storage.applyConsolidation=function(plan){
  writable();
  // Revalidate even a delayed plan; callers cannot bypass validation by editing it.
  const checked=storage.planConsolidation(plan.main,plan.before[0],plan.before[1]);
  if(JSON.stringify(checked)!==JSON.stringify(plan))throw Error('The migration plan changed. Reload before saving.');
  const before=plan.before,keys=[...plan.keys,plan.rev];
  const unchanged=()=>keys.every((key,i)=>raw.getItem(key)===before[i]);
  const backup=JSON.stringify({version:1,main:before[0],boards:before[1]});
  for(const key of plan.backups){
   const existing=raw.getItem(key);
   if(existing===null){raw.setItem(key,backup);if(raw.getItem(key)!==backup)throw Error('Backup verification failed');}
   else{let saved;try{saved=JSON.parse(existing);}catch(_){}if(!saved||saved.version!==1||![saved.main,saved.boards].every(v=>v===null||typeof v==='string'))throw Error('The historical migration backup is unreadable. Saving is paused to protect it.');}
  }
  if(!unchanged())throw Error('Your save changed after migration planning. Reload before saving.');
  const nextRevision='consolidation-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
  try{
   raw.setItem(plan.rev,nextRevision);raw.setItem(plan.keys[0],plan.main);
   if(raw.getItem(plan.keys[0])!==plan.main||raw.getItem(plan.keys[1])!==plan.boards||raw.getItem(plan.rev)!==nextRevision)throw Error('Save verification failed');
   boundRevision=nextRevision;
  }catch(_){
   for(const [i,key]of keys.entries())try{if(raw.getItem(key)!==before[i]){if(before[i]===null)raw.removeItem(key);else raw.setItem(key,before[i]);}}catch(_){}
   let restored=false;try{restored=unchanged();}catch(_){}
   if(!restored){
    // Best effort durable guard: protect reloaded/stale tabs as well as this page.
    const failureRevision=recoveryPrefix+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
    try{raw.setItem(plan.rev,failureRevision);if(raw.getItem(plan.rev)===failureRevision)boundRevision=failureRevision;}catch(_){}
    writeBlocked=true;available=false;error='The progress update could not finish. Saving is paused. Your original records remain in this profile’s migration backup.';throw Error(error);}
   throw Error('The progress update could not be saved. Your previous progress was restored and its backup was kept.');
  }
 };
 storage.repairConsolidation=function(main,expected,boards=storage.getItem(BASES[1])){storage.applyConsolidation(storage.planConsolidation(main,expected,boards));};
 function storedProfiles(){const next=latest(true);if(!next)throw Error(error);return next.profiles.map(p=>({...p}));}
 function readRecords(ids){const profiles=storedProfiles();if(!Array.isArray(ids)||!ids.length||new Set(ids).size!==ids.length)throw Error('Select one or more profiles.');if(ids.includes(bound))writable();return ids.map(id=>{const p=profiles.find(p=>p.id===id);if(!p)throw Error('That profile is unavailable.');return{...p,main:raw.getItem(keyFor(BASES[0],id)),boards:raw.getItem(keyFor(BASES[1],id))};});}
 function planImport(records){
  // A confirmed, validated file import can explicitly recover a locked profile.
  writable(true);
  const next=latest(true);if(!next)throw Error(error);
  if(!Array.isArray(records)||!records.length||records.length>3||new Set(records.map(p=>p.id)).size!==records.length)throw Error('Choose a different destination slot for each selected profile.');
  const before=new Map([[META,raw.getItem(META)]]),changes=new Map(),names=[];
  for(const p of records){if(!IDS.includes(p.id)||typeof p.name!=='string'||!clean(p.name)||typeof p.main!=='string'||typeof p.boards!=='string')throw Error('A selected profile is invalid.');
   if(writeBlocked){const {E,C,B}=migrationDependencies();if(!E.restore(p.main,C.campaigns,options.definitions))throw Error('Invalid recovery progress');validBoards(p.boards,C,B);}
   const name=clean(p.name),old=next.profiles.find(x=>x.id===p.id);names.push({id:p.id,before:old?.name||'New profile',after:name});if(old)old.name=name;else next.profiles.push({id:p.id,name});
   for(const [base,value]of [[BASES[0],p.main],[BASES[1],p.boards]]){const key=keyFor(base,p.id);before.set(key,raw.getItem(key));changes.set(key,value);}
   const rev=revisionKey(p.id);before.set(rev,raw.getItem(rev));changes.set(rev,Date.now().toString(36)+'-'+Math.random().toString(36).slice(2));
  }
  next.profiles.sort((a,b)=>IDS.indexOf(a.id)-IDS.indexOf(b.id));next.active=bound;changes.set(META,JSON.stringify(next));return{before:[...before],changes:[...changes],next,names};
 }
 function applyImport(plan){
  if(plan.before.some(([key,value])=>raw.getItem(key)!==value))throw Error('Profiles changed after this preview. Review the import again.');
  raw.setItem('legendary-adventurers-multi-profile-backup-v1',JSON.stringify({version:1,records:plan.before}));
  try{for(const [key,value]of plan.changes)raw.setItem(key,value);if(plan.changes.some(([key,value])=>raw.getItem(key)!==value))throw Error('Save verification failed');}
  catch(_){let restored=true;for(const [key,value]of plan.before)try{if(value===null)raw.removeItem(key);else raw.setItem(key,value);}catch(_){restored=false;}throw Error(restored?'Import could not be saved. Previous profile names and progress were restored.':'Import could not finish. Previous names and progress are kept in the multi-profile backup.');}
  meta=plan.next;return{ok:true,profiles:plan.names.map(p=>({id:p.id,name:p.after}))};
 }
 function planDelete(id=bound){
  writable();const next=latest();if(!next)throw Error(error);if(id!==bound)throw Error('Switch to that profile before deleting it.');const profile=next.profiles.find(p=>p.id===id);if(!profile)throw Error('This profile is unavailable. Reload first.');
  const keys=[...BASES.map(key=>keyFor(key,id)),'legendary-adventurers-progress-backup-v1:profile:'+id,'legendary-adventurers-expanded-progress-backup-v1:profile:'+id,...(options.definitions||migrations.definitions).map(d=>migrations.backupKey(d,id))];if(id==='p1')keys.push('legendary-adventurers-domain-recovery-backup-v1');
  const before=[[META,raw.getItem(META)],[revisionKey(id),raw.getItem(revisionKey(id))],...keys.map(key=>[key,raw.getItem(key)])];next.profiles=next.profiles.filter(p=>p.id!==id);const last=!next.profiles.length;if(last)next.profiles=[{id:'p1',name:'Player 1'}];if(next.active===id||last)next.active=next.profiles[0].id;
  return{id,name:profile.name,last,before,keys,next};
 }
 function applyDelete(plan){
  if(!plan||plan.id!==bound)throw Error('Review this profile before deleting it.');writable();if(plan.before.some(([key,value])=>raw.getItem(key)!==value))throw Error('The profile changed after this confirmation. Cancel and review it again.');
  const backup='legendary-adventurers-delete-backup-v1:profile:'+bound;raw.setItem(backup,JSON.stringify({version:1,records:plan.before}));
  try{raw.setItem(revisionKey(bound),'deleted-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2));for(const key of plan.keys)raw.removeItem(key);raw.setItem(META,JSON.stringify(plan.next));if(plan.keys.some(key=>raw.getItem(key)!==null)||raw.getItem(META)!==JSON.stringify(plan.next))throw Error('Deletion verification failed');raw.removeItem(backup);}
  catch(_){let restored=true;for(const [key,value]of plan.before)try{if(value===null)raw.removeItem(key);else raw.setItem(key,value);}catch(_){restored=false;}throw Error(restored?'The profile could not be deleted. Its name and progress were restored.':'Deletion could not finish. The previous profile is kept in its deletion backup.');}
  meta=plan.next;return{ok:true};
 }

 return{
  storage,keyFor,metadataKey:META,storedProfiles,readRecords,planImport,applyImport,planDelete,applyDelete,
  current(){return {...meta.profiles.find(p=>p.id===bound)};},
  list(){return meta.profiles.map(p=>({...p}));},
  status(){return{available,error};},
  add(name){const next=latest(),value=clean(name);if(!next)return{ok:false,error};if(!value)return{ok:false,error:'Enter a profile name.'};if(next.profiles.length>=3)return{ok:false,error:'This browser already has three profiles.'};if(next.profiles.some(p=>p.name.toLocaleLowerCase()===value.toLocaleLowerCase()))return{ok:false,error:'Choose a different profile name.'};const id=IDS.find(id=>!next.profiles.some(p=>p.id===id));next.profiles.push({id,name:value});next.active=id;const result=commit(next);return result.ok?{ok:true,id}:result;},
  rename(name){const next=latest(),value=clean(name);if(!next)return{ok:false,error};if(!value)return{ok:false,error:'Enter a profile name.'};if(next.profiles.some(p=>p.id!==bound&&p.name.toLocaleLowerCase()===value.toLocaleLowerCase()))return{ok:false,error:'Choose a different profile name.'};const p=next.profiles.find(p=>p.id===bound);if(!p)return{ok:false,error:'This profile is unavailable.'};p.name=value;return commit(next);},
  select(id){const next=latest();if(!next)return{ok:false,error};if(!next.profiles.some(p=>p.id===id))return{ok:false,error:'Choose an existing profile.'};next.active=id;return commit(next);}
 };
}
if(typeof module!=='undefined')module.exports={create,keyFor,META,BASES,IDS};else{let storage;try{storage=root.localStorage;}catch(_){storage={getItem(){throw Error('blocked');},setItem(){throw Error('blocked');}};}root.AdventureProfiles=create(storage);}
})(typeof window!=='undefined'?window:globalThis);
