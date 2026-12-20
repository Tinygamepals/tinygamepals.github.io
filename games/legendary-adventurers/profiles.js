(function(root){
'use strict';
const META='legendary-adventurers-profiles-v1',IDS=['p1','p2','p3'],KEY='legendary-adventurers-progress-v2:profile:',RECOVERY='legendary-adventurers-profile-recovery-v1:',IMAGINARY='legendary-adventurers-imaginary-unlock-v1:',clean=x=>Array.from(String(x||'').trim()).slice(0,24).join('');
const accounts=()=>typeof module!=='undefined'?require('./admin-accounts.js').accounts:root.AdminAccounts.accounts;
function create(raw,registry=accounts(),authenticated=id=>{try{const c=root.CloudProgressConfig;if(!c?.enabled)return false;return !!root.CloudCredential.create(c,{storage:raw}).get('admin:'+id);}catch(_){return false;}}){
 let meta={version:1,active:'p1',profiles:[{id:'p1',name:'Player 1'}]},available=true,error='',bytes=null,ended=false;
 const known=id=>registry.find(a=>a.id===id),guest=id=>({id,name:'Player '+(IDS.indexOf(id)+1)});
 function recovered(id){try{const b=JSON.parse(raw.getItem(RECOVERY+id));if(b?.profile?.id===id&&typeof b.profile.name==='string'&&clean(b.profile.name)&&!b.profile.adminId&&(b.progress===null||typeof b.progress==='string'))return{profile:structuredClone(b.profile),progress:b.progress};}catch(_){}return{profile:guest(id),progress:null};}
 function put(key,value){if(value===null)raw.removeItem(key);else raw.setItem(key,value);if(raw.getItem(key)!==value)throw Error('Storage write could not be verified.');}
 // A verified metadata write commits a slot change; failed writes roll back the few touched records.
 function persist(next,changes=[]){
  const original=[];
  try{
   if(bytes!==null&&raw.getItem(META)!==bytes)throw Error('Profiles changed in another tab. Reload to continue.');
   for(const [key,value]of [...changes,[META,JSON.stringify(next)]]){original.push([key,raw.getItem(key)]);put(key,value);}
   meta=next;bytes=JSON.stringify(next);return{ok:true};
  }catch(_){for(const [key,value]of original.reverse())try{put(key,value);}catch(_){}available=false;error='This browser could not save the profile change. Reload before trying again.';return{ok:false,error};}
 }
 try{
  const saved=raw.getItem(META),m=JSON.parse(saved);
  if(m?.version===1&&Array.isArray(m.profiles)&&m.profiles.length&&m.profiles.length<=3&&new Set(m.profiles.map(p=>p?.id)).size===m.profiles.length&&m.profiles.every(p=>IDS.includes(p.id)&&typeof p.name==='string'&&clean(p.name))&&m.profiles.some(p=>p.id===m.active)){
   meta=structuredClone(m);const seen=new Set();for(const p of meta.profiles){if(known(p.adminId)&&!seen.has(p.adminId))seen.add(p.adminId);else delete p.adminId;}
   if(!known(meta.activeAdmin)||!meta.profiles.some(p=>p.id===meta.active&&p.adminId===meta.activeAdmin))delete meta.activeAdmin;
  }
  const changes=[];
  if(meta.profiles.find(p=>p.id===meta.active)?.adminId&&!meta.activeAdmin){const free=meta.profiles.find(p=>!p.adminId);if(free)meta.active=free.id;else{const b=recovered(meta.active);meta.profiles=meta.profiles.map(p=>p.id===meta.active?b.profile:p);changes.push([KEY+meta.active,b.progress]);}}
  bytes=saved;persist(meta,changes);
 }catch(_){available=false;error='Browser storage is unavailable. You can still play, but progress may not be saved.';}
 const bound=meta.active,boundAdmin=meta.activeAdmin||null,identity=boundAdmin?'admin:'+boundAdmin:bound;
 const current=()=>boundAdmin?{id:bound,name:known(boundAdmin).name,adminId:boundAdmin}:{...meta.profiles.find(p=>p.id===bound)||guest(bound)};
 function isCurrent(){if(ended||!available)return false;try{const m=JSON.parse(raw.getItem(META));return m?.active===bound&&(m.activeAdmin||null)===boundAdmin&&(m.profiles.find(p=>p.id===bound)?.adminId||null)===boundAdmin;}catch(_){return false;}}
 const isAdmin=()=>!!boundAdmin&&isCurrent();
 // Island access is a permanent browser-local profile achievement, not replayable progress.
 let islandEarned=false;
 function imaginaryUnlocked(eligible){
  if(!isCurrent())return islandEarned||eligible;
  if(eligible)islandEarned=true;
  try{const persisted=raw.getItem(IMAGINARY+identity)==='1';if(persisted)islandEarned=true;
   if(islandEarned&&!persisted)raw.setItem(IMAGINARY+identity,'1');
  }catch(_){/* Keep the current session unlocked if browser storage fails. */}
  return islandEarned;
 }
 const list=()=>structuredClone(meta.profiles.filter(p=>!p.adminId||(p.id===bound&&isAdmin())||authenticated(p.adminId)).map(p=>p.adminId?{...p,name:known(p.adminId).name}:p));
 function commit(next,changes=[]){const result=persist(next,changes);if(result.ok){ended=next.active!==bound||(next.activeAdmin||null)!==boundAdmin;root.dispatchEvent?.(new Event('adventure-profile-change'));}return result;}
 const unbound=()=>IDS.find(id=>!meta.profiles.some(p=>p.id===id)),allocate=()=>unbound()||meta.profiles.find(p=>p.adminId&&p.id!==meta.active)?.id;
 function association(id){if(!known(id))throw Error('Unknown account.');const existing=meta.profiles.find(p=>p.adminId===id);return{existing:existing?.id,add:unbound(),slots:meta.profiles.map(p=>({id:p.id,name:p.adminId?'Profile '+(IDS.indexOf(p.id)+1):p.name,locked:!!p.adminId}))};}
 function associate(id,slot){
  if(!known(id))return{ok:false,error:'Incorrect code. Try again.'};
  const plan=association(id);slot=plan.existing||slot;if(!IDS.includes(slot)||(!meta.profiles.some(p=>p.id===slot)&&slot!==plan.add))return{ok:false,error:'Choose a profile.'};
  const old=meta.profiles.find(p=>p.id===slot),changes=[];
  if(old&&!old.adminId)changes.push([RECOVERY+slot,JSON.stringify({profile:old,progress:raw.getItem(KEY+slot)})]);
  const replacement={id:slot,name:known(id).name,adminId:id},profiles=old?meta.profiles.map(p=>p.id===slot?replacement:p):[...meta.profiles,replacement];
  return commit({...meta,profiles,active:slot,activeAdmin:id},changes);
 }
 function logout(){
  if(!isAdmin())return{ok:false,error:'Reload this profile.'};const next=structuredClone(meta);delete next.activeAdmin;const free=next.profiles.find(p=>!p.adminId),changes=[];
  if(free)next.active=free.id;else{const b=recovered(bound);next.profiles=next.profiles.map(p=>p.id===bound?b.profile:p);next.active=bound;changes.push([KEY+bound,b.progress]);}
  return commit(next,changes);
 }
 return{bound,storage:raw,list,current,isAdmin,isCurrent,imaginaryUnlocked,effectiveKey:()=>identity,status:()=>({available,error}),association,associate,logout,canAdd:()=>!!allocate(),
 select(id){if(id===bound&&isCurrent())return{ok:true};const selected=meta.profiles.find(p=>p.id===id);if(!selected||selected.adminId&&!authenticated(selected.adminId))return{ok:false,error:'Choose a profile.'};const next={...meta,active:id};if(selected.adminId)next.activeAdmin=selected.adminId;else delete next.activeAdmin;return commit(next);},
 add(name){name=clean(name);const id=allocate();if(!id||!name)return{ok:false,error:'Enter a name. Up to three profiles are allowed.'};const next={...meta,active:id,profiles:[...meta.profiles.filter(p=>p.id!==id),{id,name}]};delete next.activeAdmin;return commit(next,[[KEY+id,null],[IMAGINARY+id,null]]);},
 rename(name){if(boundAdmin)return{ok:false,error:'This name cannot be changed.'};name=clean(name);if(!name)return{ok:false,error:'Enter a name.'};return commit({...meta,profiles:meta.profiles.map(p=>p.id===bound?{...p,name}:p)});},
 planDelete(){if(boundAdmin||meta.profiles.find(p=>p.id===bound)?.adminId)throw Error('This profile cannot be deleted.');return{id:bound,name:current().name,last:meta.profiles.filter(p=>!p.adminId).length===1,replacementName:guest(meta.profiles.length===1?'p1':bound).name};},
 applyDelete(plan){if(plan?.id!==bound||boundAdmin||meta.profiles.find(p=>p.id===bound)?.adminId)throw Error('Choose the profile again.');const profiles=meta.profiles.filter(p=>p.id!==bound),free=profiles.find(p=>!p.adminId),blank=profiles.length?bound:'p1';if(!free)profiles.push(guest(blank));const next={...meta,active:free?.id||blank,profiles};delete next.activeAdmin;const result=commit(next,[[KEY+bound,null],[RECOVERY+bound,null],[IMAGINARY+bound,null]]);if(!result.ok)throw Error(result.error);}
 };
}
const api={create,META,IDS,RECOVERY};if(typeof module!=='undefined')module.exports=api;else{if(root.FirebaseProfileConfig?.enabled)return;let raw;try{raw=root.localStorage;}catch(_){raw={getItem(){throw Error('Storage unavailable');},setItem(){throw Error('Storage unavailable');},removeItem(){throw Error('Storage unavailable');}};}root.AdventureProfiles=create(raw);}
})(typeof window!=='undefined'?window:globalThis);
