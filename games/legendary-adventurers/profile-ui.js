(function(){
'use strict';
const P=window.AdventureProfiles,$=id=>document.getElementById(id),icons={p1:'🐉',p2:'🦊',p3:'🐼'};let mode='add',deletePlan=null;
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function button(text,action,cls='secondary'){const n=el('button',text,cls);n.type='button';n.addEventListener('click',action);return n;}
function refresh(){const current=P.current(),profiles=P.list(),status=P.status();$('profileButton').textContent=`${icons[current.id]} ${current.name} · Switch profile`;$('profileLimit').textContent=`${profiles.length} of 3 profiles`;$('profileMessage').textContent=status.error;$('profileAdd').disabled=!status.available||profiles.length>=3;$('profileRename').disabled=!status.available;$('profileDelete').disabled=!status.available;const list=$('profileList');list.replaceChildren();for(const p of profiles){const b=button('',()=>{const result=P.select(p.id);if(result.ok)reloadHome();else $('profileMessage').textContent=result.error;},'profile-choice');b.setAttribute('data-profile-id',p.id);b.setAttribute('aria-label',p.name+(p.id===current.id?', current profile':', switch profile'));b.disabled=p.id===current.id||!status.available;b.append(el('span',icons[p.id],'profile-avatar'),el('strong',p.name),el('span',p.id===current.id?'Current profile':'Switch','profile-choice-status'));list.append(b);}}
function reloadHome(){window.location.hash='#home';window.location.reload();}
function picker(){$('profileDeleteConfirm').hidden=true;deletePlan=null;$('profilePicker').hidden=false;$('profileForm').hidden=true;$('profileMessage').textContent='';refresh();}
function edit(next){mode=next;$('profileDeleteConfirm').hidden=true;$('profilePicker').hidden=true;$('profileForm').hidden=false;$('profileFormTitle').textContent=mode==='add'?'Add a profile':'Rename your profile';$('profileName').value=mode==='add'?'':P.current().name;$('profileMessage').textContent='';$('profileName').focus();}
$('profileButton').addEventListener('click',()=>{picker();$('profilesDialog').showModal();});
$('profileAdd').addEventListener('click',()=>edit('add'));
$('profileRename').addEventListener('click',()=>edit('rename'));
$('profileDelete').addEventListener('click',()=>{try{deletePlan=P.planDelete();$('profilePicker').hidden=true;$('profileForm').hidden=true;$('profileDeleteConfirm').hidden=false;$('profileDeleteTitle').textContent='Delete '+deletePlan.name+'?';$('profileDeleteText').textContent='This removes '+deletePlan.name+'’s stars, completed adventures, saved positions and puzzle boards from this browser. Other profiles stay unchanged.'+(deletePlan.last?' A new blank Player 1 profile will be created.':'');$('profileMessage').textContent='';$('profileDeleteCancel').focus();}catch(e){$('profileMessage').textContent=e.message;}});
$('profileDeleteCancel').addEventListener('click',picker);
$('profileDeleteConfirmButton').addEventListener('click',()=>{try{P.applyDelete(deletePlan);reloadHome();}catch(e){$('profileMessage').textContent=e.message;}});
$('profileFormCancel').addEventListener('click',picker);
$('profileClose').addEventListener('click',()=>$('profilesDialog').close());
$('profileForm').addEventListener('submit',event=>{event.preventDefault();const result=mode==='add'?P.add($('profileName').value):P.rename($('profileName').value);if(!result.ok){$('profileMessage').textContent=result.error;return;}if(mode==='add')reloadHome();else picker();});
refresh();
})();
