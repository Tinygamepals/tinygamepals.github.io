const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../../games/legendary-adventurers/adventure-catalog.js');
const G=require('../../games/legendary-adventurers/generator.js');
const E=require('../../games/legendary-adventurers/engine.js');
const H=require('../../games/legendary-adventurers/hint-policy.js');
const P=require('../../games/legendary-adventurers/progress.js');
const V=require('../../games/legendary-adventurers/variety-puzzles.js');
const J=require('../../games/legendary-adventurers/jug-activities.js');
const I=require('../../games/legendary-adventurers/inspection-activities.js');
const M=require('../../games/legendary-adventurers/mechanical-activities.js');
const Img=require('../../games/legendary-adventurers/image-activities.js');
const T=require('../../games/legendary-adventurers/tower-puzzles.js');

const byId=id=>C.campaigns.find(c=>c.id===id);
const mirrorArrow={'→':'←','←':'→','↑':'↑','↓':'↓','↗':'↖','↖':'↗','↘':'↙','↙':'↘'};
const mirrorRow=row=>row.trim().split(/\s+/).reverse().map(a=>mirrorArrow[a]).join(' ');

function solveRotation(p){
 const rots=Array(9).fill(0);
 function dfs(i){
  if(i===9)return E.circuit(p,rots)?[...rots]:null;
  for(let r=0;r<4;r++){rots[i]=r;const found=dfs(i+1);if(found)return found;}
  return null;
 }
 return E.circuit(p,Array(9).fill(0))?Array(9).fill(0):dfs(0);
}

test('catalog totals, chapter counts, versions and isolation match Batch 2',()=>{
 assert(C.validate());
 assert.equal(C.campaigns.length,30);
 assert.equal(C.campaigns.reduce((n,c)=>n+c.scenes.length,0),169);
 assert.equal(new Set(C.campaigns.map(c=>c.id)).size,30);

 const carnival=byId(6),mansion=byId(7),school=byId(8);
 assert.equal(carnival.version,2);
 assert.equal(mansion.version,2);
 assert.equal(school.version,2);
 assert.deepEqual(carnival.scenes.map(s=>s.id),['mirror','wheel','performance','coaster','marbles','diary','key','friendship']);
 assert.deepEqual(mansion.scenes.map(s=>s.id),['memory','books','cupcakes','laser','piano','accuse','pedestal','charades']);
 assert.deepEqual(school.scenes.map(s=>s.id),['wand','square','jug','circuit','owls','silent','phoenix','wizard','thirteenth','together']);
 assert.equal(school.milestoneSummary,'academy');
 assert(mansion.scenes.find(s=>s.id==='pedestal').after.includes('Pedestal A'));
});

test('versioned resets affect only Batch 2 redesigned adventures and preserve unrelated saves',()=>{
 const saved=P.fresh();
 saved.difficulty='challenge';
 saved.activeAdventure=15;
 for(const id of [1,15,6,7,8,43]){
  const c=byId(id);
  const a=P.getAdventure(saved,c);
  a.version=[6,7,8].includes(id)?1:(c.version||1);
  a.seed='saved-'+id;
  a.currentScene=c.scenes[1].id;
  a.completedScenes=[c.scenes[0].id];
  a.puzzles[c.scenes[0].id]={...(c.scenes[0].stateVersion?{stateVersion:c.scenes[0].stateVersion}:{}),text:'keep'};
 }
 const normalized=P.normalize(saved);
 for(const [id,first]of [[6,'mirror'],[7,'memory'],[8,'wand']]){
  assert.equal(normalized.adventures[id].version,2);
  assert.equal(normalized.adventures[id].currentScene,first);
  assert.deepEqual(normalized.adventures[id].completedScenes,[]);
  assert.notEqual(normalized.adventures[id].seed,'saved-'+id);
 }
 for(const id of [1,15,43])assert.deepEqual(normalized.adventures[id],saved.adventures[id]);
 assert.equal(normalized.difficulty,'challenge');
});

