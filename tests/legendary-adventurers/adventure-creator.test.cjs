const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {spawnSync}=require('node:child_process');

const root=path.resolve(__dirname,'../..');
const laDir=path.join(root,'games/legendary-adventurers');
const C=require(path.join(laDir,'adventure-creator.js'));
const Store=require(path.join(laDir,'progress.js'));
const Tools=require(path.join(laDir,'progress-tools.js'));

function memoryStorage(){
 const map=new Map();
 return{
  get length(){return map.size;},
  key:i=>Array.from(map.keys())[i]??null,
  getItem:k=>map.has(k)?map.get(k):null,
  setItem:(k,v)=>{map.set(k,String(v));},
  removeItem:k=>{map.delete(k);},
 };
}

test('puzzle types match exact 15 canonical definitions and selection rules',()=>{
 assert.equal(C.PUZZLE_TYPES.length,15);
 assert.deepEqual(C.PUZZLE_TYPES.map(p=>p.id),[
  'logic','math','clues','mirrors','blocks','mazes','machines','pictures',
  'memory','codes','balance','mysteries','clocks','robots','surprise',
 ]);
 assert.deepEqual(C.canonicalizePuzzles(['surprise','codes','clues','clues','unknown']),['surprise']);
 assert.equal(C.selectedCountText([]),'0 of 3 selected');
 assert.equal(C.selectedCountText(['surprise']),'1 of 3 selected');
 assert.equal(C.selectedCountText(['logic','surprise']),'1 of 3 selected');
 const group=C.PREFERENCES[0];
 assert.deepEqual(C.togglePreference(group,['logic','math','clues'],'codes'),['logic','math','clues']);
 assert.deepEqual(C.togglePreference(group,['logic','math','clues'],'surprise'),['surprise']);
 assert.deepEqual(C.togglePreference(group,['surprise'],'codes'),['codes']);
 assert.equal(C.togglePreference(C.PREFERENCES.at(-1),'expert','legendary'),'legendary');
});

test('validation handles trimming, whitespace, line breaks, unicode and character maximums',()=>{
 assert.equal(C.validateDraft({title:'   \n ',story:'Once upon a time'}).errors.title,'Please give your adventure a name.');
 assert.equal(C.validateDraft({title:'Castle',story:'   \t\n'}).errors.story,'Please tell us your story.');
 const longTitle='🐉'.repeat(81);
 assert.match(C.validateDraft({title:longTitle,story:'Story'}).errors.title,/80 characters/);
 assert.equal(C.validateDraft({title:'🐉'.repeat(80),story:'Line 1\r\nLine 2\n🌟'}).valid,true);
 const longStory='a'.repeat(3001);
 assert.match(C.validateDraft({title:'Title',story:longStory}).errors.story,/3,000 characters/);
 const longExtras='b'.repeat(1001);
 assert.match(C.validateDraft({title:'Title',story:'Story',extras:longExtras}).errors.extras,/1,000 characters/);

 const cleaned=C.validateDraft({title:'  My \n Ice   Cream \r Castle  ',story:'\n  Line A\r\nLine B  \n',extras:'  \nEnding!  ',puzzles:['codes','clues']}).cleaned;
 assert.equal(cleaned.title,'My Ice Cream Castle');
 assert.equal(cleaned.story,'Line A\nLine B');
 assert.equal(cleaned.extras,'Ending!');
 assert.deepEqual(cleaned.puzzles,['clues','codes']);
});

test('new Firebase submissions notify Formspree once without exposing account details',async()=>{
 const draft={title:'Cloud Castle',story:'A story',puzzles:['logic','clues'],atmosphere:['humor'],characters:['ghosts'],magic:['time'],surprises:['twist'],length:'classic',difficulty:'expert',extras:'Funny ending',submissionRef:'idea-00112233445566778899aabb',uid:'private-uid',pin:'private-pin'};
 const calls=[];
 let saved=false;
 const options={username:"Demo 🦄",fetch:async(url,opts)=>{assert(saved);calls.push({url,opts});return {ok:true,status:200};}};
 await C.saveAndNotify(draft,async()=>{saved=true;return true;},options);
 assert.equal(calls.length,1);
 const {url,opts}=calls[0];
 assert.equal(url,'https://formspree.io/f/moewkdop');
 assert.equal(opts.method,'POST');
 assert.equal(opts.credentials,'omit');
 assert.equal(opts.redirect,'error');
 assert.deepEqual(JSON.parse(opts.body),{
  subject:'[Tinygamepals] New Adventure — Cloud Castle',username:'Demo 🦄',adventure_title:'Cloud Castle',story:'A story',
  favorite_puzzle_types:'Logic puzzles, Hidden clues',story_feel:'Humor',characters:'Ghosts',magic:'Time magic',surprises:'Unexpected twist',adventure_length:'Classic — 6–7 challenges',difficulty:'Expert — Tricky puzzles that test my brain',other_ideas:'Funny ending',submission_reference:draft.submissionRef
 });
 await C.saveAndNotify(draft,async()=>false,options);
 await assert.rejects(()=>C.saveAndNotify(draft,async()=>{throw Error('Firebase failed');},options),/Firebase failed/);
 await C.saveAndNotify(draft,async()=>true,{...options,notify:false});
 assert.equal(calls.length,1);
 // A rejected or unavailable email provider cannot turn a stored idea into a failed submission.
 await C.saveAndNotify(draft,async()=>true,{fetch:async()=>({ok:false,status:429})});
 await C.saveAndNotify(draft,async()=>true,{fetch:async()=>{throw Error('Offline');}});
});

