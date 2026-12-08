const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../../games/legendary-adventurers/adventure-catalog.js'),G=require('../../games/legendary-adventurers/generator.js'),E=require('../../games/legendary-adventurers/engine.js'),H=require('../../games/legendary-adventurers/hint-policy.js'),P=require('../../games/legendary-adventurers/progress.js');

const runtime=(id,sid,mode='explorer',seed='pr2-audit')=>{
 const c=C.campaigns.find(x=>x.id===id),s=c.scenes.find(x=>x.id===sid);
 return G.puzzle(s,{seed,sceneId:sid,mode,adventure:c});
};
const perms=a=>a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(r=>[x,...r])):[[]];

test('PR 2 preserves 30 adventures, 169 chapters, all 6 classics, and mode parity across all 10 replaced scenes',()=>{
 assert.equal(C.visibleCampaigns.length,30);
 assert.equal(C.visibleCampaigns.reduce((n,c)=>n+c.scenes.length,0),169);
 for(const cid of [1,3,5,6,7,8])assert(C.visibleCampaigns.some(c=>c.id===cid));
 const replaced=[
  [27,'carnival-parade-followup-1','sequence'],
  [27,'carnival-parade-followup-2','memory'],
  [5,'diary','choice'],
  [5,'silent-cookie','performance'],
  [19,'rune-floor-followup-2','maze'],
  [11,'stamps','number'],
  [11,'packing','memory'],
  [11,'cocoa','number'],
  [9,'snacks','number'],
  [18,'square','small-assignment'],
  [18,'circuit','choice']
 ];
 for(const [cid,sid,expectedType]of replaced){
  const exp=runtime(cid,sid,'explorer'),ch=runtime(cid,sid,'challenge');
  assert.equal(exp.type,expectedType,`${cid}:${sid}`);
  assert.deepEqual(exp,ch,`${cid}:${sid} explorer/challenge parity`);
 }
});

test('3.1 Time Town: Lantern Crew unique solution Frog, Bat, Fox, Owl and Costume Basket backward recall',()=>{
 const crew=runtime(27,'carnival-parade-followup-1');
 const sols=perms(['Bat','Owl','Fox','Frog']).filter(o=>
  o.indexOf('Owl')===o.indexOf('Bat')+2&&
  o.indexOf('Fox')===o.indexOf('Owl')-1&&
  o.indexOf('Frog')<o.indexOf('Bat')
 );
 assert.deepEqual(sols,[['Frog','Bat','Fox','Owl']]);
 assert(E.validate(crew,'Frog Bat Fox Owl'));
 assert(!E.validate(crew,'Bat Owl Frog Fox'));

 for(let s=0;s<30;s++){
  const p=runtime(27,'carnival-parade-followup-2','explorer','tt-'+s);
  assert.equal(p.recallMode,'backward');
  assert.deepEqual(p.answer,[...p.items].reverse());
  assert(E.validate(p,[...p.items].reverse().join(' ')));
  assert(!E.validate(p,p.items.join(' ')));
 }
});

test('3.2 Candy Kingdom: diary missing-event deduction and non-overlapping nonshape cookie targets',()=>{
 const diary=runtime(5,'diary');
 assert.equal(diary.type,'choice');
 assert.equal(diary.factClues.length,3);
 assert(E.validate(diary,'The king waited for his guests.'));
 for(const opt of diary.options)if(opt!=='The king waited for his guests.')assert(!E.validate(diary,opt));

 const candy=C.campaigns.find(c=>c.id===5),unity=C.campaigns.find(c=>c.id===3).scenes.find(s=>s.id==='unity');
 const unityLabels=new Set([unity.puzzle.target.label,...(unity.generator?.variants||[]).map(v=>v.target.label)]);
 const cookieScene=candy.scenes.find(s=>s.id==='silent-cookie');
 const cookieAll=[cookieScene.puzzle,...cookieScene.generator.variants];
 assert.equal(cookieScene.puzzle.target.label,'Very sour');
 assert.equal(cookieAll.length,6);
 assert.equal(new Set(cookieAll.map(v=>v.target.label)).size,6);
 for(const v of cookieAll){
  assert(!unityLabels.has(v.target.label),`unexpected shape overlap: ${v.target.label}`);
  assert(H.hints(v).length>=2);
 }
});

test('3.3 Crooked Fountain: 5x5 directional-current canal maze enforces arrows and accepts all legal routes',()=>{
 const p=runtime(19,'rune-floor-followup-2');
 assert.deepEqual(p.currents,{'1,0':'down','1,1':'up','2,2':'right','3,2':'down','3,3':'right'});
 const example=['down','down','right','right','right','down','right','down'];
 assert.deepEqual(E.shortestMaze(p),example);
 assert(E.validate(p,{position:[4,4],moves:example}));
 // Loop (1,0) <-> (1,1): cannot exit (1,0) except down, nor (1,1) except up
 assert.deepEqual(E.mazeMove([1,0],'right',p),[1,0]);
 assert.deepEqual(E.mazeMove([1,0],'left',p),[1,0]);
 assert.deepEqual(E.mazeMove([1,0],'down',p),[1,1]);
 assert.deepEqual(E.mazeMove([1,1],'down',p),[1,1]);
 assert.deepEqual(E.mazeMove([1,1],'left',p),[1,1]);
 assert.deepEqual(E.mazeMove([1,1],'up',p),[1,0]);
 assert(!E.validate(p,{position:[4,4],moves:['right','down','right']}));
 assert(!E.validate(p,{position:[4,4],moves:[]}));
 // Alternate valid longer legal route via (2,4) backtrack and (0,2)->(1,2)->(2,2)->(3,2)->(3,3)->(4,3)->(4,4)
 const longer=['down','down','right','left','right','right','right','down','right','down'];
 assert(E.validate(p,{position:[4,4],moves:longer}));
});

