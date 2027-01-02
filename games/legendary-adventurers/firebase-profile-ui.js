(function(root){
'use strict';
function mount(){
 const P=root.AdventureProfiles,$=id=>document.getElementById(id),icons={p1:'🐉',p2:'🦊',p3:'🐼'};
 let mode='register',target=null,busy=false,taken=false;
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
 const button=(text,action,cls='secondary')=>{const n=el('button',text,cls);n.type='button';n.addEventListener('click',action);return n;};
 function reloadHome(){root.location.hash='#home';root.location.reload();}
 const form=$('profileForm'),name=$('profileName'),submit=form.querySelector('[type=submit]'),actions=form.querySelector('.profile-dialog-actions');
 const rules=root.FirebaseProfiles;
 const unavailable=()=>root.AdventureProgress.connectionUnavailable();
 const note=el('p','Choose a unique name. Emojis are welcome!','map-note profile-field-note');
 note.id='firebaseNameNote';note.setAttribute('aria-live','polite');name.setAttribute('aria-describedby',note.id);
 const pinLabel=el('label','🔐 Your Secret PIN'),pin=el('input'),confirmLabel=el('label','Type your PIN again'),confirm=el('input');
 const pinNote=el('p',undefined,'map-note profile-field-note');pinNote.append('Choose ',el('strong','6 numbers'),' that you can remember.');
 pinNote.id='firebasePinNote';pin.setAttribute('aria-describedby',pinNote.id);
 const pinError=el('p','','profile-field-error');pinError.id='firebasePinError';pinError.setAttribute('aria-live','polite');confirm.setAttribute('aria-describedby',pinError.id);pinError.hidden=true;
 const show=el('input');show.type='checkbox';show.id='firebaseShowPin';
 const showLabel=el('label',undefined,'profile-show-pin');showLabel.htmlFor=show.id;showLabel.append(show,el('span','Show my PIN'));
 const reminder=el('div',undefined,'profile-pin-reminder');
 reminder.append(el('strong','💡 Remember your name and PIN!'),el('p',"You'll need them to log in on another device. We can't recover your PIN if you forget it. Your name cannot be changed."));
 for(const [label,input,id] of [[pinLabel,pin,'firebaseProfilePin'],[confirmLabel,confirm,'firebaseProfileConfirm']]){label.htmlFor=id;input.id=id;input.type='password';input.inputMode='numeric';input.maxLength=6;input.pattern='[0-9]{6}';input.autocomplete=id==='firebaseProfilePin'?'current-password':'new-password';}
 pin.placeholder='6-digit PIN';confirm.placeholder='Same 6 numbers';
 for(const n of [note,pinLabel,pinNote,pin,confirmLabel,confirm,pinError,showLabel,reminder])form.insertBefore(n,actions);
 // Name errors appear only when needed; a duplicate keeps both PINs until the child edits the name.
 function validateFields(){
  const register=mode==='register';let error='';
  if(register&&name.value.trim()){try{rules.normalizeRegistrationName(name.value);}catch(e){error=e.message;}}
  if(register&&taken)error=rules.TAKEN;
  note.textContent=error||'Choose a unique name. Emojis are welcome!';
  note.classList.toggle('profile-field-error',!!error);
  name.setAttribute('aria-invalid',String(!!error));
  const mismatch=register&&confirm.value.length===6&&confirm.value!==pin.value;
  pinError.textContent=mismatch?"Your PINs don't match. Try again.":'';pinError.hidden=!mismatch;
  confirm.setAttribute('aria-invalid',String(mismatch));
  submit.disabled=busy||unavailable()||!name.value.trim()||!!error||!/^\d{6}$/.test(pin.value)||(register&&pin.value!==confirm.value);
 }
 function hidePins(){show.checked=false;pin.type=confirm.type='password';}
 name.addEventListener('input',()=>{taken=false;message('');validateFields();});
 for(const field of [pin,confirm])field.addEventListener('input',()=>{field.value=field.value.replace(/\D/g,'').slice(0,6);validateFields();});
 show.addEventListener('change',()=>{pin.type=confirm.type=show.checked?'text':'password';});
 name.maxLength=256;name.autocomplete='username';
 const login=button('Log In',()=>edit('login'));$('profileAdd').after(login);
 $('profileRename').hidden=true;$('profileDelete').hidden=true;$('adminCodeEntry').hidden=true;$('adminLogout').hidden=true;
 $('profilePicker').querySelector('.map-note').textContent='Up to three profiles on this browser.';
 function refresh(){
  const current=P.current(),list=P.list(),registered=!!current.uid;
  $('profileButton').replaceChildren(el('span',icons[current.id]+' ','profile-button-avatar'),el('span',current.name,'profile-name'),el('span',' · Switch profile','profile-switch-label'));
  $('profileLimit').textContent=(registered?list.length:0)+' of 3 profiles';
  $('profileAdd').textContent='Create Profile';$('profileAdd').hidden=!P.canAdd();login.hidden=!P.canAdd();
  const blocked=unavailable();$('profileAdd').disabled=login.disabled=blocked;
  $('profilePicker').querySelector('.map-note').textContent=blocked?(registered?'Online profiles are unavailable on your current connection. Your saved profiles still work.':'Online profiles are unavailable on your current connection. You can still play as Guest.'):'Up to three profiles on this browser.';
  const container=$('profileList');container.replaceChildren();
  for(const p of list){
   const row=el('div',undefined,'firebase-profile-row'),choice=button('',()=>{const r=P.select(p.id);if(r.ok)reloadHome();else message(r.error);},'profile-choice');
   choice.dataset.profileId=p.id;choice.disabled=p.id===current.id;choice.setAttribute('aria-label',p.name+(choice.disabled?', current':', switch profile'));choice.append(el('span',icons[p.id],'profile-avatar'),el('span',p.name,'profile-name'),el('span',choice.disabled?'Current':'Switch','profile-choice-status'));row.append(choice);
   if(p.uid){const remove=button('×',()=>removePrompt(p));remove.setAttribute('aria-label','Remove '+p.name);remove.disabled=blocked;row.append(remove);}
   container.append(row);
  }
 }
 const message=text=>$('profileMessage').textContent=text;
 function picker(){if(busy)return;target=null;taken=false;pin.value=confirm.value='';hidePins();$('profilePicker').hidden=false;form.hidden=true;$('profileDeleteConfirm').hidden=true;message('');refresh();}
 function edit(next){if(busy||!P.canAdd()||unavailable())return;mode=next;const register=mode==='register';$('profilePicker').hidden=true;form.hidden=false;$('profileDeleteConfirm').hidden=true;$('profileFormTitle').textContent=register?'Create your profile':'Log In';submit.textContent=register?'Create Profile':'Log In';note.hidden=pinNote.hidden=showLabel.hidden=reminder.hidden=!register;confirmLabel.hidden=confirm.hidden=!register;pinLabel.textContent=register?'🔐 Your Secret PIN':'Secret PIN';confirm.required=register;pin.required=true;pin.autocomplete=register?'new-password':'current-password';name.value=pin.value=confirm.value='';taken=false;hidePins();message('');validateFields();name.focus();}
 function removePrompt(p){if(busy)return;target=p.id;$('profilePicker').hidden=true;form.hidden=true;$('profileDeleteConfirm').hidden=false;$('profileDeleteTitle').textContent='Remove '+p.name+'?';$('profileDeleteText').textContent='Your adventures and stars will still be saved on this device.';$('profileDeleteConfirmButton').textContent='Remove Profile';message('');$('profileDeleteCancel').focus();}
 function setBusy(value){busy=value;for(const b of $('profilesDialog').querySelectorAll('button,input')){if(value){b.dataset.wasDisabled=String(b.disabled);b.disabled=true;}else if(b.dataset.wasDisabled!==undefined){b.disabled=b.dataset.wasDisabled==='true';delete b.dataset.wasDisabled;}}}
 $('profileButton').addEventListener('click',()=>{picker();$('profilesDialog').showModal();});
 $('profileAdd').addEventListener('click',()=>edit('register'));
 $('profileFormCancel').addEventListener('click',picker);$('profileDeleteCancel').addEventListener('click',picker);
 $('profileClose').addEventListener('click',()=>{if(!busy){picker();$('profilesDialog').close();}});
 $('profilesDialog').addEventListener('cancel',e=>{if(busy)e.preventDefault();else picker();});
 form.addEventListener('submit',async e=>{e.preventDefault();if(busy||submit.disabled)return;const args=[name.value,pin.value,confirm.value];setBusy(true);message('');let duplicate=false;try{const r=await (mode==='register'?P.register(...args):P.login(...args));if(r.ok)reloadHome();else if(mode==='register'&&r.error===rules.TAKEN){taken=duplicate=true;}else message(r.error);}finally{if(!duplicate){pin.value=confirm.value='';hidePins();}setBusy(false);validateFields();if(duplicate)name.focus();}});
 $('profileDeleteConfirmButton').addEventListener('click',async()=>{if(busy||!target)return;setBusy(true);try{const r=await P.remove(target);if(r.ok)reloadHome();else message(r.error);}finally{setBusy(false);}});
 root.addEventListener('adventure-sync-status',()=>{if(busy||!$('profilesDialog').open)return;if(!$('profilePicker').hidden)refresh();else if(!form.hidden){validateFields();if(unavailable())message('Online profiles are unavailable on your current connection.');}});
 root.FirebaseProfileUI.createProfile=()=>{picker();$('profilesDialog').showModal();edit('register');};
 refresh();
}
root.FirebaseProfileUI={mount};
})(window);

