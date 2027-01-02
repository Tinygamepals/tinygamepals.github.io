(function(root){
'use strict';
const META='legendary-adventurers-firebase-profiles-v1',GUEST='firebase:guest',KEY='legendary-adventurers-progress-v2:profile:',IDS=['p1','p2','p3'],ISLAND='legendary-adventurers-imaginary-unlock-v1:',ADMIN_CATALOG='legendary-adventurers-admin-catalog-v1:';
const guest={id:'p1',name:'Guest',uid:null},identity=p=>p.uid?'firebase:'+p.uid:GUEST;
const TAKEN='This name is already taken. Try a different name!';
const segments=name=>typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(name)].map(x=>x.segment):Array.from(name);
const collapseSpaces=name=>name.replace(/ +/g,' ');
// Keep legacy name hashing unchanged so existing names and UIDs remain accessible.
function normalizeName(value){
 const name=String(value??'').trim().normalize('NFC'),count=segments(name).length;
 // Allow emoji joiners but reject invisible controls and bidi formatting.
 if(name.length>256||count<2||count>20||/[\p{Cc}\p{Cs}\p{Zl}\p{Zp}]/u.test(name)||/\p{Cf}/u.test(name.replace(/\u200d/g,'').replace(/\u{1F3F4}[\u{E0020}-\u{E007E}]+\u{E007F}/gu,m=>emoji.test(m)?'':m))||!/[\p{L}\p{N}\p{P}\p{S}]/u.test(name))throw Error('Choose a name with 2–20 characters.');
 return name;
}
// Registration counts visible characters, not UTF-16 code units. Accept emoji sequences as one character.
let emoji;
try{emoji=new RegExp('^\\p{RGI_Emoji}$','v');}catch(_){emoji=/^(?:\p{Regional_Indicator}{2}|[0-9#*]\uFE0F?\u20E3|\p{Extended_Pictographic}\uFE0F?\p{Emoji_Modifier}?(?:\u200D\p{Extended_Pictographic}\uFE0F?\p{Emoji_Modifier}?)*)$/u;}
function normalizeRegistrationName(value){
 const name=collapseSpaces(String(value??'').trim().normalize('NFC')),chars=segments(name);
 if(name.length>256||chars.length>16)throw Error('Your name is too long! Use 16 characters or fewer.');
 if(chars.some(c=>!(/^[A-Za-z0-9 ]$/.test(c)||emoji.test(c))))throw Error('Use only English letters, numbers, spaces, and emojis.');
 if(chars.filter(c=>emoji.test(c)).length>8)throw Error('Use 8 emojis or fewer.');
 if(chars.length<2)throw Error('Use at least 2 characters.');
 return name;
}
async function nameKey(name,crypto=root.crypto){
 const canonical=normalizeName(name).normalize('NFKC').toLowerCase().normalize('NFC');
 const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(canonical));
 return Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');
}
function errorMessage(e){switch(e?.code){case 'auth/email-already-in-use':return TAKEN;case 'auth/invalid-credential':case 'auth/wrong-password':case 'auth/user-not-found':return 'Check your profile name and PIN.';case 'auth/too-many-requests':return 'Too many tries. Please try again later.';case 'auth/network-request-failed':case 'deadline-exceeded':case 'sdk-load-failed':case 'unavailable':return 'Online profiles are unavailable on your current connection.';default:return 'Could not save your profile. Please try again.';}}
// An unreachable provider must never block local play or erase remembered profiles.
const networkError=()=>Object.assign(Error('Firebase connection unavailable.'),{code:'auth/network-request-failed'});
const connectionError=e=>['network-request-failed','unavailable','deadline-exceeded','sdk-load-failed'].includes(e?.code?.split('/').at(-1));
function atStage(e,service,operation,code){
 return Object.assign(Error(typeof e?.message==='string'?e.message:'Unknown error.'),{code:typeof e?.code==='string'?e.code:code||'unknown',service:e?.service||service,operation:e?.operation||operation});
}
function withDeadline(promise,ms=4000,service='Firebase',operation='Connection check'){
 let timer;return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(atStage(Error('Request timed out.'),service,operation,'deadline-exceeded')),Math.max(0,ms));})]).catch(e=>{throw atStage(e,service,operation);}).finally(()=>clearTimeout(timer));
}
async function create(raw,auth,{crypto=root.crypto,onChange=()=>{},onInvalid=()=>{},legacyGuestKey=null,timeoutMs=4000}={}){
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
 // Bind the cached profile immediately; no Firebase request belongs on the startup path.
 const bound=meta.profiles.find(p=>p.id===meta.active)||guest;
 // The cached flag gates only the static story catalog, never administrative write controls.
 const adminKey=ADMIN_CATALOG+bound.uid;
 let admin=false,catalogAdmin=!!bound.uid&&raw.getItem(adminKey)==='1';
 const current=()=>({...bound}),isCurrent=()=>!ended&&raw.getItem(META)===bytes;
 const list=()=>meta.profiles.length?meta.profiles.map(p=>({...p})):[{...guest}];
 // Authentication must succeed before consuming guest progress. Registered saves are UID-scoped.
 async function enter(mode,value,pin,confirm){
  if(busy||!isCurrent()||meta.profiles.length>=3)return {ok:false,error:'Up to three profiles are allowed.'};
  let key,name;
  try{name=mode==='register'?normalizeRegistrationName(value):normalizeName(value);if(!/^\d{6}$/.test(pin))return{ok:false,error:'Your PIN needs 6 digits.'};if(mode==='register'&&pin!==confirm)return{ok:false,error:"Your PINs don't match. Try again!"};key=await nameKey(name,crypto);}catch(e){return{ok:false,error:e.message};}
  if(busy||!isCurrent())return{ok:false,error:'Please try again.'};
  busy=true;let user,existing;
  try{
   existing=meta.profiles.find(p=>p.key===key);
   if(existing){if(mode==='register')return{ok:false,error:TAKEN};return select(existing.id);}
   const emailFor=k=>k+'@players.tinygamepals.invalid';
   if(mode==='register')user=await withDeadline(auth.register(key,emailFor(key),name,pin),10000,'Firebase Auth','Restore profile');
   else{
    try{user=await withDeadline(auth.login(key,emailFor(key),pin),10000,'Firebase Auth','Restore profile');}
    catch(e){
     // Try the original identity first; only fall back to collapsed spaces for new names.
     const collapsed=collapseSpaces(name);
     if(collapsed===name||!['auth/invalid-credential','auth/user-not-found','auth/wrong-password'].includes(e?.code))throw e;
     key=await nameKey(collapsed,crypto);name=collapsed;
     existing=meta.profiles.find(p=>p.key===key);
     if(existing)return select(existing.id);
     user=await withDeadline(auth.login(key,emailFor(key),pin),10000,'Firebase Auth','Restore profile');
    }
   }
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
  }catch(e){if(user)try{await auth.remove(key);}catch(_){}if(connectionError(e)&&root.dispatchEvent)root.dispatchEvent(new root.CustomEvent('adventure-cloud-failure',{detail:e}));return{ok:false,error:errorMessage(e)};}
  finally{busy=false;}
 }
 function select(id){if(!isCurrent()||!meta.profiles.some(p=>p.id===id))return{ok:false,error:'Choose a profile.'};if(id===bound.id&&bound.uid)return{ok:true};try{commit({...meta,active:id});ended=true;onChange();return{ok:true};}catch(e){return{ok:false,error:errorMessage(e)};}}
 async function remove(id){
  if(busy||!isCurrent())return{ok:false,error:'Please try again.'};const p=meta.profiles.find(p=>p.id===id);if(!p)return{ok:false,error:'Choose a profile.'};
  busy=true;
  try{await auth.remove(p.key);const profiles=meta.profiles.filter(x=>x.id!==id),active=meta.active===id?profiles[0]?.id??null:meta.active;commit({profiles,active},[[ADMIN_CATALOG+p.uid,null],...(profiles.length?[]:[[KEY+GUEST,null],[ISLAND+GUEST,null]])]);ended=true;onChange();return{ok:true};}
  catch(e){return{ok:false,error:errorMessage(e)};}finally{busy=false;}
 }
 // Only a confirmed role result changes offline catalog access. A failed verification disables admin actions.
 async function refreshAdmin(){
  if(!bound.uid||!isCurrent()||!auth.cloud)return;
  try{
   if(root.navigator?.onLine===false)throw atStage(networkError(),'Firebase Firestore','Verify admin role');
   const client=await withDeadline(auth.cloud(bound.key,bound.uid),timeoutMs,'Firebase','Open cloud connection');
   const next=(await withDeadline(client.isAdmin(),timeoutMs,'Firebase Firestore','Verify admin role'))===true;
   if(!isCurrent())return;
   admin=next;try{if(next)raw.setItem(adminKey,'1');else raw.removeItem(adminKey);}catch(_){}
   if(next!==catalogAdmin){catalogAdmin=next;ended=true;onInvalid();}
  }catch(e){
   if(!isCurrent())return;
   admin=false;
   // Explicit denial is not an outage; discard the cached catalog privilege.
   if(['permission-denied','unauthenticated','auth/session-mismatch'].includes(e?.code)&&catalogAdmin){catalogAdmin=false;try{raw.removeItem(adminKey);}catch(_){}ended=true;onInvalid();}
   throw e;
  }
 }
 // A confirmed missing/mismatched session removes only its remembered slot, never UID-scoped progress.
 function forget(p){
  if(busy||!isCurrent()||!meta.profiles.some(q=>q.uid===p.uid))return;
  const profiles=meta.profiles.filter(q=>q.uid!==p.uid),active=profiles.some(q=>q.id===meta.active)?meta.active:profiles[0]?.id??null;
  commit({profiles,active},[[ADMIN_CATALOG+p.uid,null],...(profiles.length?[]:[[KEY+GUEST,null],[ISLAND+GUEST,null]])]);
  ended=true;onInvalid();
 }
 let verification;const observed=new Set();
 function verifyRemembered(){
  return verification ||= Promise.all(meta.profiles.filter(p=>!observed.has(p.key)).map(async p=>{
   try{
    if(root.navigator?.onLine===false)throw networkError();
    const user=await withDeadline(auth.restore(p.key),timeoutMs,'Firebase Auth','Restore session');
    if(user?.uid!==p.uid&&root.navigator?.onLine!==false)forget(p);
    if(isCurrent()){observed.add(p.key);void Promise.resolve().then(()=>auth.observe(p.key,user=>{if(user?.uid!==p.uid&&root.navigator?.onLine!==false)forget(p);})).catch(()=>observed.delete(p.key));}
   }catch(e){if(['auth/user-disabled','auth/user-token-expired','auth/invalid-user-token','auth/session-mismatch'].includes(e?.code))forget(p);}
  })).finally(()=>{verification=null;});
 }
 return {bound:bound.id,storage:raw,list,current,isCurrent,isAdmin:()=>admin&&isCurrent()&&root.navigator?.onLine!==false,canViewAdminCatalog:()=>catalogAdmin&&isCurrent(),suspendAdmin:()=>{admin=false;},cloudClient:async()=>{if(!bound.uid||!isCurrent())throw Error("Profile changed.");try{return await withDeadline(auth.cloud(bound.key,bound.uid),timeoutMs,'Firebase','Open cloud connection');}catch(e){if(['auth/user-disabled','auth/user-token-expired','auth/invalid-user-token','auth/session-mismatch'].includes(e?.code)&&root.navigator?.onLine!==false)forget(bound);throw e;}},refreshAdmin:()=>refreshAdmin(),verifyRemembered,checkConnection:()=>auth.checkConnection?.(),imaginaryUnlocked:eligible=>{if(!bound.uid)return false;const key=ISLAND+identity(bound);if(eligible&&isCurrent())raw.setItem(key,'1');return eligible||raw.getItem(key)==='1';},effectiveKey:()=>identity(bound),status:()=>({available:isCurrent(),error:''}),canAdd:()=>meta.profiles.length<3,register:(name,pin,confirm)=>enter('register',name,pin,confirm),login:(name,pin)=>enter('login',name,pin),select,remove};
}
const api={create,normalizeName,normalizeRegistrationName,nameKey,TAKEN,META,GUEST,KEY,withDeadline,networkError,connectionError,atStage};if(typeof module!=='undefined')module.exports=api;else root.FirebaseProfiles=api;
})(typeof window!=='undefined'?window:globalThis);

