const test=require('node:test'),assert=require('node:assert/strict'),I=require('../../games/legendary-adventurers/image-activities.js'),C=require('../../games/legendary-adventurers/adventure-catalog.js');
const fixture=(columns,rows,count,allowedTurns)=>({type:'fragment-assembly',columns,rows,pieces:Array.from({length:count},(_,i)=>({id:String(i)})),allowedTurns});
test('fragment difficulty accepts exactly the authored tier formats',()=>{
 const all=[fixture(2,2,4,[0]),fixture(2,2,4,[0,1,2,3]),fixture(2,2,6,[0,1,2,3]),fixture(3,2,6,[0,1,2,3]),fixture(2,3,8,[0,1,2,3])];
 for(const [tier,valid] of [['Explorer',[0]],['Adventurer',[1]],['Expert',[2,3]],['Legendary',[4]]]){
  all.forEach((p,i)=>valid.includes(i)?assert(I.validateFragmentDifficulty(p,tier)):assert.throws(()=>I.validateFragmentDifficulty(p,tier)));
 }
 assert(I.validateFragmentDifficulty(fixture(2,3,6,[0,1,2,3]),'Expert'));
 assert(I.validateFragmentDifficulty(fixture(3,2,8,[0,1,2,3]),'Legendary'));
 for(const tier of ['Explorer','Adventurer','Expert','Legendary'])assert.throws(()=>I.validateFragmentDifficulty(fixture(3,3,9,[0,1,2,3]),tier));
});
test('all published fragment scenes and variants conform',()=>{
 let count=0;for(const c of C.campaigns)for(const s of c.scenes)for(const p of [s.puzzle,s.challenge,...s.generator?.variants||[]].filter(Boolean))if(p.type==='fragment-assembly'){assert(I.definition(p));assert(I.validateFragmentDifficulty(p,c.rating));count++;}
 assert.equal(count,4);assert(C.validate());
});
