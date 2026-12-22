const test=require('node:test'),assert=require('node:assert/strict'),C=require('../../games/legendary-adventurers/adventure-catalog.js'),W=require('../../games/legendary-adventurers/catalog-worlds.js');
const expected=[[1,19,24,5,43],[45,31,11,22,15,46,34,42,40],[9,10,33,12,16,39,18],[44,20,27,3,6,7,38,17,8]];
test('worlds use explicitly curated order without mutating catalog',()=>{
 const before=C.visibleCampaigns.map(c=>c.id),worlds=W.group(C.visibleCampaigns);
 assert.deepEqual(worlds.map(w=>w.id),['wonder','whimsy','starwave','moonshadow']);
 assert.deepEqual(worlds.map(w=>w.adventures.map(c=>c.id)),expected);
 assert.deepEqual(worlds.flatMap(w=>w.adventures.map(c=>c.id)).sort((a,b)=>a-b),[...before].sort((a,b)=>a-b));
 for(const w of worlds)assert.deepEqual(w.adventures.map(c=>c.id),w.ids);
 assert.deepEqual(C.visibleCampaigns.map(c=>c.id),before);
 const rerated=C.visibleCampaigns.map(c=>({...c,rating:'Legendary'}));assert.deepEqual(W.group(rerated).map(w=>w.adventures.map(c=>c.id)),expected);
 assert.deepEqual(W.group([...C.visibleCampaigns].reverse()).map(w=>w.adventures.map(c=>c.id)),expected);
});
test('future unassigned adventures remain visible',()=>{const extra={id:999,rating:'Explorer'};assert.deepEqual(W.group([...C.visibleCampaigns,extra]).at(-1).adventures,[extra]);});

test('next adventure uses displayed order, skips completed cards, crosses worlds and wraps',()=>{
 const campaigns=C.visibleCampaigns,ordered=W.group(campaigns).flatMap(w=>w.adventures),ids=ordered.map(c=>c.id);
 assert.deepEqual(ids,expected.flat());
 for(let i=0;i<ids.length;i++)assert.equal(W.next(campaigns,ids[i],id=>id===ids[i]).id,ids[(i+1)%ids.length]);
 const done=new Set(ids.slice(0,8));assert.equal(W.next(campaigns,ids[0],id=>done.has(id)).id,ids[8]);
 assert.equal(W.next(campaigns,ids.at(-1),id=>id!==ids[0]).id,ids[0]);
 assert.equal(W.next(campaigns,ids[0],()=>true),null);
 const extra={id:999,rating:'Explorer'};assert.equal(W.next([...campaigns,extra],ids.at(-1),id=>id!==999).id,999);
});

test('personal adventures appear for their owner or a registered admin and are last in the chooser',()=>{
 const mine={id:901,ownerUid:'test-owner'},other={id:902,ownerUid:'other-owner'};
 const definitions=[...C.visibleCampaigns,mine,other],visible=C.forOwner('test-owner',definitions);
 assert.deepEqual(C.forOwner(null,definitions),C.visibleCampaigns);
 assert.equal(visible.includes(other),false);
 assert.deepEqual(C.forOwner('test-owner',definitions,true),definitions);
 assert.deepEqual(C.forOwner(null,definitions,true),C.visibleCampaigns);
 assert.deepEqual(W.group(visible).at(-1).adventures,[mine]);
 assert.equal(W.next(visible,8,id=>id!==mine.id),mine);
 assert.equal(W.imaginaryStatus(visible,id=>id===mine.id).completed,0);
});
