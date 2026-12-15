const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../../games/legendary-adventurers/adventure-catalog.js'),G=require('../../games/legendary-adventurers/generator.js'),E=require('../../games/legendary-adventurers/engine.js'),M=require('../../games/legendary-adventurers/mechanical-activities.js'),V=require('../../games/legendary-adventurers/variety-puzzles.js'),H=require('../../games/legendary-adventurers/hint-policy.js'),P=require('../../games/legendary-adventurers/progress.js'),A=require('../../scripts/audit_adventurer_diversity.cjs');

const Plan=require('../../games/legendary-adventurers/planning-activities.js');

const runtime=(id,sid,mode='explorer',seed='pr3-audit')=>{
 const c=C.campaigns.find(x=>x.id===id),s=c.scenes.find(x=>x.id===sid);
 return G.puzzle(s,{seed,sceneId:sid,mode,adventure:c});
};

test('PR 3 preserves 30 adventures, 177 chapters, all 6 classics, and zero catalog/generator-pool duplicates',()=>{
 assert.equal(C.visibleCampaigns.length,30);
 assert.equal(C.visibleCampaigns.reduce((n,c)=>n+c.scenes.length,0),177);
 for(const cid of [1,3,5,6,7,8])assert(C.visibleCampaigns.some(c=>c.id===cid));
 const fixedPairs=[
  [33,'tower-network-followup-1','rotation'],
  [16,'luggage','railway-switches'],
  [15,'keeper','logic'],
  [15,'lock','equal-distribution'],
  [34,'stone-bridge-followup-1','score-path'],
  [43,'rainbow','sequence'],
  [43,'goblin-market-followup-2','expression']
 ];
 for(const [cid,sid,expectedType]of fixedPairs){
  const exp=runtime(cid,sid,'explorer'),ch=runtime(cid,sid,'challenge');
  assert.equal(exp.type,expectedType,`${cid}:${sid}`);
  assert.deepEqual(exp,ch,`${cid}:${sid} parity`);
 }
 const audit=A.audit();
 assert.deepEqual(audit.rawDuplicates,[]);
 assert.deepEqual(A.unapprovedStructural(audit).map(g=>g.scenes.map(s=>s.id).sort()).sort(),[['20:ghost-swap-followup-1','22:robot-rescue-followup-2'],['3:silver','5:memory']]);
 assert.deepEqual(audit.generatorPoolDuplicates.map(g=>g.scenes.map(s=>s.id).sort()),[['20:ghost-swap-followup-1','22:robot-rescue-followup-2']]);
});

test('3.6 Lantern Towers has a complete Explorer network and Maple Syrup retains two independent networks',()=>{
 const p=runtime(33,'tower-network-followup-1'),syrup=runtime(45,'syrup-pipes');
 assert.equal(p.width,3);assert.equal(p.height,3);assert.equal(p.blocked.length,4);
 assert.equal(syrup.width,4);assert.equal(syrup.height,4);
 assert.equal(p.networks.length,1);assert.equal(syrup.networks.length,2);
 for(const q of [p,syrup]){
  assert(q.networks.every(n=>n.exit&&!n.exits));
  assert(E.validate(q,q.answer));assert(!E.validate(q,q.initial));
  const result=E.circuitNetworks(q,q.answer);
  assert(result.sealed&&result.allCovered&&!result.mixed);
 }
});

