const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../../games/legendary-adventurers/adventure-catalog.js'),G=require('../../games/legendary-adventurers/generator.js'),B=require('../../games/legendary-adventurers/board-engine.js'),I=require('../../games/legendary-adventurers/image-activities.js'),V=require('../../games/legendary-adventurers/variety-puzzles.js'),Esc=require('../../games/legendary-adventurers/escape-puzzles.js'),W=require('../../games/legendary-adventurers/catalog-worlds.js');
test('The Ballerina is an owner/admin-only seven-chapter Expert adventure with solvable shared puzzles',()=>{
 const a=C.campaigns.find(c=>c.id===47);
 assert.equal(a.rating,'Expert 🔥');assert.equal(a.scenes.length,7);assert.equal(a.version,1);
 assert(!C.forOwner(null).includes(a));assert(!C.forOwner('unrelated-player').includes(a));
 assert(C.forOwner(a.ownerUid).includes(a));assert(C.forOwner('registered-admin',C.campaigns,true).includes(a));
 assert.equal(W.group(C.forOwner(a.ownerUid)).at(-1).id,'imaginary');
 assert.equal(W.group(C.forOwner(a.ownerUid)).at(-1).adventures[0],a);
 for(const mode of ['explorer','challenge'])for(const s of a.scenes){
  const p=G.puzzle(s,{seed:'ballerina-test',sceneId:s.id,mode,adventure:a});
  if(p.type==='reasoning'){const r=C.rooms.find(x=>x.id===p.roomID);assert(r.enabled);assert.equal(r.tier,'Expert');for(const v of B.solve(r).examples)assert(B.validate(r,v));}
  else if(p.type==='one-liar'){assert.deepEqual(V.liarSolutions(p),[{holder:2,liar:'Mouse'}]);assert(V.validate(p,'Mouse'));}
  else if(p.type==='escape-cipher'){assert.equal(Esc.cipherAnswer(p),'0482');assert(Esc.validate(p,'0482'));}
  else if(p.type==='fragment-assembly'){assert.equal(p.columns,3);assert.equal(p.rows,2);assert.equal(p.paletteColumns,3);const v=I.initial(p);v.cells=['E','C','A','F','D','B'];v.turns=Object.fromEntries(v.cells.map(id=>[id,1]));v.text='shoe';assert(I.validate(p,v));v.text='crown';assert(!I.validate(p,v));}
  else assert.fail('Unexpected puzzle '+p.type);
 }
 assert(a.ending.includes(a.endingEmphasis));assert(a.ending.endsWith('The entire class fails.'));
});
