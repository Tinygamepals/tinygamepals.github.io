const test=require('node:test'),assert=require('node:assert/strict'),C=require('../../games/legendary-adventurers/adventure-catalog.js'),G=require('../../games/legendary-adventurers/generator.js'),H=require('../../games/legendary-adventurers/hint-policy.js');
const ordinary=new Set(['mirror-mismatch','mirror-path','mirror-count','mirror-paint','mirror-corners','gear-train','subset-sum','grid-select','reflector-relay','periodic-sync','timetable','crossing','equal-distribution','transparent-overlay','fragment-assembly','fragment-rotate','water-sync','linked-switches','railway-switches','reasoning','inspection','small-assignment','grouped-choice','number','expression','memory','code','sequence','choice','logic','birthday','poses','reflection','physical','performance','equal-sector','grid','jug','rotation','maze','number-memory','escape-hidden-reveal','escape-wheel','escape-punch','escape-balance','escape-digital','escape-cipher','escape-shoes','tile-fit','layer-lift','tower-view','word-detective','date-sort','one-liar','score-path','letter-charades','balance-pose']);
test('all active scenes resolve in both modes, preserve stable identities and have strategy hints',()=>{assert(C.validate());for(const c of C.campaigns)for(const s of c.scenes)for(const mode of ['explorer','challenge']){const p=G.puzzle(s,{seed:'catalog',sceneId:s.id,mode,adventure:c});assert(ordinary.has(p.type),c.id+':'+s.id+':'+p.type);if(p.type==='reasoning')assert(C.rooms.some(r=>r.id===p.roomID));else assert(Array.isArray(H.hints(p)));assert.deepEqual(p,G.puzzle(s,{seed:'catalog',sceneId:s.id,mode,adventure:c}));}});
test('scene IDs and room references are validated without catalog-count assertions',()=>{const c=structuredClone(C.campaigns[0]);assert.throws(()=>C.validate([c,c]));c.scenes.push(structuredClone(c.scenes[0]));assert.throws(()=>C.validate([c]));const d=structuredClone(C.campaigns[0]);d.scenes[0].puzzle={type:'reasoning',roomID:'missing'};assert.throws(()=>C.validate([d]));});

test('Sweet Kingdom preserves its seven approved solutions and new family contracts',()=>{
 const a=C.campaigns.find(c=>c.id===51),E=require('../../games/legendary-adventurers/engine.js'),V=require('../../games/legendary-adventurers/variety-puzzles.js'),X=require('../../games/legendary-adventurers/escape-puzzles.js'),M=require('../../games/legendary-adventurers/mechanical-activities.js');
 assert.equal(a.rating,'Explorer');assert.equal(a.scenes.length,7);assert.equal(a.attribution,'Inspired by an original adventure idea by Shirley 🦒🦒🦒🦒🦒🦒🦒🦒.');
 for(const mode of ['explorer','challenge']){
  const p=a.scenes.map(s=>G.puzzle(s,{seed:'sweet-kingdom',sceneId:s.id,mode,adventure:a}));
  const answers=[p[0].options[1],'CLOUDS',[0,3,6,7,8],'Cherries','Chicken','C',[false,false,false]];
  p.forEach((q,i)=>assert(E.validate(q,answers[i]),q.type));
  assert.equal(X.cipherAnswer(p[1]),'CLOUDS');assert(E.validate(p[1],'clouds'));assert(!E.validate(p[1],'CLOUD'));
  assert(V.validateNumberPathDifficulty(p[2],a.rating));assert.equal(V.pathOptimum(p[2]).score,18);assert.equal(V.magicPathStats(p[2]).optimalCount,1);assert(!E.validate(p[2],[0,1,2,5,8]));
  assert.equal(V.cubeNetAnswer(p[3]),'Cherries');assert(!E.validate(p[3],'Grapes'));assert.throws(()=>V.validateCubeNet({...p[3],answers:['Grapes']}));
  assert(M.validateLinkedSwitchDifficulty(p[6],a.rating));assert.deepEqual(M.toggle(p[6],M.toggle(p[6],p[6].initial,'A'),'B'),p[6].target);
 }
});

