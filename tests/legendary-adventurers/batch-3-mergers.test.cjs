const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../../games/legendary-adventurers/adventure-catalog.js');
const G=require('../../games/legendary-adventurers/generator.js');
const E=require('../../games/legendary-adventurers/engine.js');
const B=require('../../games/legendary-adventurers/board-engine.js');
const BP=require('../../games/legendary-adventurers/board-puzzles.js');
const I=require('../../games/legendary-adventurers/inspection-activities.js');
const H=require('../../games/legendary-adventurers/hint-policy.js');
const P=require('../../games/legendary-adventurers/progress.js');

const byId=id=>C.campaigns.find(c=>c.id===id);
const permutations=a=>a.length?a.flatMap((v,i)=>permutations(a.filter((_,j)=>j!==i)).map(row=>[v,...row])):[[]];

function gen(id,sceneId,seed='batch3-seed',mode='explorer'){
 const c=byId(id),s=c.scenes.find(x=>x.id===sceneId);
 assert(c,`missing adventure ${id}`);
 assert(s,`missing scene ${id}:${sceneId}`);
 return{c,s,p:G.puzzle(s,{seed,sceneId:s.id,adventure:c,mode})};
}

test('catalog totals, merged hosts, donor removal and Gingerbread isolation match Batch 3',()=>{
 assert(C.validate());
 assert.equal(C.campaigns.length,30);
 assert.equal(C.campaigns.reduce((n,c)=>n+c.scenes.length,0),169);
 assert.equal(new Set(C.campaigns.map(c=>c.id)).size,30);
 assert(!byId(30),'donor ID 30 must be removed');
 assert(!byId(32),'donor ID 32 must be removed');

 const timeTown=byId(27),ghostParty=byId(20),gingerbread=byId(43);
 assert.equal(timeTown.title,'The Town Where Time Went Crazy');
 assert.equal(timeTown.subtitle,'Why is everyone eating breakfast at bedtime?');
 assert.equal(timeTown.icon,'🕰️');
 assert.equal(timeTown.rating,'Adventurer');
 assert.equal(timeTown.version,2);
 assert.equal(timeTown.storySequence,true);
 assert.deepEqual(timeTown.scenes.map(s=>s.id),[
  'time-mystery',
  'clock-portal',
  'carnival-parade',
  'carnival-parade-followup-1',
  'carnival-parade-followup-2',
  'clock-password'
 ]);

 assert.equal(ghostParty.title,'The Ghost Who Crashed the Party');
 assert.equal(ghostParty.icon,'👻');
 assert.equal(ghostParty.rating,'Adventurer');
 assert.equal(ghostParty.version,2);
 assert.equal(ghostParty.storySequence,true);
 assert.deepEqual(ghostParty.scenes.map(s=>s.id),[
  'ghost-mirror',
  'ghost-mirror-followup-1',
  'ghost-mirror-followup-2',
  'ghost-mirror-followup-3',
  'party-crasher-clues',
  'ghost-swap',
  'ghost-swap-followup-1',
  'ghost-swap-followup-2'
 ]);

 // Gingerbread Army (ID 43) remains intact and isolated
 assert.equal(gingerbread.title,'The Gingerbread Army');
 assert.equal(gingerbread.scenes.length,8);
});

test('versioned resets affect only IDs 27 and 20 and preserve unrelated progress and profiles',()=>{
 const saved=P.fresh();
 saved.profile={name:'Milo Fan',avatar:'🧭'};
 saved.activeAdventure=27;
 saved.adventures['27']={version:1,seed:'old-27',currentScene:'carnival-parade',completedScenes:['carnival-parade'],puzzles:{'carnival-parade':{done:true}}};
 saved.adventures['20']={version:1,seed:'old-20',currentScene:'ghost-mirror-followup-2',completedScenes:['ghost-mirror','ghost-mirror-followup-1'],puzzles:{}};
 saved.adventures['1']={version:2,seed:'keep-1',currentScene:'shelter',completedScenes:['chest'],puzzles:{}};
 saved.adventures['43']={version:1,seed:'keep-43',currentScene:'memory',completedScenes:['candies','gingerbread-trail'],puzzles:{}};
 saved.adventures['30']={version:1,seed:'retired-30',currentScene:'clock-portal',completedScenes:['clock-portal'],puzzles:{}};
 saved.adventures['32']={version:1,seed:'retired-32',currentScene:'ghost-swap',completedScenes:['ghost-swap'],puzzles:{}};

 const normalized=P.normalize(saved);
 assert.deepEqual(normalized.profile,{name:'Milo Fan',avatar:'🧭'});
 assert.equal(normalized.adventures['27'].version,2);
 assert.deepEqual(normalized.adventures['27'].completedScenes,[]);
 assert.equal(normalized.adventures['27'].currentScene,'time-mystery');
 assert.equal(normalized.adventures['20'].version,2);
 assert.deepEqual(normalized.adventures['20'].completedScenes,[]);
 assert.equal(normalized.adventures['20'].currentScene,'ghost-mirror');
 // Unrelated saves preserved verbatim
 assert.deepEqual(normalized.adventures['1'].completedScenes,['chest']);
 assert.deepEqual(normalized.adventures['43'].completedScenes,['candies','gingerbread-trail']);
});

