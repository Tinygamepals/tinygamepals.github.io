(function(root){
'use strict';
const DRAFT_PREFIX='legendary-adventurers-creator-draft-v1:';
const MAX_TITLE=80,MAX_STORY=3000,MAX_EXTRAS=1000;
const PUZZLE_TYPES=Object.freeze([
 {id:'logic',icon:'🧩',label:'Logic puzzles'},
 {id:'math',icon:'🔢',label:'Math puzzles'},
 {id:'clues',icon:'🔍',label:'Hidden clues'},
 {id:'mirrors',icon:'🪞',label:'Mirrors'},
 {id:'blocks',icon:'🧊',label:'3D blocks'},
 {id:'mazes',icon:'🌀',label:'Mazes'},
 {id:'machines',icon:'⚙️',label:'Machines'},
 {id:'pictures',icon:'🎨',label:'Picture puzzles'},
 {id:'memory',icon:'🧠',label:'Memory games'},
 {id:'codes',icon:'🔐',label:'Secret codes'},
 {id:'balance',icon:'⚖️',label:'Balance puzzles'},
 {id:'mysteries',icon:'🕵️',label:'Mysteries'},
 {id:'clocks',icon:'🕐',label:'Clock puzzles'},
 {id:'robots',icon:'🤖',label:'Robot commands'},
 {id:'surprise',icon:'🎲',label:'Surprise me!'},
].map(entry=>Object.freeze(entry)));
// Stable preference IDs are shared by drafts, UI, Firebase validation and notification labels.
const options=entries=>Object.freeze(entries.map(([id,icon,label])=>Object.freeze({id,icon,label})));
const SURPRISE=['surprise','🎲','Surprise me!'];
const PREFERENCES=Object.freeze([
 {key:'puzzles',question:'3. Choose your favorite puzzles',options:PUZZLE_TYPES,max:3},
 {key:'atmosphere',question:'4. What should your adventure feel like?',options:options([['humor','😂','Humor'],['mystery','🔍','Mystery'],['fantasy','✨','Fantasy'],['spooky','👻','Spooky'],['action','⚔️','Action'],['heartwarming','💗','Heartwarming'],SURPRISE]),max:3},
 {key:'characters',question:'5. Who should appear in your adventure?',options:options([['animals','🐱','Talking animals'],['ghosts','👻','Ghosts'],['creatures','🐉','Magical creatures'],['heroes','🦸','Heroes'],['villains','🦹','Villains'],['silly','🤪','Silly characters'],SURPRISE]),max:3},
 {key:'magic',question:'6. What magical things would you like?',options:options([['objects','✨','Magical objects'],['spells','🪄','Spells'],['worlds','🪞','Secret worlds'],['time','⏳','Time magic'],['transformations','🦋','Transformations'],['powers','🦸','Superpowers'],SURPRISE]),max:3},
 {key:'surprises',question:'7. What kind of surprise would you like?',options:options([['funny','😂','Funny ending'],['twist','😲','Unexpected twist'],['identity','🎭','Secret identity'],['mystery','🔍','Hidden mystery'],['solution','💡','Clever solution'],['heartwarming','💜','Heartwarming ending'],SURPRISE]),max:3},
 {key:'length',question:'8. How long should your adventure be?',options:options([['short','🐇','Short — 4–5 challenges'],['classic','🦊','Classic — 6–7 challenges'],['epic','🐉','Epic — 8–9 challenges'],SURPRISE]),max:1},
 {key:'difficulty',question:'9. How challenging should your adventure be?',options:options([['explorer','🌱','Explorer — Fun and easy to solve'],['adventurer','🧭','Adventurer — Makes me think a little harder'],['expert','🧠','Expert — Tricky puzzles that test my brain'],['legendary','🏆','Legendary — Give me your toughest challenges!'],SURPRISE]),max:1},
].map(Object.freeze));

function isRegisteredIdentity(identity){return typeof identity==='string'&&/^firebase:(?!guest$)[A-Za-z0-9_-]+$/.test(identity);}
function isValidRef(ref){return typeof ref==='string'&&/^idea-[a-f0-9]{24}$/.test(ref);}
function generateSubmissionRef(cryptoObj=root.crypto){
 const bytes=new Uint8Array(12);
 if(typeof cryptoObj?.getRandomValues==='function')cryptoObj.getRandomValues(bytes);
 else for(let i=0;i<bytes.length;i++)bytes[i]=Math.floor(Math.random()*256);
 return 'idea-'+Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('');
}
// Old drafts may have more selections; retain up to three in canonical order.
function choices(group,value){
 const picked=new Set(Array.isArray(value)?value:[value]);
 if(picked.has('surprise'))return ['surprise'];
 return group.options.filter(entry=>picked.has(entry.id)).slice(0,group.max).map(entry=>entry.id);
}
function canonicalizePuzzles(ids){return choices(PREFERENCES[0],ids);}
function normalizePreferences(raw){
 return Object.fromEntries(PREFERENCES.map(group=>{
  const selected=choices(group,raw?.[group.key]);
  return [group.key,group.max===1?(selected[0]||''):selected];
 }));
}
function togglePreference(group,value,id){
 const picked=choices(group,value);
 if(picked.includes(id))return group.max===1?'':picked.filter(x=>x!==id);
 if(group.max===1)return id;
 if(id==='surprise')return ['surprise'];
 const next=picked.filter(x=>x!=='surprise');
 return choices(group,next.length<group.max?[...next,id]:next);
}
function selectedCountText(ids){return canonicalizePuzzles(ids).length+' of 3 selected';}
function normalizeLineBreaks(text){return String(text??'').replace(/\r\n?/g,'\n');}
function collapseWhitespace(text){return normalizeLineBreaks(text).trim().replace(/\s+/g,' ');}
function charLength(text){return Array.from(String(text??'')).length;}

function validateDraft(draft){
 const title=collapseWhitespace(draft?.title||'');
 const story=normalizeLineBreaks(draft?.story||'').trim();
 const extras=normalizeLineBreaks(draft?.extras||'').trim();
 const preferences=normalizePreferences(draft);
 const submissionRef=isValidRef(draft?.submissionRef)?draft.submissionRef:generateSubmissionRef();
 const errors={title:'',story:'',extras:''};
 if(!title)errors.title='Please give your adventure a name.';
 else if(charLength(title)>MAX_TITLE)errors.title=`Keep your adventure name to ${MAX_TITLE} characters or fewer.`;
 if(!story)errors.story='Please tell us your story.';
 else if(charLength(story)>MAX_STORY)errors.story=`Keep your story to ${MAX_STORY.toLocaleString('en-US')} characters or fewer.`;
 if(charLength(extras)>MAX_EXTRAS)errors.extras=`Keep other ideas to ${MAX_EXTRAS.toLocaleString('en-US')} characters or fewer.`;
 return{valid:!errors.title&&!errors.story&&!errors.extras,errors,cleaned:{title,story,...preferences,extras,submissionRef}};
}

// Selected forms are authored by the owner, not the child. Keep the same option IDs
// in the rendered form, email and Firestore's bounded answer validation.
function prepareFollowUp(form){
 const clean=(value,max,required=false)=>{
  if(typeof value!=='string'||charLength(value)>max||(required&&!value.trim()))throw Error('Invalid follow-up text.');
  return value.trim();
 };
 if(!form||!Array.isArray(form.questions)||form.questions.length<1||form.questions.length>6)throw Error('Use one to six choice questions, plus optional other ideas.');
 const keys=new Set();
 const questions=form.questions.map((q,i)=>{
  if(!q||typeof q.key!=='string'||! /^[a-z][a-z0-9-]{0,39}$/.test(q.key)||keys.has(q.key)||![1,3].includes(q.max)||!Array.isArray(q.options)||q.options.length<2||q.options.length>10)throw Error('Invalid follow-up question.');
  keys.add(q.key);
  const ids=new Set(),options=q.options.map(o=>{
   if(!o||typeof o.id!=='string'||! /^[a-z][a-z0-9-]{0,39}$/.test(o.id)||ids.has(o.id))throw Error('Invalid follow-up option.');
   ids.add(o.id);
   return {id:o.id,icon:clean(o.icon??'',20),label:clean(o.label,160,true),description:clean(o.description??'',500)};
  });
  if(i===0&&(q.max!==1||options.filter(o=>o.id!=='surprise').length!==4||options.some(o=>o.id!=='surprise'&&!o.description)))throw Error('The first question needs four short story directions.');
  return {key:q.key,question:clean(q.question,200,true),max:q.max,options,allowedIds:[...ids]};
 });
 return {intro:clean(form.intro??'',500),questions,extrasPrompt:clean(form.extrasPrompt??'Want to mix two stories together? Have your own amazing idea? Tell us!',300)};
}
function followUpIdea(record){
 if(record?.status!=='selected'||!isValidRef(record.submissionRef)||typeof record.title!=='string')return null;
 try{return {submissionRef:record.submissionRef,title:record.title,followUpForm:prepareFollowUp(record.followUpForm)};}catch(_){return null;}
}
function validateFollowUpAnswers(form,answers){
 if(!Array.isArray(answers?.selections)||answers.selections.length!==form.questions.length||typeof answers.extras!=='string'||charLength(answers.extras)>MAX_EXTRAS)throw Error('Invalid follow-up answers.');
 const selections=form.questions.map((q,i)=>{
  const raw=answers.selections[i];
  if(!Array.isArray(raw)||raw.length>q.max||new Set(raw).size!==raw.length||raw.some(id=>!q.allowedIds.includes(id))||(raw.includes('surprise')&&raw.length!==1))throw Error('Invalid follow-up selection.');
  return choices(q,raw);
 });
 return {selections,extras:normalizeLineBreaks(answers.extras).trim()};
}

// Firestore Standard rejects nested arrays; wrap each question's selected IDs in a map.
function encodeFollowUpAnswers(form,answers){
 const cleaned=validateFollowUpAnswers(form,answers);
 return {selections:cleaned.selections.map(ids=>({ids})),extras:cleaned.extras};
}

// Firebase is authoritative. Notify only after a new transaction commits,
// never from inside a retried transaction or when reconciling an existing submission.
async function notifyAfterSave(save,payload,{notify=true,fetch:request=root.fetch,timeout=5000}={}){
 const created=await save();
 if(!created||!notify)return;
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),timeout);
 try{
  await request('https://formspree.io/f/moewkdop',{
   method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},
   credentials:'omit',redirect:'error',keepalive:true,signal:controller.signal,body:JSON.stringify(payload)
  });
 }catch(_){
  // Email is best effort; the confirmed Firebase submission remains authoritative.
 }finally{clearTimeout(timer);}
}
const subjectTitle=title=>collapseWhitespace(title).replace(/[\u0000-\u001f\u007f]/g,'');
async function saveAndNotify(draft,save,options={}){
 const {title,story,extras,submissionRef}=draft;
 const labels=Object.fromEntries(PREFERENCES.map(group=>[group.key,choices(group,draft[group.key]).map(id=>group.options.find(o=>o.id===id).label).join(', ')||'Not specified']));
 return notifyAfterSave(save,{
  subject:'[Tinygamepals] New Adventure — '+subjectTitle(title),username:options.username??'',adventure_title:title,story,
  favorite_puzzle_types:labels.puzzles,story_feel:labels.atmosphere,characters:labels.characters,magic:labels.magic,surprises:labels.surprises,adventure_length:labels.length,difficulty:labels.difficulty,
  other_ideas:extras||'None',submission_reference:submissionRef
 },options);
}
async function saveFollowUpAndNotify(idea,answers,save,options={}){
 const form=idea.followUpForm,cleaned=validateFollowUpAnswers(form,answers);
 const readable=form.questions.map((q,i)=>q.question+'\n'+(cleaned.selections[i].map(id=>{
  const o=q.options.find(o=>o.id===id);return [o.label,o.description].filter(Boolean).join(' — ');
 }).join('; ')||'Not specified')).join('\n\n');
 return notifyAfterSave(save,{
  subject:'[Tinygamepals] Adventure Follow-up — '+subjectTitle(idea.title),username:options.username??'',
  adventure_title:idea.title,submission_reference:idea.submissionRef,story_choices:readable,other_ideas:cleaned.extras||'None'
 },options);
}