// Preserve approved puzzle classifications independently of the duplicate audit.
test('restored chapters retain their approved puzzle types and configurations',()=>{
 const runtime=(id,sid,mode='explorer')=>{const c=C.campaigns.find(c=>c.id===id),s=c.scenes.find(s=>s.id===sid);return G.puzzle(s,{seed:'audit',sceneId:id+':'+sid,mode,adventure:c});};
 const replacements=[[3,'escape-bridge','crossing'],[7,'pedestal','fragment-assembly'],[9,'friend','reflector-relay'],[9,'launch','periodic-sync'],[10,'path','crossing'],[11,'sign','equal-distribution'],[11,'cocoa','railway-switches'],[16,'welcome','timetable'],[18,'signal','periodic-sync'],[16,'luggage','railway-switches'],[33,'airship-docking-schedule','timetable']];
 for(const [id,sid,type]of replacements)for(const mode of['explorer','challenge'])assert.equal(runtime(id,sid,mode).type,type);
 assert.equal(runtime(39,'crystal-reactor-followup-2').type,'transparent-overlay');
 assert.equal(runtime(38,'dragon-bedrooms').spaceLayout,'row');assert.equal(runtime(27,'carnival-parade').spaceLayout,'circle');
 assert.equal(runtime(20,'ghost-mirror-followup-2').type,'sequence');assert.equal(runtime(17,'pages').recallMode,'missing-object');
 for(const [id,sid]of[[22,'robot-rescue-followup-2'],[20,'ghost-swap-followup-1']]){const p=runtime(id,sid);assert.equal(p.recallMode,'forward');assert.equal(p.items.length,4);}
 assert.deepEqual(runtime(6,'key').answers,['Owl']);assert.equal(runtime(8,'owls').type,'logic');
});

test('The Unusual Day has five approved, solvable challenges and exact creator credit',()=>{
 const a=C.campaigns.find(c=>c.id===52),E=require('../../games/legendary-adventurers/engine.js'),V=require('../../games/legendary-adventurers/variety-puzzles.js'),M=require('../../games/legendary-adventurers/mirror-activities.js');
 assert.equal(a.rating,'Explorer');assert.equal(a.scenes.length,5);assert.equal(a.submissionRef,'idea-e393234e80e05528b55b22a0');assert.equal(a.attribution,'Inspired by an original adventure idea by Bella 🤗🤗🤗.');
 for(const mode of ['explorer','challenge']){
  const p=a.scenes.map(s=>G.puzzle(s,{seed:'unusual-day',sceneId:s.id,mode,adventure:a}));
  const corners=[19,18,27,25,32];const answers=['right','Star',corners,['red','blue','green'],'yellow'];
  p.forEach((q,i)=>assert(E.validate(q,answers[i]),q.type));assert(V.validateShellGame(p[0]));assert.equal(V.shellGameAnswer(p[0]),'right');assert(!E.validate(p[0],'middle'));assert(M.definition(p[2]));assert.deepEqual(M.cornerAnswer(p[2]),[18,19,25,27,32]);assert(!E.validate(p[2],[18,19,25,27]));
 }
});

test('The Grey and Sad Rainbow retains its six approved playground solutions and exact credit',()=>{
 const a=C.campaigns.find(c=>c.id===53),E=require('../../games/legendary-adventurers/engine.js'),R=require('../../games/legendary-adventurers/playground-puzzles.js'),L=require('../../games/legendary-adventurers/layer-puzzles.js');
 assert.equal(a.rating,'Explorer');assert.equal(a.scenes.length,6);assert.equal(a.submissionRef,'idea-161056dc467eb0e6c067b34b');assert.equal(a.attribution,'Inspired by an original adventure idea by Shirley 🦒🦒🦒🦒🦒🦒🦒🦒.');
 for(const mode of ['explorer','challenge']){
  const p=a.scenes.map(s=>G.puzzle(s,{seed:'grey-rainbow',sceneId:s.id,mode,adventure:a}));
  const answers=['B','11','E',p[3].turnCube.target.join(','),['clover','drop','star','moon'],'gear raindrop star feather'];
  p.forEach((q,i)=>assert(E.validate(q,answers[i]),q.type));
  assert.equal(R.shapeKey(p[0].blockMatch.target),R.shapeKey(p[0].blockMatch.models[1]));
  assert.equal(R.cannonPath(p[1].woolCannon,[1,1]).won,true);assert.equal(R.cannonPath(p[1].woolCannon,[0,1]).won,false);
  assert.deepEqual(R.turnCube(p[3].turnCube.initial,'down'),p[3].turnCube.target);
  const up=R.turnCube(p[3].turnCube.initial,'up');assert.equal(up[0],p[3].turnCube.initial[1]);assert.deepEqual(R.turnCube(up,'down'),p[3].turnCube.initial);
  assert.deepEqual(L.solve(p[4]),answers[4]);assert(!L.validate(p[4],['drop','clover','star','moon']));
 }
});

