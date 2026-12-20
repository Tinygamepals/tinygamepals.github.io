(function(root){
'use strict';
const SETUP_MESSAGES={
 missing_label:'Ask a grown-up to finish setting it up (the adventure-idea label is missing in GitHub).',
 permission:'Ask a grown-up to finish setting it up (check GitHub Issues permission on this sign-in).',
 auth:'Ask a grown-up to finish setting it up (check GitHub Issues permission on this sign-in).',
};

function create({firebase=false,container,profiles,config,storage=profiles.storage,session=null,onBack,onConfirm}){
 const C=root.AdventureCreator,API=root.GitHubIssuesAPI,Cred=root.CloudCredential;
 const boundIdentity=profiles.effectiveKey();
 const creds=firebase?null:Cred.create(config,{storage,session});
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
 const btn=(text,action,cls='secondary')=>{const b=el('button',text,cls);b.type='button';b.addEventListener('click',action);return b;};

 // phase: 'idle' | 'sending' | 'unresolved' | 'checking'
 let draft=C.emptyDraft(),errors={title:'',story:'',extras:''},storageNotice='',statusText='',statusError=false,phase='idle',sessionToken=0,controller=null,syncUI=null;

 const isAuthorized=()=>profiles.isAdmin()&&profiles.isCurrent()&&profiles.effectiveKey()===boundIdentity;
 const hasCredential=()=>isAuthorized()&&(firebase||Boolean(config?.enabled&&creds.get(boundIdentity)));
 const makeAPI=async()=>{
  if(!firebase)return API.create(config,{token:()=>creds.get(boundIdentity)});
  const client=await profiles.cloudClient();
  return {verifyRepository:async()=>{},createIssue:async payload=>{try{return await client.submit(payload);}catch(e){throw Object.assign(e,{ambiguous:true});}},findIssueByReference:ref=>client.findSubmission(ref)};
 };
 const isBusy=()=>phase==='sending'||phase==='checking';

 function resetState(nextDraft=C.emptyDraft(),notice=''){
  draft=nextDraft;
  errors={title:'',story:'',extras:''};
  storageNotice=notice;
  statusText='';
  statusError=false;
  phase=draft.pendingSubmission?'unresolved':'idle';
 }

 function persistDraft(){
  if(!isAuthorized())return false;
  const saved=C.saveDraft(boundIdentity,draft,storage);
  storageNotice=saved.ok?'':saved.error;
  const notice=container.querySelector('#creatorStorageNotice');
  if(notice)notice.textContent=storageNotice;
  return saved.ok;
 }

 function renderStatePanel(id,heading,message,extraNodes=[]){
  syncUI=null;
  const panel=el('section',undefined,'creator-panel creator-state-panel');
  const title=el('h1',heading,'creator-title');
  title.id=id;
  title.tabIndex=-1;
  panel.append(title,el('p',message),...extraNodes,btn('Back to adventures',()=>onBack(),'primary'));
  container.replaceChildren(panel);
  container.setAttribute('aria-labelledby',id);
  title.focus({preventScroll:true});
 }

 function renderSetup(code='not_configured'){
  renderStatePanel('creatorSetupTitle',"Adventure Creator isn't ready yet",(!firebase&&SETUP_MESSAGES[code])||'Ask a grown-up to finish setting it up.');
 }

 function renderSuccess({missingLabel=false,clearError=''}={}){
  const makeNote=(id,text)=>{const n=el('p',text,'creator-label-note');n.id=id;n.setAttribute('role','status');return n;};
  const notes=[];
  if(missingLabel)notes.push(makeNote('creatorLabelNotice','Note for a grown-up: Your idea was saved, but the adventure-idea label is missing in GitHub. Add the label there — no need to send again.'));
  if(clearError)notes.push(makeNote('creatorClearNotice','Note: Your idea was sent, but the saved draft could not be cleared from this device. No need to send again.'));
  renderStatePanel('creatorSuccessTitle','Your idea is on its way!','Thank you for sharing your imagination with us!',notes);
 }

 function completeSubmission(missingLabel){
  const cleared=C.clearDraft(boundIdentity,storage);
  resetState();
  renderSuccess({missingLabel,clearError:cleared.ok?'':cleared.error});
 }

 function buildField({key,id,errorId,label,tag='input',rows,maxLength,placeholder,hint}){
  const field=el('div',undefined,'creator-field');
  const fieldLabel=el('label',label,'creator-field-label');
  fieldLabel.htmlFor=id;
  const nodes=[fieldLabel],described=[];
  if(hint){
   const hintEl=el('p',hint,'creator-field-hint');
   hintEl.id=`${id}Hint`;
   nodes.push(hintEl);
   described.push(hintEl.id);
  }
  const input=document.createElement(tag);
  input.id=id;
  if(tag==='input')input.type='text';else input.rows=rows;
  input.maxLength=maxLength;
  input.placeholder=placeholder;
  input.value=draft[key];
  const errorEl=el('p',errors[key],'creator-error');
  errorEl.id=errorId;
  errorEl.setAttribute('role','alert');
  described.push(errorId);
  input.setAttribute('aria-describedby',described.join(' '));
  input.addEventListener('input',()=>{
   if(phase!=='idle'||!isAuthorized())return;
   draft[key]=input.value;
   if(errors[key]){errors[key]='';errorEl.textContent='';}
   syncUI?.();
   persistDraft();
  });
  nodes.push(input,errorEl);
  field.append(...nodes);
  return{key,field,input,errorEl};
 }

 function renderForm(focusHeading=true){
  const nav=el('div',undefined,'chooser-nav');
  const backBtn=btn('Back to adventures',()=>{if(!isBusy())onBack();},'secondary');
  nav.append(backBtn);

  const panel=el('section',undefined,'creator-panel');
  const title=el('h1','✏️ Adventure Creator','creator-title');
  title.id='creatorTitle';
  title.tabIndex=-1;
  const subtitle=el('p',"You're the adventure designer now!",'creator-subtitle');
  const form=el('form',undefined,'creator-form');
  form.noValidate=true;

  const fields=[
   buildField({key:'title',id:'creatorAdventureTitle',errorId:'creatorTitleError',label:'1. Give your adventure a name',maxLength:C.MAX_TITLE,placeholder:'The Castle Made of Ice Cream...'}),
   buildField({key:'story',id:'creatorStory',errorId:'creatorStoryError',tag:'textarea',rows:5,label:'2. Tell us your story',maxLength:C.MAX_STORY,placeholder:'One day, a giant marshmallow fell from the sky...',hint:'What happens? Who are the characters? What silly or mysterious problems will they need to solve?'}),
   buildField({key:'extras',id:'creatorExtras',errorId:'creatorExtrasError',tag:'textarea',rows:2,label:'Anything else? (Optional)',maxLength:C.MAX_EXTRAS,placeholder:'I want a really funny ending!'}),
  ];
  const [titleField,storyField,extrasField]=fields;

  const puzzleSet=el('fieldset',undefined,'creator-fieldset');
  const grid=el('div',undefined,'creator-puzzle-grid');
  const selected=new Set(draft.puzzles);
  const countText=el('p',C.selectedCountText(draft.puzzles),'creator-selection-count');
  countText.id='creatorPuzzleCount';
  countText.setAttribute('aria-live','polite');
  const tiles=C.PUZZLE_TYPES.map(item=>{
   const tile=document.createElement('button');
   tile.type='button';
   tile.className='creator-puzzle-tile';
   tile.dataset.puzzleId=item.id;
   tile.setAttribute('aria-pressed',selected.has(item.id)?'true':'false');
   const iconSpan=el('span',item.icon,'creator-puzzle-icon');
   iconSpan.setAttribute('aria-hidden','true');
   tile.append(iconSpan,el('span',item.label,'creator-puzzle-label'));
   tile.addEventListener('click',()=>{
    if(phase!=='idle'||!isAuthorized())return;
    const picked=new Set(draft.puzzles);
    if(picked.has(item.id))picked.delete(item.id);else picked.add(item.id);
    draft.puzzles=C.canonicalizePuzzles([...picked]);
    tile.setAttribute('aria-pressed',draft.puzzles.includes(item.id)?'true':'false');
    countText.textContent=C.selectedCountText(draft.puzzles);
    syncUI?.();
    persistDraft();
   });
   grid.append(tile);
   return tile;
  });
  puzzleSet.append(el('legend','3. Choose your favorite puzzles','creator-field-label'),el('p','Pick as many as you like!','creator-field-hint'),grid,countText);

  const privacy=el('p',"Keep your story imaginary. Don't include your name, address, school or other personal details.",'creator-privacy-note');
  const storageEl=el('p',storageNotice,'creator-error');
  storageEl.id='creatorStorageNotice';
  storageEl.setAttribute('role','status');

  const statusEl=el('p','','creator-status');
  statusEl.id='creatorSendStatus';
  statusEl.setAttribute('role','status');
  statusEl.setAttribute('aria-live','polite');

  const reconcileRow=el('div',undefined,'creator-reconcile');
  reconcileRow.id='creatorReconcileRow';
  const checkBtn=btn('Check if it was sent',()=>{void startReconcile();},'secondary');
  checkBtn.id='creatorCheckReceived';
  reconcileRow.append(checkBtn);

  const clearRow=el('div',undefined,'creator-clear-row');
  const clearBtn=btn('Clear draft',()=>{
   if(phase!=='idle'||!isAuthorized())return;
   onConfirm('Clear this draft?','This erases the unsent adventure idea on this device so you can start fresh.',()=>{
    if(phase!=='idle'||!isAuthorized())return;
    const cleared=C.clearDraft(boundIdentity,storage);
    if(!cleared.ok){
     storageNotice=cleared.error;
     storageEl.textContent=storageNotice;
     return;
    }
    resetState();
    renderForm(false);
   });
  },'text-button');
  clearBtn.id='creatorClearDraft';
  clearRow.append(clearBtn);

  const submitBtn=el('button','Send my adventure idea','primary');
  submitBtn.type='submit';
  submitBtn.id='creatorSubmitIdea';
  const actions=el('div',undefined,'creator-actions');
  actions.append(clearRow,submitBtn);

  syncUI=()=>{
   const locked=phase!=='idle',busy=isBusy(),unresolved=phase==='unresolved'||phase==='checking';
   statusEl.textContent=statusText||(phase==='unresolved'?"We couldn't confirm if your idea was sent. Check delivery before trying again.":'');
   statusEl.className='creator-status'+(statusError||phase==='unresolved'?' is-error':'');
   reconcileRow.hidden=!unresolved;
   checkBtn.disabled=busy;
   backBtn.disabled=busy;
   for(const control of [...fields.map(f=>f.input),...tiles,submitBtn,clearBtn])control.disabled=locked;
   clearRow.hidden=!C.hasContent(draft);
  };
  syncUI();

  form.addEventListener('submit',event=>{
   event.preventDefault();
   if(phase!=='idle'||!isAuthorized())return;
   for(const f of fields)draft[f.key]=f.input.value;
   const check=C.validateDraft(draft);
   errors={...check.errors};
   for(const f of fields)f.errorEl.textContent=errors[f.key];
   const firstError=fields.find(f=>errors[f.key]);
   if(firstError){firstError.input.focus();return;}
   if(!hasCredential()){renderSetup('auth');return;}
   draft.submissionRef=check.cleaned.submissionRef;
   statusText='';
   statusError=false;
   persistDraft();
   syncUI?.();
   const ticket=sessionToken,mine=boundIdentity;
   onConfirm('Ready to send your adventure?','Make sure a grown-up has checked your idea.',()=>{
    if(ticket===sessionToken&&isAuthorized()&&!container.hidden&&profiles.effectiveKey()===mine)void startSend();
   },{cancelText:'Keep editing',confirmText:'Send idea'});
  });

  const footer=el('p',"Every legendary adventure begins with someone's imagination. Maybe the next one will be yours!",'creator-footer');
  form.append(titleField.field,storyField.field,puzzleSet,extrasField.field,privacy,storageEl,statusEl,reconcileRow,actions,footer);
  panel.append(title,subtitle,form);
  container.replaceChildren(nav,panel);
  container.setAttribute('aria-labelledby',title.id);
  if(focusHeading)title.focus({preventScroll:true});
 }

 async function runRequest(activePhase,busyMessage,work,onError){
  if(!isAuthorized()||isBusy())return;
  if(!hasCredential()){renderSetup('auth');return;}
  phase=activePhase;
  statusText=busyMessage;
  statusError=false;
  syncUI?.();

  const ticket=sessionToken,mine=boundIdentity;
  controller?.abort();
  controller=new AbortController();
  const signal=controller.signal;
  const stillValid=()=>ticket===sessionToken&&isAuthorized()&&!container.hidden&&profiles.effectiveKey()===mine;
  let completedView=false;

  try{
   const api=await makeAPI();
   await api.verifyRepository(signal);
   if(!stillValid())return;
   completedView=Boolean(await work(api,signal,stillValid));
  }catch(err){
   if(!stillValid()||err?.code==='aborted')return;
   completedView=Boolean(await onError(err));
  }finally{
   if(ticket===sessionToken&&!completedView){
    phase=draft.pendingSubmission?'unresolved':'idle';
    if(stillValid())syncUI?.();
   }
  }
 }

 function setStatus(text,isError=true){
  statusText=text;
  statusError=isError;
  return false;
 }

 async function startSend(){
  if(phase!=='idle'||!isAuthorized())return;
  let payload;
  try{
   if(firebase){const checked=C.validateDraft(draft);if(!checked.valid)throw Error('Invalid adventure idea.');payload=checked.cleaned;}
   else payload=C.formatIssuePayload(draft);
  }catch(_){renderForm(true);return;}

  await runRequest('sending','Sending your idea…',async(api,signal,stillValid)=>{
   // Persist and verify pendingSubmission locally before POST so refresh/close cannot duplicate.
   draft.pendingSubmission=true;
   if(!persistDraft()){
    draft.pendingSubmission=false;
    return setStatus("We couldn't save your draft before sending, so nothing was sent. Check browser storage and try again.");
   }
   const created=await api.createIssue(payload,signal,{repoVerified:true});
   if(!stillValid())return true;
   completeSubmission(!created.hasRequiredLabel);
   return true;
  },err=>{
   if(err?.ambiguous){
    draft.pendingSubmission=true;
    persistDraft();
    return setStatus("We couldn't confirm if your idea was sent. Check delivery before trying again.");
   }
   draft.pendingSubmission=false;
   persistDraft();
   if(['auth','permission','not_configured','missing_label'].includes(err?.code)){
    renderSetup(err.code);
    return true;
   }
   return setStatus("Your idea couldn't be sent. Please try again.");
  });
 }

 async function startReconcile(){
  if(phase!=='unresolved'||!isAuthorized())return;
  const retryMsg="We still couldn't confirm delivery. Try checking again in a moment.";

  await runRequest('checking','Checking if your idea was sent…',async(api,signal,stillValid)=>{
   const result=await api.findIssueByReference(draft.submissionRef,signal);
   if(!stillValid())return true;
   if(result.found){
    completeSubmission(!result.hasRequiredLabel);
    return true;
   }
   if(result.complete){
    draft.pendingSubmission=false;
    persistDraft();
    return setStatus("We checked and your idea wasn't sent yet. You can send it now.",false);
   }
   return setStatus(retryMsg);
  },err=>{
   if(['auth','permission','not_configured'].includes(err?.code)){
    renderSetup(err.code);
    return true;
   }
   return setStatus(retryMsg);
  });
 }

 function open(){
  close();
  if(!isAuthorized())return false;
  const loaded=C.loadDraft(boundIdentity,storage);
  resetState(loaded.draft,loaded.error||'');
  if(!hasCredential()){renderSetup('auth');return true;}
  renderForm(true);
  return true;
 }

 function close(){
  sessionToken++;
  controller?.abort();
  controller=null;
  phase='idle';
  syncUI=null;
  container.replaceChildren();
 }

 return{open,close,invalidate:close};
}

const api={create};
if(typeof module!=='undefined')module.exports=api;else root.AdventureCreatorUI=api;
})(typeof window!=='undefined'?window:globalThis);

