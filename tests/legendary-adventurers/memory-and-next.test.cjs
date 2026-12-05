const test=require('node:test'),assert=require('node:assert/strict');
const S=require('../../games/legendary-adventurers/solo-challenges.js'),E=require('../../games/legendary-adventurers/engine.js'),G=require('../../games/legendary-adventurers/generator.js'),H=require('../../games/legendary-adventurers/hint-policy.js'),C=require('../../games/legendary-adventurers/adventure-catalog.js'),{fixture}=require('./bonus-dom-support.cjs');
function click(a,text){const b=a.$('puzzleControls').querySelectorAll('button').find(b=>b.textContent===text);assert(b,'Missing '+text);b.click();}
function countState(){let s=E.fresh();const c=C.campaigns.find(c=>c.id===2);s.active=2;s.runs[2]={version:1,seed:'memory-regression'};s.positions[2]=3;for(let i=0;i<3;i++)s=E.complete(s,2,i,c.scenes[i].reward);return s;}
function done(s,c){for(let i=0;i<c.scenes.length;i++)s=E.complete(s,c.id,i,c.scenes[i].reward);s.completed.push(c.id);s.positions[c.id]=c.scenes.length;return s;}
test('memory maximum is seeded, stable and covers 4–10; all possible human choices can finish without Bella repeating',()=>{
 const c=C.campaigns.find(c=>c.id===2),seen=new Set();for(let n=0;n<150;n++){const s=E.fresh();s.runs[2]={version:1,seed:'memory-'+n};const p=G.puzzle(s,c,3,'explorer');assert.equal(p.type,'number-memory');assert.deepEqual(G.puzzle(s,c,3,'explorer'),p);seen.add(p.max);assert.deepEqual(H.hints(p),[]);}assert.deepEqual([...seen].sort((a,b)=>a-b),[4,5,6,7,8,9,10]);
 for(let max=4;max<=10;max++){const p={type:'number-memory',max,memorySeed:'bounded-'+max};let wins=0;
  function visit(numbers){const r=S.memoryRound(p,numbers);if(r.won){wins++;assert(E.validate(p,numbers));return;}if(r.turn==='bella'){const n=S.bellaNumber(p,numbers);assert(!numbers.includes(n));visit([...numbers,n]);return;}for(let n=1;n<=max;n++){if(numbers.includes(n)){assert(S.memoryRound(p,[...numbers,n]).failed);assert(!E.validate(p,[...numbers,n]));}else visit([...numbers,n]);}}
  visit([]);assert(wins>0);assert(!E.validate(p,Array(max).fill(1)));assert(!E.validate(p,Array.from({length:max},(_,i)=>i)));
 }
});
test('memory UI hides past choices, resumes Bella on reload, cancels turns on navigation, loses on repeats and retries without extra stars',()=>{
 let a=fixture({main:countState(),hash:'#adventure-2'});const p=G.puzzle(countState(),C.campaigns.find(c=>c.id===2),3,'explorer');assert.equal(a.$('puzzleControls').querySelectorAll('input').length,0);assert(a.$('helpControls').hidden);assert.equal(a.$('hintArea').children.length,0);
 click(a,'1');assert.equal(a.$('memoryLatest').textContent,'You chose1');assert(a.$('puzzleControls').querySelectorAll('button').every(b=>b.disabled));const saved=JSON.parse(a.campaignBytes());a.route('#map');a.tick();assert.deepEqual(JSON.parse(a.campaignBytes()).locals['2:3'].memoryNumbers,[1]);
 a=fixture({main:saved,hash:'#adventure-2'});assert.equal(a.$('memoryLatest').textContent,'You chose1');a.tick();const numbers=JSON.parse(a.campaignBytes()).locals['2:3'].memoryNumbers;assert.equal(numbers.length,2);assert.equal(a.$('memoryLatest').textContent,'Bella chose'+numbers[1]);assert.equal(a.$('puzzleControls').querySelectorAll('.memory-number').length,1);assert(a.$('puzzleControls').querySelectorAll('button').every(b=>!b.disabled));
 click(a,'1');assert.match(a.$('puzzleControls').textContent,/You lost this attempt/);assert(a.$('next').hidden);assert.equal(E.stars(JSON.parse(a.campaignBytes()),2),3);a.tick();click(a,'Try again');assert.equal(a.$('memoryLatest').textContent,'You start.?');
 for(let turn=0;turn<10&&a.$('next').hidden;turn++){const used=JSON.parse(a.campaignBytes()).locals['2:3'].memoryNumbers||[];click(a,String(Array.from({length:p.max},(_,i)=>i+1).find(n=>!used.includes(n))));a.tick();}
 assert(!a.$('next').hidden);assert.equal(E.stars(JSON.parse(a.campaignBytes()),2),4);assert.equal(a.$('hintArea').children.length,0);a=fixture({main:JSON.parse(a.campaignBytes()),hash:'#adventure-2'});assert.equal(E.stars(JSON.parse(a.campaignBytes()),2),4);assert(!a.$('next').hidden);
});
test('completion next skips completed adventures, resumes an unfinished step, wraps to remaining work and disappears only when everything is complete',()=>{
 const catalog=C.visibleCampaigns;let s=E.fresh();for(const c of catalog.slice(0,4))s=done(s,c);const target=catalog[4];s=E.complete(s,target.id,0,target.scenes[0].reward);s.positions[target.id]=0;
 let a=fixture({main:s,hash:'#adventure-'+catalog[0].id});a.$('completionNext').click();assert.equal(JSON.parse(a.campaignBytes()).active,target.id);assert.equal(JSON.parse(a.campaignBytes()).positions[target.id],1);
 s=E.fresh();for(const c of catalog)s=done(s,c);a=fixture({main:s,hash:'#adventure-'+catalog.at(-1).id});assert(a.$('completionNext').hidden);assert.match(a.$('completionNextTitle').textContent,/All challenges are complete/);
 const c=catalog.find(c=>c.reasoningID&&c.scenes.length===3);s=E.fresh();s=E.complete(s,c.id,0,c.scenes[0].reward);s=E.complete(s,c.id,2,c.scenes[2].reward);a=fixture({main:s,hash:'#adventure-'+c.id});a.$('bonusContinue').click();assert.equal(JSON.parse(a.campaignBytes()).positions[c.id],1);
});
