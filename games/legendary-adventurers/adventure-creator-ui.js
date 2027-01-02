(function(root){
'use strict';
function create({container,profiles,storage=profiles.storage,onBack,onConfirm}){
 const C=root.AdventureCreator;
 const boundIdentity=profiles.effectiveKey();
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
 const btn=(text,action,cls='secondary')=>{const b=el('button',text,cls);b.type='button';b.addEventListener('click',action);return b;};

 // phase: 'idle' | 'sending' | 'unresolved' | 'checking'
 let draft=C.emptyDraft(),errors={title:'',story:'',extras:''},storageNotice='',statusText='',statusError=false,phase='idle',sessionToken=0,syncUI=null;

 const isAuthorized=()=>C.isRegisteredIdentity(boundIdentity)&&profiles.imaginaryUnlocked(false)&&profiles.isCurrent()&&profiles.effectiveKey()===boundIdentity;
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

 function renderSuccess({clearError=''}={}){
  const makeNote=(id,text)=>{const n=el('p',text,'creator-label-note');n.id=id;n.setAttribute('role','status');return n;};
  const journey=el('div',undefined,'creator-journey');
  journey.append(el('h2','✨ Your Adventure Journey'));
  for(const [title,text] of [
   ['✓ Step 1 — Imagine Your Adventure',"You've shared your amazing idea! We carefully review adventure ideas and select some to bring to life."],
   ['🪄 Step 2 — Bring Your Story to Life',"If your idea is selected, we'll invite you to answer a few more questions to make your adventure uniquely yours!"],
   ['🏰 Step 3 — A Legendary Adventure Is Born','Complete Step 2, and your adventure will be ready to play within a week!']
  ]){const step=el('div');step.append(el('strong',title),el('p',text));journey.append(step);}
  const notes=[journey,el('p','Check back to see if your idea is selected, and keep sharing new ideas!'),el('p','Your imagination. Your adventure.')];
  if(clearError)notes.push(makeNote('creatorClearNotice','Note: Your idea was sent, but the saved draft could not be cleared from this device. No need to send again.'));
  renderStatePanel('creatorSuccessTitle','Adventure Idea Submitted!','Every legendary adventure begins with an idea!',notes);
 }

 function completeSubmission(){
  const cleared=C.clearDraft(boundIdentity,storage);
  resetState();
  renderSuccess({clearError:cleared.ok?'':cleared.error});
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
   buildField({key:'extras',id:'creatorExtras',errorId:'creatorExtrasError',tag:'textarea',rows:2,label:'10. Anything else? (Optional)',maxLength:C.MAX_EXTRAS,placeholder:'I want a really funny ending!'}),
  ];
  const [titleField,storyField,extrasField]=fields;

  // Reuse the puzzle tile layout and pressed styling for every preference question.
  const tiles=[];
  const requiredChoices=[];
  const preferenceSets=C.PREFERENCES.map(group=>{
   // Use a named ARIA group instead of fieldset/legend: WebKit's intrinsic legend sizing can overflow narrow grid tracks.
   const set=el('div',undefined,'creator-fieldset');
   const heading=el('div',group.question,'creator-field-label');
   heading.id=`creatorQuestion-${group.key}`;
   set.setAttribute('role','group');
   set.setAttribute('aria-labelledby',heading.id);
   const grid=el('div',undefined,'creator-puzzle-grid');
   const count=el('p','','creator-selection-count');
   const choiceError=el('p','','creator-error');
   choiceError.setAttribute('role','alert');
   choiceError.id='creatorChoiceError-'+group.key;
   set.setAttribute('aria-describedby',choiceError.id);
   if(group.key==='puzzles')count.id='creatorPuzzleCount';
   count.setAttribute('aria-live','polite');
   const groupTiles=group.options.map(item=>{
    const tile=el('button',undefined,'creator-puzzle-tile');
    tile.type='button';
    tile.dataset.preference=group.key;
    tile.dataset.choice=item.id;
    if(group.key==='puzzles')tile.dataset.puzzleId=item.id;
    const icon=el('span',item.icon,'creator-puzzle-icon');
    icon.setAttribute('aria-hidden','true');
    tile.append(icon,el('span',item.label,'creator-puzzle-label'));
    tile.addEventListener('click',()=>{
     if(phase!=='idle'||!isAuthorized())return;
     draft[group.key]=C.togglePreference(group,draft[group.key],item.id);
     refresh();
     persistDraft();
     syncUI?.();
    });
    grid.append(tile);
    tiles.push(tile);
    return tile;
   });
   function refresh(){
    const picked=C.choices(group,draft[group.key]);
    groupTiles.forEach(tile=>tile.setAttribute('aria-pressed',String(picked.includes(tile.dataset.choice))));
    count.textContent=group.max===3?picked.length+' of 3 selected':'';
    if(picked.length)choiceError.textContent='';
   }
   // Required only when submitting; unfinished drafts may still contain empty groups.
   requiredChoices.push(()=>{
    const missing=!C.choices(group,draft[group.key]).length;
    choiceError.textContent=missing?'Choose at least one.':'';
    return missing?groupTiles[0]:null;
   });
   refresh();
   set.append(heading,el('p',group.max===3?'Pick 1–3 favorites!':'Choose one.','creator-field-hint'),grid);
   if(group.max===3)set.append(count);
   set.append(choiceError);
   return set;
  });

  const privacy=el('p',"Keep your story imaginary. Don't include your name, address, school or other personal details. Your profile name is included with your idea.",'creator-privacy-note');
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
   const firstMissingChoice=requiredChoices.map(check=>check()).find(Boolean);
   if(firstError){firstError.input.focus();return;}
   if(firstMissingChoice){firstMissingChoice.focus();return;}
   draft.submissionRef=check.cleaned.submissionRef;
   statusText='';
   statusError=false;
   persistDraft();
   syncUI?.();
   const ticket=sessionToken,mine=boundIdentity;
   onConfirm('Ready to send your adventure?','',()=>{
    if(ticket===sessionToken&&isAuthorized()&&!container.hidden&&profiles.effectiveKey()===mine)void startSend();
   },{cancelText:'Keep editing',confirmText:'Send idea'});
  });

  const footer=el('p',"Every legendary adventure begins with someone's imagination. Maybe the next one will be yours!",'creator-footer');
  form.append(titleField.field,storyField.field,...preferenceSets,extrasField.field,privacy,storageEl,statusEl,reconcileRow,actions,footer);
  panel.append(title,subtitle,form);
  container.replaceChildren(nav,panel);
  container.setAttribute('aria-labelledby',title.id);
  if(focusHeading)title.focus({preventScroll:true});
 }

 async function runRequest(activePhase,busyMessage,work,onError){
  if(!isAuthorized()||isBusy())return;
  phase=activePhase;
  statusText=busyMessage;
  statusError=false;
  syncUI?.();

  const ticket=sessionToken,mine=boundIdentity;
  const stillValid=()=>ticket===sessionToken&&isAuthorized()&&!container.hidden&&profiles.effectiveKey()===mine;
  let completedView=false;

  try{
   const client=await profiles.cloudClient();
   if(!stillValid())return;
   completedView=Boolean(await work(client,stillValid));
  }catch(err){
   if(!stillValid())return;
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
  if(root.AdventureProgress.connectionUnavailable())return setStatus('Adventure submissions are unavailable on your current connection.');
  const checked=C.validateDraft(draft);
  if(!checked.valid){renderForm(true);return;}

  await runRequest('sending','Sending your idea…',async(client,stillValid)=>{
   // Persist and verify pendingSubmission before the Firebase write so refresh cannot duplicate it.
   draft.pendingSubmission=true;
   if(!persistDraft()){
    draft.pendingSubmission=false;
    return setStatus("We couldn't save your draft before sending, so nothing was sent. Check browser storage and try again.");
   }
   try{await root.FirebaseProfiles.withDeadline(client.submit(checked.cleaned),10000,'Firebase Firestore','Submit adventure');}catch(e){
    // A known quota refusal happens before the atomic write, not an ambiguous delivery.
    if(e?.creatorLimit)throw e;
    throw Object.assign(e,{ambiguous:true});
   }
   if(!stillValid())return true;
   completeSubmission();
   return true;
  },err=>{
   if(err?.ambiguous){
    draft.pendingSubmission=true;
    persistDraft();
    return setStatus("We couldn't confirm if your idea was sent. Check delivery before trying again.");
   }
   draft.pendingSubmission=false;
   persistDraft();
   return setStatus(C.submissionLimitMessage(err?.creatorLimit)||"Your idea couldn't be sent. Please try again.");
  });
 }

 async function startReconcile(){
  if(phase!=='unresolved'||!isAuthorized())return;
  if(root.AdventureProgress.connectionUnavailable())return setStatus('Adventure submissions are unavailable on your current connection.');
  const retryMsg="We still couldn't confirm delivery. Try checking again in a moment.";

  await runRequest('checking','Checking if your idea was sent…',async(client,stillValid)=>{
   const found=await root.FirebaseProfiles.withDeadline(client.findSubmission(draft.submissionRef),4000,'Firebase Firestore','Check submission');
   if(!stillValid())return true;
   if(found){
    completeSubmission();
    return true;
   }
   draft.pendingSubmission=false;
   persistDraft();
   return setStatus("We checked and your idea wasn't sent yet. You can send it now.",false);
  },()=>setStatus(retryMsg));
 }

 function open(){
  close();
  if(!isAuthorized())return false;
  const loaded=C.loadDraft(boundIdentity,storage);
  resetState(loaded.draft,loaded.error||'');
  renderForm(true);
  return true;
 }

 function close(){
  sessionToken++;
  phase='idle';
  syncUI=null;
  container.replaceChildren();
 }

 return{open,close,invalidate:close};
}

const api={create};
if(typeof module!=='undefined')module.exports=api;else root.AdventureCreatorUI=api;
})(typeof window!=='undefined'?window:globalThis);

