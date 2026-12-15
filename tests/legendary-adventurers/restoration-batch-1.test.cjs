const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../../games/legendary-adventurers/adventure-catalog.js');
const G=require('../../games/legendary-adventurers/generator.js');
const E=require('../../games/legendary-adventurers/engine.js');
const P=require('../../games/legendary-adventurers/progress.js');
const M=require('../../games/legendary-adventurers/planning-activities.js');
const H=require('../../games/legendary-adventurers/hint-policy.js');

const byId=id=>C.campaigns.find(c=>c.id===id);
const permutations=a=>a.length?a.flatMap((v,i)=>permutations(a.filter((_,j)=>j!==i)).map(row=>[v,...row])):[[]];

test('catalog totals, adjacency, scene counts and Gingerbread isolation match Batch 1',()=>{
 assert(C.validate());
 assert.equal(C.campaigns.length,30);
 assert.equal(C.campaigns.reduce((n,c)=>n+c.scenes.length,0),177);
 assert.equal(new Set(C.campaigns.map(c=>c.id)).size,30);
 assert(!byId(25));
 const survival=byId(1),castle=byId(3),candy=byId(5),gingerbread=byId(43);
 assert.equal(survival.title,'Survival Island');
 assert.equal(survival.version,2);
 assert.equal(survival.scenes.length,5);
 assert.equal(castle.title,'Haunted Castle');
 assert.equal(castle.version,2);
 assert.equal(castle.scenes.length,9);
 assert.equal(candy.title,'The Candy Kingdom');
 assert.equal(candy.version,2);
 assert.equal(candy.scenes.length,7);
 assert.equal(gingerbread.title,'The Gingerbread Army');
 assert.equal(gingerbread.version||1,1);
 assert.equal(gingerbread.scenes.length,8);
 assert.equal(C.campaigns.indexOf(gingerbread),C.campaigns.indexOf(candy)+1);
 assert.equal(C.byRoom('goblin-market').id,43);
 assert.deepEqual(gingerbread.scenes.map(s=>s.id),['candies','gingerbread-trail','memory','goblin-market','goblin-market-followup-1','goblin-market-followup-2','rainbow','party']);
 for(const [sid,ns]of [['candies','5:candies'],['memory','5:memory']])assert.equal(gingerbread.scenes.find(s=>s.id===sid).generator.arithmetic.namespace,ns);assert.equal(gingerbread.scenes.find(s=>s.id==='rainbow').generator.fixed,true);
 assert(!JSON.stringify(gingerbread).toLowerCase().includes('princess'));
 assert(!gingerbread.scenes.some(s=>['diary','silent-cookie','rescue'].includes(s.id)));
});

test('versioned resets affect only redesigned adventures; donor IDs are not remapped and unrelated records survive',()=>{
 const saved=P.fresh();
 saved.difficulty='challenge';
 for(const id of [1,3,5]){
  saved.adventures[id]={version:1,seed:'old-'+id,currentScene:byId(id).scenes[0].id,completedScenes:['old-scene'],puzzles:{'old-scene':{text:'stale'}}};
 }
 saved.adventures[25]={version:1,seed:'retired-25',currentScene:'goblin-market',completedScenes:['goblin-market'],puzzles:{}};
 const unrelated=C.campaigns.find(c=>![1,3,5,25,43].includes(c.id)&&c.scenes.every(s=>!s.stateVersion)),uScene=unrelated.scenes[0].id;
 saved.adventures[unrelated.id]={version:unrelated.version||1,seed:'keep-15',currentScene:uScene,completedScenes:[uScene],puzzles:{[uScene]:{text:'12',hintsShown:1}}};
 const normalized=P.normalize(saved);
 for(const id of [1,3,5]){
  assert.equal(normalized.adventures[id].version,2);
  assert.deepEqual(normalized.adventures[id].completedScenes,[]);
  assert.equal(normalized.adventures[id].currentScene,byId(id).scenes[0].id);
  assert.notEqual(normalized.adventures[id].seed,'old-'+id);
 }
 assert.equal(normalized.adventures[25],undefined);
 assert.equal(normalized.adventures[43],undefined);
 assert.deepEqual(normalized.adventures[unrelated.id],{...saved.adventures[unrelated.id],puzzles:{}});
 assert.equal(normalized.difficulty,'challenge');
});

