const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../../games/legendary-adventurers/adventure-catalog.js');
const G=require('../../games/legendary-adventurers/generator.js');
const E=require('../../games/legendary-adventurers/engine.js');
const P=require('../../games/legendary-adventurers/planning-activities.js');
const J=require('../../games/legendary-adventurers/jug-activities.js');
const I=require('../../games/legendary-adventurers/inspection-activities.js');
const Img=require('../../games/legendary-adventurers/image-activities.js');
const Gear=require('../../games/legendary-adventurers/gear-activities.js');
const Listen=require('../../games/legendary-adventurers/listening-audio.js');
const Store=require('../../games/legendary-adventurers/progress.js');

const byId=id=>C.campaigns.find(c=>c.id===id);

test('Batch 4 catalog totals, IDs 44-46, chapter counts, attribution and save preservation',()=>{
 assert(C.validate());
 assert.equal(C.campaigns.length,30);
 assert.equal(C.campaigns.reduce((n,c)=>n+c.scenes.length,0),169);
 assert.equal(new Set(C.campaigns.map(c=>c.id)).size,30);

 const spy=byId(44),syrup=byId(45),hw=byId(46);
 assert.equal(spy.title,"Oops! I'm a Spy! 🔊");
 assert.equal(spy.icon,'🕵️');
 assert.equal(spy.rating,'Adventurer');
 assert.equal(spy.scenes.length,6);

 assert.equal(syrup.title,'The Day It Rained Maple Syrup');
 assert.equal(syrup.icon,'🍁');
 assert.equal(syrup.rating,'Adventurer');
 assert.equal(syrup.attribution,'Inspired by an original story by Shirley Qi.');
 assert.equal(syrup.scenes.length,6);

 assert.equal(hw.title,'My Homework Grew Wings!');
 assert.equal(hw.version,2);
 assert.equal(hw.icon,'✏️');
 assert.equal(hw.rating,'Adventurer');
 assert.equal(hw.attribution,'Inspired by an original story by Bella Qi.');
 assert.equal(hw.scenes.length,6);

 // Bella's dream reveal must NOT leak before the ending
 const preEnding=(hw.subtitle+' '+hw.scenes.map(s=>s.title+' '+s.story+' '+s.after+' '+(s.puzzle.prompt||'')).join(' ')).toLowerCase();
 for(const spoiler of ['dream','wakes','pillow','cat slept','was a dream'])assert(!preEnding.includes(spoiler),`spoiler leaked: ${spoiler}`);
 assert(hw.ending.toLowerCase().includes('it was a dream')&&hw.ending.toLowerCase().includes('pillow'));

 // Version 2 reset affects Adventure 46 while preserving unrelated saves
 const saved=Store.fresh();
 saved.adventures['27']={version:2,seed:'keep-27',currentScene:'clock-portal',completedScenes:['time-mystery'],puzzles:{}};
 saved.adventures['46']={version:1,seed:'old-46',currentScene:'homework-note',completedScenes:['homework-footprints'],puzzles:{}};
 const norm=Store.normalize(saved);
 assert.deepEqual(norm.adventures['27'].completedScenes,['time-mystery']);
 assert.equal(norm.adventures['46'].version,2);
 assert.deepEqual(norm.adventures['46'].completedScenes,[]);
});

test('Catalog inspection policy — valid displayMode and <=4 plain-text objects use inline or discoveryReason',()=>{
 for(const c of C.campaigns){
  for(const s of c.scenes){
   const variants=[s.puzzle,...(s.generator?.variants||[])];
   for(const p of variants){
    if(!p||p.type!=='inspection'||!Array.isArray(p.objects))continue;
    if(p.displayMode!==undefined){
     assert(p.displayMode==='single'||p.displayMode==='inline',`${c.id}:${s.id} invalid displayMode ${p.displayMode}`);
    }
    const isPlainShort=p.objects.length<=4&&p.objects.every(o=>!o.visual&&!o.diagram&&String(o.details||o.text||o.clue||'').length<=120);
    if(isPlainShort){
     assert(p.displayMode==='inline'||Boolean(p.discoveryReason),`${c.id}:${s.id} short plain-text inspection must use inline or discoveryReason`);
    }
   }
  }
 }
});

