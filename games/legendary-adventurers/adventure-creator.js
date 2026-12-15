(function(root){
'use strict';
const ISSUE_LABEL='adventure-idea';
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
const BY_ID=new Map(PUZZLE_TYPES.map(entry=>[entry.id,entry]));

function isAdminIdentity(identity){return typeof identity==='string'&&/^admin:[a-z0-9-]+$/.test(identity);}
function isValidRef(ref){return typeof ref==='string'&&/^idea-[a-f0-9]{24}$/.test(ref);}
function generateSubmissionRef(cryptoObj=root.crypto){
 const bytes=new Uint8Array(12);
 if(typeof cryptoObj?.getRandomValues==='function')cryptoObj.getRandomValues(bytes);
 else for(let i=0;i<bytes.length;i++)bytes[i]=Math.floor(Math.random()*256);
 return 'idea-'+Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('');
}
function canonicalizePuzzles(ids){
 const picked=new Set(Array.isArray(ids)?ids.filter(id=>typeof id==='string'&&BY_ID.has(id)):[]);
 return PUZZLE_TYPES.filter(entry=>picked.has(entry.id)).map(entry=>entry.id);
}
function selectedCountText(ids){
 const n=canonicalizePuzzles(ids).length;
 return n+(n===1?' puzzle type selected':' puzzle types selected');
}
function normalizeLineBreaks(text){return String(text??'').replace(/\r\n?/g,'\n');}
function collapseWhitespace(text){return normalizeLineBreaks(text).trim().replace(/\s+/g,' ');}
function charLength(text){return Array.from(String(text??'')).length;}

function validateDraft(draft){
 const title=collapseWhitespace(draft?.title||'');
 const story=normalizeLineBreaks(draft?.story||'').trim();
 const extras=normalizeLineBreaks(draft?.extras||'').trim();
 const puzzles=canonicalizePuzzles(draft?.puzzles);
 const submissionRef=isValidRef(draft?.submissionRef)?draft.submissionRef:generateSubmissionRef();
 const errors={title:'',story:'',extras:''};
 if(!title)errors.title='Please give your adventure a name.';
 else if(charLength(title)>MAX_TITLE)errors.title=`Keep your adventure name to ${MAX_TITLE} characters or fewer.`;
 if(!story)errors.story='Please tell us your story.';
 else if(charLength(story)>MAX_STORY)errors.story=`Keep your story to ${MAX_STORY.toLocaleString('en-US')} characters or fewer.`;
 if(charLength(extras)>MAX_EXTRAS)errors.extras=`Keep other ideas to ${MAX_EXTRAS.toLocaleString('en-US')} characters or fewer.`;
 return{valid:!errors.title&&!errors.story&&!errors.extras,errors,cleaned:{title,story,puzzles,extras,submissionRef}};
}

function escapeIssueTitle(title){
 const clean=collapseWhitespace(title).replace(/[\u0000-\u001f\u007f]/g,'')
  .replace(/(^|[^\w])@(?=[A-Za-z0-9_-])/g,'$1@\u200B')
  .replace(/(^|[^\w])#(?=\d)/g,'$1#\u200B')
  .replace(/\b(GH-)(?=\d)/gi,'$1\u200B');
 return 'LA Idea: '+clean;
}

function escapeMarkdown(text){
 let out=normalizeLineBreaks(text)
  .replace(/\\/g,'\\\\')
  .replace(/</g,'&lt;')
  .replace(/>/g,'&gt;')
  .replace(/[`*_~[\]|]/g,ch=>'\\'+ch);
 out=out
  .replace(/^(\s*)#/gm,'$1\\#')
  .replace(/^(\s*)([-+*])(?=\s)/gm,'$1\\$2')
  .replace(/^(\s*\d+)\.(?=\s)/gm,'$1\\.');
 out=out
  .replace(/\bhttps?:\/\/[^\s<>`]+/gi,url=>'`'+url+'`')
  .replace(/(^|[^\w])@([A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\/[A-Za-z0-9._-]+)?)/g,'$1`@$2`')
  .replace(/(^|[^\w\\])#(\d+)\b/g,'$1`#$2`')
  .replace(/\b(GH-\d+)\b/gi,'`$1`');
 return out;
}

function formatIssuePayload(draft){
 const result=validateDraft(draft);
 if(!result.valid)throw Error('Adventure idea is incomplete or too long.');
 const {cleaned}=result;
 const puzzleText=cleaned.puzzles.length?cleaned.puzzles.map(id=>BY_ID.get(id).label).join(', '):'Not specified';
 const extrasText=cleaned.extras?escapeMarkdown(cleaned.extras):'None';
 const body=[
  'Adventure title: '+escapeMarkdown(cleaned.title),
  '',
  'Story:',
  escapeMarkdown(cleaned.story),
  '',
  'Favorite puzzle types:',
  puzzleText,
  '',
  'Other ideas:',
  extrasText,
  '',
  'Submission reference: '+cleaned.submissionRef,
 ].join('\n');
 return{title:escapeIssueTitle(cleaned.title),body,labels:[ISSUE_LABEL],submissionRef:cleaned.submissionRef};
}

function bodyMatchesSubmissionRef(body,submissionRef){
 if(typeof body!=='string'||!isValidRef(submissionRef))return false;
 return normalizeLineBreaks(body).split('\n').some(line=>line.trimEnd()==='Submission reference: '+submissionRef);
}

function emptyDraft(cryptoObj=root.crypto){
 return{version:1,title:'',story:'',puzzles:[],extras:'',submissionRef:generateSubmissionRef(cryptoObj),pendingSubmission:false};
}
function hasContent(draft){
 return Boolean(draft&&(String(draft.title||'').trim()||String(draft.story||'').trim()||String(draft.extras||'').trim()||(Array.isArray(draft.puzzles)&&draft.puzzles.length)));
}
function loadDraft(identity,storage,cryptoObj=root.crypto){
 if(!isAdminIdentity(identity)||!storage)return{ok:false,draft:emptyDraft(cryptoObj),error:''};
 const key=DRAFT_PREFIX+identity;
 try{
  const raw=storage.getItem(key);
  if(raw===null||raw===undefined)return{ok:true,draft:emptyDraft(cryptoObj),error:''};
  const parsed=JSON.parse(raw);
  if(!parsed||typeof parsed!=='object'||Array.isArray(parsed)||parsed.version!==1||typeof parsed.title!=='string'||typeof parsed.story!=='string'||typeof parsed.extras!=='string'){
   return{ok:false,draft:emptyDraft(cryptoObj),error:'Saved draft could not be loaded from this browser.'};
  }
  return{
   ok:true,
   draft:{
    version:1,
    title:parsed.title,
    story:parsed.story,
    puzzles:canonicalizePuzzles(parsed.puzzles),
    extras:parsed.extras,
    submissionRef:isValidRef(parsed.submissionRef)?parsed.submissionRef:generateSubmissionRef(cryptoObj),
    pendingSubmission:Boolean(parsed.pendingSubmission||parsed.uncertain),
   },
   error:'',
  };
 }catch(_){
  return{ok:false,draft:emptyDraft(cryptoObj),error:'Saved draft could not be loaded from this browser.'};
 }
}
function saveDraft(identity,draft,storage){
 if(!isAdminIdentity(identity)||!storage)return{ok:false,error:'Admin profile required.'};
 const key=DRAFT_PREFIX+identity;
 const record={
  version:1,
  title:typeof draft?.title==='string'?draft.title:'',
  story:typeof draft?.story==='string'?draft.story:'',
  puzzles:canonicalizePuzzles(draft?.puzzles),
  extras:typeof draft?.extras==='string'?draft.extras:'',
  submissionRef:isValidRef(draft?.submissionRef)?draft.submissionRef:generateSubmissionRef(),
  pendingSubmission:Boolean(draft?.pendingSubmission),
 };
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
 if(!isAdminIdentity(identity)||!storage)return{ok:false,error:'Admin profile required.'};
 const key=DRAFT_PREFIX+identity;
 try{
  storage.removeItem(key);
  if(storage.getItem(key)!==null)throw Error('Storage verification failed.');
  return{ok:true,error:''};
 }catch(_){
  return{ok:false,error:'Your sent draft could not be cleared from this device.'};
 }
}

const api={
 ISSUE_LABEL,DRAFT_PREFIX,MAX_TITLE,MAX_STORY,MAX_EXTRAS,PUZZLE_TYPES,
 isAdminIdentity,isValidRef,generateSubmissionRef,canonicalizePuzzles,selectedCountText,
 normalizeLineBreaks,collapseWhitespace,charLength,validateDraft,escapeIssueTitle,escapeMarkdown,
 formatIssuePayload,bodyMatchesSubmissionRef,emptyDraft,hasContent,loadDraft,saveDraft,clearDraft,
};
if(typeof module!=='undefined')module.exports=api;else root.AdventureCreator=api;
})(typeof window!=='undefined'?window:globalThis);
