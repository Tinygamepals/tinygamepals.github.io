const test=require('node:test'),assert=require('node:assert/strict');
const P=require('../../games/legendary-adventurers/firebase-progress.js');
const a={id:1,version:2,scenes:[{id:'first'},{id:'last'}]};
const catalog=[a];
const record=(overrides={})=>({adventureVersion:2,lastCompletedChallengeId:'first',lastCompletedAt:100,lastResetAt:null,completed:false,...overrides});
const data=(r,id=1)=>({...P.empty(),adventures:{[id]:r}});
const merge=(x,y)=>P.merge(data(x),data(y),catalog).adventures[1];
test('merge priorities: reset, version, completion, completion time, cloud tie',()=>{
 const reset=record({lastResetAt:200,lastCompletedAt:null,lastCompletedChallengeId:null});
 assert.deepEqual(merge(record({completed:true,lastCompletedAt:300}),reset),reset);
 const latest=record({adventureVersion:3});
 assert.deepEqual(merge(latest,record({completed:true})),latest);
 const done=record({completed:true,lastCompletedChallengeId:'last',lastCompletedAt:1});
 assert.deepEqual(merge(done,record({lastCompletedAt:999})),done);
 assert.deepEqual(merge(record({lastCompletedAt:101}),record()),record({lastCompletedAt:101}));
 assert.deepEqual(merge(record(),record({lastCompletedChallengeId:'last'})),record({lastCompletedChallengeId:'last'}));
});
test('missing records retain progress; old completed survives, old partial restarts',()=>{
 assert.deepEqual(P.merge(P.empty(),data(record()),catalog).adventures[1],record());
 assert.equal(P.merge(data(record({adventureVersion:1,completed:true,wand:'Forest'})),P.empty(),catalog).adventures[1].lastCompletedChallengeId,'last');
 assert.deepEqual(P.merge(data(record({adventureVersion:1})),P.empty(),catalog).adventures[1],record({lastCompletedChallengeId:null,lastCompletedAt:null}));
});
test('checkpoint and permanent island unlock',()=>{
 assert.equal(P.checkpoint(a,{completedScenes:['first']},123).lastCompletedAt,123);
 assert.throws(()=>P.checkpoint(a,{completedScenes:['last']}),/Nonsequential/);
 const worlds=Array.from({length:8},(_,i)=>({...a,id:i+1,finalAdventure:i===7}));
 const all=P.empty();for(const c of worlds)all.adventures[c.id]=record({completed:true,lastCompletedChallengeId:'last'});
 assert.equal(P.merge(all,P.empty(),worlds).imaginaryIslandUnlocked,true);
 delete all.adventures[8];
 assert.equal(P.merge(all,P.empty(),worlds).imaginaryIslandUnlocked,false);
 assert.equal(P.merge({...P.empty(),imaginaryIslandUnlocked:true},P.empty(),worlds).imaginaryIslandUnlocked,true);
});

test('migrated completed catalog projects into the real local store; remote chapter advance refreshes gameplay',()=>{
 const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
 const dir=path.resolve(__dirname,'../../games/legendary-adventurers');
 const current=require(path.join(dir,'adventure-content.js'));
 const browser={AdventureCatalog:{visibleCampaigns:current},AdventureGenerator:{newSeed:()=>'test-seed'},structuredClone};
 browser.window=browser;
 vm.runInNewContext(fs.readFileSync(path.join(dir,'progress.js'),'utf8'),browser);
 const store=browser.AdventureStore;
 const imported=P.empty();
 for(const c of current)imported.adventures[c.id]={adventureVersion:c.version||1,lastCompletedChallengeId:c.scenes.at(-1).id,lastCompletedAt:null,lastResetAt:null,completed:true,...(c.personalizedWands?{wand:'Forest'}:{})};
 imported.imaginaryIslandUnlocked=true;
 const merged=P.merge(P.empty(),imported,current);
 const projected=P.project(store.fresh(),merged,current,store);
 assert.equal(store.stars(projected.next),current.reduce((n,c)=>n+c.scenes.length,0));
 assert(current.every(c=>store.isComplete(projected.next,c.id)));
 assert.equal(projected.next.adventures[current.find(c=>c.personalizedWands).id].wand,'Forest');
 assert.equal(projected.next.firebaseProgress.imaginaryIslandUnlocked,true);
 const c=current[0],state=store.fresh();store.getAdventure(state,c);
 const partial=P.empty();partial.adventures[c.id]=P.checkpoint(c,{completedScenes:[c.scenes[0].id]},100);
 const advanced=P.project(state,partial,current,store);
 assert.equal(advanced.chapterChanged,true);
 assert.equal(advanced.next.adventures[c.id].currentScene,c.scenes[1].id);
 assert.equal(P.project(advanced.next,partial,current,store).chapterChanged,false);
});