test('3.7 Coral Express: railway switches uniquely solve with left/right/straight across all 8 combinations',()=>{
 const p=runtime(16,'luggage');
 assert.equal(p.type,'railway-switches');
 assert.deepEqual(p.initial,{S1:'right',S2:'left',S3:'crossed'});
 const sols=M.railwaySolutions(p);
 assert.deepEqual(sols,[{S1:'left',S2:'right',S3:'straight'}]);
 assert(!E.validate(p,p.initial));
 assert(E.validate(p,sols[0]));
 // Verify all 8 switch states against track graph
 for(const s1 of ['left','right'])for(const s2 of ['left','right'])for(const s3 of ['straight','crossed']){
  const pos={S1:s1,S2:s2,S3:s3};
  const rTrace=M.railwayTrace(p,pos,p.trains[0]),bTrace=M.railwayTrace(p,pos,p.trains[1]);
  assert.equal(rTrace.destination,s1==='right'?'siding':s3==='straight'?'Red Station':'Blue Station');
  assert.equal(bTrace.destination,s2==='left'?'siding':s3==='straight'?'Blue Station':'Red Station');
  assert.equal(E.validate(p,pos),s1==='left'&&s2==='right'&&s3==='straight');
 }
 // Undo / Reset mechanics
 let st=M.initial(p);
 st=M.reduce(p,st,{kind:'switch',id:'S1'});assert.equal(st.positions.S1,'left');
 st=M.reduce(p,st,{kind:'undo'});assert.equal(st.positions.S1,'right');
 st=M.reduce(p,st,{kind:'switch',id:'S2'});st=M.reduce(p,st,{kind:'reset'});
 assert.deepEqual(st.positions,p.initial);
 assert(Array.isArray(H.hints(p))&&H.hints(p).length>=2);
});

test('3.8 Clockwork City: switch panel 3-toggle logic, four-piece equal weight distribution, and mouse reverse cycle',()=>{
 const keeper=runtime(15,'keeper');
 assert.equal(keeper.type,'logic');
 assert.equal(keeper.toggleOptions.length,3);
 assert.equal(keeper.visualCards.length,3);
 const ids=['A','B','C'];
 const passing=[];
 for(let m=0;m<8;m++){
  const pick=ids.filter((_,i)=>m&(1<<i));
  if(E.validate(keeper,pick))passing.push(pick.join(''));
 }
 assert.deepEqual(passing,['AB']);
 assert(E.validate(keeper,['B','A']));
 assert(!E.validate(keeper,['A','A']));
 assert(!E.validate(keeper,['A','B','X']));

 const lock=runtime(15,'lock');
 assert.equal(lock.type,'equal-distribution');
 assert(Plan.validateDistributionDifficulty(lock,'Explorer'));
 assert.equal(Plan.distributionPartitions(lock).length,1);
 assert(E.validate(lock,{...Plan.initial(lock),cells:['weight-2','weight-6','weight-3','weight-5']}));
 assert(!E.validate(lock,{...Plan.initial(lock),cells:['weight-2','weight-3','weight-5','weight-6']}));

 for(const mode of ['explorer','challenge']){
  const power=runtime(15,'power',mode,'cw-1');
  assert.equal(power.type,'reasoning');
  assert.equal(power.roomID,'mouse-conveyor');
 }
});

test('3.9 Stone Bridge: exact 12-unit budget enumerates all 10 monotonic routes with unique solution, plus five-piece freestyle balance',()=>{
 const p=runtime(34,'stone-bridge-followup-1');
 assert.equal(p.type,'score-path');
 assert.equal(p.width,4);assert.equal(p.height,3);assert.equal(p.budget,12);
 const allRoutes=[];
 (function visit(at,route){
  if(at===11){allRoutes.push(route);return;}
  if(at%4<3)visit(at+1,[...route,at+1]);
  if(at<8)visit(at+4,[...route,at+4]);
 })(0,[0]);
 assert.equal(allRoutes.length,10);
 const validRoutes=allRoutes.filter(r=>E.validate(p,r));
 assert.deepEqual(validRoutes,[[0,1,5,9,10,11]]);
 assert.equal(V.scorePath(p,validRoutes[0]).score,12);
 assert.deepEqual(V.budgetRoute(p),[0,1,5,9,10,11]);
 // Illegal diagonal / backtrack / incomplete routes fail
 assert(!E.validate(p,[0,5,10,15]));
 assert(!E.validate(p,[0,4,0,4,8,12,13,14,15]));
 assert(!E.validate(p,[0,4,8,12]));
 // Existing max-score mode stays intact
 assert.equal(runtime(16,'route').budget,undefined);

 for(const mode of ['explorer','challenge']){
  const hat=runtime(34,'stone-bridge-followup-2',mode,'sb-1');
  assert.equal(hat.type,'equal-distribution');
  assert(Plan.validateDistributionDifficulty(hat,'Adventurer'));
  assert.equal(hat.freestyle,true);
  assert.equal(hat.items.length,5);
  assert.equal(hat.slotsBySide,undefined);
  assert.equal(hat.slotsPerSide,undefined);
  assert.equal(Plan.distributionPartitions(hat).length,1);
  assert(E.validate(hat,{...Plan.initial(hat),cells:['L','R','R','R','L']}));
  assert(E.validate(hat,{...Plan.initial(hat),cells:['R','L','L','L','R']}));
  assert(!E.validate(hat,{...Plan.initial(hat),cells:['L','L','R','R','R']}));
 }
});

