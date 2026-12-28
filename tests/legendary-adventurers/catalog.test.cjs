const test=require('node:test'),assert=require('node:assert/strict'),C=require('../../games/legendary-adventurers/adventure-catalog.js'),G=require('../../games/legendary-adventurers/generator.js'),H=require('../../games/legendary-adventurers/hint-policy.js');
const ordinary=new Set(['mirror-mismatch','mirror-path','mirror-count','mirror-paint','gear-train','subset-sum','grid-select','reflector-relay','periodic-sync','timetable','crossing','equal-distribution','transparent-overlay','fragment-assembly','fragment-rotate','water-sync','linked-switches','railway-switches','reasoning','inspection','small-assignment','grouped-choice','number','expression','memory','code','sequence','choice','logic','birthday','poses','reflection','physical','performance','equal-sector','grid','jug','rotation','maze','number-memory','escape-hidden-reveal','escape-wheel','escape-punch','escape-balance','escape-digital','escape-cipher','escape-shoes','tile-fit','layer-lift','tower-view','word-detective','date-sort','one-liar','score-path','letter-charades','balance-pose']);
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
