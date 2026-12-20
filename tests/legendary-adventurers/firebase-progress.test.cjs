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