test('connection diagnostics distinguish browser offline from provider failure and redact private text',async()=>{
 let online=true,error=Object.assign(Error('Firebase: Error (auth/network-request-failed).'),{code:'auth/network-request-failed'});
 const profiles={current:()=>({uid:null}),isCurrent:()=>true,checkConnection:async()=>{throw error;}};
 const sync=P.create({profiles,catalog:[],getLocal:()=>({}),onStatus:()=>{},online:()=>online});
 await sync.syncNow();assert.equal(sync.status().view.label,'Sync failed');assert.equal(sync.status().view.copy,true);
 const report=JSON.parse(sync.diagnostics());assert.equal(report.service,'Firebase Auth');assert.equal(report.operation,'Load SDK');assert.equal(report.code,'auth/network-request-failed');assert.equal(report.message,error.message);assert.equal(report.browserOnline,true);
 error=Object.assign(Error('Private profile and secret PIN 123456'),{code:'permission-denied'});
 await sync.syncNow();assert.equal(JSON.parse(sync.diagnostics()).code,'permission-denied');assert(!sync.diagnostics().includes('123456'));
 online=false;await sync.syncNow();assert.equal(sync.status().view.label,'No internet');assert.equal(sync.status().view.copy,false);
});

test('an outage retries only three times, keeps new local credit, and resumes on return',async()=>{
 const tasks=new Map();let id=0,calls=0,available=false,visible=true,online=true;
 let state={adventures:{},firebaseProgress:P.empty()};
 const profiles={current:()=>({uid:'local'}),isCurrent:()=>true,imaginaryUnlocked:()=>false,
  cloudClient:async()=>{calls++;if(!available)throw Object.assign(Error('Unavailable'),{code:'unavailable'});return {sync:async data=>data};},
  refreshAdmin:async()=>{}};
 const sync=P.create({profiles,catalog,store:{getAdventure:(s,c)=>s.adventures[c.id]},
  getLocal:()=>state,commitLocal:next=>{state=next;},onStatus:()=>{},onProjection:()=>{},
  visible:()=>visible,online:()=>online,setTimer:(fn,delay)=>{tasks.set(++id,{fn,delay});return id;},clearTimer:key=>tasks.delete(key)});
 const flush=()=>new Promise(resolve=>setImmediate(resolve));
 const runTimer=async delay=>{assert.equal(tasks.size,1);const [key,task]=tasks.entries().next().value;assert.equal(task.delay,delay);tasks.delete(key);task.fn();await flush();};
 await sync.syncNow();
 assert.equal(sync.status().availability,'unavailable');
 const next={adventures:{1:{completedScenes:['first'],currentScene:'last'}}};
 sync.recordCompletion('first',1,next);
 assert.equal(calls,1);assert.equal(state.firebaseProgress.adventures[1].lastCompletedChallengeId,'first');
 await runTimer(5000);await runTimer(15000);await runTimer(60000);
 assert.equal(calls,4);assert.equal(tasks.size,0);
 sync.recordCompletion('first',1,next);assert.equal(calls,4);
 // A new foreground cycle restarts once; hiding cancels the pending timer.
 await sync.syncNow();assert.equal(calls,5);visible=false;sync.pause();assert.equal(tasks.size,0);
 online=false;await sync.syncNow();assert.equal(calls,5);assert.equal(tasks.size,0);
 visible=true;online=true;available=true;await sync.syncNow();
 assert.equal(calls,6);assert.equal(sync.status().code,'synced');
 assert.equal(state.firebaseProgress.adventures[1].lastCompletedChallengeId,'first');
 assert.equal(tasks.size,0);sync.stop();
});
