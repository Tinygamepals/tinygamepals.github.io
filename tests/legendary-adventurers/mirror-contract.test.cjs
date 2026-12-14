const test=require('node:test'),assert=require('node:assert/strict');
const E=require('../../games/legendary-adventurers/board-engine.js'),R=require('../../games/legendary-adventurers/board-registry.js'),C=require('../../games/legendary-adventurers/adventure-catalog.js');
const meta={id:'fixture',title:'Mirror',icon:'M',instruction:'Reflect'};
test('all four mirror tiers and unique answers',()=>{
 const explorer=C.rooms.find(p=>p.id==='ghost-mirror'),expert=C.rooms.find(p=>p.id==='carnival-mirror');
 assert(explorer.enabled&&expert.enabled);assert.equal(explorer.data.row.length,4);assert.equal(expert.data.grid.length,3);
 const adventurer={...meta,tier:'Adventurer',mechanic:'arrow_reflection',data:{row:['→','↑','↓','←'],options:[['→','↓','↑','←'],['←','↓','↑','→'],['→','↑','↓','←'],['←','↑','↓','→']]}};
 const legendary={...meta,tier:'Legendary',mechanic:'reflection',data:{grid:['A?B','?CD','B.?'],mirrored:['B?A','DC?','? .B'.replace(' ','')]}};
 // Correct complementary clues: original A?B / ?CD / B.?; reflection B.A / DC? / C.B.
 legendary.data.mirrored=['?.A','?CB','C?B']; // both missing at middle of row 3? original center is fixed dot.
 assert(R.create([adventurer],'Adventurer')[0].enabled);
 const p=R.create([legendary],'Legendary')[0];assert(p.enabled,p.validation.reason);
 const sol=E.solve(p).examples[0];assert(E.validate(p,sol));assert(!E.validate(p,E.initial(p)));
 const initial=E.initial(p);assert.deepEqual(E.apply(p,initial,{kind:'paint',index:0,value:'D'}),initial);
 assert(!R.create([legendary],'Expert')[0].enabled);
 const bad=structuredClone(legendary);bad.data.mirrored[0]='B?A';assert(!R.create([bad],'Legendary')[0].enabled);
});
