const test=require('node:test'),assert=require('node:assert/strict'),C=require('../../games/legendary-adventurers/adventure-catalog.js'),W=require('../../games/legendary-adventurers/catalog-worlds.js');
test('worlds cover each visible adventure once, sorted by difficulty without mutating the catalog',()=>{const before=C.visibleCampaigns.map(c=>c.id),worlds=W.group(C.visibleCampaigns);assert.deepEqual(worlds.map(w=>w.id),['whimsy','wonder','starwave','moonshadow']);assert.deepEqual(worlds.map(w=>w.adventures.length),[7,8,7,8]);assert.deepEqual(worlds.flatMap(w=>w.adventures.map(c=>c.id)).sort((a,b)=>a-b),[...before].sort((a,b)=>a-b));const tiers=['Explorer','Adventurer','Expert','Legendary'];for(const w of worlds){const ranks=w.adventures.map(c=>tiers.indexOf(c.rating.split(' ')[0]));assert.deepEqual(ranks,[...ranks].sort((a,b)=>a-b));for(const tier of tiers)assert.deepEqual(w.adventures.filter(c=>c.rating.split(' ')[0]===tier).map(c=>c.id),C.visibleCampaigns.filter(c=>w.ids.includes(c.id)&&c.rating.split(' ')[0]===tier).map(c=>c.id));}assert.deepEqual(C.visibleCampaigns.map(c=>c.id),before);});
test('future unassigned adventures remain visible',()=>{const extra={id:999,rating:'Explorer'};assert.deepEqual(W.group([...C.visibleCampaigns,extra]).at(-1).adventures,[extra]);});

test('next adventure uses displayed order, skips completed cards, crosses worlds and wraps',()=>{
 const campaigns=C.visibleCampaigns,ordered=W.group(campaigns).flatMap(w=>w.adventures),ids=ordered.map(c=>c.id);
 for(let i=0;i<ids.length;i++)assert.equal(W.next(campaigns,ids[i],id=>id===ids[i]).id,ids[(i+1)%ids.length]);
 const done=new Set(ids.slice(0,8));assert.equal(W.next(campaigns,ids[0],id=>done.has(id)).id,ids[8]);
 assert.equal(W.next(campaigns,ids.at(-1),id=>id!==ids[0]).id,ids[0]);
 assert.equal(W.next(campaigns,ids[0],()=>true),null);
 const extra={id:999,rating:'Explorer'};assert.equal(W.next([...campaigns,extra],ids.at(-1),id=>id!==999).id,999);
});
