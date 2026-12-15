(function(root){
'use strict';
function create({container,profiles,config,storage=profiles.storage,session=null,onBack,onConfirm,apiFactory}){
 const C=root.AdventureCreator,API=root.GitHubIssuesAPI,Cred=root.CloudCredential;
 const boundIdentity=profiles.effectiveKey();
 const creds=Cred.create(config,{storage,session});
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
 const btn=(text,action,cls='secondary')=>{const b=el('button',text,cls);b.type='button';b.addEventListener('click',action);return b;};

 let draft=C.emptyDraft(),errors={title:'',story:'',extras:''},storageNotice='',sendStatus='',sendIsError=false,inFlight=false,sendPhase='',sessionToken=0,controller=null,refreshControls=null;

 const isAuthorized=()=>profiles.isAdmin()&&profiles.isCurrent()&&profiles.effectiveKey()===boundIdentity;
 const hasCredential=()=>Boolean(config?.enabled&&isAuthorized()&&creds.get(boundIdentity));
 const makeAPI=()=>apiFactory?apiFactory(config,()=>creds.get(boundIdentity)):API.create(config,{token:()=>creds.get(boundIdentity)});

 function persistDraft(){
  if(!isAuthorized())return false;
  const saved=C.saveDraft(boundIdentity,draft,storage);
  storageNotice=saved.ok?'':saved.error;
  const notice=container.querySelector('#creatorStorageNotice');
  if(notice){
   notice.textContent=storageNotice;
   notice.className='creator-error';
  }
  return saved.ok;
 }

 function setupMessage(code){
  if(code==='missing_label')return 'Ask a grown-up to finish setting it up (the adventure-idea label is missing in GitHub).';
  if(code==='permission'||code==='auth')return 'Ask a grown-up to finish setting it up (check GitHub Issues permission on this sign-in).';
  return 'Ask a grown-up to finish setting it up.';
 }

 function renderSetup(code='not_configured'){
  refreshControls=null;
  const panel=el('section',undefined,'creator-panel creator-state-panel');
  const title=el('h1',"Adventure Creator isn't ready yet",'creator-title');
  title.id='creatorSetupTitle';
  title.tabIndex=-1;
  panel.append(title,el('p',setupMessage(code)),btn('Back to adventures',()=>onBack(),'primary'));
  container.replaceChildren(panel);
  container.setAttribute('aria-labelledby',title.id);
  title.focus({preventScroll:true});
 }

 function renderSuccess(missingLabel=false){
  refreshControls=null;
  const panel=el('section',undefined,'creator-panel creator-state-panel');
  const title=el('h1','Your idea is on its way!','creator-title');
  title.id='creatorSuccessTitle';
  title.tabIndex=-1;
  panel.append(title,el('p','Thank you for sharing your imagination with us!'));
  if(missingLabel){
   const note=el('p','Note for a grown-up: Your idea was saved, but the adventure-idea label is missing in GitHub. Add the label there — no need to send again.','creator-label-note');
   note.id='creatorLabelNotice';
   note.setAttribute('role','status');
   panel.append(note);
  }
  panel.append(btn('Back to adventures',()=>onBack(),'primary'));
  container.replaceChildren(panel);
  container.setAttribute('aria-labelledby',title.id);
  title.focus({preventScroll:true});
 }

 function renderForm(focusHeading=true){
  const nav=el('div',undefined,'chooser-nav');
  const backBtn=btn('Back to adventures',()=>{if(!inFlight)onBack();},'secondary');
  nav.append(backBtn);

  const panel=el('section',undefined,'creator-panel');
  const title=el('h1','✏️ Adventure Creator','creator-title');
  title.id='creatorTitle';
  title.tabIndex=-1;
  const subtitle=el('p',"You're the adventure designer now!",'creator-subtitle');

  const form=el('form',undefined,'creator-form');
  form.noValidate=true;

  // 1. Title
  const titleField=el('div',undefined,'creator-field');
  const titleLabel=el('label','1. Give your adventure a name','creator-field-label');
  titleLabel.htmlFor='creatorAdventureTitle';
  const titleInput=document.createElement('input');
  titleInput.id='creatorAdventureTitle';
  titleInput.type='text';
  titleInput.maxLength=C.MAX_TITLE;
  titleInput.placeholder='The Castle Made of Ice Cream...';
  titleInput.value=draft.title;
  const titleError=el('p',errors.title,'creator-error');
  titleError.id='creatorTitleError';
  titleError.setAttribute('role','alert');
  titleInput.setAttribute('aria-describedby',titleError.id);
  titleField.append(titleLabel,titleInput,titleError);

  // 2. Story
  const storyField=el('div',undefined,'creator-field');
  const storyLabel=el('label','2. Tell us your story','creator-field-label');
  storyLabel.htmlFor='creatorStory';
  const storyHint=el('p','What happens? Who are the characters? What silly or mysterious problems will they need to solve?','creator-field-hint');
  storyHint.id='creatorStoryHint';
  const storyInput=document.createElement('textarea');
  storyInput.id='creatorStory';
  storyInput.rows=5;
  storyInput.maxLength=C.MAX_STORY;
  storyInput.placeholder='One day, a giant marshmallow fell from the sky...';
  storyInput.value=draft.story;
  const storyError=el('p',errors.story,'creator-error');
  storyError.id='creatorStoryError';
  storyError.setAttribute('role','alert');
  storyInput.setAttribute('aria-describedby',`${storyHint.id} ${storyError.id}`);
  storyField.append(storyLabel,storyHint,storyInput,storyError);

  // 3. Favorite puzzle types
  const puzzleSet=el('fieldset',undefined,'creator-fieldset');
  const puzzleLegend=el('legend','3. Choose your favorite puzzles','creator-field-label');
  const puzzleHint=el('p','Pick as many as you like!','creator-field-hint');
  const grid=el('div',undefined,'creator-puzzle-grid');
  const selected=new Set(draft.puzzles);
  for(const item of C.PUZZLE_TYPES){
   const tile=document.createElement('button');
   tile.type='button';
   tile.className='creator-puzzle-tile';
   tile.dataset.puzzleId=item.id;
   tile.setAttribute('aria-pressed',selected.has(item.id)?'true':'false');
   const iconSpan=el('span',item.icon,'creator-puzzle-icon');
   iconSpan.setAttribute('aria-hidden','true');
   const labelSpan=el('span',item.label,'creator-puzzle-label');
   tile.append(iconSpan,labelSpan);
   tile.addEventListener('click',()=>{
    if(!isAuthorized()||inFlight)return;
    const picked=new Set(draft.puzzles);
    if(picked.has(item.id))picked.delete(item.id);else picked.add(item.id);
    draft.puzzles=C.canonicalizePuzzles([...picked]);
    tile.setAttribute('aria-pressed',draft.puzzles.includes(item.id)?'true':'false');
    countText.textContent=C.selectedCountText(draft.puzzles);
    refreshControls?.();
    persistDraft();
   });
   grid.append(tile);
  }
  const countText=el('p',C.selectedCountText(draft.puzzles),'creator-selection-count');
  countText.id='creatorPuzzleCount';
  countText.setAttribute('aria-live','polite');
  puzzleSet.append(puzzleLegend,puzzleHint,grid,countText);

  // Anything else? (Optional)
  const extrasField=el('div',undefined,'creator-field');
  const extrasLabel=el('label','Anything else? (Optional)','creator-field-label');
  extrasLabel.htmlFor='creatorExtras';
  const extrasInput=document.createElement('textarea');
  extrasInput.id='creatorExtras';
  extrasInput.rows=2;
  extrasInput.maxLength=C.MAX_EXTRAS;
  extrasInput.placeholder='I want a really funny ending!';
  extrasInput.value=draft.extras;
  const extrasError=el('p',errors.extras,'creator-error');
  extrasError.id='creatorExtrasError';
  extrasError.setAttribute('role','alert');
  extrasInput.setAttribute('aria-describedby',extrasError.id);
  extrasField.append(extrasLabel,extrasInput,extrasError);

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
   if(inFlight)return;
   onConfirm('Clear this draft?','This erases the unsent adventure idea on this device so you can start fresh.',()=>{
    if(!isAuthorized()||inFlight)return;
    C.clearDraft(boundIdentity,storage);
    draft=C.emptyDraft();
    errors={title:'',story:'',extras:''};
    storageNotice='';
    sendStatus='';
    sendIsError=false;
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

  refreshControls=()=>{
   const pendingRecovery=draft.pendingSubmission&&sendPhase!=='sending';
   statusEl.textContent=sendStatus||(pendingRecovery?"We couldn't confirm if your idea was sent. Check delivery before trying again.":'');
   statusEl.className='creator-status'+((sendIsError||(pendingRecovery&&!inFlight))?' is-error':'');
   reconcileRow.hidden=!pendingRecovery;
   checkBtn.disabled=inFlight;
   submitBtn.disabled=inFlight||draft.pendingSubmission;
   clearBtn.disabled=inFlight;
   clearRow.hidden=!C.hasContent(draft);
   backBtn.disabled=inFlight;
  };
  refreshControls();

  titleInput.addEventListener('input',()=>{
   draft.title=titleInput.value;
   if(errors.title){errors.title='';titleError.textContent='';}
   refreshControls?.();
   persistDraft();
  });
  storyInput.addEventListener('input',()=>{
   draft.story=storyInput.value;
   if(errors.story){errors.story='';storyError.textContent='';}
   refreshControls?.();
   persistDraft();
  });
  extrasInput.addEventListener('input',()=>{
   draft.extras=extrasInput.value;
   if(errors.extras){errors.extras='';extrasError.textContent='';}
   refreshControls?.();
   persistDraft();
  });

  form.addEventListener('submit',event=>{
   event.preventDefault();
   if(inFlight||draft.pendingSubmission||!isAuthorized())return;
   draft.title=titleInput.value;
   draft.story=storyInput.value;
   draft.extras=extrasInput.value;
   const check=C.validateDraft(draft);
   errors={...check.errors};
   titleError.textContent=errors.title;
   storyError.textContent=errors.story;
   extrasError.textContent=errors.extras;
   if(!check.valid){
    if(errors.title)titleInput.focus();
    else if(errors.story)storyInput.focus();
    else if(errors.extras)extrasInput.focus();
    return;
   }
   if(!hasCredential()){renderSetup('auth');return;}
   draft.submissionRef=check.cleaned.submissionRef;
   sendStatus='';
   sendIsError=false;
   persistDraft();
   refreshControls?.();
   const ticket=sessionToken,mine=boundIdentity;
   onConfirm('Ready to send your adventure?','Make sure a grown-up has checked your idea.',()=>{
    if(ticket===sessionToken&&isAuthorized()&&!container.hidden&&profiles.effectiveKey()===mine)void startSend();
   },{cancelText:'Keep editing',confirmText:'Send idea'});
  });

  const footer=el('p',"Every legendary adventure begins with someone's imagination. Maybe the next one will be yours!",'creator-footer');
  form.append(titleField,storyField,puzzleSet,extrasField,privacy,storageEl,statusEl,reconcileRow,actions,footer);
  panel.append(title,subtitle,form);
  container.replaceChildren(nav,panel);
  container.setAttribute('aria-labelledby',title.id);
  if(focusHeading)title.focus({preventScroll:true});
 }

 async function startSend(){
  if(inFlight||draft.pendingSubmission||!isAuthorized())return;
  if(!hasCredential()){renderSetup('auth');return;}
  let payload;
  try{payload=C.formatIssuePayload(draft);}catch(_){renderForm(true);return;}

  inFlight=true;
  sendPhase='sending';
  sendStatus='Sending your idea…';
  sendIsError=false;
  refreshControls?.();

  const ticket=sessionToken,mine=boundIdentity;
  controller?.abort();
  controller=new AbortController();
  const signal=controller.signal;
  const stillValid=()=>ticket===sessionToken&&isAuthorized()&&!container.hidden&&profiles.effectiveKey()===mine;

  try{
   const api=makeAPI();
   await api.verifyRepository(signal);
   if(!stillValid())return;
   // Persist pending state right before POST so refresh/close cannot trigger a blind duplicate.
   draft.pendingSubmission=true;
   persistDraft();
   const created=await api.createIssue(payload,signal,{repoVerified:true});
   if(!stillValid())return;
   C.clearDraft(mine,storage);
   draft=C.emptyDraft();
   sendStatus='';
   sendIsError=false;
   renderSuccess(!created.hasRequiredLabel);
  }catch(err){
   if(!stillValid()||err?.code==='aborted')return;
   if(err?.ambiguous){
    draft.pendingSubmission=true;
    persistDraft();
    sendStatus="We couldn't confirm if your idea was sent. Check delivery before trying again.";
    sendIsError=true;
    return;
   }
   draft.pendingSubmission=false;
   persistDraft();
   if(err?.code==='auth'||err?.code==='permission'||err?.code==='not_configured'||err?.code==='missing_label'){
    renderSetup(err.code);
    return;
   }
   sendStatus="Your idea couldn't be sent. Please try again.";
   sendIsError=true;
  }finally{
   if(ticket===sessionToken){
    inFlight=false;
    sendPhase='';
    if(stillValid())refreshControls?.();
   }
  }
 }

 async function startReconcile(){
  if(inFlight||!draft.pendingSubmission||!isAuthorized())return;
  if(!hasCredential()){renderSetup('auth');return;}

  inFlight=true;
  sendPhase='reconciling';
  sendStatus='Checking if your idea was sent…';
  sendIsError=false;
  refreshControls?.();

  const ticket=sessionToken,mine=boundIdentity;
  controller?.abort();
  controller=new AbortController();
  const signal=controller.signal;
  const stillValid=()=>ticket===sessionToken&&isAuthorized()&&!container.hidden&&profiles.effectiveKey()===mine;

  try{
   const api=makeAPI();
   await api.verifyRepository(signal);
   if(!stillValid())return;
   const result=await api.findIssueByReference(draft.submissionRef,signal);
   if(!stillValid())return;
   if(result.found){
    C.clearDraft(mine,storage);
    draft=C.emptyDraft();
    sendStatus='';
    sendIsError=false;
    renderSuccess(!result.hasRequiredLabel);
    return;
   }
   if(result.complete){
    draft.pendingSubmission=false;
    persistDraft();
    sendStatus="We checked and your idea wasn't sent yet. You can send it now.";
    sendIsError=false;
    return;
   }
   sendStatus="We still couldn't confirm delivery. Try checking again in a moment.";
   sendIsError=true;
  }catch(err){
   if(!stillValid()||err?.code==='aborted')return;
   if(err?.code==='auth'||err?.code==='permission'||err?.code==='not_configured'){
    renderSetup(err.code);
    return;
   }
   sendStatus="We still couldn't confirm delivery. Try checking again in a moment.";
   sendIsError=true;
  }finally{
   if(ticket===sessionToken){
    inFlight=false;
    sendPhase='';
    if(stillValid())refreshControls?.();
   }
  }
 }

 function open(){
  close();
  if(!isAuthorized())return false;
  const loaded=C.loadDraft(boundIdentity,storage);
  draft=loaded.draft;
  storageNotice=loaded.error||'';
  errors={title:'',story:'',extras:''};
  sendStatus='';
  sendIsError=false;
  if(!hasCredential()){renderSetup('auth');return true;}
  renderForm(true);
  return true;
 }

 function close(){
  sessionToken++;
  controller?.abort();
  controller=null;
  inFlight=false;
  sendPhase='';
  refreshControls=null;
  container.replaceChildren();
 }

 function invalidate(){
  close();
 }

 return{open,close,invalidate};
}

const api={create};
if(typeof module!=='undefined')module.exports=api;else root.AdventureCreatorUI=api;
})(typeof window!=='undefined'?window:globalThis);