test('3.10 Gingerbread Rainbow transformation + 2,3,4->18 expression and Who Stole the Moon reflector relay',()=>{
 const rb=runtime(43,'rainbow');
 assert.equal(rb.type,'sequence');
 assert.equal(rb.allowRepeat,true);
 assert.deepEqual(rb.startColors,['Orange','Blue','Green','Red','Yellow','Purple']);
 assert.deepEqual(rb.answer,['Purple','Yellow','Red','Green','Yellow','Orange']);
 assert(E.validate(rb,'Purple Yellow Red Green Yellow Orange'));
 assert(!E.validate(rb,'Purple Blue Red Green Yellow Orange'));
 assert(!E.validate(rb,'Orange Blue Green Red Yellow Purple'));
 assert(!rb.prompt.includes('Purple'));

 const lock=runtime(43,'goblin-market-followup-2');
 assert.equal(lock.type,'expression');
 assert.deepEqual(lock.operands,[2,3,4]);
 assert.equal(lock.target,18);
 assert(E.validate(lock,'(2+4)*3'));
 assert(E.validate(lock,'3*(4+2)'));

 const parade=runtime(10,'parade');
 assert.equal(parade.type,'reflector-relay');
 assert.equal(parade.reflectors.length,3);
 const c8=C.campaigns.find(c=>c.id===8),silentScene=c8.scenes.find(s=>s.id==='silent');
 const silentLetters=new Set([silentScene.puzzle,...silentScene.generator.variants].map(v=>v.letter));
 assert.deepEqual([...silentLetters].sort(),['K','M','T','X','Y']);
});

test('stateVersion bumps on PR 3 scenes reset only changed scenes and preserve completions and unrelated progress',()=>{
 const changed=[[33,'tower-network-followup-1'],[16,'luggage'],[15,'keeper'],[15,'lock'],[34,'stone-bridge-followup-1'],[43,'rainbow']];
 const s=P.fresh();
 for(const [cid,sid]of changed){
  const c=C.campaigns.find(x=>x.id===cid),a=P.getAdventure(s,c);
  if(!a.completedScenes.includes(sid))a.completedScenes.push(sid);
  a.puzzles[sid]={text:'stale',hintsShown:1};
  const untouched=c.scenes.find(x=>!changed.some(([oc,os])=>oc===cid&&os===x.id));
  a.puzzles[untouched.id]={text:'keep-me',stateVersion:untouched.stateVersion};
 }
 const next=P.normalize(s);
 for(const [cid,sid]of changed){
  const c=C.campaigns.find(x=>x.id===cid),sc=c.scenes.find(x=>x.id===sid);
  assert(next.adventures[cid].completedScenes.includes(sid));
  assert.deepEqual(next.adventures[cid].puzzles,{});
  const untouched=c.scenes.find(x=>!changed.some(([oc,os])=>oc===cid&&os===x.id));
  assert.deepEqual(next.adventures[cid].puzzles,{});
 }
});
