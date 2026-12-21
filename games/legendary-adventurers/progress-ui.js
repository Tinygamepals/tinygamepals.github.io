(function(){'use strict';function start(){const T=window.ProgressTools,P=window.AdventureProfiles,A=window.AdventureProgress,C=window.AdventureCatalog,Store=window.AdventureStore,$=id=>document.getElementById(id);let selected,inputs=[],epoch=0,editContext=null;const firebase=!!window.FirebaseProfileConfig?.enabled;
const message=text=>$('progressStatus').textContent=text,capture=()=>({epoch,key:P.effectiveKey()}),valid=t=>P.isAdmin()&&t.epoch===epoch&&t.key===P.effectiveKey();
function admin(){return P.isAdmin();}
async function confirm(title,text,action,id){const ticket=capture();if(!valid(ticket))return;try{const stamp=id==='local'?null:await A.prepareChange(id);if(!valid(ticket))return;A.confirm(title,text,async()=>{if(!valid(ticket))return;try{await action(stamp);}catch(e){message(A.errorMessage(e));}});}catch(e){if(valid(ticket))message(A.errorMessage(e));}}
function refresh(){$('progressProfile').textContent='Manage '+P.current().name+'’s progress.';$('editProgress').hidden=!admin();$('resetAll').hidden=admin();}
function invalidate(){epoch++;selected=null;inputs=[];if($('progressDialog').open)$('progressDialog').close();refresh();}
function update(){if(!admin())return;$('completionCount').textContent=inputs.filter(i=>i.checked).length+' / '+inputs.length+' challenges marked done. Changes are not saved yet.';}
function choose(){if(!admin())return;selected=C.visibleCampaigns.find(c=>c.id===Number($('editAdventure').value));if(!selected)return;editContext=A.editContext(selected.id);const a=A.snapshot().adventures[selected.id],list=$('completionChecklist');list.replaceChildren();inputs=[];for(const [i,s]of selected.scenes.entries()){const label=document.createElement('label'),input=document.createElement('input'),text=document.createElement('span');input.type='checkbox';input.checked=!!a?.completedScenes.includes(s.id);input.dataset.sceneId=s.id;input.dataset.challengeIndex=String(i);text.textContent=(i+1)+'. '+s.title;input.addEventListener('change',update);label.append(input,text);list.append(label);inputs.push(input);}update();}
function renderGrid(){
 if(!admin()||!$('progressDialog').open)return;
 const list=$('completionChecklist');list.replaceChildren();
 const state=A.snapshot(),ordered=window.CatalogWorlds.group(C.visibleCampaigns.filter(c=>c.ownerUid===undefined||P.imaginaryUnlocked(false))).flatMap(w=>w.adventures);
 for(const c of ordered){
  const done=Store.isComplete(state,c.id),tile=document.createElement('button');
  tile.type='button';tile.className='secondary progress-tile'+(done?' is-complete':'');
  tile.textContent=c.title+(done?' ✓':'');tile.setAttribute('aria-pressed',String(done));
  tile.addEventListener('click',async()=>{if(!admin()||!P.isCurrent())return;tile.disabled=true;try{await A.toggleCompletion(c.id);}catch(e){$('completionError').textContent=A.errorMessage(e);}finally{renderGrid();}});
  list.append(tile);
 }
}
function openGrid(){
 const dialog=$('progressDialog');
 $('progressDialogTitle').textContent='Manage progress';
 $('completionProfile').textContent='Editing '+P.current().name+' only.';
 for(const id of ['editAdventure','markAllDone','markAllNotDone','completionCount','saveCompletion'])$(id).hidden=true;
 dialog.querySelector('label[for="editAdventure"]').hidden=true;
 $('editAdventure').nextElementSibling.hidden=true;
 $('markAllDone').parentElement.hidden=true;
 $('completionChecklist').className='progress-tile-grid';
 // Keep the close action reachable before the long adventure grid.
 const close=$('cancelCompletion'),actions=$('saveCompletion').parentElement;
 dialog.querySelector('.profile-dialog-heading').append(close);actions.hidden=true;
 close.textContent='Close';$('completionError').textContent='';
 dialog.showModal();renderGrid();
}
$('editProgress').addEventListener('click',()=>{if(!admin())return;if(firebase){openGrid();return;}const select=$('editAdventure');select.replaceChildren();for(const c of C.visibleCampaigns){const option=document.createElement('option');option.value=String(c.id);option.textContent=c.icon+' '+c.title;select.append(option);}select.value=String(A.snapshot().activeAdventure);$('completionProfile').textContent='Editing '+P.current().name+' only.';choose();$('progressDialog').showModal();});$('editAdventure').addEventListener('change',choose);
$('markAllDone').addEventListener('click',()=>{if(!admin())return;inputs.forEach(i=>i.checked=true);update();});$('markAllNotDone').addEventListener('click',()=>{if(!admin())return;inputs.forEach(i=>i.checked=false);update();});$('cancelCompletion').addEventListener('click',()=>$('progressDialog').close());
$('saveCompletion').addEventListener('click',()=>{if(!admin()||!selected||!$('progressDialog').open)return;const c=selected,flags=inputs.map(i=>i.checked),before=A.snapshot(),next=T.edit(before,c,flags),removed=(before.adventures[c.id]?.completedScenes||[]).some(id=>!next.adventures[c.id].completedScenes.includes(id));if(editContext!==A.editContext(c.id)){message('Progress changed. Reopen Manual override to review it.');return;}confirm('Save completion changes?',c.title+' will have '+flags.filter(Boolean).length+' challenges marked done. Answers are not filled in.',async stamp=>{if(removed)await A.replace(next,{stamp,adventure:c.id});else await A.additions(next,c.id,editContext);$('progressDialog').close();message('Completion updated.');},removed?c.id:'local');});
$('resetAdminProgress').addEventListener('click',()=>{if(!admin()||!$('progressDialog').open)return;confirm('Reset all progress?','This clears all stars and saved puzzles for '+P.current().name+'. This cannot be undone.',async stamp=>{await A.reset({stamp});$('progressDialog').close();message('Progress reset.');});});
window.addEventListener('adventure-profile-change',invalidate);window.addEventListener('storage',event=>{if(event.key==='legendary-adventurers-profiles-v1')invalidate();});
window.addEventListener('adventure-sync-status',()=>{refresh();if(firebase)renderGrid();});
refresh();
}
if(window.FirebaseProfileConfig?.enabled)window.AdventureReady.then(ready=>{if(ready)start();});else start();
})();