function normalizeDraft(raw,cryptoObj=root.crypto){
 return{
  version:1,
  title:typeof raw?.title==='string'?raw.title:'',
  story:typeof raw?.story==='string'?raw.story:'',
  ...normalizePreferences(raw),
  extras:typeof raw?.extras==='string'?raw.extras:'',
  submissionRef:isValidRef(raw?.submissionRef)?raw.submissionRef:generateSubmissionRef(cryptoObj),
  pendingSubmission:Boolean(raw?.pendingSubmission||raw?.uncertain),
 };
}

function emptyDraft(cryptoObj=root.crypto){return normalizeDraft(null,cryptoObj);}
function hasContent(draft){
 return Boolean(draft&&(String(draft.title||'').trim()||String(draft.story||'').trim()||String(draft.extras||'').trim()||PREFERENCES.some(group=>choices(group,draft[group.key]).length)));
}
function draftKey(identity,storage){return isRegisteredIdentity(identity)&&storage?DRAFT_PREFIX+identity:'';}

function loadDraft(identity,storage,cryptoObj=root.crypto){
 const key=draftKey(identity,storage);
 if(!key)return{ok:false,draft:emptyDraft(cryptoObj),error:''};
 try{
  const raw=storage.getItem(key);
  if(raw===null||raw===undefined)return{ok:true,draft:emptyDraft(cryptoObj),error:''};
  const parsed=JSON.parse(raw);
  if(!parsed||typeof parsed!=='object'||Array.isArray(parsed)||parsed.version!==1||typeof parsed.title!=='string'||typeof parsed.story!=='string'||typeof parsed.extras!=='string'){
   return{ok:false,draft:emptyDraft(cryptoObj),error:'Saved draft could not be loaded from this browser.'};
  }
  return{ok:true,draft:normalizeDraft(parsed,cryptoObj),error:''};
 }catch(_){
  return{ok:false,draft:emptyDraft(cryptoObj),error:'Saved draft could not be loaded from this browser.'};
 }
}