test('AdventureListening lifecycle — 5x repeat, rapid restart, stale events, failure without transcript leak, async resume, mode switching',async()=>{
 const modPath=require.resolve('../../games/legendary-adventurers/listening-audio.js');
 const saved={
  window:globalThis.window,
  SpeechSynthesisUtterance:globalThis.SpeechSynthesisUtterance,
  speechSynthesis:globalThis.speechSynthesis,
  AudioContext:globalThis.AudioContext,
  webkitAudioContext:globalThis.webkitAudioContext,
  AdventureSpeech:globalThis.AdventureSpeech
 };
 const utterances=[];
 let cancelCount=0;
 let speakHook=null;
 let resumeMode='resolve';
 const oscLog=[];
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 try{
  globalThis.window=globalThis;
  globalThis.AdventureSpeech={stop(){}};
  globalThis.SpeechSynthesisUtterance=function(t){
   this.text=t;this.rate=1;this.onstart=null;this.onend=null;this.onerror=null;
  };
  globalThis.speechSynthesis={
   speaking:false,pending:false,
   cancel(){cancelCount++;this.speaking=false;},
   speak(u){utterances.push(u);this.speaking=true;if(speakHook)speakHook(u);}
  };
  let lastCtx=null;
  globalThis.AudioContext=function(){
   lastCtx=this;
   this.state=resumeMode==='sync'?'running':'suspended';
   this.currentTime=10;
   this.destination={};
   this.resume=()=>resumeMode==='reject'?Promise.reject(new Error('blocked')):Promise.resolve().then(()=>{this.state='running';});
   this.createOscillator=()=>({
    type:'sine',
    frequency:{setValueAtTime(){}},
    connect(){},
    start(t){oscLog.push({op:'start',t});},
    stop(t){oscLog.push({op:'stop',t});}
   });
   this.createGain=()=>({
    gain:{setValueAtTime(){},exponentialRampToValueAtTime(){},linearRampToValueAtTime(){}},
    connect(){}
   });
   this.close=()=>{};
  };
  globalThis.webkitAudioContext=globalThis.AudioContext;
  delete require.cache[modPath];
  const L=require(modPath);

  // 1. 5x repeat
  let endCount=0;
  for(let i=0;i<5;i++){
   assert.equal(L.speakClip('hello spy',{clipId:'main',onEnd:()=>endCount++}),true);
   const u=utterances.at(-1);
   u.onstart?.();
   assert(L.activeSession(),'active session expected during speech');
   u.onend?.();
  }
  assert.equal(utterances.length,5);
  assert.equal(endCount,5);
  assert(!L.activeSession()||!L.activeSession().clipId);

  // 2 & 3. Rapid restart during play + stale onend/onerror ignored
  let s1Ended=false,s1Errored=false,s2Ended=false;
  L.speakClip('first',{clipId:'w1',onEnd:()=>{s1Ended=true;},onError:()=>{s1Errored=true;}});
  const u1=utterances.at(-1);
  u1.onstart?.();
  const cBefore=cancelCount;
  L.speakClip('second',{clipId:'w1',onEnd:()=>{s2Ended=true;}});
  const u2=utterances.at(-1);
  assert(cancelCount>cBefore,'restart should cancel active speech');
  const s2=L.activeSession();
  assert(s2);
  u1.onend?.();
  u1.onerror?.({error:'canceled'});
  assert.equal(s1Ended,false);
  assert.equal(s1Errored,false);
  assert.equal(s2Ended,false);
  assert(L.activeSession(),'active session must survive stale events');
  u2.onend?.();
  assert.equal(s2Ended,true);

  // 4. Failure without leaking secret text
  const errCalls=[];
  speakHook=u=>{setTimeout(()=>u.onerror?.({error:'synthesis-failed'}),5);};
  L.speakClip('TOP SECRET PHRASE',{clipId:'main',onError:(code,msg)=>errCalls.push({code,msg})});
  await wait(25);
  assert.equal(errCalls.length,1);
  assert(!JSON.stringify(errCalls).includes('TOP SECRET'));
  speakHook=null;

  // 5. Async AudioContext.resume() resolve & reject
  const oscBefore=oscLog.length;
  resumeMode='resolve';
  const toneErrs=[];
  L.playTones(['Low','Middle'],{clipId:'tones',onError:c=>toneErrs.push(c)});
  await wait(30);
  assert.equal(toneErrs.length,0);
  assert(oscLog.length>oscBefore,'tones should schedule after async resume resolves');

  resumeMode='reject';
  if(lastCtx)lastCtx.state='suspended';
  const rejErrs=[];
  L.playTones(['Low'],{clipId:'tones',onError:c=>rejErrs.push(c)});
  await wait(30);
  assert.deepEqual(rejErrs,['resume-rejected']);

  // 6. Mode switching speech <-> tones <-> preview
  resumeMode='resolve';
  L.speakClip('switch test',{clipId:'main'});
  const cBeforeTone=cancelCount;
  L.playTones(['High'],{clipId:'main'});
  assert(cancelCount>cBeforeTone,'switching speech -> tones cancels speech');
  await wait(20);
  L.previewTone('Low');
  await wait(20);
  L.speakClip('back to speech',{clipId:'main'});
  L.stop();
 }finally{
  delete require.cache[modPath];
  for(const [k,v] of Object.entries(saved)){
   if(v===undefined)delete globalThis[k];
   else globalThis[k]=v;
  }
 }
});

