const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../../games/legendary-adventurers/adventure-catalog.js');
const Copy=require('../../games/legendary-adventurers/hint-copy.js');
globalThis.HintCopy=Copy;
const Policy=require('../../games/legendary-adventurers/hint-policy.js');

test('every visible scene has authored hints (0-3 each) and nothing points at a missing scene',()=>{
 const keys=new Set();
 for(const c of C.visibleCampaigns)for(const s of c.scenes){const k=c.id+':'+s.id;keys.add(k);assert.ok(k in Copy.scenes,'missing '+k);}
 for(const k of Object.keys(Copy.scenes))assert.ok(keys.has(k),'unknown scene '+k);
 for(const k of keys){
  const v=Copy.scenes[k];const lists=Array.isArray(v)||typeof v==='string'?[Policy.authored(k,{})]:Object.keys(v).map(x=>Policy.authored(k,x.includes('-')?{twoStepMath:{kind:x}}:{operands:x.split(',').map(Number)}));
  for(const h of lists){assert.ok(Array.isArray(h)&&h.length<=3,k);assert.ok(h.every(t=>t.trim()),k);}
 }
});
