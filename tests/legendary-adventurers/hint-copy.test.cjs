const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../../games/legendary-adventurers/adventure-catalog.js');
const Copy=require('../../games/legendary-adventurers/hint-copy.js');
globalThis.HintCopy=Copy;
const Policy=require('../../games/legendary-adventurers/hint-policy.js');

test('every visible scene has authored hints (0-3 each, 4 for exact/misplaced deduction) and nothing points at a missing scene',()=>{
 const keys=new Set();
 for(const c of C.visibleCampaigns)for(const s of c.scenes){const k=c.id+':'+s.id;keys.add(k);assert.ok(k in Copy.scenes,'missing '+k);}
 for(const k of Object.keys(Copy.scenes))assert.ok(keys.has(k),'unknown scene '+k);
 for(const k of keys){
  const v=Copy.scenes[k];const lists=Array.isArray(v)||typeof v==='string'?[Policy.authored(k,{})]:Object.keys(v).map(x=>Policy.authored(k,x.includes('-')?{twoStepMath:{kind:x}}:{operands:x.split(',').map(Number)}));
  for(const h of lists){assert.ok(Array.isArray(h)&&h.length<= (['digit-deduction','word-clues'].includes(v)?4:3),k);assert.ok(h.every(t=>t.trim()),k);}
 }
});

// Reviewed family copy stays shared, including the fourth deduction hint and single open-choice hint.
test('reviewed puzzle families share the approved hint ladders',()=>{
 const families={
   "digit-deduction": [
     "8:phoenix",
     "17:lock"
   ],
   "open-choice": [
     "8:wand",
     "20:ghost-mirror-followup-3",
     "12:crew"
   ],
   "equal-sum": [
     "8:square",
     "18:square"
   ],
   "jug-measure": [
     "8:jug",
     "43:goblin-market-followup-1",
     "38:dragon-bath-jugs"
   ],
   "pipe-connect": [
     "45:syrup-pipes",
     "22:robot-rescue-followup-1",
     "33:tower-network-followup-1",
     "6:coaster",
     "8:circuit"
   ],
   "truth-check": [
     "8:owls",
     "16:signal",
     "3:gold",
     "6:key"
   ],
   "gesture": [
     "5:silent-cookie",
     "3:unity",
     "6:performance",
     "7:charades",
     "8:silent"
   ],
   "clue-investigation": [
     "8:wizard",
     "20:party-crasher-clues",
     "27:time-mystery",
     "22:delivery-clues",
     "22:sticky-mystery",
     "12:island-escape-clues",
     "45:syrup-investigation"
   ],
   "linked-lights": [
     "8:thirteenth",
     "15:festival",
     "38:dragon-trade-followup-2"
   ],
   "word-clues": [
     "43:memory",
     "17:key"
   ]
 };
 const counts={"digit-deduction":4,"open-choice":1,"equal-sum":3,"jug-measure":3,"pipe-connect":2,"truth-check":2,"gesture":2,"clue-investigation":2,"linked-lights":3,"word-clues":4};
 for(const [family,keys] of Object.entries(families)) {
  assert.equal(Copy.ladders[family].length,counts[family]);
  for(const k of keys)assert.strictEqual(Policy.authored(k,{}),Copy.ladders[family],k);
 }
 // Position-only clues, pour-only barrels, mixed light targets, and audio clues have different rules.
 for(const k of ['18:code','45:syrup-barrels','15:keeper','44:spy-investigation'])assert.ok(Array.isArray(Copy.scenes[k])||Copy.scenes[k]==='listen-evidence',k);
 assert.match(Copy.ladders['digit-deduction'][3],/0 right spots and 0 right digits/);
});
