const test=require('node:test'),assert=require('node:assert/strict');
const E=require('../../games/legendary-adventurers/engine.js'),G=require('../../games/legendary-adventurers/generator.js'),{campaigns}=require('../../games/legendary-adventurers/campaigns.js');
function answer(p){if(p.type==='choice'||p.type==='logic')return p.answers[0];if(p.type==='physical')return p.tasks.map((_,i)=>i);if(p.type==='jug')return E.shortestJug().reduce((s,a)=>E.jug(s,a),[0,0]);if(p.type==='maze')return E.shortestMaze(p).reduce((s,d)=>E.mazeMove(s,d,p),p.start);if(p.type==='sequence'||p.type==='memory')return p.answer.join(' ');return p.type==='expression'?p.solution:p.answer;}
test('100 fresh runs: every generated scene solvable at both levels',()=>{
 for(let seed=0;seed<100;seed++)for(const c of campaigns)c.scenes.forEach((s,i)=>{
  for(const base of [s.puzzle,s.challenge].filter(Boolean)){
   const p=G.make(base,c,i,'run-'+seed);assert(E.validate(p,answer(p)),`${seed}:${c.id}:${s.id}`);assert(p.hints.length>0);assert(p.solution);
   if(p.type==='code'&&p.clues)assert.deepEqual(E.codes(p.clues),[p.answer]);
   if(p.type==='logic'){const [a,b]=p.logicNames;assert.deepEqual(p.logicNames.filter(key=>[key===b,key!==b,key!==a].filter(Boolean).length===1),p.answers);}
   if(p.type==='memory'){assert.equal(new Set(p.items).size,p.items.length);assert.equal(p.items.length,base.items.length);}
   if(p.type==='rotation'){assert(!E.circuit(p,p.initial));assert(E.circuit(p,p.answer));}
   if(p.type==='maze'){assert.equal(E.shortestMaze(p).length,8);assert(p.walls.length>=6);}
   if(p.type==='grid'){assert.equal(p.givens.filter(Boolean).length,3);assert(p.givens.every((n,j)=>!n||n===p.answer[j]));}
  }
 });
});
test('numeric prompts independently reconcile with their answers',()=>{
 for(let seed=0;seed<100;seed++)for(const c of campaigns)c.scenes.forEach((s,i)=>{if(s.puzzle.type!=='number')return;const p=G.make(s.puzzle,c,i,'math-'+seed),n=p.prompt.match(/\d+/g).map(Number);let expected;
 if(p.dynamicMath){const kind=p.dynamicMath.kind;expected=kind==='multiply'?n[0]*n[1]:kind==='divide'?n[0]/n[1]:kind==='mix'?n[0]*n[1]+n[2]:n[4]+n[1]-n[0];}else switch(c.id+':'+s.id){
 case'1:pattern':expected=n[4]+n[1]-n[0];break;
 case'1:fruit':expected=n[0]*n[1]+n[2];break;
 case'2:cure':case'4:rescue':case'5:candies':expected=n[0]/n[1];break;
 case'3:wisdom':case'4:shells':case'8:thirteenth':expected=n[0]*n[1];break;
 case'4:path':expected=n.reduce((a,b)=>a+b,0);break;
 case'6:marbles':{const m=p.story.match(/\d+/g).map(Number);expected=(m[0]-m[1])/m[2];break;}
 default:throw Error('Missing prompt check');}
 assert.equal(p.answer,expected,`${c.id}:${s.id}`);assert(Number.isInteger(expected));
 });
});
test('same seed is stable, new seeds offer substantial variety',()=>{
 for(const [cid,sid]of [[1,0],[1,1],[3,1],[8,6],[8,3],[7,2],[8,1]]){const c=campaigns[cid-1],s=c.scenes[sid];const variants=new Set();for(let i=0;i<100;i++){const p=G.make(s.puzzle,c,sid,'sample-'+i);assert.deepEqual(p,G.make(s.puzzle,c,sid,'sample-'+i));variants.add(JSON.stringify(p));}assert(variants.size>=8,`${cid}:${sid} has ${variants.size} variations`);}
 const seeds=new Set(Array.from({length:1000},()=>G.newSeed()));assert.equal(seeds.size,1000);
});
test('saved run seeds restore, old games and historical import stay classic',()=>{
 let s=E.importHistory();G.migrate(s,campaigns);assert.equal(s.runs[8],'classic');assert.equal(G.puzzle(s,campaigns[7],6,'explorer').answer,'042');
 s=E.fresh();delete s.runs;s.active=1;s.locals['1:0']={text:'42'};G.migrate(s,campaigns);assert.equal(s.runs[1],'classic');assert.equal(G.puzzle(s,campaigns[0],0,'explorer').answer,42);G.ensureRun(s,2);const copy=E.restore(JSON.stringify(s),campaigns);assert.deepEqual(copy,s);assert.deepEqual(G.puzzle(copy,campaigns[1],0,'explorer'),G.puzzle(s,campaigns[1],0,'explorer'));
 for(const bad of [null,[],{1:{version:2,seed:'abc'}},{1:{version:1,seed:42}},{19:'classic'}]){const x=E.fresh();x.runs=bad;assert.equal(E.restore(JSON.stringify(x),campaigns),null);}
});
module.exports={answer};