test('ID 27 Time Town — all 6 chapters validate uniquely across seeds and modes',()=>{
 const timeTown=byId(27);
 // Early story must not spoil Milo
 assert(!timeTown.scenes[0].story.toLowerCase().includes('milo'));
 assert(!timeTown.scenes[1].story.toLowerCase().includes('milo'));

 for(const mode of ['explorer','challenge']){
  // Ch 1: time-mystery inspection (7 objects, unique town-clock answer)
  const ch1=gen(27,'time-mystery','tt-1',mode);
  assert.equal(ch1.p.type,'inspection');
  assert.equal(ch1.p.displayMode,'single');
  assert.equal(ch1.p.objects.length,7);
  assert(I.validate(ch1.p,{target:'town-clock'}));
  for(const opt of ch1.p.fields[0].options){
   assert.equal(I.validate(ch1.p,{target:opt.id}),opt.id==='town-clock');
  }
  assert(H.hints(ch1.p).length>=2);

  // Ch 2: clock-portal (07:00 + 90m = 08:30)
  const ch2=gen(27,'clock-portal','tt-2',mode);
  assert.equal(ch2.p.type,'reasoning');
  assert.equal(ch2.p.roomID,'clock-portal');
  const clockDef=BP.find(x=>x.id==='clock-portal');
  const clockSol=B.solve(clockDef).examples[0];
  assert.equal(clockSol.elapsed,90);
  assert(B.validate(clockDef,clockSol));
  assert(!B.validate(clockDef,{elapsed:30}));
  assert(!B.validate(clockDef,{elapsed:120}));
  assert(ch2.s.instruction.includes('7:00')&&ch2.s.instruction.includes('90 minutes'));
  assert(ch2.s.hints.length>=2);

  // Ch 3: carnival-parade (6-animal circular assignment, unique with Cat fixed)
  const ch3=gen(27,'carnival-parade','tt-3',mode);
  assert.equal(ch3.p.type,'small-assignment');
  assert.equal(ch3.p.spaceLayout,'circle');
  const others=['owl','frog','fox','rabbit','bat'];
  const validCircles=permutations(others).filter(perm=>E.validate(ch3.p,['cat',...perm]));
  assert.deepEqual(validCircles,[['owl','frog','fox','rabbit','bat']]);

  // Ch 4: carnival-parade-followup-1 (lineup sequence, unique Frog/Bat/Fox/Owl, no shoe override)
  const ch4=gen(27,'carnival-parade-followup-1','tt-4',mode);
  assert.equal(ch4.p.type,'sequence');
  assert.equal(ch4.p.presentation,'lineup');
  assert(!ch4.p.prompt.toLowerCase().includes('shoe'));
  const validLineups=permutations(['Bat','Owl','Fox','Frog']).filter(perm=>E.validate(ch4.p,perm));
  assert.deepEqual(validLineups,[['Frog','Bat','Fox','Owl']]);

  // Ch 5: carnival-parade-followup-2 (5 parade props backward memory, deterministic variants, no paper-punch)
  const seenSets=new Set();
  for(let i=0;i<30;i++){
   const ch5=gen(27,'carnival-parade-followup-2','tt-mem-'+i,mode);
   assert.equal(ch5.p.type,'memory');
   assert.equal(ch5.p.recallMode,'backward');
   assert.equal(ch5.p.items.length,5);
   assert.equal(new Set(ch5.p.items).size,5);
   assert(!ch5.p.prompt.toLowerCase().includes('paper'));
   assert(E.validate(ch5.p,[...ch5.p.items].reverse()));
   assert(!E.validate(ch5.p,ch5.p.items));
   seenSets.add(ch5.p.items.join(','));
  }
  assert.equal(seenSets.size,5,'all 5 parade-prop memory variants should be reachable');

  // Ch 6: clock-password (7 objects, 3 fields: pancakes, turtle, 12)
  const ch6=gen(27,'clock-password','tt-6',mode);
  assert.equal(ch6.p.type,'inspection');
  assert.equal(ch6.p.displayMode,'single');
  assert.equal(ch6.p.objects.length,7);
  assert.equal(ch6.p.fields.length,3);
  assert(I.validate(ch6.p,{breakfast:'pancakes',pet:'turtle',day:'12'}));
  assert(!I.validate(ch6.p,{breakfast:'pancakes',pet:'turtle',day:'10'}));
  assert(!I.validate(ch6.p,{breakfast:'toast',pet:'turtle',day:'12'}));
  assert(!I.validate(ch6.p,{breakfast:'pancakes',pet:'rabbit',day:'12'}));
  assert(!I.validate(ch6.p,{breakfast:'pancakes',pet:'turtle',day:''}));
  const ch6Hints=H.hints(ch6.p).join(' ').toLowerCase();
  assert(!ch6Hints.includes('pancakes'));
  assert(!ch6Hints.includes('turtle'));
  assert(!ch6Hints.includes('12'));
 }
});

