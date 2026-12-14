const test=require('node:test'),assert=require('node:assert/strict'),C=require('../../games/legendary-adventurers/adventure-catalog.js'),W=require('../../games/legendary-adventurers/catalog-worlds.js');
const expected=[[31,11,15,22,27,34,40],[1,19,24,5,43,42,45,46],[9,10,33,12,16,39,18],[44,20,3,6,7,8,38,17]];
test('worlds preserve original relative catalog order except the approved opening sequences',()=>{
 const before=C.visibleCampaigns.map(c=>c.id),worlds=W.group(C.visibleCampaigns);
 assert.deepEqual(worlds.map(w=>w.id),['whimsy','wonder','starwave','moonshadow']);
 assert.deepEqual(worlds.map(w=>w.adventures.map(c=>c.id)),expected);
 assert.deepEqual(worlds.flatMap(w=>w.adventures.map(c=>c.id)).sort((a,b)=>a-b),[...before].sort((a,b)=>a-b));
 for(const w of worlds){const featured={whimsy:[31,11,15],moonshadow:[44]}[w.id]||[];assert.deepEqual(w.adventures.slice(0,featured.length).map(c=>c.id),featured);assert.deepEqual(w.adventures.filter(c=>!featured.includes(c.id)).map(c=>c.id),before.filter(id=>w.ids.includes(id)&&!featured.includes(id)));}
 assert.deepEqual(C.visibleCampaigns.map(c=>c.id),before);
 const rerated=C.visibleCampaigns.map(c=>({...c,rating:'Legendary'}));assert.deepEqual(W.group(rerated).map(w=>w.adventures.map(c=>c.id)),expected);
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
