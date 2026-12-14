const test=require('node:test');
const assert=require('node:assert/strict');
const M=require('../../games/legendary-adventurers/mechanical-activities.js');
const C=require('../../games/legendary-adventurers/adventure-catalog.js');
const make=(lengths,rates=lengths.map(()=>1),releaseRange=[1,20])=>({
 type:'water-sync',releaseRange,pipes:lengths.map((n,i)=>({id:String.fromCharCode(65+i),beatsPerSection:rates[i],path:Array.from({length:n+1},(_,j)=>{const k=n-j;return i===0?[-k,0]:i===1?[k,0]:i===2?[0,-k]:[0,k];})}))
});
test('water synchronization difficulty contract covers all four tiers',()=>{
 for(const [tier,lengths,rates] of [['Explorer',[4,2],[1,1]],['Adventurer',[4,2,2],[1,1,1]],['Expert',[8,5,3],[1,1,1]],['Legendary',[6,4,3,5],[1,1,1,2]]]){
  assert(M.validateWaterDifficulty(make(lengths,rates),tier));
 }
 for(const [tier,lengths,rates] of [['Explorer',[2,2],[1,1]],['Adventurer',[4,3,2],[1,1,1]],['Adventurer',[2,2,2],[1,1,1]],['Expert',[4,2,2],[1,1,1]],['Expert',[4,3,2],[1,2,1]],['Legendary',[6,4,3,5],[1,1,1,1]],['Legendary',[6,4,3,5],[2,1,1,2]],['Legendary',[6,4,3,3],[1,1,1,2]]]){
  assert.throws(()=>M.validateWaterDifficulty(make(lengths,rates),tier));
 }
 assert(M.validateWaterDifficulty(make([10,1]),'Explorer'));
 assert.throws(()=>M.validateDefinition(make([11,2])));
 assert.throws(()=>M.validateDefinition(make([4,2],[1,1],[1,2])),/no solution/);
});
test('slow pipe animation and arrival validation use the same travel time',()=>{
 const p=make([6,4,3,5],[1,1,1,2]);
 const releases={A:5,B:7,C:8,D:1};
 assert.deepEqual(M.arrivals(p,releases),{A:11,B:11,C:11,D:11});
 assert(M.validate(p,releases));
 const slow=M.flowFrame(p,releases,2).find(q=>q.id==='D');
 assert.equal(slow.progress,.5);
 assert.equal(slow.arrived,false);
 assert(M.flowFrame(p,releases,11).every(q=>q.arrived));
 assert(!M.validate(p,{...releases,D:2}));
});
test('all published water challenges match their difficulty and canonical content',()=>{
 const found=C.visibleCampaigns.flatMap(a=>a.scenes.filter(s=>s.puzzle.type==='water-sync').map(s=>({a,s})));
 assert.equal(found.length,2);
 for(const {a,s} of found)assert(M.validateWaterDifficulty(s.puzzle,a.rating));
 assert.deepEqual(found.find(x=>x.a.id===19).s.puzzle.pipes.map(M.segmentCount),[4,2]);
 assert.deepEqual(found.find(x=>x.a.id===38).s.puzzle.pipes.map(M.segmentCount),[8,5,3]);
});