test('The Snow Queen preserves seven approved puzzles and exact player attribution',()=>{
 const a=C.campaigns.find(c=>c.id===54),E=require('../../games/legendary-adventurers/engine.js'),R=require('../../games/legendary-adventurers/playground-puzzles.js'),B=require('../../games/legendary-adventurers/board-engine.js');
 assert.equal(a.rating,'Legendary 🔥🔥');assert.equal(a.scenes.length,7);assert.equal(a.submissionRef,'idea-13f64d191feeb98bcdc058e0');assert.equal(a.ownerUid,'gh7vSQjO5VbbchUmReZiN1A0kO42');assert.equal(a.attribution,'Inspired by an original adventure idea by Shirley 🦒🦒🦒🦒🦒🦒🦒🦒.');
 for(const mode of ['explorer','challenge']){
  const p=a.scenes.map(s=>G.puzzle(s,{seed:'snow-queen',sceneId:s.id,mode,adventure:a}));assert(E.validate(p[0],'gate'));assert(E.validate(p[1],['potato','banana','carrot','cucumber']));assert(E.validate(p[3],'16'));assert(!E.validate(p[3],'16,15'));assert(!E.validate(p[3],'8'));assert.equal(p[3].snowMerge.questions.length,1);assert(E.validate(p[5],'blue purple blue purple'));assert(E.validate(p[6],'C'));assert(!E.validate(p[6],'B'));
  for(const q of [p[0],p[3],p[5],p[6]])assert(R.definition(q));assert.deepEqual(R.gloveTrace(p[5].gloveTransforms,p[5].answer),['⚪','🐉','🐧','🐇','⛄']);assert.deepEqual(R.gloveTrace(p[5].gloveTransforms,['purple','blue','purple']),['⚪','🐧','🐇','⛄']);assert(!E.validate(p[5],'purple blue purple'));assert(!E.validate(p[5],'blue blue blue blue'));
  const domino=C.rooms.find(r=>r.id==='snow-queen-crystals');assert.deepEqual(domino.data.stones,[[2,4],[1,5],[1,3],[5,6],[2,1],[3,4],[6,1],[1,4]]);assert.equal(B.solve(domino).optimum,7);assert.equal(B.solve(domino).examples.length,6);for(const solution of B.solve(domino).examples)assert(B.validate(domino,solution));assert(!B.validate(domino,{chain:[7,1]}));assert(!B.validate(domino,{chain:[0,4,1]}));
 }
});
test('optional snowflake playground fills row-major, merges matching stages and caps the total at eight',()=>{
 const R=require('../../games/legendary-adventurers/playground-puzzles.js'),spec=C.campaigns.find(c=>c.id===54).scenes[3].puzzle.snowMerge;assert.equal(spec.rows,2);assert.equal(spec.columns,4);assert.equal(spec.maxSnowflakes,8);let slots=Array(spec.rows*spec.columns).fill(null);const act=a=>slots=R.snowMergeAct(slots,a,spec.maxSnowflakes);
 act({kind:'add'});act({kind:'add'});assert.deepEqual(slots.slice(0,3),[0,0,null]);act({kind:'drop',from:0,to:1});assert.deepEqual(slots.slice(0,3),[null,1,null]);act({kind:'add'});assert.deepEqual(slots.slice(0,3),[0,1,null]);act({kind:'drop',from:0,to:1});assert.deepEqual(slots.slice(0,3),[0,1,null]);act({kind:'drop',from:0,to:2});assert.deepEqual(slots.slice(0,3),[null,1,0]);
 slots=Array(8).fill(null);for(let i=0;i<8;i++){assert(R.snowMergeCanAdd(slots,8));act({kind:'add'});let k;while((k=slots.findIndex((n,j)=>n!==null&&n<4&&slots.slice(j+1).includes(n)))>=0){const target=slots.findIndex((n,j)=>j>k&&n===slots[k]);act({kind:'drop',from:k,to:target});}}assert.equal(slots.filter(n=>n!==null).length,1);assert(slots.includes(3));assert(!R.snowMergeCanAdd(slots,8));const full=[...slots];act({kind:'add'});assert.deepEqual(slots,full);slots=Array(8).fill(null);assert(R.snowMergeCanAdd(slots,8));act({kind:'add'});assert.equal(slots[0],0);
});

test('Snow Queen word-bank cipher is uniquely solvable without labeled rows and accepts capitals only in the input',()=>{
 const a=C.campaigns.find(c=>c.id===54),R=require('../../games/legendary-adventurers/playground-puzzles.js'),spec=a.scenes[0].puzzle.symbolCipher;
 assert.deepEqual(R.cipherSolutions(spec),['GATE']);
 assert.deepEqual(R.cipherSolutions({...spec,words:[...spec.words].reverse()}),['GATE']);
 assert.equal(R.cipherEntry('g1aTE!',4),'GATE');assert.equal(R.cipherEntry('abcde',4),'ABCD');
 assert.deepEqual(a.scenes[1].puzzle.spaces,['Red','Blue','Green','Purple']);
});