test('deterministic Batch 2 variants are reachable, non-duplicated, stable across mode/reload and never mutate definitions',()=>{
 for(const id of [6,7,8]){
  const adventure=byId(id);
  for(const scene of adventure.scenes){
   const before=JSON.stringify(scene);
   assert.equal(scene.generator.fixed,true,`${id}:${scene.id} must use fixed generator`);
   const extras=scene.generator.variants||[];
   assert(!extras.some(v=>JSON.stringify(v)===JSON.stringify(scene.puzzle)),`${id}:${scene.id} variants must not duplicate scene.puzzle`);
   const variants=[scene.puzzle,...extras];
   const seen=new Set();
   for(let i=0;i<160;i++){
    const seed='batch2-seed-'+i;
    const exp=G.puzzle(scene,{seed,sceneId:scene.id,mode:'explorer',adventure});
    const ch=G.puzzle(scene,{seed,sceneId:scene.id,mode:'challenge',adventure});
    const reload=G.puzzle(scene,{seed,sceneId:scene.id,mode:'explorer',adventure});
    assert.deepEqual(exp,ch,`${id}:${scene.id} mode parity`);
    assert.deepEqual(exp,reload,`${id}:${scene.id} reload stability`);
    const idx=variants.findIndex(v=>v.prompt===exp.prompt&&v.letter===exp.letter&&JSON.stringify(v.answer)===JSON.stringify(exp.answer)&&JSON.stringify(v.answers)===JSON.stringify(exp.answers)&&JSON.stringify(v.items)===JSON.stringify(exp.items)&&JSON.stringify(v.target)===JSON.stringify(exp.target)&&JSON.stringify(v.mirrorRow)===JSON.stringify(exp.mirrorRow)&&JSON.stringify(v.heavy)===JSON.stringify(exp.heavy)&&JSON.stringify(v.initial)===JSON.stringify(exp.initial)&&JSON.stringify(v.walls)===JSON.stringify(exp.walls)&&JSON.stringify(v.clues)===JSON.stringify(exp.clues));
    assert(idx>=0,`${id}:${scene.id} resolved puzzle must match authored candidate`);
    seen.add(idx);
    exp.prompt='MUTATED';
   }
   assert.equal(seen.size,variants.length,`${id}:${scene.id} should reach all ${variants.length} candidates`);
   assert.equal(JSON.stringify(scene),before,`${id}:${scene.id} source must not be mutated`);
  }
 }
});

