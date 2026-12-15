const test=require('node:test'),assert=require('node:assert/strict'),R=require('../../games/legendary-adventurers/reflection-activities'),G=require('../../games/legendary-adventurers/generator'),C=require('../../games/legendary-adventurers/adventure-catalog'),E=require('../../games/legendary-adventurers/engine');
const config={items:['0','2','4','6'],count:4},source=id=>({kind:'source',id}),dest=index=>({kind:'destination',index});
test('bidirectional placement, replacement, movement, swaps, deselection and history share one pure reducer',()=>{
 for(const reverse of [false,true]){
  let s=R.placementState(config),act=a=>s=R.placementAct(config,s,a),pair=(a,b)=>{act(reverse?b:a);act(reverse?a:b);};
  pair(source('0'),dest(0));assert.deepEqual(s.cells,['0','','','']);assert.equal(s.history.length,1);assert.equal(s.selection,null);
  pair(source('2'),dest(0));assert.deepEqual(s.cells,['2','','','']);assert.equal(s.history.length,2);
  pair(dest(0),dest(1));assert.deepEqual(s.cells,['','2','','']);
  pair(source('4'),dest(0));pair(dest(0),dest(1));assert.deepEqual(s.cells,['2','4','','']);
  act(dest(0));const hist=s.history.length;act(dest(0));assert.equal(s.selection,null);assert.equal(s.history.length,hist);
  act(source('0'));act(source('6'));assert.equal(s.selection.id,'6');assert.equal(s.history.length,hist);act(source('6'));assert.equal(s.selection,null);
  act(dest(2));act(dest(3));assert.equal(s.selection.index,3);assert.equal(s.history.length,hist);
  act(dest(0));act({kind:'erase'});assert.equal(s.cells[0],'');act({kind:'undo'});assert.equal(s.cells[0],'2');assert.equal(s.selection,null);
  const before=structuredClone(s);act(source('2'));assert.deepEqual(s,before);act({kind:'reset'});assert.deepEqual(s,R.placementState(config));
 }
});
test('fixed occupants cannot be selected, moved, replaced or erased; no-op actions do not add history',()=>{const c={items:['cat','owl','frog'],count:3,fixed:{0:'cat'}};let s=R.placementState(c);for(const a of [dest(0),source('cat'),{kind:'erase'}]){assert.deepEqual(R.placementAct(c,s,a),s);}s=R.placementAct(c,s,source('owl'));assert.deepEqual(R.placementAct(c,s,dest(0)),s);s=R.placementAct(c,s,dest(1));assert.deepEqual(s.cells,['cat','owl','']);assert.deepEqual(R.placementAct(c,s,{kind:'reset'}).cells,['cat','','']);});
test('sequence entry respects unique/repeat modes and capacity without touching its input',()=>{for(const repeated of [false,true]){const old=['up'],next=R.sequenceAppend(old,'up',['up','down'],2,repeated);assert.deepEqual(next,repeated?['up','up']:['up']);assert.deepEqual(old,['up']);assert.deepEqual(R.sequenceAppend(['up','down'],'down',['up','down'],2,repeated),['up','down']);assert.deepEqual(R.sequenceAppend(old,'unknown',['up','down'],2,repeated),old);}});
test('exactly the sixteen approved scenes opt into the shared interactions in both modes and seeded variants',()=>{
 const expected=new Set(['12:code','27:carnival-parade-followup-1','5:rescue','22:correct-deliveries','6:wheel','43:party','27:carnival-parade','38:dragon-bedrooms','44:spy-entrance','20:ghost-mirror-followup-2','24:palace-safety-order','5:rainbow','43:rainbow','6:diary','44:spy-sounds','27:carnival-parade-followup-2']);
 const actual=new Set();for(const c of C.visibleCampaigns)for(const s of c.scenes)for(const mode of ['explorer','challenge'])for(const seed of ['shared-a','shared-b']){const p=G.puzzle(s,{seed,sceneId:s.id,mode,adventure:c});if(!p.interaction)continue;actual.add(c.id+':'+s.id);assert(/^(Match each|Tap the|Tap Up)/.test(p.interaction.instruction));if(p.type==='sequence')assert(E.validate(p,p.answer.join(' ')));if(p.type==='code')assert(E.validate(p,p.answer));if(p.type==='small-assignment')assert(R.validate(p,p.answer));}
 assert.deepEqual([...actual].sort(),[...expected].sort());assert.equal(C.visibleCampaigns.length,30);assert.equal(C.visibleCampaigns.reduce((n,c)=>n+c.scenes.length,0),177);
});
