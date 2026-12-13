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
 assert.deepEqual(gear(46).gears.map(g=>g.teeth),[8,12]);
 assert.deepEqual(G.expected(gear(46)),{turns:2,direction:'counterclockwise'});
 assert.equal(gear(15).gears.length,3);
 assert.deepEqual(G.expected(gear(15)),{turns:4,direction:'clockwise'});
 assert.match(adventure(46).rating,/^Expert/);
 assert.match(adventure(45).rating,/^Expert/);
 assert.match(adventure(15).rating,/^Legendary/);
 assert.match(adventure(19).rating,/^Explorer/);
});
test('exact-total canonical examples preserve all valid selections',()=>{
 const crystal=P.find(p=>p.id==='crystal-reactor');
 assert.equal(crystal.tier,'Adventurer');assert.equal(crystal.data.count,3);assert.equal(crystal.data.values.length,6);
 const battery=adventure(45).scenes.find(s=>s.puzzle.type==='subset-sum').puzzle;
 assert.equal(battery.items.length,6);assert.equal(battery.target,40);
 assert(battery.items.every(i=>i.rows*i.cols===i.value));
 assert(E.validate(battery,['A','D','F']));
});
