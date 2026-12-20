(function(root){
'use strict';
const META='legendary-adventurers-firebase-profiles-v1',GUEST='firebase:guest',KEY='legendary-adventurers-progress-v2:profile:',IDS=['p1','p2','p3'],ISLAND='legendary-adventurers-imaginary-unlock-v1:';
const guest={id:'p1',name:'Guest',uid:null},identity=p=>p.uid?'firebase:'+p.uid:GUEST;
function normalizeName(value){
 const name=String(value??'').trim().normalize('NFC'),count=typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(name)].length:Array.from(name).length;
 // Allow emoji joiners but reject invisible controls and bidi formatting.
 if(name.length>256||count<2||count>20||/[\p{Cc}\p{Cs}\p{Zl}\p{Zp}]/u.test(name)||/\p{Cf}/u.test(name.replace(/\u200d/g,''))||!/[\p{L}\p{N}\p{P}\p{S}]/u.test(name))throw Error('Choose a name with 2–20 characters.');
 return name;
}
async function nameKey(name,crypto=root.crypto){
 const canonical=normalizeName(name).normalize('NFKC').toLowerCase().normalize('NFC');
 const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(canonical));
 return Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');
}
function errorMessage(e){switch(e?.code){case 'auth/email-already-in-use':return 'That name is taken. Try another one!';case 'auth/invalid-credential':case 'auth/wrong-password':case 'auth/user-not-found':return 'Check your profile name and PIN.';case 'auth/too-many-requests':return 'Too many tries. Please try again later.';case 'auth/network-request-failed':return 'No internet. Try again when connected.';default:return 'Could not save your profile. Please try again.';}}
async function create(raw,auth,{crypto=root.crypto,onChange=()=>{},onInvalid=()=>{},legacyGuestKey=null}={}){
 let bytes=raw.getItem(META),meta=bytes===null?{profiles:[],active:null}:JSON.parse(bytes),busy=false,ended=false;
 if(!Array.isArray(meta.profiles)||meta.profiles.length>3||new Set(meta.profiles.map(p=>p.id)).size!==meta.profiles.length||new Set(meta.profiles.map(p=>p.uid)).size!==meta.profiles.length||meta.profiles.some(p=>!IDS.includes(p.id)||typeof p.uid!=='string'||!p.uid||typeof p.name!=='string'||! /^[a-f0-9]{64}$/.test(p.key))|| (meta.profiles.length?!meta.profiles.some(p=>p.id===meta.active):meta.active!==null))throw Error('Invalid saved profile list.');
 function commit(next,changes=[]){
  if(raw.getItem(META)!==bytes)throw Error('Profiles changed. Reload to continue.');
  const original=[];
  try{for(const [key,value] of [...changes,[META,JSON.stringify(next)]]){original.push([key,raw.getItem(key)]);if(value===null)raw.removeItem(key);else raw.setItem(key,value);if(raw.getItem(key)!==value)throw Error('Storage unavailable.');}}
  catch(e){for(const [key,value] of original.reverse())try{if(value===null)raw.removeItem(key);else raw.setItem(key,value);}catch(_){}throw e;}
  meta=next;bytes=JSON.stringify(next);
 }
 // Copy the single legacy guest once; do not erase its original backup before M1.
 if(bytes===null&&IDS.includes(legacyGuestKey)){const old=raw.getItem(KEY+legacyGuestKey),changes=[];if(old!==null&&raw.getItem(KEY+GUEST)===null)changes.push([KEY+GUEST,old]);commit(meta,changes);}
 const valid=[];for(const p of meta.profiles){const user=await auth.restore(p.key);if(user?.uid===p.uid)valid.push(p);}
 if(valid.length!==meta.profiles.length)commit({profiles:valid,active:valid.some(p=>p.id===meta.active)?meta.active:valid[0]?.id??null},valid.length?[]:[[KEY+GUEST,null],[ISLAND+GUEST,null]]);
 const bound=meta.profiles.find(p=>p.id===meta.active)||guest;
 let admin=false;
 const current=()=>({...bound}),isCurrent=()=>!ended&&raw.getItem(META)===bytes;
 const list=()=>meta.profiles.length?meta.profiles.map(p=>({...p})):[{...guest}];
 // Authentication must succeed before consuming guest progress. Registered saves are UID-scoped.
 async function enter(mode,value,pin,confirm){
  if(busy||!isCurrent()||meta.profiles.length>=3)return {ok:false,error:'Up to three profiles are allowed.'};
  let key,name;
  try{name=normalizeName(value);if(!/^\d{6}$/.test(pin))return{ok:false,error:'Your PIN needs 6 digits.'};if(mode==='register'&&pin!==confirm)return{ok:false,error:"Your PINs don't match. Try again!"};key=await nameKey(name,crypto);}catch(e){return{ok:false,error:e.message};}
  if(busy||!isCurrent())return{ok:false,error:'Please try again.'};
  busy=true;let user,existing;
  try{
   existing=meta.profiles.find(p=>p.key===key);
   if(existing){if(mode==='register')return{ok:false,error:'That name is taken. Try another one!'};return select(existing.id);}
   const email=key+'@players.tinygamepals.invalid';
   user=await (mode==='register'?auth.register(key,email,name,pin):auth.login(key,email,pin));
   if(!user?.uid)throw Error('Authentication incomplete.');
   const id=IDS.find(id=>!meta.profiles.some(p=>p.id===id)),profile={id,uid:user.uid,key,name:user.displayName||name};
   const changes=[];
   if(!meta.profiles.length){
    const progress=raw.getItem(KEY+GUEST);
    if(mode==='register'&&progress!==null)changes.push([KEY+identity(profile),progress]);
    if(mode==='register'&&raw.getItem(ISLAND+GUEST)==='1')changes.push([ISLAND+identity(profile),'1']);
    changes.push([KEY+GUEST,null],[ISLAND+GUEST,null]);
   }
   commit({profiles:[...meta.profiles,profile],active:id},changes);ended=true;onChange();return{ok:true};
  }catch(e){if(user)try{await auth.remove(key);}catch(_){}return{ok:false,error:errorMessage(e)};}
  finally{busy=false;}
 }
 function select(id){if(!isCurrent()||!meta.profiles.some(p=>p.id===id))return{ok:false,error:'Choose a profile.'};if(id===bound.id&&bound.uid)return{ok:true};try{commit({...meta,active:id});ended=true;onChange();return{ok:true};}catch(e){return{ok:false,error:errorMessage(e)};}}
 async function remove(id){
  if(busy||!isCurrent())return{ok:false,error:'Please try again.'};const p=meta.profiles.find(p=>p.id===id);if(!p)return{ok:false,error:'Choose a profile.'};
  busy=true;
  try{await auth.remove(p.key);const profiles=meta.profiles.filter(x=>x.id!==id),active=meta.active===id?profiles[0]?.id??null:meta.active;commit({profiles,active},profiles.length?[]:[[KEY+GUEST,null],[ISLAND+GUEST,null]]);ended=true;onChange();return{ok:true};}
  catch(e){return{ok:false,error:errorMessage(e)};}finally{busy=false;}
 }
 for(const p of meta.profiles)await auth.observe(p.key,user=>{if(user?.uid!==p.uid&&!busy&&!ended){ended=true;onInvalid();}});
 return {bound:bound.id,storage:raw,list,current,isCurrent,isAdmin:()=>admin,cloudClient:async()=>{if(!bound.uid||!isCurrent())throw Error("Profile changed.");return auth.cloud(bound.key,bound.uid);},refreshAdmin:async()=>{if(!bound.uid||!isCurrent()||!auth.cloud)return;try{const client=await auth.cloud(bound.key,bound.uid);const next=await client.isAdmin();if(isCurrent())admin=next;}catch(_){admin=false;}},imaginaryUnlocked:eligible=>{if(!bound.uid)return false;const key=ISLAND+identity(bound);if(eligible&&isCurrent())raw.setItem(key,'1');return eligible||raw.getItem(key)==='1';},effectiveKey:()=>identity(bound),status:()=>({available:isCurrent(),error:''}),canAdd:()=>meta.profiles.length<3,register:(name,pin,confirm)=>enter('register',name,pin,confirm),login:(name,pin)=>enter('login',name,pin),select,remove};
}
const api={create,normalizeName,nameKey,META,GUEST,KEY};if(typeof module!=='undefined')module.exports=api;else root.FirebaseProfiles=api;
})(typeof window!=='undefined'?window:globalThis);

