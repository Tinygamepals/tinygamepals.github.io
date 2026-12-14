const test=require('node:test');
const assert=require('node:assert/strict');
const G=require('../../games/legendary-adventurers/gear-activities.js');
const E=require('../../games/legendary-adventurers/engine.js');
const C=require('../../games/legendary-adventurers/adventure-catalog.js');
const P=require('../../games/legendary-adventurers/board-puzzles.js');
const adventure=id=>C.visibleCampaigns.find(a=>a.id===id);
const gear=id=>adventure(id).scenes.find(s=>s.puzzle.type==='gear-train').puzzle;
test('approved gear difficulty examples retain integral turns and direction',()=>{
 assert.deepEqual(gear(19).gears.map(g=>g.teeth),[6,6]);
 assert.deepEqual(G.expected(gear(19)),{turns:2,direction:'counterclockwise'});
 assert.deepEqual(gear(46).gears.map(g=>g.teeth),[6,9]);
 assert.deepEqual(G.expected(gear(46)),{turns:2,direction:'counterclockwise'});
 assert.deepEqual(gear(15).gears.map(g=>g.teeth),[6,6]);
 assert.deepEqual(G.expected(gear(15)),{turns:6,direction:'counterclockwise'});
 assert.match(adventure(46).rating,/^Expert/);
 assert.match(adventure(45).rating,/^Expert/);
 assert.match(adventure(15).rating,/^Explorer/);
 assert.match(adventure(19).rating,/^Explorer/);
});
test('exact-total canonical examples preserve all valid selections',()=>{
 const crystal=P.find(p=>p.id==='crystal-reactor');
 assert.equal(crystal.tier,undefined);assert.equal(crystal.data.count,undefined);assert.equal(crystal.data.values.length,6);assert(crystal.data.packs.every(([cols,rows],i)=>cols*rows===crystal.data.values[i]));
 const battery=adventure(45).scenes.find(s=>s.puzzle.type==='subset-sum').puzzle;
 assert.equal(battery.items.length,6);assert.equal(battery.target,40);
 assert(battery.items.every(i=>i.rows*i.cols===i.value));
 assert(E.validate(battery,['A','D','F']));
});

test('all authored gear puzzles and variants have 4–9 teeth; reject out-of-range teeth',()=>{
 for(const a of C.visibleCampaigns)for(const s of a.scenes)for(const p of [s.puzzle,s.challenge,...s.generator?.variants||[]].filter(p=>p?.type==='gear-train')){
  assert(p.gears.every(g=>Number.isInteger(g.teeth)&&g.teeth>=4&&g.teeth<=9),s.title);
  assert(Number.isInteger(G.expected(p).turns));
 }
 for(const teeth of [3,10,40]){const p=structuredClone(gear(19));p.gears.forEach(g=>g.teeth=teeth);assert.throws(()=>G.definition(p),/Invalid gear teeth/);}
});
