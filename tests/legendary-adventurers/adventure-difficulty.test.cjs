const test=require('node:test'),assert=require('node:assert/strict');
const R=require('../../games/legendary-adventurers/board-registry.js'),E=require('../../games/legendary-adventurers/board-engine.js'),C=require('../../games/legendary-adventurers/adventure-catalog.js'),raw=require('../../games/legendary-adventurers/board-puzzles.js');
test('all active rooms derive difficulty from the owning adventure; no authored tiers',()=>{
 const owners=R.ownership(C.campaigns);
 assert(raw.every(p=>!Object.hasOwn(p,'tier')));
 for(const [id,tier] of owners){const room=C.rooms.find(p=>p.id===id);assert(room?.enabled,id+': '+room?.validation?.reason);assert.equal(room.tier,tier);}
 for(const p of C.rooms.filter(p=>!owners.has(p.id)))assert.equal(p.tier,undefined);
});
test('clock contract supports all tiers, mirror, before/after, and twelve-hour wrap',()=>{
 const fixtures=[['Explorer','07:35',0,false,'7:35'],['Adventurer','11:50',25,false,'12:15'],['Expert','02:15',0,true,'2:15'],['Legendary','01:05',-90,true,'11:35']];
 for(const [tier,start,minutes,mirrored,answer] of fixtures){
  const raw={id:'clock',title:'Clock',icon:'clock',mechanic:'clock',instruction:'Read the time',data:{start,minutes,mirrored}};
  const p=R.create([raw],tier)[0];assert(p.enabled,p.validation.reason);assert.deepEqual(E.solve(p).examples,[{...E.initial(p),answer}]);assert(E.validate(p,{answer}));assert(!E.validate(p,{answer:'0:00'}));assert(!R.create([{...raw,data:{...raw.data,mirrored:!mirrored}}],tier)[0].enabled);
 }
});

test('adventure rating is the only authored difficulty field across all active adventure content',()=>{
 function visit(value,path){if(!value||typeof value!=='object')return;for(const [key,child] of Object.entries(value)){assert(!['tier','difficulty','rating'].includes(key),path+'.'+key+' must derive from adventure rating');visit(child,path+'.'+key);}}
 for(const adventure of C.campaigns){const {rating,...content}=adventure;assert(rating);visit(content,'adventure '+adventure.id);}
 for(const room of raw)visit(room,'room '+room.id);
});

test('optional half-hour clock movement only for arithmetic and never changes the answer',()=>{
 for(const [tier,minutes,mirrored] of [['Explorer',0,false],['Expert',0,true],['Adventurer',90,false],['Legendary',-90,true]]){
  const p=R.create([{id:'clock',title:'Clock',icon:'clock',mechanic:'clock',instruction:'Time',data:{start:'11:45',minutes,mirrored}}],tier)[0];assert(p.enabled);
  let s=E.session(p);const original=structuredClone(s.state),answer=E.solve(p).examples[0].answer;
  s=E.reduce(p,s,{kind:'clock-move',value:30});
  if(!minutes){assert.deepEqual(s.state,original);continue;}
  assert.equal(s.state.offset,30);assert(!E.validate(p,s.state));
  s=E.reduce(p,s,{kind:'clock-move',value:30});assert.equal(s.state.offset,60);
  assert(!E.clockMoveAllowed(s.state.offset,30));assert.deepEqual(E.reduce(p,s,{kind:'clock-move',value:30}),s);
  s=E.reduce(p,s,{kind:'clock-reset'});assert.equal(s.state.offset,0);assert.deepEqual(E.reduce(p,s,{kind:'clock-reset'}),s);
  s=E.reduce(p,s,{kind:'clock-move',value:-30});assert.equal(s.state.offset,690);
  s=E.reduce(p,s,{kind:'clock-move',value:-30});assert.equal(s.state.offset,660);
  assert(!E.clockMoveAllowed(s.state.offset,-30));assert.deepEqual(E.reduce(p,s,{kind:'clock-move',value:-30}),s);
  assert.deepEqual(E.restore(p,JSON.stringify(s)),s);
  assert.equal(E.restore(p,JSON.stringify({...s,state:{...s.state,offset:90}})),null);
  s=E.reduce(p,s,{kind:'clock-answer',value:answer});assert(E.validate(p,s.state));
  s=E.reduce(p,s,{kind:'clock-reset'});assert.equal(s.state.offset,0);assert.equal(s.state.answer,answer);
  s=E.reduce(p,s,{kind:'undo'});assert.equal(s.state.offset,660);assert.equal(s.state.answer,answer);
  s=E.reduce(p,s,{kind:'clock-answer',value:''});assert.equal(s.state.answer,'');assert.equal(s.state.offset,660);assert(!E.validate(p,s.state));
  s=E.reduce(p,s,{kind:'undo'});assert.equal(s.state.answer,answer);assert.equal(s.state.offset,660);
  s=E.reduce(p,s,{kind:'reset'});assert.deepEqual(s.state,original);
  const legacy=E.session(p);legacy.state={answer:'7:00'};assert.equal(E.restore(p,JSON.stringify(legacy)).state.offset,0);
 }
});
