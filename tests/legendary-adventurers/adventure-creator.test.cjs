const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {spawnSync}=require('node:child_process');

const root=path.resolve(__dirname,'../..');
const laDir=path.join(root,'games/legendary-adventurers');
const C=require(path.join(laDir,'adventure-creator.js'));
const API=require(path.join(laDir,'github-issues-api.js'));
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
 assert.deepEqual(C.canonicalizePuzzles(['surprise','codes','clues','clues','unknown']),['clues','codes','surprise']);
 assert.equal(C.selectedCountText([]),'0 puzzle types selected');
 assert.equal(C.selectedCountText(['surprise']),'1 puzzle type selected');
 assert.equal(C.selectedCountText(['logic','surprise']),'2 puzzle types selected');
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

test('issue payload preserves approved format, escapes markdown/html/mentions and excludes identity',()=>{
 const sample=C.formatIssuePayload({
  title:'The Marshmallow Castle',
  story:'A giant marshmallow falls from the sky. A little dragon accidentally eats the castle door, and we have to find another way inside.',
  puzzles:['codes','blocks','clues','machines'],
  extras:'I want the villain to be a talking potato and the ending to be really funny!',
  submissionRef:'idea-0123456789abcdef01234567',
 });
 assert.equal(sample.title,'LA Idea: The Marshmallow Castle');
 assert.deepEqual(sample.labels,['adventure-idea']);
 assert.equal(sample.body,[
  'Adventure title: The Marshmallow Castle',
  '',
  'Story:',
  'A giant marshmallow falls from the sky. A little dragon accidentally eats the castle door, and we have to find another way inside.',
  '',
  'Favorite puzzle types:',
  'Hidden clues, 3D blocks, Machines, Secret codes',
  '',
  'Other ideas:',
  'I want the villain to be a talking potato and the ending to be really funny!',
  '',
  'Submission reference: idea-0123456789abcdef01234567',
 ].join('\n'));

 const defaults=C.formatIssuePayload({title:'Mini',story:'Tiny plot',puzzles:[],extras:'',submissionRef:'idea-abcdef0123456789abcdef01'});
 assert.match(defaults.body,/Favorite puzzle types:\nNot specified/);
 assert.match(defaults.body,/Other ideas:\nNone/);

 const unsafe=C.formatIssuePayload({
  title:'@octocat #12 GH-5 <script>alert(1)</script>',
  story:'# Heading\n- bullet\n1. step\n<img src=x onerror=alert(1)> *bold* [link](https://evil.test/x)\nPing @family/team and #42 and https://example.org/a_b',
  puzzles:['logic'],
  extras:'> quote `code` GH-99',
  submissionRef:'idea-fedcba9876543210fedcba98',
 });
 assert(!unsafe.title.includes('@octocat'));
 assert(!unsafe.title.includes('#12'));
 assert(unsafe.title.startsWith('LA Idea: '));
 assert(!unsafe.body.includes('<script>'));
 assert(!unsafe.body.includes('<img'));
 assert(unsafe.body.includes('&lt;img src=x onerror=alert(1)&gt;'));
 assert(unsafe.body.includes('\\# Heading'));
 assert(unsafe.body.includes('\\- bullet'));
 assert(unsafe.body.includes('1\\. step'));
 assert(unsafe.body.includes('`@family/team`'));
 assert(unsafe.body.includes('`#42`'));
 assert(unsafe.body.includes('`GH-99`'));
 assert(unsafe.body.includes('`https://example.org/a\\_b`'));
 assert.equal(C.bodyMatchesSubmissionRef(unsafe.body,'idea-fedcba9876543210fedcba98'),true);
 assert.equal(C.bodyMatchesSubmissionRef(unsafe.body,'idea-fedcba9876543210fedcba99'),false);
 assert.equal(C.bodyMatchesSubmissionRef('Title: idea-fedcba9876543210fedcba98','idea-fedcba9876543210fedcba98'),false);
});

test('new Firebase submissions notify Formspree once without exposing account details',async()=>{
 const draft={title:'Cloud Castle',story:'A story',puzzles:['logic','clues'],extras:'Funny ending',submissionRef:'idea-00112233445566778899aabb',uid:'private-uid',pin:'private-pin'};
 const calls=[];
 let saved=false;
 const options={fetch:async(url,opts)=>{assert(saved);calls.push({url,opts});return {ok:true,status:200};}};
 await C.saveAndNotify(draft,async()=>{saved=true;return true;},options);
 assert.equal(calls.length,1);
 const {url,opts}=calls[0];
 assert.equal(url,'https://formspree.io/f/moewkdop');
 assert.equal(opts.method,'POST');
 assert.equal(opts.credentials,'omit');
 assert.equal(opts.redirect,'error');
 assert.deepEqual(JSON.parse(opts.body),{
  subject:'[Tinygamepals] New Adventure — Cloud Castle',adventure_title:'Cloud Castle',story:'A story',
  favorite_puzzle_types:'Logic puzzles, Hidden clues',other_ideas:'Funny ending',submission_reference:draft.submissionRef
 });
 await C.saveAndNotify(draft,async()=>false,options);
 await assert.rejects(()=>C.saveAndNotify(draft,async()=>{throw Error('Firebase failed');},options),/Firebase failed/);
 await C.saveAndNotify(draft,async()=>true,{...options,notify:false});
 assert.equal(calls.length,1);
 // A rejected or unavailable email provider cannot turn a stored idea into a failed submission.
 await C.saveAndNotify(draft,async()=>true,{fetch:async()=>({ok:false,status:429})});
 await C.saveAndNotify(draft,async()=>true,{fetch:async()=>{throw Error('Offline');}});
});