function saveDraft(identity,draft,storage){
 const key=draftKey(identity,storage);
 if(!key)return{ok:false,error:'Registered profile required.'};
 const record=normalizeDraft(draft);
 try{
  const bytes=JSON.stringify(record);
  storage.setItem(key,bytes);
  if(storage.getItem(key)!==bytes)throw Error('Storage verification failed.');
  return{ok:true,draft:record,error:''};
 }catch(_){
  return{ok:false,draft:record,error:'Your draft could not be saved on this device. Keep this page open until you send it.'};
 }
}

function clearDraft(identity,storage){
 const key=draftKey(identity,storage);
 if(!key)return{ok:false,error:'Registered profile required.'};
 try{
  storage.removeItem(key);
  if(storage.getItem(key)!==null)throw Error('Storage verification failed.');
  return{ok:true,error:''};
 }catch(_){
  return{ok:false,error:'Your sent draft could not be cleared from this device.'};
 }
}

// Form 1 quota uses Pacific calendar days and Monday-start weeks. Firebase rules
// independently enforce the same calendar with server timestamps.
const quotaDateFormat=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric',month:'numeric',day:'numeric'});
function quotaDay(ms){
 const parts=Object.fromEntries(quotaDateFormat.formatToParts(ms).map(p=>[p.type,p.value]));
 return Date.UTC(Number(parts.year),Number(parts.month)-1,Number(parts.day));
}
function quotaWeek(ms){
 const day=quotaDay(ms);
 return day-((new Date(day).getUTCDay()+6)%7)*86400000;
}
function submissionLimit(history,now=Date.now()){
 if(!history)return '';
 if(Number.isFinite(history.thirdAt)&&quotaWeek(history.thirdAt)===quotaWeek(now))return 'weekly';
 if(Number.isFinite(history.lastAt)&&quotaDay(history.lastAt)===quotaDay(now))return 'daily';
 return '';
}
function submissionLimitMessage(limit){
 return limit==='weekly'?"You've shared 3 adventure ideas this week. Come back next week!":
  limit==='daily'?"You've shared an adventure idea today. Come back tomorrow!":'';
}
const api={
 submissionLimit,submissionLimitMessage,
 DRAFT_PREFIX,MAX_TITLE,MAX_STORY,MAX_EXTRAS,PUZZLE_TYPES,PREFERENCES,choices,togglePreference,
 isRegisteredIdentity,isValidRef,generateSubmissionRef,canonicalizePuzzles,selectedCountText,
 normalizeLineBreaks,collapseWhitespace,charLength,validateDraft,
 prepareFollowUp,followUpIdea,validateFollowUpAnswers,encodeFollowUpAnswers,saveFollowUpAndNotify,saveAndNotify,emptyDraft,hasContent,loadDraft,saveDraft,clearDraft,
};
if(typeof module!=='undefined')module.exports=api;else root.AdventureCreator=api;
})(typeof window!=='undefined'?window:globalThis);