test('ID 44 Spy School — spoken clues match answers, tones use 330/550/880 Hz, variants stay valid',()=>{
 assert.deepEqual(Listen.TONES,{Low:330,Middle:550,High:880});
 // Audio failure fallback never throws
 let errCode='';
 assert.equal(Listen.speakClip('test',{onError:c=>{errCode=c;}}),false);
 assert.equal(errCode,'unavailable');
 const badHintRe=/\b(play|replay|slower|transcript|sound pattern)\b/i;
 for(const idx of [0,2]){
  const sc=byId(44).scenes[idx];
  const hints=sc.hints||sc.puzzle.hints||[];
  for(const h of hints)assert(!badHintRe.test(h),`44:${sc.id} stale audio hint: ${h}`);
 }

 const spy=byId(44);
 // Ch 1: spy-entrance base + variants spoken text matches answer order
 const ch1=spy.scenes[0];
 for(const p of [ch1.puzzle,...ch1.generator.variants]){
  assert.equal(p.answer.length,3);
  const t=p.listening.text.toLowerCase();
  const i0=t.indexOf(p.answer[0].toLowerCase()),i1=t.indexOf(p.answer[1].toLowerCase()),i2=t.indexOf(p.answer[2].toLowerCase());
  assert(i0>=0&&i1>i0&&i2>i1,`spoken order mismatch: ${p.listening.text}`);
  assert(E.validate(p,p.answer.join(' ')));
  assert(!E.validate(p,[...p.answer].reverse().join(' ')));
 }

 // Ch 2: spy-sounds 4-tone patterns with repeats
 const ch2=spy.scenes[1];
 for(const p of [ch2.puzzle,...ch2.generator.variants]){
  assert.equal(p.listening.kind,'tones');
  assert.equal(p.listening.tones.length,4);
  assert.deepEqual(p.answer,p.listening.tones);
  assert(E.validate(p,p.answer.join(' ')));
 }

 // Ch 3: spy-hallway ordered movement stays in 5x5 board and reaches exact end
 const ch3=spy.scenes[2];
 const numWords={one:1,two:2,three:3,four:4,five:5,1:1,2:2,3:3,4:4,5:5};
 for(const p of [ch3.puzzle,...ch3.generator.variants]){
  const parsedMoves=[];
  const re=/\b(up|down|left|right)\s*,\s*(one|two|three|four|five|\d+)\s+steps?\b/gi;
  let m;
  while((m=re.exec(p.listening.text))!==null){
   const dir=m[1].toLowerCase(),n=numWords[m[2].toLowerCase()];
   for(let k=0;k<n;k++)parsedMoves.push(dir);
  }
  assert.deepEqual(parsedMoves,p.expectedMoves,'direction-first spoken clue must match expectedMoves');
  let pos=[...p.start];
  for(const d of p.expectedMoves){
   const next=E.mazeMove(pos,d,p);
   assert.notDeepEqual(next,pos,'move must stay inside 5x5 board');
   pos=next;
  }
  assert.deepEqual(pos,p.end);
  assert(E.validate(p,{position:pos,moves:p.expectedMoves}));
  assert(!E.validate(p,{position:pos,moves:['right']}));
 }

 // Ch 4: spy-radio digits match spoken clues and hints do not leak hidden numbers
 const ch4=spy.scenes[3];
 const numWord={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9};
 for(const p of [ch4.puzzle,...ch4.generator.variants]){
  const m=p.listening.text.match(/first digit is (\w+)\. The second digit is (\w+) more than the first\. The last digit is half of the first\./i);
  assert(m,`unexpected radio clue format: ${p.listening.text}`);
  const d1=numWord[m[1].toLowerCase()],d2=d1+numWord[m[2].toLowerCase()],d3=d1/2;
  assert.equal(p.answer,`${d1}${d2}${d3}`);
  assert(E.validate(p,p.answer));
 }
 assert(!ch4.hints.join(' ').includes('462'));

 // Ch 5: spy-investigation intersection uniquely identifies Fox
 const ch5=spy.scenes[4].puzzle;
 assert.equal(ch5.listening.clips.length,2);
 assert.equal(ch5.displayMode,'inline');
 assert.equal(ch5.objects.length,3);
 assert(ch5.objects.every(o=>String(o.label||o.name||'').length<=16&&String(o.details||o.text||o.clue||'').length<=60));
 assert.equal(ch5.fields[0].presentation,'compact');
 assert(I.validate(ch5,{spy:'fox'}));
 assert(!I.validate(ch5,{spy:'rabbit'}));
 assert(!I.validate(ch5,{spy:'duck'}));

 // Ch 6: spy-final all 4 color+symbol combinations uniquely identify one box
 const ch6=spy.scenes[5];
 const seenAns=new Set();
 for(const p of [ch6.puzzle,...ch6.generator.variants]){
  const ans=p.answers[0],card=p.choiceCards.find(c=>c.value===ans);
  assert(p.listening.clips[0].text.toLowerCase().includes(card.boxColor));
  assert(p.listening.clips[1].text.toLowerCase().includes(card.symbol));
  assert(E.validate(p,ans));
  seenAns.add(ans);
 }
 assert.deepEqual([...seenAns].sort(),['A','B','C','D']);
});

