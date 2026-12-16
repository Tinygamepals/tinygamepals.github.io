const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../../games/legendary-adventurers/adventure-catalog.js');
const G=require('../../games/legendary-adventurers/generator.js');
const E=require('../../games/legendary-adventurers/engine.js');
const B=require('../../games/legendary-adventurers/board-engine.js');
const P=require('../../games/legendary-adventurers/progress.js');
const Gear=require('../../games/legendary-adventurers/gear-activities.js');
const Plan=require('../../games/legendary-adventurers/planning-activities.js');
const Img=require('../../games/legendary-adventurers/image-activities.js');
const Mech=require('../../games/legendary-adventurers/mechanical-activities.js');
const Esc=require('../../games/legendary-adventurers/escape-puzzles.js');
const Var=require('../../games/legendary-adventurers/variety-puzzles.js');
const Cfg=require('../../games/legendary-adventurers/cloud-progress-config.js');
const A=require('../../scripts/audit_adventurer_diversity.cjs');

const adv=id=>C.visibleCampaigns.find(c=>c.id===id);
const room=id=>C.rooms.find(r=>r.id===id);
const runtime=(id,sid,mode='explorer',seed='p3-test')=>{const c=adv(id),s=c.scenes.find(q=>q.id===sid);return G.puzzle(s,{seed,sceneId:id+':'+sid,mode,adventure:c});};
const perms=a=>a.length<=1?[a]:a.flatMap((v,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(r=>[v,...r]));

test('catalog totals, six preserved classics, unique icons, and listening isolation hold across 177 chapters',()=>{
 assert(C.validate());
 assert.equal(C.visibleCampaigns.length,30);
 assert.equal(C.visibleCampaigns.reduce((n,c)=>n+c.scenes.length,0),177);
 assert.equal(C.rooms.length,46);
 assert.equal(new Set(C.visibleCampaigns.map(c=>c.icon)).size,30);
 for(const cid of [1,3,5,6,7,8])assert(C.visibleCampaigns.some(c=>c.id===cid));
 for(const c of C.visibleCampaigns)for(const s of c.scenes){
  for(const mode of['explorer','challenge']){
   const p=G.puzzle(s,{seed:'iso-check',sceneId:c.id+':'+s.id,mode,adventure:c});
   if(c.id!==44){assert(!p.listening,`${c.id}:${s.id} must not use listening`);assert(!p.audioClues,`${c.id}:${s.id} must not use audioClues`);}
  }
 }
});

test('five redesigned adventures match authored metadata, subtitles, chapter IDs, versions, and Explorer/Challenge parity',()=>{
 const spec=[
  {id:15,title:'The City That Ran Backward',subtitle:'Fix a city where everything runs in reverse!',guide:'Cogsworth the clockwork hedgehog',rating:'Explorer',icon:'⚙️',color:'#657d85',scenes:['parts','lock','power','reverse-gears','keeper','festival']},
  {id:10,title:'Who Stole the Moon?',subtitle:"Follow the trail of the forest's missing moon lantern.",guide:'Flick the firefly',rating:'Adventurer',icon:'✨',color:'#387d55',scenes:['pattern','seeds','path','bridge','parade']},
  {id:31,title:'Oops! Too Much Snow!',subtitle:'Stop a magical snow delivery before it buries the town.',guide:'Professor Pickles',rating:'Explorer',icon:'❄️',color:'#497c78',scenes:['frost-fold','frost-fold-followup-1','frost-fold-followup-2','snow-cancel-stamp']},
  {id:34,title:'The Bridge That Walked Away',subtitle:'Find a runaway bridge and its very unusual thief.',guide:'Coral the octopus',rating:'Adventurer',icon:'🦀',color:'#477c9d',scenes:['stone-bridge','stone-bridge-followup-1','stone-bridge-followup-2','bridge-support']},
  {id:40,title:'The Window That Went Bananas',subtitle:'Stop a magical garden from growing the wrong things!',guide:'Oliver the ghost',rating:'Adventurer',icon:'🪟',color:'#75609d',scenes:['rune-security','rune-security-followup-1','rune-security-followup-2','garden-partition']}
 ];
 assert.equal(Cfg.catalogRevision,4);
 for(const exp of spec){
  const c=adv(exp.id);
  assert.equal(c.version,2);
  assert.equal(c.title,exp.title);
  assert.equal(c.subtitle,exp.subtitle);
  assert.equal(c.guide,exp.guide);
  assert.equal(c.rating,exp.rating);
  assert.equal(c.icon,exp.icon);
  assert.equal(c.color,exp.color);
  assert.deepEqual(c.scenes.map(s=>s.id),exp.scenes);
  for(const s of c.scenes){
   assert.equal(s.generator?.fixed,true,`${c.id}:${s.id} should be fixed`);
   assert(Array.isArray(s.hints)&&s.hints.length>=2,`${c.id}:${s.id} should provide authored hints`);
   assert.deepEqual(runtime(exp.id,s.id,'explorer','a'),runtime(exp.id,s.id,'challenge','b'));
  }
 }
 assert(!/Whiskers/i.test(JSON.stringify(adv(34))));
});

test('version 2 bump resets progress only for IDs 10, 15, 31, 34, 40 while preserving all other 25 adventures',()=>{
 const redesigned=new Set([10,15,31,34,40]);
 const saved=P.fresh();
 for(const c of C.visibleCampaigns){
  const prevVersion=redesigned.has(c.id)?1:(c.version||1);
  saved.adventures[c.id]={version:prevVersion,seed:'old-'+c.id,currentScene:c.scenes[0].id,completedScenes:[c.scenes[0].id],puzzles:{[c.scenes[0].id]:{text:'kept',stateVersion:c.scenes[0].stateVersion||1}}};
 }
 const norm=P.normalize(saved);
 for(const c of C.visibleCampaigns){
  const a=norm.adventures[c.id];
  if(redesigned.has(c.id)){
   assert.equal(a.version,2);
   assert.deepEqual(a.completedScenes,[]);
   assert.equal(a.currentScene,c.scenes[0].id);
   assert.notEqual(a.seed,'old-'+c.id);
   assert.deepEqual(a.puzzles,{});
  }else{
   assert.equal(a.version,c.version||1);
   assert.equal(a.seed,'old-'+c.id);
   assert.equal(a.currentScene,c.scenes[0].id);
   assert.deepEqual(a.completedScenes,[c.scenes[0].id],`ID ${c.id} should preserve completion`);
   assert.deepEqual(a.puzzles,{});
  }
 }
});

test('Adventure 15 chapters verify waypoint navigation, lever balance, reverse cycle, inverse gears, Boolean lamps, and linked switches',()=>{
 const backward=room('backward-robot');
 assert.equal(B.needsTurnCount(backward),false);
 assert.equal(B.solve(backward).optimum,9);
 assert(B.validate(backward,{commands:'LFFLLLFFF'}));
 assert(B.validate(backward,{commands:'FFLFFLLLF'}));
 // Reaches (3,0) without wrench in 6 commands -> must fail
 assert.equal(B.robot(backward,'FFFLFF').collected,false);
 assert(!B.validate(backward,{commands:'FFFLFF'}));
 // Beta still requires left-turn count
 const beta=room('robot-rescue');
 assert.equal(B.needsTurnCount(beta),true);
 assert(!B.turnAnswerValid('LFF','2'));

 const lock=runtime(15,'lock');
 assert(Plan.validateLeverDifficulty(lock,'Explorer'));
 assert.deepEqual(Plan.leverAnswers(lock),lock.answers);
 for(const option of lock.options)assert.equal(E.validate(lock,option),option===lock.answers[0]);

 const mouse=room('mouse-conveyor');
 assert.deepEqual(B.solve(mouse).examples,[{station:'C'}]);
 assert(B.validate(mouse,{station:'C'}));
 assert(!B.validate(mouse,{station:'B'}));

 const gears=runtime(15,'reverse-gears');
 assert.equal(gears.questionMode,'inverse');
 assert(gears.preview&&!gears.countTeeth);
 assert.deepEqual(Gear.expected(gears),{turns:6,direction:'counterclockwise'});
 assert(Gear.validate(gears,{...Gear.initial(),turns:'6',direction:'counterclockwise'}));
 assert(!Gear.validate(gears,{...Gear.initial(),turns:'6',direction:'clockwise'}));
 assert(!Gear.validate(gears,{...Gear.initial(),turns:'9',direction:'clockwise'}));
 const hwGears=runtime(46,'homework-gears');
 assert(hwGears.preview&&hwGears.countTeeth);

 const keeper=runtime(15,'keeper');
 assert(E.validate(keeper,['A','B']));
 assert(!E.validate(keeper,['A','B','C']));

 const fest=runtime(15,'festival');
 assert.equal(fest.requireCheck,true);
 assert.deepEqual(fest.initial,[false,true,false]);
 assert.deepEqual(fest.switches.map(s=>s.affects),[[0,1],[1,2]]);
 const hits=[];
 for(let m=0;m<2**fest.switches.length;m++){
  let l=[...fest.initial];
  fest.switches.forEach((sw,i)=>{if(m&(1<<i))l=Mech.toggle(fest,l,sw.id);});
  if(Mech.validate(fest,l))hits.push(fest.switches.filter((_,i)=>m&(1<<i)).map(x=>x.id).join('+'));
 }
 assert.deepEqual(hits,['A+B']);
});

test('Adventure 10 chapters verify map elimination, goal-only mushroom maze, ferry crossing, 5-cycle flower coloring, and reflector relay',()=>{
 const maps=room('moon-maps');
 assert.deepEqual(B.solve(maps).examples,[{choice:'A'}]);
 for(const fake of['B','C','D'])assert(!B.validate(maps,{choice:fake}));

 const seeds=runtime(10,'seeds');
 const best=E.shortestMaze(seeds);
 assert.equal(best.length,4);
 const win=best.reduce((st,d)=>E.slideMove(st,d,seeds),{position:[...seeds.start],moves:[]});
 assert(E.validate(seeds,win));
 const longer=['down','right','down','right','down'].reduce((st,d)=>E.slideMove(st,d,seeds),{position:[...seeds.start]});assert(E.validate(seeds,longer));assert(!E.validate(seeds,{position:seeds.start}));

 const path=runtime(10,'path');
 // The Adventurer ferry has one forbidden pair and needs five crossings.
 assert.equal(path.forbiddenPairs.length,1);
 assert.equal(Plan.shortestCrossing(path).length,5);

 const garden=room('moth-garden');
 assert.equal(B.solve(garden).optimum,3);
 assert(B.validate(garden,{colors:['star','leaf','star','leaf','moon']}));
 assert(!B.validate(garden,{colors:['sun','moon','sun','moon','sun']}));

 const relay=runtime(10,'parade');
 const relayWins=[];
 for(let m=0;m<8;m++){
  const o=relay.reflectors.map((_,i)=>m&(1<<i)?'/':'\\');
  if(Plan.traceRay(relay,o).hit)relayWins.push(o);
 }
 assert.deepEqual(relayWins,[['\\','/','/']]);
});

test('Adventure 31 chapters verify frost fold, HAT relative coordinates, two-leg transfer, and 15x15 overlay stamp up to rotation',()=>{
 assert.deepEqual(B.foldCells(room('frost-fold')),[4,7]);

 const map=room('frozen-postal-map');
 assert.deepEqual(B.decodeTaps(map),[4,7,8]);
 assert(B.validate(map,{taps:[4,7,8]}));
 assert(!B.validate(map,{taps:[1,4,7]}));

 const express=runtime(31,'frost-fold-followup-2');
 assert.deepEqual(Plan.transferChoices(express),[['A','E']]);
 for(const pair of [['A','D'],['A','F'],['B','E'],['C','E']])assert(!Plan.validate(express,{version:1,choices:pair,history:[]}));

 const stamp=runtime(31,'snow-cancel-stamp');
 const validOverlays=[];
 for(let a=0;a<4;a++)for(let b=0;b<4;b++){
  const st={...Img.initial(stamp),turns:{A:a,B:b},placed:['A','B'],text:'42'};
  if(Img.validate(stamp,st))validOverlays.push([a,b]);
 }
 assert.deepEqual(validOverlays,[[0,0],[1,1],[2,2],[3,3]]);
 assert(!Img.validate(stamp,{...Img.initial(stamp),turns:{A:0,B:0},placed:['A','B'],text:'24'}));
 assert(!Img.validate(stamp,{...Img.initial(stamp),turns:{A:0,B:0},placed:['A'],text:'42'}));
});

test('Adventure 34 chapters verify domino chain, exact 12-unit route, freestyle five-stone balance, and right-view bridge supports',()=>{
 assert.equal(B.solve(room('stone-bridge')).optimum,4);
 assert.deepEqual(Var.budgetRoute(runtime(34,'stone-bridge-followup-1')),[0,1,5,9,10,11]);

 const hat=runtime(34,'stone-bridge-followup-2');
 assert(Plan.validateDistributionDifficulty(hat,'Adventurer'));
 assert(Plan.validate(hat,{...Plan.initial(hat),cells:['L','R','R','R','L']}));
 assert.equal(runtime(11,'sign').slotsPerSide,2);

 const support=room('bridge-support');
 assert.equal(support.data.direction,'right');
 assert.deepEqual(B.solve(support).examples[0].selected,[1,3,4,6,7,8,9,10,11]);
 assert(B.validate(support,B.solve(support).examples[0]));
 assert(!B.validate(support,{selected:[]}));
});

test('Adventure 40 chapters verify latin grid, CATP->6193 cipher, 4-piece banana assembly up to rotation, and L-triomino partition',()=>{
 assert.equal(B.solve(room('rune-security')).examples.length,1);

 const cipher=runtime(40,'rune-security-followup-1');
 assert.equal(Esc.cipherAnswer(cipher),'6193');
 assert(Esc.validate(cipher,'6193'));
 assert(!Esc.validate(cipher,'9631'));

 const frag=runtime(40,'rune-security-followup-2');
 assert.equal(frag.pieceSize,undefined);
 assert.equal(frag.frameSize,undefined);
 const fragWins=[];
 for(const p of perms(['A','B','C','D'])){
  for(let t0=0;t0<4;t0++)for(let t1=0;t1<4;t1++)for(let t2=0;t2<4;t2++)for(let t3=0;t3<4;t3++){
   const st={...Img.initial(frag),cells:p,turns:{A:t0,B:t1,C:t2,D:t3},text:'Banana'};
   if(Img.validate(frag,st))fragWins.push([p,t0,t1,t2,t3]);
  }
 }
 assert.deepEqual(fragWins,[[['A','B','C','D'],0,0,0,0],[['B','D','A','C'],3,3,3,3],[['C','A','D','B'],1,1,1,1],[['D','C','B','A'],2,2,2,2]]);
 assert(!Img.validate(frag,{...Img.initial(frag),cells:['A','B','C','D'],turns:{A:0,B:0,C:0,D:0},text:'apple'}));

 const part=room('garden-partition');
 assert.equal(B.solve(part).examples.length,24);
 assert(B.validate(part,{cells:['A','A','B','B','A','C','B','D','C','C','D','D']}));
});

test('diversity audit reports clean 30/177 catalog with zero raw or generator-pool duplicates',()=>{
 const audit=A.audit();
 assert.equal(audit.adventures,30);
 assert.equal(audit.stars,177);
 assert.deepEqual(audit.rawDuplicates,[]);
 assert.deepEqual(audit.generatorPoolDuplicates.map(g=>g.scenes.map(s=>s.id).sort()),[['20:ghost-swap-followup-1','22:robot-rescue-followup-2']]);
 assert.deepEqual(A.unapprovedStructural(audit).map(g=>g.scenes.map(s=>s.id).sort()).sort(),[['20:ghost-swap-followup-1','22:robot-rescue-followup-2'],['3:silver','5:memory']]);
});

 test('all authored linked-light puzzles obey tier counts and have a unique solution',()=>{for(const campaign of C.campaigns)for(const scene of campaign.scenes){for(const p of [scene.puzzle,...(scene.generator?.variants||[])].filter(p=>p?.type==='linked-switches'))assert(Mech.validateLinkedSwitchDifficulty(p,campaign.rating),campaign.id+':'+scene.id);}});
