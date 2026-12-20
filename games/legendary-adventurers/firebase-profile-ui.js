(function(root){
'use strict';
function mount(){
 const P=root.AdventureProfiles,$=id=>document.getElementById(id),icons={p1:'🐉',p2:'🦊',p3:'🐼'};
 let mode='register',target=null,busy=false;
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
 const button=(text,action,cls='secondary')=>{const n=el('button',text,cls);n.type='button';n.addEventListener('click',action);return n;};
 function reloadHome(){root.location.hash='#home';root.location.reload();}
 const form=$('profileForm'),name=$('profileName'),submit=form.querySelector('[type=submit]'),actions=form.querySelector('.profile-dialog-actions');
 const note=el('p','Choose a unique nickname. Emojis are welcome! Remember your name and PIN. Your profile name cannot be changed.','map-note');
 const pinLabel=el('label','Secret PIN'),pin=el('input'),confirmLabel=el('label','Confirm PIN'),confirm=el('input');
 for(const [label,input,id] of [[pinLabel,pin,'firebaseProfilePin'],[confirmLabel,confirm,'firebaseProfileConfirm']]){label.htmlFor=id;input.id=id;input.type='password';input.inputMode='numeric';input.maxLength=6;input.pattern='[0-9]{6}';input.autocomplete=id==='firebaseProfilePin'?'current-password':'new-password';}
 form.insertBefore(note,actions);for(const n of [pinLabel,pin,confirmLabel,confirm])form.insertBefore(n,actions);
 name.maxLength=256;name.autocomplete='username';
 const login=button('Log In',()=>edit('login'));$('profileAdd').after(login);
 $('profileRename').hidden=true;$('profileDelete').hidden=true;$('adminCodeEntry').hidden=true;$('adminLogout').hidden=true;
 $('profilePicker').querySelector('.map-note').textContent='Up to three profiles on this browser.';
 function refresh(){
  const current=P.current(),list=P.list(),registered=!!current.uid;
  $('profileButton').replaceChildren(el('span',icons[current.id]+' ','profile-button-avatar'),el('span',current.name,'profile-name'),el('span',' · Switch profile','profile-switch-label'));
  $('profileLimit').textContent=(registered?list.length:0)+' of 3 profiles';
  $('profileAdd').textContent='Create Profile';$('profileAdd').hidden=!P.canAdd();login.hidden=!P.canAdd();
  const container=$('profileList');container.replaceChildren();
  for(const p of list){
   const row=el('div',undefined,'firebase-profile-row'),choice=button('',()=>{const r=P.select(p.id);if(r.ok)reloadHome();else message(r.error);},'profile-choice');
   choice.dataset.profileId=p.id;choice.disabled=p.id===current.id;choice.setAttribute('aria-label',p.name+(choice.disabled?', current profile':', switch profile'));choice.append(el('span',icons[p.id],'profile-avatar'),el('span',p.name,'profile-name'),el('span',choice.disabled?'Current profile':'Switch','profile-choice-status'));row.append(choice);
   if(p.uid){const remove=button('×',()=>removePrompt(p));remove.setAttribute('aria-label','Remove '+p.name);row.append(remove);}
   container.append(row);
  }
 }
 const message=text=>$('profileMessage').textContent=text;
 function picker(){if(busy)return;target=null;pin.value=confirm.value='';$('profilePicker').hidden=false;form.hidden=true;$('profileDeleteConfirm').hidden=true;message('');refresh();}
 function edit(next){if(busy||!P.canAdd())return;mode=next;const register=mode==='register';$('profilePicker').hidden=true;form.hidden=false;$('profileDeleteConfirm').hidden=true;$('profileFormTitle').textContent=register?'Create your profile':'Log In';submit.textContent=register?'Create Profile':'Log In';note.hidden=!register;confirmLabel.hidden=confirm.hidden=!register;confirm.required=register;pin.required=true;pin.autocomplete=register?'new-password':'current-password';name.value=pin.value=confirm.value='';message('');name.focus();}
 function removePrompt(p){if(busy)return;target=p.id;$('profilePicker').hidden=true;form.hidden=true;$('profileDeleteConfirm').hidden=false;$('profileDeleteTitle').textContent='Remove '+p.name+'?';$('profileDeleteText').textContent='Your adventures and stars will still be saved on this device.';$('profileDeleteConfirmButton').textContent='Remove Profile';message('');$('profileDeleteCancel').focus();}
 function setBusy(value){busy=value;for(const b of $('profilesDialog').querySelectorAll('button,input')){if(value){b.dataset.wasDisabled=String(b.disabled);b.disabled=true;}else if(b.dataset.wasDisabled!==undefined){b.disabled=b.dataset.wasDisabled==='true';delete b.dataset.wasDisabled;}}}
 $('profileButton').addEventListener('click',()=>{picker();$('profilesDialog').showModal();});
 $('profileAdd').addEventListener('click',()=>edit('register'));
 $('profileFormCancel').addEventListener('click',picker);$('profileDeleteCancel').addEventListener('click',picker);
 $('profileClose').addEventListener('click',()=>{if(!busy){picker();$('profilesDialog').close();}});
 $('profilesDialog').addEventListener('cancel',e=>{if(busy)e.preventDefault();else picker();});
 form.addEventListener('submit',async e=>{e.preventDefault();if(busy)return;const args=[name.value,pin.value,confirm.value];setBusy(true);message('');try{const r=await (mode==='register'?P.register(...args):P.login(...args));if(r.ok)reloadHome();else message(r.error);}finally{pin.value=confirm.value='';setBusy(false);}});
 $('profileDeleteConfirmButton').addEventListener('click',async()=>{if(busy||!target)return;setBusy(true);try{const r=await P.remove(target);if(r.ok)reloadHome();else message(r.error);}finally{setBusy(false);}});
 root.FirebaseProfileUI.createProfile=()=>{picker();$('profilesDialog').showModal();edit('register');};
 refresh();
}
root.FirebaseProfileUI={mount};
})(window);