test('ID 45 Maple Syrup — flour, rescue cart, battery subset, syrup barrels, inspection, dual-network pipes',()=>{
 const syrup=byId(45);

 // Ch 1: Flour equation unique solution = 15
 const sols=[];
 for(let moon=1;moon<20;moon++)for(let star=1;star<20;star++)for(let sun=1;sun<20;sun++){
  if(moon+star===8&&star-moon===2&&sun-moon===1)sols.push(2*moon+star+sun);
 }
 assert.deepEqual(sols,[15]);
 assert(E.validate(syrup.scenes[0].puzzle,'15'));

 // Ch 2: Rescue cart — opt-in fewestLoadedOutboundTrips objective (min 3 trips), all 6 valid permutations, suboptimal rejection, overweight rejection
 const cart=syrup.scenes[1].puzzle;
 assert.equal(cart.allowEmpty,true);
 assert.equal(cart.maxWeight,300);
 assert.equal(cart.weightUnit,'lbs');
 assert.equal(cart.objective,'fewestLoadedOutboundTrips');
 assert.equal(P.optimalCrossingCost(cart),3);
 // Overweight rejections (including flour 280 + dog 40 = 320 > 300)
 assert.equal(P.crossingMove(cart,P.initial(cart),['flour','dog']).valid,false);
 assert.equal(P.crossingMove(cart,P.initial(cart),['baker','mayor']).valid,false);
 assert.equal(P.crossingMove(cart,P.initial(cart),['mailman','mayor']).valid,false);
 // Invalid cross does not increment trips
 let bad=P.initial(cart);
 bad=P.reduce(cart,bad,{kind:'select',id:'flour'});
 bad=P.reduce(cart,bad,{kind:'select',id:'dog'});
 bad=P.reduce(cart,bad,{kind:'cross'});
 assert.equal(bad.trips,0);
 assert.equal(bad.side,0);
 // Legal but suboptimal 4-trip completion must NOT validate
 const runPlan=groups=>{
  let s=P.initial(cart);
  groups.forEach((grp,idx)=>{
   for(const id of grp)s=P.reduce(cart,s,{kind:'select',id});
   s=P.reduce(cart,s,{kind:'cross'});
   if(idx<groups.length-1)s=P.reduce(cart,s,{kind:'cross'}); // empty return
  });
  return s;
 };
 const subopt=runPlan([['dog','mailman'],['baker'],['mayor'],['flour']]);
 assert.equal(P.crossingGoal(subopt),true);
 assert.equal(subopt.trips,4);
 assert.equal(P.validate(cart,subopt),false,'suboptimal 4-trip completion must be rejected');
 const undone=P.reduce(cart,subopt,{kind:'undo'});
 assert.equal(undone.trips,3);
 assert.equal(P.crossingGoal(undone),false);
 // All 6 permutations of the unique optimal grouping must validate with trips === 3
 const optGroups=[['dog','mayor'],['mailman','baker'],['flour']];
 const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
 for(const perm of perms){
  const st=runPlan(perm.map(i=>optGroups[i]));
  assert.equal(st.trips,3);
  assert.equal(P.validate(cart,st),true,'every optimal permutation must validate');
 }

 // Ch 3: Battery subset-sum (6 packs A-F) has EXACTLY ONE valid subset {A, D, F} across all 63 nonempty subsets
 const bat=syrup.scenes[2].puzzle;
 assert.equal(bat.items.length,6);
 for(const item of bat.items)assert.equal(item.value,item.rows*item.cols);
 const validSubsets=[];
 for(let mask=1;mask<(1<<bat.items.length);mask++){
  const pick=bat.items.filter((_,i)=>mask&(1<<i)).map(x=>x.id);
  if(E.validate(bat,pick))validSubsets.push(pick.sort().join(','));
 }
 assert.deepEqual(validSubsets,['A,D,F']);
 assert(E.validate(bat,['F','A','D']),'must accept any selection order');

 // Ch 4: Three-barrel pouring ([5,4,2] starting [5,0,1]) conserves 6L and reaches [2,2,2] in min 3 moves
 const jug=syrup.scenes[3].puzzle;
 assert.deepEqual(jug.capacities,[5,4,2]);
 assert.deepEqual(jug.initial,[5,0,1]);
 assert.equal(syrup.scenes[3].stateVersion,2);
 assert.deepEqual(jug.operations,['pour']);
 assert(!J.actions(jug).some(a=>a.startsWith('fill')||a.startsWith('empty')));
 const path=J.shortest(jug);
 assert.deepEqual(path,['pour A to B','pour C to A','pour B to C']);
 let v=[...jug.initial];
 for(const act of path){v=J.move(jug,v,act);assert.equal(v.reduce((a,b)=>a+b,0),6,'syrup volume must be conserved');}
 assert.deepEqual(v,[2,2,2]);
 assert(J.validate(jug,v));
 assert(!J.validate(jug,[2,2,1]));

 // Ch 5: Weather workshop inspection
 const inv=syrup.scenes[4].puzzle;
 assert(I.validate(inv,{cause:'mixed-pipes'}));
 assert(!I.validate(inv,{cause:'no-water'}));
 assert(!I.validate(inv,{cause:'spilled-syrup'}));

 // Ch 6: Multi-network 4x5 pipe routing — exhaustive backtracking solver modulo symmetric rotations
 const pipes=syrup.scenes[5].puzzle;
 assert.equal(pipes.width,4);assert.equal(pipes.height,5);assert.deepEqual(pipes.blocked,[]);
 const solvedRot=Array(20).fill(0);
 assert(E.validate(pipes,solvedRot),'all-zero base board must solve both networks');
 assert(!E.validate(pipes,pipes.initial),'initial scrambled board must not be solved');
 // Exhaustively find all sealed layouts modulo symmetric port orientations
 const extAllowed=new Set();
 for(const net of pipes.networks){extAllowed.add(net.entry.cell+':'+net.entry.dir);extAllowed.add(net.exit.cell+':'+net.exit.dir);}
 const uniqueRots=pipes.ports.map(ps=>{
  const seen=new Set(),out=[];
  for(let r=0;r<4;r++){
   const p=ps.map(d=>(d+r)%4).sort((a,b)=>a-b),k=p.join(',');
   if(!seen.has(k)){seen.add(k);out.push({r,mask:p.reduce((m,d)=>m|(1<<d),0)});}
  }
  return out;
 });
 const chosen=Array(20).fill(0),masks=Array(20).fill(0),sealedLayouts=[];
 function dfs(idx){
  if(idx===20){sealedLayouts.push([...chosen]);return;}
  const x=idx%4,y=Math.floor(idx/4);
  for(const opt of uniqueRots[idx]){
   const m=opt.mask;
   // Check boundary ports against extAllowed
   if(y===0&&((m&1)!==0)!==extAllowed.has(idx+':0'))continue;
   if(x===3&&((m&2)!==0)!==extAllowed.has(idx+':1'))continue;
   if(y===4&&((m&4)!==0)!==extAllowed.has(idx+':2'))continue;
   if(x===0&&((m&8)!==0)!==extAllowed.has(idx+':3'))continue;
   // Check reciprocal connections with already-placed top and left neighbors
   if(y>0&&Boolean(m&1)!==Boolean(masks[idx-4]&4))continue;
   if(x>0&&Boolean(m&8)!==Boolean(masks[idx-1]&2))continue;
   chosen[idx]=opt.r;masks[idx]=m;
   dfs(idx+1);
  }
 }
 dfs(0);
 assert.equal(sealedLayouts.length,3,'exact 4x5 board must have exactly 3 sealed layouts');
 const validLayouts=sealedLayouts.filter(rot=>E.validate(pipes,rot));
 assert.equal(validLayouts.length,1,'only 1 of the 3 sealed layouts satisfies full two-network rules');
 assert.deepEqual(validLayouts[0],solvedRot);
 for(const invalidLayout of sealedLayouts.filter(rot=>!E.validate(pipes,rot))){
  assert.equal(E.circuitNetworks(pipes,invalidLayout).valid,false);
 }
});