test('draft storage isolates admins, refuses guests, reports write errors and stays outside progress',()=>{
 const storage=memoryStorage();
 assert.equal(C.saveDraft('p1',{title:'Guest',story:'Should fail',puzzles:[],extras:''},storage).ok,false);
 assert.equal(storage.length,0);

 const d1=C.emptyDraft();
 d1.title='Dragon Cake';d1.story='Line 1\nLine 2';d1.puzzles=['surprise','logic'];d1.pendingSubmission=true;
 assert.equal(C.saveDraft('admin:demo',d1,storage).ok,true);
 assert(storage.getItem(C.DRAFT_PREFIX+'admin:demo'));

 const loadedOther=C.loadDraft('admin:other',storage);
 assert.equal(loadedOther.ok,true);
 assert.equal(loadedOther.draft.title,'');

 const loadedDemo=C.loadDraft('admin:demo',storage);
 assert.equal(loadedDemo.ok,true);
 assert.equal(loadedDemo.draft.title,'Dragon Cake');
 assert.equal(loadedDemo.draft.pendingSubmission,true);
 assert.deepEqual(loadedDemo.draft.puzzles,['logic','surprise']);
 assert.equal(loadedDemo.draft.submissionRef,d1.submissionRef);

 storage.setItem(C.DRAFT_PREFIX+'admin:legacy',JSON.stringify({version:1,title:'Old',story:'Story',puzzles:[],extras:'',uncertain:true}));
 assert.equal(C.loadDraft('admin:legacy',storage).draft.pendingSubmission,true);

 storage.setItem(C.DRAFT_PREFIX+'admin:corrupt','{broken json');
 assert.equal(C.loadDraft('admin:corrupt',storage).ok,false);
 assert.equal(storage.getItem(C.DRAFT_PREFIX+'admin:corrupt'),'{broken json');

 const failingStorage={
  getItem:()=>null,
  setItem:()=>{throw Error('Quota exceeded');},
  removeItem:()=>{},
 };
 const failed=C.saveDraft('admin:demo',d1,failingStorage);
 assert.equal(failed.ok,false);
 assert.match(failed.error,/could not be saved/);

 assert.equal(C.clearDraft('admin:demo',storage).ok,true);
 assert.equal(storage.getItem(C.DRAFT_PREFIX+'admin:demo'),null);

 const prog=Store.fresh();
 const packed=Tools.pack(prog,'Demo Admin');
 assert(!JSON.stringify(packed).includes(C.DRAFT_PREFIX));
 assert(!JSON.stringify(packed).includes('submissionRef'));
});

