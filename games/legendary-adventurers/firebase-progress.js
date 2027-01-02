(function(root){
'use strict';
const WANDS=['Phoenix','Frost','Thunder','Forest','Moonlight','Crystal'];
const object=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const empty=()=>({schemaVersion:1,imaginaryIslandUnlocked:false,adventures:{}});
const time=x=>x===null||Number.isSafeInteger(x)&&x>=0;
function validate(data){
 if(!object(data)||data.schemaVersion!==1||typeof data.imaginaryIslandUnlocked!=='boolean'||!object(data.adventures))throw Error('Invalid progress data.');
 for(const [id,a] of Object.entries(data.adventures)){
  if(!/^\d+$/.test(id)||!object(a)||!Number.isSafeInteger(a.adventureVersion)||a.adventureVersion<1||!(a.lastCompletedChallengeId===null||typeof a.lastCompletedChallengeId==='string')||!time(a.lastResetAt)||!time(a.lastCompletedAt)||typeof a.completed!=='boolean'||(a.wand!==undefined&&!WANDS.includes(a.wand)))throw Error('Invalid adventure progress.');
 }
 return data;
}
// Missing timestamps mean unknown, not the migration time. Compare reset, version, completion, then action time.
function same(a,b){if(a===b)return true;if(!object(a)||!object(b))return false;const keys=Object.keys(a);return keys.length===Object.keys(b).length&&keys.every(k=>Object.hasOwn(b,k)&&same(a[k],b[k]));}
function winner(a,b){
 if(!a)return b;if(!b)return a;
 for(const [x,y] of [[a.lastResetAt??-1,b.lastResetAt??-1],[a.adventureVersion,b.adventureVersion],[Number(a.completed),Number(b.completed)],[a.lastCompletedAt??-1,b.lastCompletedAt??-1]])if(x!==y)return x>y?a:b;
 return b;
}
function merge(local,remote,catalog){
 validate(local);validate(remote);
 const out=empty(),cs=new Map(catalog.map(c=>[String(c.id),c]));
 for(const id of new Set([...Object.keys(local.adventures),...Object.keys(remote.adventures)])){
  const a=structuredClone(winner(local.adventures[id],remote.adventures[id])),c=cs.get(id);
  if(c&&a.adventureVersion<(c.version||1)){
   a.adventureVersion=c.version||1;
   a.lastCompletedChallengeId=a.completed?c.scenes.at(-1).id:null;
   if(!a.completed){a.lastCompletedAt=null;delete a.wand;}
  }
  if(c&&a.adventureVersion===(c.version||1)&&a.lastCompletedChallengeId!==null&&!c.scenes.some(s=>s.id===a.lastCompletedChallengeId)){if(a.completed)a.lastCompletedChallengeId=c.scenes.at(-1).id;else throw Error('Unknown checkpoint.');}
  out.adventures[id]=a;
 }
 out.imaginaryIslandUnlocked=local.imaginaryIslandUnlocked||remote.imaginaryIslandUnlocked||
  (catalog.filter(c=>c.ownerUid===undefined&&out.adventures[c.id]?.completed).length>=8&&catalog.some(c=>c.finalAdventure&&out.adventures[c.id]?.completed));
 return out;
}
function checkpoint(c,a,at=null,reset=null){
 const ids=c.scenes.map(s=>s.id),done=new Set(a?.completedScenes||[]),count=done.size;
 if(!ids.slice(0,count).every(id=>done.has(id))||count>ids.length)throw Error('Nonsequential legacy progress needs review.');
 const r={adventureVersion:c.version||1,lastCompletedChallengeId:ids[count-1]??null,lastCompletedAt:count?at:null,lastResetAt:reset,completed:count===ids.length};
 if(c.personalizedWands&&WANDS.includes(a?.wand))r.wand=a.wand;
 return r;
}
function fromLocal(state,catalog,unlocked=false){
 if(state.firebaseProgress)return validate(state.firebaseProgress);
 const out=empty();out.imaginaryIslandUnlocked=unlocked;
 for(const c of catalog){const a=state.adventures[c.id];if(a?.completedScenes?.length&&a.version===(c.version||1))out.adventures[c.id]=checkpoint(c,a);}
 return out;
}
// The old gameplay renderer consumes a local projection. Only the compact checkpoint is synchronized.
function project(state,data,catalog,store){
 const next=structuredClone(state);next.firebaseProgress=data;
 let reset=false,chapterChanged=false;
 for(const c of catalog){
  const r=data.adventures[c.id],before=state.adventures[c.id];
  if(!r)continue;
  const compatible=r.adventureVersion===(c.version||1),idx=compatible?c.scenes.findIndex(s=>s.id===r.lastCompletedChallengeId):-1;
  const ids=c.scenes.slice(0,r.completed?c.scenes.length:idx+1).map(s=>s.id);
  const resetChanged=(r.lastResetAt??-1)>(state.firebaseProgress?.adventures[c.id]?.lastResetAt??-1);
  if(String(c.id)===String(state.activeAdventure)&&(resetChanged||before?.completedScenes?.some(id=>!ids.includes(id))))reset=true;
  if(!ids.length&&!before&&!r.wand)continue;
  const a=store.getAdventure(next,c);
  if(resetChanged||a.completedScenes.some(id=>!ids.includes(id)))store.resetAdventure(next,c.id);
  const record=next.adventures[c.id];
  record.completedScenes=ids;
  if(resetChanged||!before||!same(Object.fromEntries((before.completedScenes||[]).map(id=>[id,true])),Object.fromEntries(ids.map(id=>[id,true])))||!record.currentScene||!c.scenes.some(s=>s.id===record.currentScene))record.currentScene=c.scenes.find(s=>!ids.includes(s.id))?.id??null;
  if(r.wand)record.wand=r.wand;else delete record.wand;
  if(String(c.id)===String(state.activeAdventure)&&before?.currentScene!==record.currentScene)chapterChanged=true;
 }
 return {next,reset,chapterChanged};
}
function create({profiles,catalog,store,getLocal,commitLocal,onStatus,onProjection,now=Date.now,online=()=>root.navigator?.onLine!==false,visible=()=>!root.document?.hidden,setTimer=setTimeout,clearTimer=clearTimeout,onStorageError=()=>{}}){
 const enabled=!!profiles.current().uid,active=()=>!stopped&&profiles.isCurrent();
 const connection=typeof module!=='undefined'?require('./firebase-profiles.js'):root.FirebaseProfiles;
 let stopped=false,inFlight=null,dirty=false,availability='unknown',retryTimer=null,retries=0,lastSuccess=time(getLocal().firebaseLastSyncedAt)?getLocal().firebaseLastSyncedAt:null,code='local',failure=null;
 const local=()=>fromLocal(getLocal(),catalog,profiles.imaginaryUnlocked(false));
 function view(){return code==='synced'?{label:'Synced',tone:'neutral',retry:false,copy:false}:['local','pending','syncing'].includes(code)?{label:'Syncing…',tone:'neutral',retry:false,copy:false}:code==='offline'?{label:'No internet',tone:'warning',retry:true,copy:false}:{label:'Sync failed',tone:'error',retry:true,copy:true};}
 const status=()=>({enabled:enabled||code==='offline'||code==='unavailable',code,availability,lastSuccess,view:view()});
 function emit(c){code=c;if(c==='offline'||c==='unavailable'){availability='unavailable';profiles.suspendAdmin?.();}if(active())onStatus(status());}
 // Only three retries per failure cycle. Local completions never restart an exhausted cycle.
 const delays=[5000,15000,60000];
 function cancelRetry(){if(retryTimer!==null){clearTimer(retryTimer);retryTimer=null;}}
 function scheduleRetry(){if(!active()||!online()||!visible()||retryTimer!==null||retries>=delays.length)return;
  retryTimer=setTimer(()=>{retryTimer=null;if(active()&&online()&&visible()){retries++;void attempt();}},delays[retries]);
 }
 function succeeded(){cancelRetry();retries=0;availability='available';failure=null;}
 function syncNow(){cancelRetry();retries=0;return attempt();}
 function pause(){cancelRetry();}
 function connectionFailed(e){reportProgressError(e,'Firebase Auth','Restore profile');scheduleRetry();}
 // Copy provider codes and known-safe messages only. Arbitrary provider text may contain credentials or player data.
 function reportProgressError(e,service='Local progress',operation='Save progress'){
  if(!active())return;
  const error=connection.atStage(e,service,operation);
  const safeCode=/^(?:(?:auth|firestore)\/)?(?:[a-z][a-z-]{0,39})$/.test(error.code)?error.code:'unknown';
  const message=error.message, safe=/^(?:Request timed out\.|Firebase connection unavailable\.|Firebase: Error \(auth\/[a-z-]+\)\.|Failed to get document because the client is offline\.|Missing or insufficient permissions\.|NetworkError when attempting to fetch resource\.|Load failed|Failed to fetch|Importing a module script failed\.?|Failed to fetch dynamically imported module: https:\/\/www\.gstatic\.com\/firebasejs\/[\d.]+\/firebase-(?:app|auth|firestore)\.js|(?:Progress could not be saved|Invalid progress data|Unknown checkpoint)\.)$/.test(message);
  failure={timestamp:new Date(now()).toISOString(),service:['Firebase','Firebase Auth','Firebase Firestore','Local progress'].includes(error.service)?error.service:'Firebase',operation:['Restore session','Open cloud connection','Verify admin role','Load SDK','Sync progress','Save progress','Restore profile','Connection check'].includes(error.operation)?error.operation:'Connection check',code:safeCode,message:safe?message:'Provider message withheld for privacy.',browserOnline:online()};
  if(error.service==='Local progress'){onStorageError(error);code='local-error';if(active())onStatus(status());return;}
  emit(online()?'unavailable':'offline');
 }
 function apply(data,notify=true,syncedAt=lastSuccess){if(!active())return;const p=project(getLocal(),data,catalog,store);if(syncedAt!==null)p.next.firebaseLastSyncedAt=syncedAt;try{commitLocal(p.next);}catch(e){throw connection.atStage(e,'Local progress','Save progress');}if(data.imaginaryIslandUnlocked)profiles.imaginaryUnlocked(true);if(notify)onProjection(p.next,{reset:p.reset,chapterChanged:p.chapterChanged});}
 function attempt(){
  if(!active())return Promise.resolve(null);
  if(!online()){cancelRetry();emit('offline');return Promise.resolve(null);}
  if(inFlight)return inFlight;
  // Guest play remains local; the SDK check only gates account features.
  if(!enabled){inFlight=Promise.resolve().then(()=>profiles.checkConnection?.()).then(()=>{if(!active())return;succeeded();emit(online()?'local':'offline');}).catch(e=>reportProgressError(e,'Firebase Auth','Load SDK')).finally(()=>{inFlight=null;if(availability==='unavailable')scheduleRetry();});return inFlight;}
  emit('syncing');
  inFlight=(async()=>{
   do{
    dirty=false;
    const captured=local(),client=await profiles.cloudClient();
    await profiles.refreshAdmin();
    if(!active())return;
    // Ignore a late response after a connection timeout; the next event reconciles from local checkpoints.
    const remote=await connection.withDeadline(client.sync(captured,(a,b)=>merge(a,b,catalog)),10000,'Firebase Firestore','Sync progress');
    if(!active())return;
    // Re-read local state after the transaction: a challenge may have been solved while it ran.
    const latest=merge(local(),remote,catalog);
    const syncedAt=now();apply(latest,true,syncedAt);
    if(!same(latest,remote))dirty=true;
    lastSuccess=syncedAt;failure=null;
   }while(dirty&&active());
   if(active()){succeeded();emit(online()?'synced':'offline');}
  })().catch(e=>reportProgressError(e,'Firebase','Sync progress')).finally(()=>{inFlight=null;if(availability==='unavailable')scheduleRetry();else if(dirty&&active()&&code==='synced')void attempt();});
  return inFlight;
 }
 function changed(next,data){if(!active())throw Error('Profile changed.');next.firebaseProgress=merge(data,empty(),catalog);if(lastSuccess!==null)next.firebaseLastSyncedAt=lastSuccess;commitLocal(next);if(next.firebaseProgress.imaginaryIslandUnlocked)profiles.imaginaryUnlocked(true);dirty=true;if(!online())emit('offline');else if(availability!=='unavailable'){emit('pending');void attempt();}}
 function recordCompletion(scene,id,next){
  const c=catalog.find(c=>c.id===id),data=structuredClone(local()),prior=data.adventures[id];
  if(prior?.adventureVersion>(c.version||1))throw Error('Update the game before saving progress.');
  data.adventures[id]=checkpoint(c,next.adventures[id],now(),prior?.lastResetAt??null);
  changed(next,data);
 }
 // Reset tombstones cover every current adventure on reset-all, even ones absent locally.
 async function change(next,id){
  const data=structuredClone(local()),stamp=now();
  for(const c of catalog.filter(c=>id==null||String(c.id)===String(id))){
   const prior=data.adventures[c.id],a=next.adventures[c.id];
   if(prior?.adventureVersion>(c.version||1))throw Error('Update the game before changing progress.');
   data.adventures[c.id]=checkpoint(c,a,stamp,stamp);
  }
  changed(next,data);
 }
 function additions(next,id){const c=catalog.find(c=>String(c.id)===String(id));recordCompletion(c.scenes.at(-1).id,c.id,next);}
 return {enabled,status,start:()=>{if(enabled){try{apply(merge(local(),empty(),catalog),false);}catch(e){reportProgressError(e);return;}if(!online())emit('offline');else void syncNow();}else void syncNow();},syncNow,pause,connectionFailed,stop:()=>{stopped=true;cancelRetry();},change,additions,recordCompletion,reportProgressError,diagnostics:()=>failure?JSON.stringify({...failure,lastSuccessfulSync:lastSuccess},null,2):''};
}
const api={empty,validate,merge,checkpoint,fromLocal,project,create,same};
if(typeof module!=='undefined')module.exports=api;else root.FirebaseProgress=api;
})(typeof window!=='undefined'?window:globalThis);