test('ID 46 Homework — footprints, fragment assembly, reverse route, gears, detective clues, bells',()=>{
 const hw=byId(46);

 // Ch 1: Footprint trails contiguous and unambiguous; secret code 52 (with trim)
 const fp=hw.scenes[0].puzzle;
 assert.equal(fp.codeInput,true);
 for(const tr of fp.trails){
  for(let i=0;i<tr.points.length-1;i++){
   const [x1,y1]=tr.points[i],[x2,y2]=tr.points[i+1];
   assert.equal(Math.abs(x1-x2)+Math.abs(y1-y2),1,'trail steps must be contiguous');
  }
 }
 const paper=fp.trails.find(t=>t.kind==='paper');
 assert.deepEqual(paper.points[0],[0,2]);
 assert.deepEqual(paper.points.at(-1),[4,1]);
 assert(E.validate(fp,'52'));
 assert(E.validate(fp,' 52 '));
 assert(!E.validate(fp,'54'));
 assert(!hw.scenes[0].hints.join(' ').includes('52'));
 assert(!fp.gridAria.includes('52'));

 // Ch 2: Torn-note direct tap-to-rotate (4 genuine + 2 decoys, choice-only validation)
 const note=hw.scenes[1].puzzle;
 assert.equal(note.type,'fragment-rotate');
 assert.equal(note.pieces.length,6);
 assert(Img.definition(note));
 for(const gid of ['p1','p2','p3','p4'])assert.notEqual(note.initialTurns[gid],0,'all 4 genuine quarters must start rotated');
 const initNote=Img.initial(note);
 const rotated=Img.reduce(note,initNote,{kind:'rotate-piece',id:'p1'});
 assert.equal(rotated.turns.p1,(note.initialTurns.p1+1)%4);
 assert(Img.validate(note,{...initNote,text:'pencil'}),'validates choice regardless of fragment rotations');
 assert(!Img.validate(note,{...initNote,text:'ruler'}));
 assert(!Img.validate(note,{...initNote,text:'scissors'}));
 assert(!Img.validate(note,{...initNote,text:'crayon'}));

 // Ch 3: Reverse navigation forward simulation from structured moves matches finish & codes for base + variants
 const rev=hw.scenes[2];
 const stepDelta={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
 const expectedCodes=[['53','31'],['45','32'],['24','42']];
 [rev.puzzle,...rev.generator.variants].forEach((p,idx)=>{
  assert.equal(p.codeInput,true);
  let [x,y]=p.answer;
  for(const mv of p.moves){
   const [dx,dy]=stepDelta[mv.dir];
   for(let k=0;k<mv.count;k++){x+=dx;y+=dy;assert(x>=0&&x<5&&y>=0&&y<5,'path must stay on 5x5 board');}
  }
  assert.deepEqual([x,y],p.finish);
  const finishCode=`${p.finish[0]+1}${p.finish[1]+1}`,startCode=`${p.answer[0]+1}${p.answer[1]+1}`;
  assert.deepEqual([finishCode,startCode],expectedCodes[idx]);
  assert(p.prompt.includes(finishCode));
  assert(E.validate(p,startCode));
  assert(!E.validate(p,finishCode));
 });

 // Ch 4: Gear train arithmetic (8, 6, 4 teeth; 3 turns CW -> 6 turns CW) and interlocking geometry
 const gears=hw.scenes[3].puzzle;
 assert.deepEqual(gears.gears.map(g=>g.teeth),[8,6,4]);
 assert.equal(gears.driverTurns,3);
 assert.deepEqual(Gear.expected(gears),{turns:6,direction:'clockwise'});
 assert(Gear.validate(gears,{version:1,turns:'6',direction:'clockwise',history:[]}));
 assert(!Gear.validate(gears,{version:1,turns:'6',direction:'counterclockwise',history:[]}));
 assert(!Gear.validate(gears,{version:1,turns:'4',direction:'clockwise',history:[]}));
 const geom=Gear.geometry(gears,6.5);
 assert.equal(geom.gears[0].sign,1);
 assert.equal(geom.gears[1].sign,-1);
 assert.equal(geom.gears[2].sign,1);
 for(let i=0;i<geom.gears.length-1;i++){
  const dist=geom.gears[i+1].cx-geom.gears[i].cx;
  assert(Math.abs(dist-(geom.gears[i].pitchRadius+geom.gears[i+1].pitchRadius))<1e-6,'adjacent gears must mesh at pitch circles');
 }

 // Ch 5: Homework investigation — illustrated worksheet attributes match authored clues
 const det=hw.scenes[4].puzzle;
 const opts=det.fields[0].options;
 assert.deepEqual(opts.map(o=>[o.id,o.worksheetArt.subject,o.worksheetArt.sticker,o.worksheetArt.mark]),[
  ['A','2 + 3 = ?','⭐','coffee'],
  ['B','ABC','⭐','paw'],
  ['C','2 + 3 = ?','🌙','paw'],
  ['D','2 + 3 = ?','⭐','paw']
 ]);
 const sheets=[
  {id:'A',subject:'math',sticker:'star',mark:'coffee'},
  {id:'B',subject:'spelling',sticker:'star',mark:'paw'},
  {id:'C',subject:'math',sticker:'moon',mark:'paw'},
  {id:'D',subject:'math',sticker:'star',mark:'paw'}
 ];
 assert.equal(sheets.filter(s=>s.subject==='math'&&s.sticker==='star'&&s.mark==='paw').length,1);
 assert(sheets.filter(s=>s.sticker==='star'&&s.mark==='paw').length>1,'subject clue is necessary');
 assert(sheets.filter(s=>s.subject==='math'&&s.mark==='paw').length>1,'sticker clue is necessary');
 assert(sheets.filter(s=>s.subject==='math'&&s.sticker==='star').length>1,'mark clue is necessary');
 assert(I.validate(det,{worksheet:'D'}));
 assert(!I.validate(det,{worksheet:'A'}));

 // Ch 6: Bell synchronization first joint beat = 14
 const bells=hw.scenes[5].puzzle;
 assert.equal(P.firstJoint(bells),14);
 assert(P.validate(bells,{version:1,prediction:'14',history:[]}));
 assert(!P.validate(bells,{version:1,prediction:'12',history:[]}));
});