test('draft storage isolates registered profiles, refuses guests, reports write errors and stays outside progress',()=>{
 const storage=memoryStorage();
 assert.equal(C.saveDraft('firebase:guest',{title:'Guest',story:'Should fail',puzzles:[],extras:''},storage).ok,false);
 assert.equal(storage.length,0);

 const d1=C.emptyDraft();
 d1.title='Dragon Cake';d1.story='Line 1\nLine 2';d1.puzzles=['logic'];d1.atmosphere=['humor'];d1.length='classic';d1.pendingSubmission=true;
 assert.equal(C.saveDraft('firebase:demo',d1,storage).ok,true);
 assert(storage.getItem(C.DRAFT_PREFIX+'firebase:demo'));

 const loadedOther=C.loadDraft('firebase:other',storage);
 assert.equal(loadedOther.ok,true);
 assert.equal(loadedOther.draft.title,'');

 const loadedDemo=C.loadDraft('firebase:demo',storage);
 assert.equal(loadedDemo.ok,true);
 assert.equal(loadedDemo.draft.title,'Dragon Cake');
 assert.equal(loadedDemo.draft.pendingSubmission,true);
 assert.deepEqual(loadedDemo.draft.puzzles,['logic']);
 assert.deepEqual(loadedDemo.draft.atmosphere,['humor']);
 assert.equal(loadedDemo.draft.length,'classic');
 assert.equal(loadedDemo.draft.submissionRef,d1.submissionRef);

 storage.setItem(C.DRAFT_PREFIX+'firebase:legacy',JSON.stringify({version:1,title:'Old',story:'Story',puzzles:[],extras:'',uncertain:true}));
 assert.equal(C.loadDraft('firebase:legacy',storage).draft.pendingSubmission,true);

 storage.setItem(C.DRAFT_PREFIX+'firebase:corrupt','{broken json');
 assert.equal(C.loadDraft('firebase:corrupt',storage).ok,false);
 assert.equal(storage.getItem(C.DRAFT_PREFIX+'firebase:corrupt'),'{broken json');

 const failingStorage={
  getItem:()=>null,
  setItem:()=>{throw Error('Quota exceeded');},
  removeItem:()=>{},
 };
 const failed=C.saveDraft('firebase:demo',d1,failingStorage);
 assert.equal(failed.ok,false);
 assert.match(failed.error,/could not be saved/);

 assert.equal(C.clearDraft('firebase:demo',storage).ok,true);
 assert.equal(storage.getItem(C.DRAFT_PREFIX+'firebase:demo'),null);

 const prog=Store.fresh();
 const packed=Tools.pack(prog,'Demo Admin');
 assert(!JSON.stringify(packed).includes(C.DRAFT_PREFIX));
 assert(!JSON.stringify(packed).includes('submissionRef'));
});

