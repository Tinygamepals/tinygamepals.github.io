const test=require('node:test'),assert=require('node:assert/strict'),{fixture}=require('./bonus-dom-support.cjs'),C=require('../../games/legendary-adventurers/adventure-catalog.js'),E=require('../../games/legendary-adventurers/bonus-engine.js');
test('each painting renderer owns one adjacent palette without modifying its board',()=>{
 for(const id of ['rune-floor','ghost-mirror','color-cauldron','tower-network','kingdom-split','creature-gates','rune-security']){
  const c=C.byRoom(id),a=fixture({hash:'#adventure-'+c.id}),box=a.$('bonusWidget'),palettes=box.querySelectorAll('.bonus-palette');assert.equal(palettes.length,1,id);
  const grouped=['rune-floor','ghost-mirror','color-cauldron','tower-network','kingdom-split'].includes(id);assert.equal(palettes[0].parent.className,grouped?'bonus-placement':'');
  const p=C.rooms.find(p=>p.id===id),before=JSON.stringify(a.window.ReasoningAdventures.snapshot().entries[id]);const second=palettes[0].children[1];second.click();assert.equal(JSON.stringify(a.window.ReasoningAdventures.snapshot().entries[id]),before,id);assert.equal(a.$('bonusWidget').querySelectorAll('.bonus-tool').filter(b=>b.getAttribute('aria-pressed')==='true').length,1);
  assert.deepEqual(a.window.ReasoningAdventures.snapshot().entries[id].state,E.initial(p));
 }
});
test('cauldron reference and rules precede the prediction tools; instructions do not apply spells',()=>{
 const a=fixture({hash:'#adventure-28'}),box=a.$('bonusWidget');assert.equal(a.$('bonusInstruction').textContent,'Predict what the runes will look like after all three spells.');assert.deepEqual(box.querySelectorAll('h3').map(h=>h.textContent),['Before the spells','The three spells','Your prediction']);
 const group=box.querySelectorAll('.bonus-placement')[0];assert.equal(group.children[0].textContent,'Choose a rune below, then tap a square to place it.');assert.equal(group.children[1].className,'bonus-palette');assert.equal(group.children[2].className,'bonus-scroll');assert.deepEqual(a.window.ReasoningAdventures.snapshot().entries['color-cauldron'].state.row,C.rooms.find(p=>p.id==='color-cauldron').data.initial);
});