test('catalog validator enforces authored variant array contracts',()=>{
 const base=structuredClone(byId(1));
 assert(C.validate([base]));
 const cases=[
  c=>{c.scenes[0].generator.variants=[];},
  c=>{c.scenes[0].generator.variants='not-an-array';},
  c=>{c.scenes[0].generator.fixed=false;},
  c=>{c.scenes[0].challenge=structuredClone(c.scenes[0].puzzle);},
  c=>{c.scenes[0].generator.variants.unshift(structuredClone(c.scenes[0].puzzle));},
  c=>{c.scenes[0].generator.variants[1].type='number';},
  c=>{c.scenes[0].generator.variants[1].type='unknown-type';},
  c=>{c.scenes[0].generator.variants[1].prompt='';},
  c=>{c.scenes[0].generator.variants[1].answer='';},
  c=>{c.scenes[2].generator.variants[1].answer='42';},
  c=>{const k=structuredClone(byId(5));k.scenes[1].generator.variants[1].items[1]=k.scenes[1].generator.variants[1].items[0];return k;},
  c=>{const k=structuredClone(byId(5));k.scenes[6].generator.variants[1].answer=['InvalidColor'];return k;},
  c=>{const k=structuredClone(byId(3));k.scenes[7].generator.variants=[{...structuredClone(k.scenes[7].puzzle),maxPassengers:0}];return k;}
 ];
 for(const mutate of cases){
  const sample=structuredClone(base);
  const target=mutate(sample)||sample;
  assert.throws(()=>C.validate([target]));
 }
});

test('deterministic authored variants are reachable, stable across reload/mode and never mutate source definitions',()=>{
 for(const id of [1,3,5]){
  const adventure=byId(id);
  for(const scene of adventure.scenes){
   const before=JSON.stringify(scene);
   const extras=scene.generator.variants||[];
   assert(!extras.some(v=>JSON.stringify(v)===JSON.stringify(scene.puzzle)),`${id}:${scene.id} variants must not duplicate scene.puzzle`);
   const variants=[scene.puzzle,...extras];
   const seen=new Set();
   for(let i=0;i<160;i++){
    const seed='variant-seed-'+i;
    const exp=G.puzzle(scene,{seed,sceneId:scene.id,mode:'explorer',adventure});
    const ch=G.puzzle(scene,{seed,sceneId:scene.id,mode:'challenge',adventure});
    const expReload=G.puzzle(scene,{seed,sceneId:scene.id,mode:'explorer',adventure});
    assert.deepEqual(exp,ch,`${id}:${scene.id} must match across modes`);
    assert.deepEqual(exp,expReload,`${id}:${scene.id} must be stable across reload`);
    const matchIndex=variants.findIndex(v=>v.prompt===exp.prompt&&JSON.stringify(v.answer)===JSON.stringify(exp.answer)&&JSON.stringify(v.answers)===JSON.stringify(exp.answers)&&JSON.stringify(v.items)===JSON.stringify(exp.items)&&JSON.stringify(v.factClues)===JSON.stringify(exp.factClues)&&JSON.stringify(v.target)===JSON.stringify(exp.target)&&v.slices===exp.slices);
    if(scene.generator.randomNumberCode||scene.generator.randomPositionCode){assert(E.validate(exp,exp.answer));if(exp.clues)assert.deepEqual(E.codes(exp.clues,exp.matchMode),[exp.answer]);seen.add(exp.answer);continue;}
    assert(matchIndex>=0,`${id}:${scene.id} resolved puzzle must match an authored variant`);
    seen.add(matchIndex);
    exp.prompt='MUTATED';
    if(Array.isArray(exp.items))exp.items.push('MUTATED');
   }
   if(scene.generator.randomNumberCode||scene.generator.randomPositionCode)assert(seen.size>1);else assert.equal(seen.size,variants.length,`${id}:${scene.id} should reach all ${variants.length} variants`);
   assert.equal(JSON.stringify(scene),before,`${id}:${scene.id} source definition must not be mutated`);
  }
 }
});