test('all 64 Batch 2 authored definitions satisfy independent math, logic, memory, sequence, inspection, performance and mechanical checks',()=>{
 let total=0;
 for(const id of [6,7,8]){
  const adventure=byId(id);
  for(const scene of adventure.scenes){
   const variants=[scene.puzzle,...(scene.generator.variants||[])];
   for(const variant of variants){
    total++;
    const p=structuredClone(variant);
    const hints=H.hints(p);
    assert(hints.length>=2,`${id}:${scene.id} must expose >= 2 hints`);
    if(variant.activityHints)assert.deepEqual(hints,variant.activityHints);
    if(p.type==='inspection')assert.deepEqual(hints,variant.hints);

    const key=`${id}:${scene.id}`;
    if(key==='6:mirror'){
     const expected=mirrorRow(p.mirrorRow.join(' '));
     const matches=p.choiceCards.filter(c=>c.arrows.join(' ')===expected).map(c=>c.value);
     assert.deepEqual(matches,p.answers);
     assert(E.validate(p,p.answers[0]));
     for(const opt of p.options)assert.equal(E.validate(p,opt),opt===p.answers[0]);
    }else if(key==='6:wheel'){
     assert.equal(p.pieces.length,3);
     assert.equal(p.spaces.length,3);
     assert.equal(p.activityHints[0],'Start with the two baskets whose weights are related by doubling.');
     assert(E.validate(p,p.answer));
     assert(!E.validate(p,[p.answer[1],p.answer[0],p.answer[2]]));
    }else if(key==='6:coaster'||key==='8:circuit'){
     assert(!E.circuit(p,p.initial),`${key} must start unsolved`);
     const sol=solveRotation(p);
     assert(sol,`${key} must have a valid circuit rotation`);
     assert(E.validate(p,sol));
     assert(p.endpoints);
    }else if(key==='6:marbles'){
     const [start,removed,group]=p.prompt.match(/\d+/g).map(Number);
     assert.equal((start-removed)/group,p.answer);
     assert(E.validate(p,String(p.answer)));
     assert(!E.validate(p,String(p.answer+1)));
     assert(!hints.join(' ').includes(String(p.answer)));
    }else if(key==='6:diary'){
     assert.equal(p.presentation,'page-order');
     assert.deepEqual(p.answer,['arrive','wheel','lantern','midnight']);
     assert(E.validate(p,p.answer.join(' ')));
     assert(!E.validate(p,'midnight arrive wheel lantern'));
    }else if(key==='6:key'){
     assert.equal(p.choiceCards.length,3);
     assert.deepEqual(p.answers,['Owl']);
     assert(E.validate(p,'Owl'));
     assert(!E.validate(p,'Fox'));
     assert(!E.validate(p,'Rabbit'));
    }else if(key==='6:friendship'){
     assert.equal(p.groups.length,3);
     assert.equal(p.groups.reduce((n,g)=>n*g.choices.length,1),27);
     const pick=Object.fromEntries(p.groups.map(g=>[g.id,g.choices[0].id]));
     assert(E.validate(p,{...pick,countEntry:'27'}));
     assert(!E.validate(p,{...pick,countEntry:'9'}));
    }else if(key==='7:memory'){
     assert.equal(p.items.length,5);
     assert.equal(new Set(p.items).size,5);
     assert(E.validate(p,p.items.join(' ')));
     assert(!E.validate(p,[...p.items].reverse().join(' ')));
    }else if(key==='7:books'){
     const sorted=[...p.illustratedBooks].sort((a,b)=>a.heightCm-b.heightCm);
     assert.equal(sorted.map(b=>b.digit).join(''),p.answer);
     assert(E.validate(p,p.answer));
     assert(!E.validate(p,p.answer.split('').reverse().join('')));
    }else if(key==='7:cupcakes'){
     assert.equal(p.boxes,8);
     assert(p.heavy>=1&&p.heavy<=8);
     const trials=[];
     let pool=[1,2,3,4,5,6,7,8];
     while(pool.length>1){
      const k=Math.ceil(pool.length/3);
      const a=pool.slice(0,k),b=pool.slice(k,2*k),c=pool.slice(2*k);
      const res=require('../../games/legendary-adventurers/escape-puzzles.js').resultFor(a,b,p.heavy);
      trials.push({left:a,right:b,result:res});
      pool=res==='left'?a:res==='right'?b:c;
     }
     assert(trials.length<=3);
     assert.equal(pool[0],p.heavy);
     assert(!E.validate(p,{trials:[],guess:String(p.heavy)}));
     assert(E.validate(p,{trials,guess:String(p.heavy)}));
     assert(!E.validate(p,{trials,guess:String(p.heavy===1?2:1)}));
    }else if(key==='7:laser'){
     const route=E.shortestMaze(p);
     assert.equal(route.length,8);
     const pos=route.reduce((cur,dir)=>E.mazeMove(cur,dir,p),p.start);
     assert(E.validate(p,pos));
     assert(!E.validate(p,p.start));
    }else if(key==='7:piano'){
     assert.equal(p.presentation,'piano-keys');
     assert.equal(p.answer.length,10);
     assert.deepEqual(p.referenceMelody,p.answer.slice(0,5));
     assert.deepEqual(p.answer.slice(5),[...p.answer.slice(0,5)].reverse());
     assert(E.validate(p,p.answer.join(' ')));
     assert(!E.validate(p,p.answer.slice(0,9).join(' ')));
    }else if(key==='7:accuse'){
     assert(I.validateDefinition(p));
     assert.equal(p.displayMode,'single');
     assert.equal(p.objects.length,10);
     assert.equal(p.groups.length,2);
     const suspects=p.objects.filter(o=>o.group==='suspect');
     assert.equal(suspects.length,5);
     assert(suspects.some(s=>s.id==='sage'&&s.label==='Mr Sage'));
     const matchesGlove=s=>/silver-star gloves/i.test(s.text);
     const matchesFoot=s=>/star-shaped shoe soles/i.test(s.text);
     const matchesInit=s=>/initials M\.S\./i.test(s.text);
     assert.deepEqual(suspects.filter(s=>matchesGlove(s)&&matchesFoot(s)&&matchesInit(s)).map(s=>s.id),['sparkle']);
     assert(suspects.filter(s=>matchesFoot(s)&&matchesInit(s)).length>=2,'removing glove clue must leave >= 2 suspects');
     assert(suspects.filter(s=>matchesGlove(s)&&matchesInit(s)).length>=2,'removing footprint clue must leave >= 2 suspects');
     assert(suspects.filter(s=>matchesGlove(s)&&matchesFoot(s)).length>=2,'removing initials clue must leave >= 2 suspects');
     assert(I.validate(p,{suspect:'sparkle',proof:'footprint'}));
     assert(!I.validate(p,{suspect:'stone',proof:'footprint'}));
     assert(!I.validate(p,{suspect:'sparkle',proof:'glove'}));
    }else if(key==='7:pedestal'){
     assert(Img.definition(p));
     assert.equal(p.answer,'A');
     const s=Img.initial(p);
     s.cells=['D','B','F','E','A','C'];
     s.turns=Object.fromEntries(s.cells.map(id=>[id,0]));
     s.text='A';
     assert(E.validate(p,s));
     s.text='B';
     assert(!E.validate(p,s));
    }else if(key==='8:wand'){
     assert.equal(p.options.length,6);
     assert.deepEqual(p.answers,p.options);
     for(const w of p.options)assert(E.validate(p,w));
    }else if(key==='8:square'){
     const base=[8,1,6,3,5,7,4,9,2];
     const rot=b=>[b[6],b[3],b[0],b[7],b[4],b[1],b[8],b[5],b[2]];
     const flip=b=>[b[2],b[1],b[0],b[5],b[4],b[3],b[8],b[7],b[6]];
     let b=base;
     for(let i=0;i<4;i++){assert(E.validate(p,b));assert(E.validate(p,flip(b)));b=rot(b);}
     assert(!E.validate(p,[1,2,3,4,5,6,7,8,9]));
    }else if(key==='8:jug'){
     assert(J.definition(p));
     assert.deepEqual(p.capacities,[5,3]);
     const sol=J.shortest(p);
     assert.equal(sol.length,6);
     let v=[...p.initial];
     for(const a of sol)v=J.move(p,v,a);
     assert(E.validate(p,v));
    }else if(key==='8:owls'){
     assert.equal(p.choiceCards.length,3);
     assert.deepEqual(p.answers,['Oliver']);
     assert(E.validate(p,'Oliver'));
     assert(!E.validate(p,'Bella'));
     assert(!E.validate(p,'Midnight'));
    }else if(key==='8:phoenix'){
     assert.deepEqual(E.codes(p.clues,p.matchMode),[p.answer]);
     assert(E.validate(p,p.answer));
     assert(!E.validate(p,'999'));
     assert(!hints.join(' ').includes(p.answer));
    }else if(key==='8:wizard'){
     assert(I.validateDefinition(p));
     const teachers=p.objects.filter(o=>['quill','moss','ember','mist'].includes(o.id));
     assert(teachers.every(t=>t.icon!=='🪶'),'Professor Quill must not have feather icon');
     assert(p.fields[0].options.every(o=>o.icon!=='🪶'),'Teacher answer options must not have feather icon');
     assert(I.validate(p,{teacher:'quill'}));
     assert(!I.validate(p,{teacher:'moss'}));
    }else if(key==='8:thirteenth'){
     assert(M.validateDefinition(p));
     assert(!M.validate(p,p.initial));
     const sols=[];
     for(let mask=0;mask<(1<<p.switches.length);mask++){
      let lights=[...p.initial];
      const pressed=[];
      p.switches.forEach((sw,i)=>{if(mask&(1<<i)){lights=M.toggle(p,lights,sw.id);pressed.push(sw.id);}});
      if(M.validate(p,lights))sols.push(pressed);
     }
     assert.equal(sols.length,1);
     let st=M.initial(p);
     for(const id of sols[0])st=M.reduce(p,st,{kind:'switch',id});
     assert(E.validate(p,st.lights));
     assert(!E.validate(p,M.reduce(p,st,{kind:'undo'}).lights));
     assert.deepEqual(M.reduce(p,st,{kind:'reset'}),M.initial(p));
    }else if(key==='8:together'){
     const photo=T.photo(p);
     assert(E.validate(p,photo));
     assert(!E.validate(p,photo.map(v=>!v)));
    }else if(p.type==='performance'){
     assert(p.target && p.target.label);
     assert(E.validate(p,{completed:true}));
     assert(!E.validate(p,{completed:false}));
     assert(!E.validate(p,null));
    }else if(p.type==='letter-charades'){
     assert(['T','Y','X','M','K'].includes(p.letter));
     assert(E.validate(p,{tried:true}));
     assert(!E.validate(p,{tried:false}));
     assert(!E.validate(p,null));
    }else{
     assert.fail('Unhandled Batch 2 scene: '+key);
    }
   }
  }
 }
 assert.equal(total,68);
});
