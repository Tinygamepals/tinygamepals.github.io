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
  const p=R.create([raw],tier)[0];assert(p.enabled,p.validation.reason);assert.deepEqual(E.solve(p).examples,[{answer}]);assert(E.validate(p,{answer}));assert(!E.validate(p,{answer:'0:00'}));assert(!R.create([{...raw,data:{...raw.data,mirrored:!mirrored}}],tier)[0].enabled);
 }
});

test('adventure rating is the only authored difficulty field across all active adventure content',()=>{
 function visit(value,path){if(!value||typeof value!=='object')return;for(const [key,child] of Object.entries(value)){assert(!['tier','difficulty','rating'].includes(key),path+'.'+key+' must derive from adventure rating');visit(child,path+'.'+key);}}
 for(const adventure of C.campaigns){const {rating,...content}=adventure;assert(rating);visit(content,'adventure '+adventure.id);}
 for(const room of raw)visit(room,'room '+room.id);
});