test('3.4 Penguin stamps/packing/cocoa and Moonbase snacks validate accurately without old generator pools',()=>{
 const stamps=runtime(11,'stamps');
 assert.equal(stamps.visualGroups.length,2);
 assert.equal(stamps.answer,5);
 assert(E.validate(stamps,'5'));
 assert(!E.validate(stamps,'6'));
 assert(!E.validate(stamps,'24'));

 const packing=runtime(11,'packing');
 assert.equal(packing.recallMode,'missing-object');
 assert.equal(packing.items.length,5);
 assert.equal(packing.remainingItems.length,4);
 assert(E.validate(packing,'Rope'));
 for(const item of packing.remainingItems)assert(!E.validate(packing,item));
 // Malformed missing-object variant rejected by catalog validator
 const badCat=structuredClone(C.campaigns);
 const badScene=badCat.find(c=>c.id===11).scenes.find(s=>s.id==='packing');
 badScene.puzzle.remainingItems=['Hat','Fish','Rope','Bell','Map'];
 assert.throws(()=>C.validate(badCat));

 const cocoa=runtime(11,'cocoa');
 assert.equal(cocoa.visualCards.length,3);
 assert.equal(cocoa.answer,3);
 assert(E.validate(cocoa,'3'));
 assert(!E.validate(cocoa,'4'));

 const snacks=runtime(9,'snacks');
 assert.equal(snacks.visualCards.length,2);
 assert.equal(snacks.answer,4);
 assert(E.validate(snacks,'4'));
 assert(!E.validate(snacks,'2'));
 assert(!E.validate(snacks,'6'));
});

test('3.5 Starlight Observatory: magic triangle accepts all 6 of 720 permutations; rotated sky chart has 4 distinct non-mirror grids',()=>{
 const tri=runtime(18,'square');
 assert.equal(tri.spaceLayout,'triangle');
 const lines=[[0,1,2],[2,3,4],[4,5,0]];
 const validPerms=[];
 for(const perm of perms(['1','2','3','4','5','6'])){
  const ok=lines.every(line=>line.reduce((s,idx)=>s+Number(perm[idx]),0)===10);
  if(ok)validPerms.push(perm);
  assert.equal(E.validate(tri,perm),ok);
 }
 assert.equal(validPerms.length,6);

 const chart=runtime(18,'circuit');
 assert.equal(chart.choiceCards.length,4);
 assert.deepEqual(chart.answers,['Chart B']);
 const cw=pts=>pts.map(([x,y])=>[2-y,x]);
 const norm=pts=>pts.map(([x,y])=>`${x},${y}`).sort().join('|');
 const orig=chart.starGrid.stars;
 assert.equal(norm(chart.choiceCards[1].stars),norm(cw(orig)));
 assert.equal(new Set(chart.choiceCards.map(c=>norm(c.stars))).size,4);
 const mirH=orig.map(([x,y])=>[2-x,y]),mirV=orig.map(([x,y])=>[x,2-y]);
 for(const card of chart.choiceCards){
  assert.notEqual(norm(card.stars),norm(mirH));
  assert.notEqual(norm(card.stars),norm(mirV));
  assert(!/clockwise|original|correct|solution/i.test(card.ariaLabel));
  assert.equal(E.validate(chart,card.value),card.value==='Chart B');
 }
});

test('stateVersion bumps on replaced PR 2 scenes reset only those scenes while preserving completions and unrelated progress',()=>{
 const s=P.fresh();
 for(const [cid,sid]of[[5,'diary'],[5,'silent-cookie'],[19,'rune-floor-followup-2'],[27,'carnival-parade-followup-1'],[11,'packing'],[18,'square']]){
  const c=C.campaigns.find(x=>x.id===cid),a=P.getAdventure(s,c);
  if(!a.completedScenes.includes(sid))a.completedScenes.push(sid);
  a.puzzles[sid]={text:'stale',hintsShown:1};
  const untouched=c.scenes.find(x=>!['diary','silent-cookie','rune-floor-followup-2','carnival-parade-followup-1','carnival-parade-followup-2','stamps','packing','cocoa','snacks','square','circuit'].includes(x.id));
  a.puzzles[untouched.id]={text:'keep-me',stateVersion:untouched.stateVersion};
 }
 const next=P.normalize(s);
 for(const [cid,sid]of[[5,'diary'],[5,'silent-cookie'],[19,'rune-floor-followup-2'],[27,'carnival-parade-followup-1'],[11,'packing'],[18,'square']]){
  const c=C.campaigns.find(x=>x.id===cid),sc=c.scenes.find(x=>x.id===sid);
  assert(next.adventures[cid].completedScenes.includes(sid));
  assert.deepEqual(next.adventures[cid].puzzles[sid],{stateVersion:sc.stateVersion});
  const untouched=c.scenes.find(x=>!['diary','silent-cookie','rune-floor-followup-2','carnival-parade-followup-1','carnival-parade-followup-2','stamps','packing','cocoa','snacks','square','circuit'].includes(x.id));
  assert.equal(next.adventures[cid].puzzles[untouched.id].text,'keep-me');
 }
});