test('all 68 Batch 1 authored puzzle definitions satisfy independent mathematical, logic, memory, sequence, performance and equal-sector checks',()=>{
 let totalDefinitions=0;
 for(const id of [1,3,5]){
  const adventure=byId(id);
  for(const scene of adventure.scenes){
   const variants=[scene.puzzle,...(scene.generator.variants||[])];
   for(const variant of variants){
    totalDefinitions++;
    const p=structuredClone(variant);
    const hints=H.hints(p);
    assert(hints.length>=2,`${id}:${scene.id} must expose at least 2 hints`);
    if(variant.activityHints)assert.deepEqual(hints,variant.activityHints);

    const key=`${id}:${scene.id}`;
    if(key==='1:chest'){
     const total=Number(p.factClues[2].match(/\d+/)[0]);
     const sols=[];
     for(let i=1;i<=9;i++)for(let j=0;j<=9;j++)for(let n=0;n<=9;n++)if(i===2*n&&j===n+3&&i+j+n===total)sols.push(`${i}${j}${n}`);
     assert.deepEqual(sols,[p.answer]);
     assert(E.validate(p,p.answer));
     assert(!E.validate(p,p.answer.split('').reverse().join('')));
     assert(!E.validate(p,p.answer.slice(0,2)));
     assert(!E.validate(p,p.answer+'0'));
     assert(!hints.join(' ').includes(p.answer));
    }else if(key==='1:shelter'){
     assert.equal(p.choiceCards.length,4);
     const seaRise=Number(p.factClues[0].match(/\d+/)[0]);
     const protectedDir=p.factClues[1].includes('east-facing entrances are protected')?'east':'west';
     const valid=p.choiceCards.filter(c=>c.high&&c.roof&&c.facing===protectedDir);
     assert.equal(valid.length,1,'each shelter variant must have exactly one valid shelter');
     assert.deepEqual(p.answers,[valid[0].value]);
     const failures=p.choiceCards.filter(c=>c.value!==valid[0].value).map(c=>{
      const h=Number(c.details[0].match(/\d+/)[0]);
      if(h<=seaRise)return 'height';
      if(!c.roof)return 'roof';
      if(c.facing!==protectedDir)return 'wind';
      return 'none';
     });
     assert.equal(new Set(failures).size,3,'each incorrect shelter must fail a different requirement');
     for(const c of p.choiceCards)assert.equal(E.validate(p,c.value),c.value===valid[0].value);
    }else if(key==='1:pattern'){
     const nums=p.prompt.match(/\d+/g).map(Number);
     assert.equal(p.steppingStones,undefined);
     const seq=[...nums,p.answer];
     const diffs=seq.slice(1).map((v,i)=>v-seq[i]);
     assert(diffs.slice(1).every((d,i)=>d-diffs[i]===2));
     assert(E.validate(p,String(p.answer)));
     assert(!E.validate(p,String(p.answer-2)));
     assert(!E.validate(p,String(p.answer+2)));
     assert(!E.validate(p,String(nums.at(-1)+diffs[3])));
     assert(!hints.join(' ').includes(String(p.answer)));
    }else if(key==='1:fruit'){
     assert.equal(p.visualEquation,undefined);
     const [x,y,z]=p.factClues.map(item=>Number(item.match(/\d+/)[0]));
     assert.equal(x+y*z,p.answer);
     assert(E.validate(p,String(p.answer)));
     assert(!E.validate(p,String((x+y)*z)));
     assert(!E.validate(p,String(p.answer+1)));
     assert(!hints.join(' ').includes(String(p.answer)));
    }else if(key==='5:candies'){
     const [x,y,z]=p.prompt.match(/\d+/g).map(Number);
     assert.equal(x*y+z,p.answer);
     assert(E.validate(p,String(p.answer)));
     assert(!E.validate(p,String(x*(y+z))));
     assert(!E.validate(p,String(p.answer-1)));
     assert(!hints.join(' ').includes(String(p.answer)));
    }else if(p.type==='memory'){
     const expectedCount=4;
     assert.equal(p.items.length,expectedCount);
     assert.equal(new Set(p.items).size,expectedCount);
     assert.deepEqual(p.answer,p.items);
     assert.deepEqual([...p.options].sort(),[...p.items].sort());
     assert(E.validate(p,p.items.join(' ')));
     const swapped=[...p.items];[swapped[0],swapped[1]]=[swapped[1],swapped[0]];
     assert(!E.validate(p,swapped.join(' ')));
     assert(!E.validate(p,p.items.slice(0,-1).join(' ')));
     assert(!E.validate(p,[p.items[0],...p.items.slice(0,-1)].join(' ')));
    }else if(key==='5:diary'){
     assert.equal(p.type,'choice');
     assert.equal(p.factClues.length,3);
     assert.deepEqual(p.answers,['The king waited for his guests.']);
     assert(E.validate(p,'The king waited for his guests.'));
     for(const wrong of p.options.filter(o=>o!=='The king waited for his guests.'))assert(!E.validate(p,wrong));
    }else if(key==='5:rescue'){
     assert.equal(p.spaceLayout,'row');
     const sols=permutations(p.pieces.map(x=>x.id)).filter(v=>v[1]==='star'&&v.indexOf('heart')>v.indexOf('moon'));
     assert.deepEqual(sols,[p.answer]);
     assert(E.validate(p,p.answer));
     for(const order of permutations(p.pieces.map(x=>x.id))){
      assert.equal(E.validate(p,order),JSON.stringify(order)===JSON.stringify(p.answer));
     }
    }else if(key==='5:rainbow'){
     assert.equal(p.presentation,'rainbow-bridge');
     const c=p.factClues;
     const first=c[0].match(/(\w+) is first\. (\w+) comes immediately after (\w+)\./).slice(1);
     const pair=c[1].match(/(\w+) comes immediately before (\w+)\./).slice(1);
     const last=c[2].match(/(\w+) comes immediately before (\w+)\. (\w+) is last\./).slice(1);
     const sols=permutations(p.options).filter(v=>v[0]===first[0]&&v.indexOf(first[1])===v.indexOf(first[2])+1&&v.indexOf(pair[0])+1===v.indexOf(pair[1])&&v.indexOf(last[0])+1===v.indexOf(last[1])&&v.at(-1)===last[2]);
     assert.deepEqual(sols,[p.answer]);
     assert(E.validate(p,p.answer.join(' ')));
     assert(!E.validate(p,[...p.answer].reverse().join(' ')));
     assert(!E.validate(p,[p.answer[0],p.answer[0],...p.answer.slice(2)].join(' ')));
     assert(!E.validate(p,p.answer.slice(0,5).join(' ')));
    }else if(key==='3:bronze'){
     const orders=permutations(['STAR','SUN','MOON','CLOUD']).filter(x=>x.indexOf('SUN')+1===x.indexOf('MOON')&&x.indexOf('STAR')<x.indexOf('SUN')&&x.at(-1)==='CLOUD');
     assert.equal(orders.length,1);
     assert.equal(p.symbolCards,undefined);
     const mapLine=p.factClues.find(line=>line.startsWith('Symbol numbers:'));
     assert(mapLine,'3:bronze must include compact Symbol numbers mapping');
     const mapping=Object.fromEntries([...mapLine.matchAll(/(MOON|STAR|SUN|CLOUD)\s*=\s*(\d)/g)].map(m=>[m[1],m[2]]));
     assert.equal(orders[0].map(x=>mapping[x]).join(''),p.answer);
     assert(E.validate(p,p.answer));
     assert(!E.validate(p,p.answer.split('').reverse().join('')));
     assert(!hints.join(' ').includes(p.answer));
    }else if(key==='3:gold'){
     assert.equal(p.choiceCards,undefined);
     assert.equal(p.options.length,3);
     const sols=['A','B','C'].filter(x=>Number(['B','C'].includes(x))+Number(['A','B'].includes(x))+Number(x==='C')===1);
     assert.deepEqual(sols.map(x=>'Chest '+x),p.answers);
     assert(E.validate(p,'Chest A'));
     assert(!E.validate(p,'Chest B'));
     assert(!E.validate(p,'Chest C'));
    }else if(key==='3:friend'){
     assert.deepEqual(p.answers,['Bring Oliver with us']);
     assert(E.validate(p,'Bring Oliver with us'));
     assert(!E.validate(p,'Leave Oliver behind'));
     assert(p.wrongFeedback && p.wrongFeedback['Leave Oliver behind']);
    }else if(key==='3:wisdom'){
     const ns=p.prompt.match(/\d+/g).map(Number);
     const [x,y]=ns.length===2?ns:[3,6];
     assert.equal(x*y,p.answer);
     assert(E.validate(p,String(p.answer)));
     assert(!E.validate(p,String(x+y)));
     assert(!E.validate(p,String(p.answer+1)));
     assert(!hints.join(' ').includes(String(p.answer)));
    }else if(key==='3:courage'){
     assert.equal(p.choiceCards,undefined);
     const sols=p.factClues.filter(line=>{
      const events=line.split(':')[1].replace(/\.$/,'').split('→').map(s=>s.trim());
      return events.indexOf('Clock')<events.indexOf('Bell')&&!events.includes('Gargoyle');
     }).map(line=>line.split(':')[0].trim());
     assert.deepEqual(sols,p.answers);
     assert(E.validate(p,'Door C'));
     assert(!E.validate(p,'Door A'));
     assert(!E.validate(p,'Door B'));
    }else if(key==='3:escape-bridge'){
     assert(M.definition(p));
     const route=M.shortestCrossing(p);
     assert.equal(route.length,5);
     const step=(state,load)=>{
      let s=state;
      for(const pid of load)s=M.reduce(p,s,{kind:'select',id:pid});
      assert(M.crossingMove(p,s,s.selected).valid);
      return M.reduce(p,s,{kind:'cross'});
     };
     let s=M.initial(p);
     for(const load of route)s=step(s,load);
     assert(E.validate(p,s));
     let alt=step(step(M.initial(p),route[0]),route[0]);
     for(const load of route)alt=step(alt,load);
     assert(E.validate(p,alt));
     assert.equal(M.crossingMove(p,M.initial(p),[]).reason,'empty');
     assert.equal(M.crossingMove(p,M.initial(p),['grandma','grandpa']).reason,'weight');
     assert.equal(M.crossingMove(p,M.initial(p),['oliver','cousin','grandma']).reason,'capacity');
    }else if(key==='3:portal'){
     const sols=Object.entries(p.portals).filter(([,syms])=>syms.includes('Diamond')&&!syms.includes('Star')).map(([k])=>k);
     assert.deepEqual(sols,p.answers);
     assert(E.validate(p,'Portal B'));
     assert(!E.validate(p,'Portal A'));
     assert(!E.validate(p,'Portal C'));
    }else if(p.type==='birthday'){
     assert.deepEqual(p.friends.map(f=>[f.id,f.month]),[['mia',2],['leo',3]]);
     assert(E.validate(p,{month:5,number:'5',order:[2,3,5]}));
     assert(E.validate(p,{month:2,number:'2',order:[2,2,3]}));
     assert(!E.validate(p,{month:5,number:'6',order:[2,3,5]}));
     assert(!E.validate(p,{month:5,number:'5',order:[5,3,2]}));
    }else if(p.type==='performance'){
     assert(p.target && p.target.label);
     assert.equal(p.completionLabel,'They guessed it');
     assert(p.secret);
     assert(/another person.*guess/.test(p.instruction));
     assert(!/drawing|solo|playing alone/i.test([p.instruction,...p.activityHints].join(' ')));
     if(key==='5:silent-cookie')assert(!['Heart','Star','Circle'].includes(p.target.label));
     assert(E.validate(p,{completed:true}));
     assert(!E.validate(p,{completed:false}));
     assert(!E.validate(p,null));
    }else if(p.type==='equal-sector'){
     const even=Array.from({length:p.cuts},(_,i)=>i*2);
     const odd=Array.from({length:p.cuts},(_,i)=>i*2+1);
     assert(E.validate(p,even),'even orientation must be accepted');
     assert(!E.validate(p,odd),'removed even-numbered direction makes the alternate orientation unavailable');
     assert(!E.validate(p,even.slice(0,-1)),'too few cuts rejected');
     assert(!E.validate(p,Array.from({length:p.cuts},(_,i)=>i)),'uneven adjacent cuts rejected');
    }else{
     assert.fail('Unhandled scene in Batch 1: '+key);
    }
   }
  }
 }
 const silentCookie=byId(5).scenes.find(s=>s.id==='silent-cookie');
 assert.equal(silentCookie.puzzle.target.label,'Very sour');
 assert.equal(silentCookie.generator.variants.length,5);
 assert.equal(totalDefinitions,68);
});
