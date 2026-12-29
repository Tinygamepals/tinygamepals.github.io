const test=require('node:test'),assert=require('node:assert/strict');
const R=require('../../games/legendary-adventurers/board-registry.js'),E=require('../../games/legendary-adventurers/board-engine.js'),C=require('../../games/legendary-adventurers/adventure-catalog.js');
const room=(stones)=>({id:'domino-fixture',title:'Chain',icon:'?',mechanic:'domino_chain',instruction:'Connect links',data:{stones,start:1,end:4}});
test('domino contract derives count and rotation from the adventure, and leaves an unused piece',()=>{
 for(const [tier,n] of [['Explorer',4],['Adventurer',5],['Expert',6],['Legendary',8]]){
  const fixed=[[1,2],[2,3],[3,4],[1,5],[6,7],[8,9],[10,11],[12,13]].slice(0,n);
  const p=R.create([room(fixed)],tier)[0];assert(p.enabled,p.validation.reason);assert.equal(E.dominoCanRotate(p),tier==='Legendary');assert.equal(E.solve(p).optimum,3);
  assert(!R.create([room(fixed.slice(0,-1))],tier)[0].enabled);
  const all=Array.from({length:n},(_,i)=>[i?i+4:1,i===n-1?4:i+5]);assert(!R.create([room(all)],tier)[0].enabled);
  const reversed=[[2,1],[2,3],[3,4],[1,4],[6,7],[8,9],[10,11],[12,13]].slice(0,n);
  const q=R.create([room(reversed)],tier)[0];assert(q.enabled,q.validation.reason);
  assert.equal(E.solve(q).optimum,tier==='Legendary'?3:1);
  const next=E.reduce(q,E.session(q),{kind:'stone',index:0});assert.equal(next.state.chain.length,tier==='Legendary'?1:0);
  assert.equal(E.validate(q,{chain:[0,1,2]}),tier==='Legendary');
  assert(!E.validate(q,{chain:[0,0,1,2]}));
  assert.equal(E.restore(q,JSON.stringify({...E.session(q),state:{chain:[0]}}))!==null,tier==='Legendary');
 }
});
test('published chain challenges follow their adventure tier and leave an unused piece',()=>{
 const expected={'ice-bridge-chain':4,'stone-bridge':5,'clock-chain':5,'ballerina-dance':6};
 const sizes={Explorer:4,Adventurer:5,Expert:6,Legendary:8};
 const rooms=C.rooms.filter(p=>p.mechanic==='domino_chain');
 for(const [id,count] of Object.entries(expected)){const p=rooms.find(r=>r.id===id);assert(p,id);assert.equal(p.data.stones.length,count);assert(!E.dominoCanRotate(p),id);}
 for(const p of rooms){assert(p.enabled,p.id);if(p.tier)assert.equal(p.data.stones.length,sizes[p.tier],p.id);assert.equal(E.dominoCanRotate(p),p.tier==='Legendary',p.id);assert(E.solve(p).optimum<p.data.stones.length,p.id);for(const s of E.solve(p).examples)assert(E.validate(p,s),p.id);}
});
test('all equivalent fixed-direction optimal chains are accepted',()=>{
 const p=R.create([room([[1,2],[2,4],[1,3],[3,4],[5,6]])],'Adventurer')[0];assert(p.enabled);assert.deepEqual(E.solve(p).examples,[{chain:[0,1]},{chain:[2,3]}]);assert(E.validate(p,{chain:[0,1]}));assert(E.validate(p,{chain:[2,3]}));
});
