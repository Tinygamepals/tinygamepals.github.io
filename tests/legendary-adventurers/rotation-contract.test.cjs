const test=require('node:test'),assert=require('node:assert/strict'),E=require('../../games/legendary-adventurers/engine.js'),C=require('../../games/legendary-adventurers/adventure-catalog.js');
const scenes=C.campaigns.flatMap(a=>a.scenes.filter(s=>s.puzzle.type==='rotation').map(s=>({a,s})));
test('all five rotation scenes and their authored variants satisfy the tier contract',()=>{
 assert.equal(scenes.length,5);
 for(const {a,s} of scenes)for(const p of [s.puzzle,...s.generator.variants||[]]){
  assert(E.validateRotationDifficulty(p,a.rating));
  const empty={Explorer:4,Adventurer:2,Expert:4,Legendary:0}[a.rating.split(' ')[0]];
  assert.equal(p.blocked.length,empty);
  assert.throws(()=>E.validateRotationDifficulty({...p,blocked:empty?p.blocked.slice(1):[0]},a.rating));
  assert(!E.validate(p,p.initial));
  assert(E.validate(p,p.answer));
  const trace=E.circuitNetworks(p,p.answer);
  assert(trace.valid&&trace.sealed&&trace.allCovered&&!trace.mixed);
  // Symmetric tile rotations are equivalent solutions, not a single required answer.
  const symmetric=p.ports.findIndex(ps=>ps.length===4||ps.length===2&&Math.abs(ps[0]-ps[1])===2);
  if(symmetric>=0){const alt=[...p.answer];alt[symmetric]=(alt[symmetric]+2)%4;assert(E.validate(p,alt));}
  const changed=p.ports.findIndex(ps=>ps.length===1||ps.length===3||ps.length===2&&Math.abs(ps[0]-ps[1])!==2);
  if(changed>=0){const bad=[...p.answer];bad[changed]=(bad[changed]+1)%4;assert(!E.validate(p,bad));}
  assert.throws(()=>E.validateRotationDifficulty({...p,width:p.width+1},a.rating));
  assert.throws(()=>E.validateRotationDifficulty({...p,initial:p.answer},a.rating));
  assert.throws(()=>E.validateRotationDifficulty({...p,answer:p.initial},a.rating));
 }
});
test('Explorer fixture has one unbranched sealed network covering every tile',()=>{
 const p={type:'rotation',width:3,height:3,blocked:[3,4,6,7],ports:[[1,3],[1,3],[2,3],[],[],[0,2],[],[],[0,1]],initial:[1,0,0,0,0,0,0,0,0],answer:Array(9).fill(0),networks:[{id:'a',entry:{cell:0,dir:3},exit:{cell:8,dir:1}}]};
 assert(E.validateRotationDifficulty(p,'Explorer'));
 assert.throws(()=>E.validateRotationDifficulty(p,'Adventurer'));
});
test('independent networks reject mixing and isolated loops',()=>{
 const p=scenes.find(x=>x.a.id===45).s.puzzle;
 const swapped=structuredClone(p);[swapped.networks[0].exit,swapped.networks[1].exit]=[swapped.networks[1].exit,swapped.networks[0].exit];
 assert(!E.validate(swapped,p.answer));
 const cut=structuredClone(p);cut.ports[0]=[];assert(!E.validate(cut,p.answer));
});
