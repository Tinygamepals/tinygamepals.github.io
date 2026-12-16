const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../../games/legendary-adventurers/adventure-catalog.js');
const G=require('../../games/legendary-adventurers/generator.js');
const Copy=require('../../games/legendary-adventurers/hint-copy.js');
const Policy=require('../../games/legendary-adventurers/hint-policy.js');

const counts={'digit-deduction':4,'word-clues':4,'open-choice':1,'equal-sum':3,'jug-measure':3,'pipe-connect':2,'truth-check':2,'gesture':2,'clue-investigation':2,'linked-lights':3};
function playable(c,s,mode,seed){
 const p=G.puzzle(s,{seed,sceneId:s.id,mode,adventure:c});
 return p.type==='reasoning'?C.rooms.find(r=>r.id===p.roomID):p;
}

test('every visible scene in both modes has valid hints, and reviewed families cannot be overridden',()=>{
 const keys=new Set(),seen=new Set();
 for(const c of C.visibleCampaigns)for(const s of c.scenes){
  const k=c.id+':'+s.id;keys.add(k);
  for(const mode of ['explorer','challenge'])for(const seed of ['one','two','three','four','five','six']){
   const p=playable(c,s,mode,seed),f=Copy.family(p),h=Policy.authored(k,p);
   assert.ok(Array.isArray(h)&&h.every(t=>t.trim()),k);
   if(f){
    seen.add(f);
    assert.equal(h.length,counts[f],k);
    assert.strictEqual(h,Copy.ladders[f],k);
    assert.ok(!(k in Copy.scenes),k+' has a redundant scene override');
    assert.ok(!s.hints&&!p.hints&&!p.activityHints,k+' has stale inline hints');
    assert.strictEqual(Policy.authored('unregistered-scene',{...p,activityHints:['override']}),h,k);
    assert.strictEqual(Policy.hints({...p,activityHints:['override']}),h,k);
   }else assert.ok(h.length<=3,k);
  }
  // Check every authored variant directly, not only the variants sampled above.
  for(const p of [s.puzzle,s.challenge,...s.generator?.variants||[]].filter(Boolean)){
   const f=Copy.family(p);
   if(f)assert.ok(!p.hints&&!p.activityHints,k+' has stale variant hints');
  }
 }
 assert.equal(keys.size,177);
 for(const k of Object.keys(Copy.scenes))assert.ok(keys.has(k),'unknown scene '+k);
 assert.deepEqual([...seen].sort(),Object.keys(counts).sort());
});

test('the resolved mechanic, not the base template or scene ID, selects hints',()=>{
 for(const [key,family] of [
  ['8:phoenix','digit-deduction'],['17:lock',undefined],['18:code',undefined],
  ['8:wand','open-choice'],['12:crew','open-choice'],['3:friend',undefined],
  ['45:syrup-barrels','jug-measure'],['3:gold','truth-check'],['16:signal','truth-check'],
  ['15:keeper',undefined],['7:piano',undefined],['44:spy-investigation','clue-investigation'],
  ['44:spy-final',undefined]
 ]){
  const [id,scene]=key.split(':'),c=C.visibleCampaigns.find(c=>c.id===Number(id)),s=c.scenes.find(s=>s.id===scene);
  const p=playable(c,s,'challenge','family-audit');
  assert.equal(Copy.family(p),family,key);
 }
 assert.strictEqual(Policy.authored('17:lock',{}),Copy.ladders['digital-rotation']);
 assert.match(Copy.ladders['digit-deduction'][3],/0 right spots and 0 right digits/);
 assert.deepEqual(Copy.ladders['open-choice'],["Maybe there's no single right answer? Choose the one that speaks to your soul."]);
});
