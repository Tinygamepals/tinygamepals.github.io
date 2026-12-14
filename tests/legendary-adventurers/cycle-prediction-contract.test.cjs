const test=require('node:test');
const assert=require('node:assert/strict');
const R=require('../../games/legendary-adventurers/board-registry.js');
const E=require('../../games/legendary-adventurers/board-engine.js');
const room=(tier,cycle,moves,extra={})=>({id:'cycle-test',title:'Cycle',tier,icon:'?',mechanic:'cycle_prediction',instruction:'Predict the station.',data:{cycle,moves,...extra}});
const cases=[
 ['Explorer',['A','B','C'],5,9,{}],
 ['Adventurer',['A','C','B','D','C'],10,19,{}],
 ['Expert',['A','B','C','B','D'],25,39,{offset:-8}],
 ['Legendary',['A','B','C','B','D','C','B'],35,59,{offsets:[-8,6]}]
];
const enabled=p=>R.create([p],p.tier)[0].enabled;
test('cycle tiers enforce exact lengths and inclusive move ranges',()=>{
 for(const [tier,cycle,min,max,extra] of cases){
  for(const moves of [min,max])assert(enabled(room(tier,cycle,moves,extra)),tier);
  for(const moves of [min-1,max+1])assert(!enabled(room(tier,cycle,moves,extra)),tier);
  assert(!enabled(room(tier,[...cycle,'X'],min,extra)),tier);
 }
});
test('cycle offsets and complete periods are validated; repeated labels stay distinct positions',()=>{
 assert(!enabled(room('Explorer',['A','B','C'],7,{offset:1})));
 assert(!enabled(room('Expert',['A','B','C','B','D'],27)));
 assert(!enabled(room('Legendary',['A','B','C','B','D','C','B'],38,{offsets:[1,2]})));
 const mouse=room('Expert',['A','B','C','B','D'],27,{offset:-8});
 assert.deepEqual(E.solve(mouse).examples,[{station:'D'}]);
 const sign=room('Legendary',['A','B','C','B','D','C','B'],38,{offsets:[-8,6]});
 assert.deepEqual(E.solve(sign).examples,[{station:'B'}]);
 assert(!E.validate(sign,{station:'C'}));
});