test('GitHubIssuesAPI validates destination, headers, error safety and paginated reconciliation',async()=>{
 const config={enabled:true,owner:'Tinygamepals',repo:'game-progress'};
 assert.throws(()=>API.create({enabled:false,owner:'Tinygamepals',repo:'game-progress'},{token:()=>'tok'}),e=>e.code==='not_configured');
 assert.throws(()=>API.create({enabled:true,owner:'Other',repo:'game-progress'},{token:()=>'tok'}),e=>e.code==='not_configured');

 const secret='synthetic-secret-token';
 const res=(status,body,headers={})=>({
  ok:status>=200&&status<300,
  status,
  redirected:false,
  headers:{get:name=>headers[name.toLowerCase()]??null},
  json:async()=>body,
 });

 // Reject missing token without calling fetch.
 let called=0;
 const noToken=API.create(config,{token:()=>null,fetch:async()=>{called++;return res(200,{});}});
 await assert.rejects(()=>noToken.verifyRepository(),e=>e.code==='auth'&&!String(e).includes(secret));
 assert.equal(called,0);

 // Reject public or mismatched repository before any write.
 const publicRepo=API.create(config,{token:()=>secret,fetch:async()=>res(200,{private:false,full_name:'Tinygamepals/game-progress',has_issues:true})});
 await assert.rejects(()=>publicRepo.verifyRepository(),e=>e.code==='not_configured');
 const issuesDisabled=API.create(config,{token:()=>secret,fetch:async()=>res(200,{private:true,full_name:'Tinygamepals/game-progress',has_issues:false})});
 await assert.rejects(()=>issuesDisabled.verifyRepository(),e=>e.code==='not_configured');

 // Verify headers, redirect:'error', credentials:'omit', pinned URL and exact POST payload (no pre-POST GET /issues).
 const calls=[];
 const payload=C.formatIssuePayload({title:'Cloud Castle',story:'A story',puzzles:['logic'],extras:'',submissionRef:'idea-00112233445566778899aabb'});
 const okApi=API.create(config,{
  token:()=>secret,
  fetch:async(url,opts)=>{
   calls.push({url,opts});
   if(opts.method==='GET'&&url==='https://api.github.com/repos/Tinygamepals/game-progress'){
    return res(200,{private:true,full_name:'Tinygamepals/game-progress',has_issues:true});
   }
   return res(201,{number:7,labels:[{name:'adventure-idea'}]});
  },
 });
 const created=await okApi.createIssue(payload);
 assert.deepEqual(created,{confirmed:true,issueNumber:7,hasRequiredLabel:true});
 assert.equal(calls.length,2);
 assert.equal(calls.some(c=>c.opts.method==='GET'&&c.url.includes('/issues')),false);
 for(const call of calls){
  assert.equal(call.opts.credentials,'omit');
  assert.equal(call.opts.redirect,'error');
  assert.equal(call.opts.headers.Authorization,'Bearer '+secret);
  assert.equal(call.opts.headers.Accept,'application/vnd.github+json');
  assert.equal(call.opts.headers['X-GitHub-Api-Version'],'2022-11-28');
 }
 assert.deepEqual(JSON.parse(calls[1].opts.body),{title:payload.title,body:payload.body,labels:['adventure-idea']});

 // 201 missing required label is confirmed success with hasRequiredLabel:false (never encourage resend).
 const unlabeled=API.create(config,{
  token:()=>secret,
  fetch:async(url,opts)=>opts.method==='GET'?res(200,{private:true,full_name:'Tinygamepals/game-progress',has_issues:true}):res(201,{number:8,labels:[]}),
 });
 assert.deepEqual(await unlabeled.createIssue(payload),{confirmed:true,issueNumber:8,hasRequiredLabel:false});

 // Never leak provider message or secret across status codes and ambiguous writes.
 for(const [status,headers,expectedCode,expectedAmbiguous] of [
  [401,{},'auth',false],
  [403,{},'permission',false],
  [403,{'x-ratelimit-remaining':'0'},'rate_limit',false],
  [404,{},'not_configured',false],
  [422,{},'missing_label',false],
  [429,{},'rate_limit',false],
  [502,{},'ambiguous',true],
 ]){
  const body=status===422?{message:'SECRET_PROVIDER_TEXT '+secret,errors:[{resource:'Issue',field:'labels'}]}:{message:'SECRET_PROVIDER_TEXT '+secret};
  const api=API.create(config,{
   token:()=>secret,
   fetch:async(url,opts)=>opts.method==='POST'?res(status,body,headers):res(200,{private:true,full_name:'Tinygamepals/game-progress',has_issues:true}),
  });
  await assert.rejects(()=>api.createIssue(payload,null,{repoVerified:true}),e=>{
   assert.equal(e.code,expectedCode);
   assert.equal(e.ambiguous,expectedAmbiguous);
   assert(!e.message.includes('SECRET_PROVIDER_TEXT'));
   assert(!e.message.includes(secret));
   return true;
  });
 }

 // Write timeout and network error classify as ambiguous.
 const netFail=API.create(config,{token:()=>secret,fetch:async()=>{throw Error('ECONNRESET '+secret);}});
 await assert.rejects(()=>netFail.createIssue(payload,null,{repoVerified:true}),e=>e.ambiguous===true&&!e.message.includes(secret));

 const slowWrite=API.create(config,{token:()=>secret,timeout:15,fetch:(_u,o)=>new Promise((_r,rej)=>{o.signal.addEventListener('abort',()=>rej(Error('Abort')));})});
 await assert.rejects(()=>slowWrite.createIssue(payload,null,{repoVerified:true}),e=>e.ambiguous===true);

 // Paginated reconciliation finds closed issue matching reference (even if title differs) and ignores PRs.
 const page1=Array.from({length:99},(_,i)=>({number:i+1,title:'Other',body:'No ref here',state:'open',labels:[]}));
 page1.push({number:100,title:'PR',body:payload.body,pull_request:{},state:'open',labels:[{name:'adventure-idea'}]});
 const page2=[{number:101,title:'Renamed Idea',body:payload.body,state:'closed',labels:[{name:'adventure-idea'}]}];
 const reconcileApi=API.create(config,{
  token:()=>secret,
  fetch:async url=>{
   if(url.endsWith('page=1'))return res(200,page1,{link:'<https://evil.redirect/next>; rel="next"'});
   if(url.endsWith('page=2'))return res(200,page2,{});
   throw Error('Unexpected URL '+url);
  },
 });
 const found=await reconcileApi.findIssueByReference(payload.submissionRef);
 assert.deepEqual(found,{found:true,complete:true,issueNumber:101,state:'closed',hasRequiredLabel:true});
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
  assert.equal(fs.existsSync(path.join(tmpOut,'assets/creator-map.svg')),true);
  assert.equal(fs.existsSync(path.join(tmpOut,'reference/mailbox-full.svg')),false);
 }finally{fs.rmSync(tmpOut,{recursive:true,force:true});}
});