test('assets match requirements and build excludes reference mailbox artwork',()=>{
 const mapSvg=fs.readFileSync(path.join(laDir,'assets/creator-map.svg'),'utf8');
 assert(mapSvg.includes('viewBox="0 0 300 125"'));
 const mailboxSvg=fs.readFileSync(path.join(laDir,'reference/mailbox-full.svg'),'utf8');
 assert(mailboxSvg.includes('viewBox="0 0 240 140"'));
 const tmpOut=fs.mkdtempSync('/tmp/la-ac-build-');
 try{
  const run=spawnSync(process.execPath,[path.join(root,'scripts/build_adventurers.mjs'),tmpOut],{encoding:'utf8'});
  assert.equal(run.status,0,run.stderr);
  // The standalone entry must load the exact same shared touch policy.
  assert.equal(fs.readFileSync(path.join(tmpOut,'game-touch.css'),'utf8'),fs.readFileSync(path.join(root,'game-touch.css'),'utf8'));
  assert.match(fs.readFileSync(path.join(tmpOut,'index.html'),'utf8'),/href="game-touch\.css"/);
  // The standalone phone shell needs both its local entry marker and the original shared runtime.
  assert.equal(fs.readFileSync(path.join(tmpOut,'game-portrait.js'),'utf8'),fs.readFileSync(path.join(root,'game-portrait.js'),'utf8'));
  assert.match(fs.readFileSync(path.join(tmpOut,'index.html'),'utf8'),/src="game-portrait\.js" data-standalone/);
  assert.match(fs.readFileSync(path.join(tmpOut,'game-portrait.html'),'utf8'),/src="game-portrait\.js" data-shell data-standalone/);
  assert.equal(fs.existsSync(path.join(tmpOut,'assets/creator-map.svg')),true);
  assert.equal(fs.existsSync(path.join(tmpOut,'reference/mailbox-full.svg')),false);
 }finally{fs.rmSync(tmpOut,{recursive:true,force:true});}
});

test('personalized follow-up validates bounded choices and sends readable answers once',async()=>{
 const form=C.prepareFollowUp({questions:[
  {key:'story',question:'Which story?',max:1,options:['a','b','c','d'].map(id=>({id,label:id,description:'Story '+id}))},
  {key:'friends',question:'Which friends?',max:3,options:['cat','dog','ghost','surprise'].map(id=>({id,label:id}))}
 ]});
 const idea={title:'Cloud Castle',submissionRef:'idea-00112233445566778899aabb',followUpForm:form};
 assert.equal(C.followUpIdea({...idea,status:'submitted'}),null);
 assert.ok(C.followUpIdea({...idea,status:'selected'}));
 const answers={selections:[['a'],['cat','ghost']],extras:'More magic'};
 assert.deepEqual(C.validateFollowUpAnswers(form,answers),answers);
 assert.deepEqual(C.encodeFollowUpAnswers(form,answers),{selections:[{ids:['a']},{ids:['cat','ghost']}],extras:'More magic'});
 assert.deepEqual(C.encodeFollowUpAnswers(form,{selections:[[],[]],extras:''}),{selections:[{ids:[]},{ids:[]}],extras:''});
 assert.throws(()=>C.validateFollowUpAnswers(form,{...answers,selections:[['a','b'],[]]}));
 assert.throws(()=>C.validateFollowUpAnswers(form,{...answers,selections:[[],['cat','surprise']]}));
 const calls=[],opts={username:'Demo',fetch:async(_,req)=>calls.push(JSON.parse(req.body))};
 await C.saveFollowUpAndNotify(idea,answers,async()=>true,opts);
 await C.saveFollowUpAndNotify(idea,answers,async()=>false,opts);
 assert.equal(calls.length,1);assert.equal(calls[0].username,'Demo');
 assert.match(calls[0].story_choices,/Story a/);assert.equal(calls[0].submission_reference,idea.submissionRef);
});

test('Form 1 quota uses Pacific midnight and Sunday boundaries, including daylight time',()=>{
 const t=Date.parse;
 // Winter: Saturday 23:59 PST, Sunday midnight PST.
 const prior={lastAt:t('2026-12-27T07:50:00Z'),thirdAt:t('2026-12-22T18:00:00Z')};
 assert.equal(C.submissionLimit(prior,t('2026-12-27T07:59:00Z')),'weekly');
 assert.equal(C.submissionLimit(prior,t('2026-12-27T08:00:00Z')),'');
 for(const reset of ['2026-03-08T08:00Z','2026-11-01T07:00Z','2026-07-12T07:00Z']){
  const start=t(reset);
  assert.equal(C.submissionLimit({thirdAt:start-3*86400000},start-1),'weekly');
  assert.equal(C.submissionLimit({thirdAt:start-3*86400000},start),'');
  assert.equal(C.submissionLimit({thirdAt:start},start+86400000),'weekly');
 }
 // Summer: midnight is 07:00 UTC. A weekly cap takes precedence over daily.
 const summer={lastAt:t('2026-07-15T20:00:00Z'),thirdAt:null};
 assert.equal(C.submissionLimit(summer,t('2026-07-16T06:59:00Z')),'daily');
 assert.equal(C.submissionLimit(summer,t('2026-07-16T07:00:00Z')),'');
 assert.equal(C.submissionLimit(null,t('2026-07-16T07:00:00Z')),'');
 assert.equal(C.submissionLimit({...summer,thirdAt:t('2026-07-13T20:00:00Z')},t('2026-07-15T21:00:00Z')),'weekly');
});
