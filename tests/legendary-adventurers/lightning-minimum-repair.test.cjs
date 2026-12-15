const test=require('node:test'),assert=require('node:assert/strict');
const E=require('../../games/legendary-adventurers/engine.js'),C=require('../../games/legendary-adventurers/adventure-catalog.js');
test('lightning classroom preserves the original 4x4 maze with six damaged tiles and counts physical orientation changes',()=>{
 const p=C.campaigns.find(c=>c.id===8).scenes.find(s=>s.id==='circuit').puzzle;
 assert.equal(p.minimumRepair,true);
 assert.deepEqual(p.initial,[0,3,1,0,0,1,2,0,0,2,3,0,0,0,0,0]);
 assert.equal(E.pipeTilesMoved(p,p.initial),0);
 assert.equal(E.minimumPipeRepair(p),6);
 assert.equal(E.pipeTilesMoved(p,p.answer),6);
 assert(E.validate(p,p.answer));
 assert(!E.validate(p,p.initial));
 const s=[...p.initial];s[0]=2;assert.equal(E.pipeTilesMoved(p,s),0);s[0]=1;assert.equal(E.pipeTilesMoved(p,s),1);s[0]=0;assert.equal(E.pipeTilesMoved(p,s),0);
 const equivalent=[...p.answer];equivalent[0]=2;assert(E.validate(p,equivalent));
});