test('ID 20 Ghost Party — all 8 chapters (Act I + Act II) validate uniquely across seeds and modes',()=>{
 for(const mode of ['explorer','challenge']){
  // Ch 1: ghost-mirror
  const ch1=gen(20,'ghost-mirror','gp-1',mode);
  assert.equal(ch1.p.type,'reasoning');
  assert.equal(ch1.p.roomID,'ghost-mirror');
  const mirrorDef=BP.find(x=>x.id==='ghost-mirror');
  const mirrorSol=B.solve(mirrorDef).examples[0];
  assert(B.validate(mirrorDef,mirrorSol));

  // Ch 2: ghost-mirror-followup-1 (5x5 maze solvable + legal moves + preserved story)
  for(let i=0;i<8;i++){
   const ch2=gen(20,'ghost-mirror-followup-1','gp-maze-'+i,mode);
   assert.equal(ch2.p.type,'maze');
   assert.equal(ch2.p.width,5);
   assert.equal(ch2.p.height,5);
   assert(ch2.s.story.includes('mailbag'));
   const moves=E.shortestMaze(ch2.p);
   assert(moves&&moves.length>=4,'maze must have a legal path');
   let pos=ch2.p.start;
   for(const dir of moves){
    const next=E.mazeMove(pos,dir,ch2.p);
    assert.notDeepEqual(next,pos,'every move in shortest path must advance');
    pos=next;
   }
   assert(E.validate(ch2.p,pos));
   assert(!E.validate(ch2.p,ch2.p.start));
  }

  // Ch 3: ghost-mirror-followup-2 (lineup delivery, unique Bat/Cat/Owl/Frog)
  const ch3=gen(20,'ghost-mirror-followup-2','gp-3',mode);
  assert.equal(ch3.p.type,'sequence');
  assert.equal(ch3.p.presentation,'lineup');
  assert.equal(ch3.p.pilotDelivery,true);
  const validDelivery=permutations(['Bat','Cat','Owl','Frog']).filter(perm=>E.validate(ch3.p,perm));
  assert.deepEqual(validDelivery,[['Bat','Cat','Owl','Frog']]);

  // Ch 4: ghost-mirror-followup-3 (reflection with 3 original dances + Act II transition)
  const ch4=gen(20,'ghost-mirror-followup-3','gp-4',mode);
  assert.equal(ch4.p.type,'reflection');
  assert.deepEqual(ch4.p.options,['Wiggle like haunted jelly.','Float like a sleepy balloon.','Do a tiny robot shuffle.']);
  for(const dance of ch4.p.options)assert(E.validate(ch4.p,dance));
  assert(ch4.s.after.includes('Nib')&&ch4.s.after.includes('doorbell rings')&&ch4.s.after.includes('chairs start moving'));

  // Ch 5: party-crasher-clues (8 objects, 2 glitter + 2 bell -> unique Wisp, neutral ghost icons)
  const ch5=gen(20,'party-crasher-clues','gp-5',mode);
  assert.equal(ch5.p.type,'inspection');
  assert.equal(ch5.p.displayMode,'single');
  assert.equal(ch5.p.objects.length,8);
  const opts=ch5.p.fields[0].options;
  assert.deepEqual(opts.map(o=>o.id),['wisp','puff','boo']);
  assert(opts.every(o=>o.icon==='👻'),'suspect icons must stay neutral');
  const clueText=ch5.p.objects.map(o=>o.text).join('\n');
  assert(clueText.includes('Wisp wears a purple glitter scarf with a bell'));
  assert(clueText.includes('Puff wears a purple glitter scarf with buttons'));
  assert(clueText.includes('Boo wears a blue scarf with a bell'));
  assert(I.validate(ch5.p,{ghost:'wisp'}));
  assert(!I.validate(ch5.p,{ghost:'puff'}));
  assert(!I.validate(ch5.p,{ghost:'boo'}));

  // Ch 6: ghost-swap (reverse swaps -> Bat, Cat, Owl, Fox)
  const ch6=gen(20,'ghost-swap','gp-6',mode);
  assert.equal(ch6.p.type,'reasoning');
  assert.equal(ch6.p.roomID,'ghost-swap');
  const swapDef=BP.find(x=>x.id==='ghost-swap');
  const swapSol=B.solve(swapDef).examples[0];
  assert.deepEqual(swapSol.order,['Bat','Cat','Owl','Fox']);
  assert(B.validate(swapDef,swapSol));
  assert(!B.validate(swapDef,{order:['Fox','Owl','Cat','Bat']}));
  assert(ch6.s.instruction.includes('original seating order'));
  assert(ch6.s.hints.length>=2);

  // Ch 7: ghost-swap-followup-1 (6 distinct 2-digit numbers 10..49, stable across reload, puppet story preserved)
  const ch7a=gen(20,'ghost-swap-followup-1','gp-7',mode);
  const ch7b=gen(20,'ghost-swap-followup-1','gp-7',mode);
  assert.equal(ch7a.p.type,'memory');
  assert.equal(ch7a.p.items.length,6);
  assert.equal(new Set(ch7a.p.items).size,6);
  assert(ch7a.p.items.every(n=>Number(n)>=10&&Number(n)<=49));
  assert.deepEqual(ch7a.p.items,ch7b.p.items);
  assert(ch7a.s.story.includes('puppet'));
  assert(E.validate(ch7a.p,ch7a.p.items));

  // Ch 8: ghost-swap-followup-2 (single row of 4 clickable compact cards in initial seating order + 6 odd/even variants)
  const seenSwaps=new Set(),seenParity=new Set();
  for(let i=0;i<40;i++){
   const ch8=gen(20,'ghost-swap-followup-2','gp-chair-'+i,mode);
   assert.equal(ch8.p.type,'choice');
   assert.equal(ch8.p.compactChoices,true);
   assert.equal(ch8.p.seatStrip,undefined);
   assert.equal(ch8.p.choiceCards.length,4);
   assert.deepEqual(ch8.p.choiceCards.map(c=>c.value),['Bat','Cat','Owl','Fox']);
   assert(!ch8.p.prompt.toLowerCase().includes('layer'));
   const m=ch8.p.prompt.match(/Swap seats (\d+) and (\d+) (\d+) times\.\s*Who finishes in seat (\d+)\?/);
   assert(m,`unexpected prompt: ${ch8.p.prompt}`);
   const s1=Number(m[1]),s2=Number(m[2]),count=Number(m[3]),ask=Number(m[4]);
   const finalSeats=ch8.p.choiceCards.map(c=>c.value);
   for(let k=0;k<count;k++){const t=finalSeats[s1-1];finalSeats[s1-1]=finalSeats[s2-1];finalSeats[s2-1]=t;}
   const expected=finalSeats[ask-1];
   assert.deepEqual(ch8.p.answers,[expected]);
   assert(E.validate(ch8.p,expected));
   for(const other of ch8.p.options.filter(o=>o!==expected))assert(!E.validate(ch8.p,other));
   seenSwaps.add(`${s1}-${s2}-${count}-${ask}`);
   seenParity.add(count%2);
  }
  assert.equal(seenSwaps.size,6,'all 6 repeated-swap variants should be reachable');
  assert.equal(seenParity.size,2,'variants must include both odd and even swap counts');
 }
});
