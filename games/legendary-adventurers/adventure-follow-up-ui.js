(function(root){
'use strict';
// Only the browser's offline state means no internet; classify other failures by code.
function failureReason(error){
 if(root.navigator?.onLine===false)return 'no internet';
 const code=error?.code?.split('/').at(-1);
 if(['permission-denied','unauthenticated','session-mismatch','user-disabled','user-token-expired','invalid-user-token'].includes(code))return 'permission error';
 if(root.FirebaseProfiles.connectionError(error)||['internal','resource-exhausted','aborted','data-loss','too-many-requests'].includes(code))return 'server error';
 return 'unknown error';
}
function create({container,profiles,onBack,onCompleted}){
 const C=root.AdventureCreator,bound=profiles.effectiveKey();
 const {node,button}=root.PuzzleDOM;
 let revision=0;
 const authorized=()=>profiles.isCurrent()&&profiles.effectiveKey()===bound&&C.isRegisteredIdentity(bound)&&profiles.imaginaryUnlocked(false);
 function close(){revision++;container.replaceChildren();}
 function panel(heading){const section=node('section',undefined,'creator-panel'),h=node('h1',heading,'creator-title');h.id='followUpTitle';h.tabIndex=-1;section.append(h);container.replaceChildren(section);container.setAttribute('aria-labelledby',h.id);h.focus({preventScroll:true});return section;}
 async function open(ref){
  close();
  if(!authorized()||!C.isValidRef(ref))return onBack();
  const ticket=revision,active=()=>ticket===revision&&authorized()&&!container.hidden;
  let idea,client;
  const loading=panel('🪄 Bring Your Story to Life');
  loading.append(node('p','Loading your story choices…'),button('Back to adventures',onBack,'secondary'));
  try{client=await profiles.cloudClient();idea=await root.FirebaseProfiles.withDeadline(client.getFollowUp(ref),4000,'Firebase Firestore','Load story choices');}
  catch(error){if(active()){loading.replaceChildren(node('h1','Story choices unavailable','creator-title'),node('p','Loading failed: '+failureReason(error)+'.'),button('Try again',()=>open(ref),'primary'),button('Back to adventures',onBack,'secondary'));}return;}
  if(!active())return;
  if(!idea)return onBack();
  const form=idea.followUpForm,key='legendary-adventurers-follow-up:'+bound+':'+ref;
  const empty=()=>({selections:form.questions.map(()=>[]),extras:''});
  let answers=empty(),busy=false;
  try{const stored=profiles.storage.getItem(key);if(stored)answers=C.validateFollowUpAnswers(form,JSON.parse(stored));}catch(_){}
  function persist(){try{profiles.storage.setItem(key,JSON.stringify(answers));}catch(_){}}
  const section=panel('🪄 Bring Your Adventure to Life!');
  section.append(node('h2',idea.title,'creator-follow-up-title'));
  if(form.intro)section.append(node('p',form.intro,'creator-subtitle'));
  const controls=[],requiredChoices=[];
  const back=button('Back to adventures',onBack,'secondary');
  section.prepend(back);
  const fields=node('div',undefined,'creator-form');
  for(const [i,q] of form.questions.entries()){
   const group=node('div',undefined,'creator-fieldset'),heading=node('div',(i+1)+'. '+q.question,'creator-field-label');
   heading.id='followUpQuestion-'+q.key;group.setAttribute('role','group');group.setAttribute('aria-labelledby',heading.id);
   const grid=node('div',undefined,i===0?'creator-puzzle-grid creator-story-grid':'creator-puzzle-grid');
   const count=node('p',undefined,'creator-selection-count');count.setAttribute('aria-live','polite');
   const choiceError=node('p','','creator-error');choiceError.id='followUpChoiceError-'+q.key;choiceError.setAttribute('role','alert');group.setAttribute('aria-describedby',choiceError.id);
   const tiles=q.options.map(o=>{
    const tile=button('',()=>{
     if(busy||!active())return;
     const next=C.togglePreference(q,answers.selections[i],o.id);
     answers.selections[i]=Array.isArray(next)?next:next?[next]:[];
     refresh();persist();
    },'creator-puzzle-tile');
    tile.dataset.followUpChoice=o.id;
    if(o.icon)tile.append(node('span',o.icon,'creator-puzzle-icon'));
    tile.append(node('span',o.label,'creator-puzzle-label'));
    if(o.description)tile.append(node('span',o.description,'creator-story-description'));
    grid.append(tile);controls.push(tile);return tile;
   });
   function refresh(){const chosen=answers.selections[i];tiles.forEach((t,j)=>{t.setAttribute('aria-pressed',String(chosen.includes(q.options[j].id)));});count.textContent=chosen.length+' of 3 selected';if(chosen.length)choiceError.textContent='';}
   // Validate on submission only, so partial drafts remain editable and restorable.
   requiredChoices.push(()=>{const missing=!answers.selections[i].length;choiceError.textContent=missing?'Choose at least one.':'';return missing?tiles[0]:null;});
   refresh();group.append(heading,node('p',q.max===3?'Pick 1–3 favorites!':'Choose one.','creator-field-hint'),grid);if(q.max===3)group.append(count);group.append(choiceError);fields.append(group);
  }
  const extra=node('div',undefined,'creator-field'),label=node('label',(form.questions.length+1)+'. Do you have any other amazing ideas?','creator-field-label'),input=node('textarea');
  label.htmlFor=input.id='followUpExtras';input.rows=3;input.maxLength=C.MAX_EXTRAS;input.placeholder='What if…';input.value=answers.extras;
  input.addEventListener('input',()=>{answers.extras=input.value;persist();});
  extra.append(label,node('p',form.extrasPrompt,'creator-field-hint'),input);fields.append(extra);controls.push(input);
  fields.append(node('p',"Keep your story imaginary. Don't include your name, address, school or other personal details. Your profile name is included with your answers.",'creator-privacy-note'));
  const status=node('p','','creator-status');status.setAttribute('role','status');
  const send=button('Submit My Ideas',async()=>{
   if(busy||!active())return;
   if(root.AdventureProgress.connectionUnavailable()){status.className='creator-status is-error';status.textContent='Adventure submissions are unavailable on your current connection.';return;}
   const firstMissingChoice=requiredChoices.map(check=>check()).find(Boolean);
   if(firstMissingChoice){firstMissingChoice.focus();return;}
   busy=true;for(const control of [...controls,send,back])control.disabled=true;
   status.className='creator-status';status.textContent='Sending your ideas…';
   try{
    await root.FirebaseProfiles.withDeadline(client.submitFollowUp(idea,C.validateFollowUpAnswers(form,answers)),10000,'Firebase Firestore','Submit story choices');
    if(!active())return;
    try{profiles.storage.removeItem(key);}catch(_){}
    onCompleted(ref);
    const done=panel('✨ Let the Magic Begin!');done.classList.add('creator-state-panel');
    done.append(node('h2',idea.title,'creator-follow-up-title'),node('p','We have everything we need to bring your adventure to life!'),node('p','Check back often — your adventure will be here within a week!'),button('Back to adventures',onBack,'primary'));
   }catch(error){if(active()){status.className='creator-status is-error';status.textContent='Submission failed: '+failureReason(error)+'.';busy=false;for(const control of [...controls,send,back])control.disabled=false;}}
  },'primary');
  send.id='followUpSubmit';fields.append(status,send,node('p','Your legendary adventure awaits!','creator-footer'));section.append(fields);
 }
 return {open,close};
}
root.AdventureFollowUpUI={create};
})(window);
