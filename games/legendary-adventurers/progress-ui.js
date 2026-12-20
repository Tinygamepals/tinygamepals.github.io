(function(){'use strict';function start(){const T=window.ProgressTools,P=window.AdventureProfiles,A=window.AdventureProgress,C=window.AdventureCatalog,Store=window.AdventureStore,$=id=>document.getElementById(id);let selected,inputs=[],epoch=0,editContext=null;const firebase=!!window.FirebaseProfileConfig?.enabled;
const message=text=>$('progressStatus').textContent=text,capture=()=>({epoch,key:P.effectiveKey()}),valid=t=>P.isAdmin()&&t.epoch===epoch&&t.key===P.effectiveKey();
function admin(){return P.isAdmin();}
async function confirm(title,text,action,id){const ticket=capture();if(!valid(ticket))return;try{const stamp=id==='local'?null:await A.prepareChange(id);if(!valid(ticket))return;A.confirm(title,text,async()=>{if(!valid(ticket))return;try{await action(stamp);}catch(e){message(A.errorMessage(e));}});}catch(e){if(valid(ticket))message(A.errorMessage(e));}}
function refresh(){$('progressProfile').textContent='Manage '+P.current().name+'’s progress.';for(const id of ['importProgress','editProgress','adminImportNote'])$(id).hidden=!admin();$('resetAll').hidden=admin();}
function invalidate(){epoch++;selected=null;inputs=[];$('progressFile').value='';if($('progressDialog').open)$('progressDialog').close();refresh();}
$('exportProgress').addEventListener('click',()=>{if(!P.isCurrent())return;const blob=new Blob([JSON.stringify(T.pack(A.snapshot(),P.current().name),null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='legendary-adventurers-'+P.effectiveKey().replace(':','-')+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),30000);message('Save this profile’s progress file to your device.');});
$('importProgress').addEventListener('click',()=>{if(!admin())return;$('progressFile').value='';$('progressFile').click();});
$('progressFile').addEventListener('change',async()=>{const ticket=capture();if(!valid(ticket))return;const file=$('progressFile').files[0];if(!file)return;try{if(file.size>T.MAX_FILE_BYTES)throw Error('Choose a file smaller than 2 MB.');const text=await file.text();if(!valid(ticket))return;const imported=T.inspect(text);if(typeof imported.name!=='string'||!imported.name.trim())throw Error('This file has no profile name.');const current=P.current(),owner=firebase?null:window.AdminAccounts.importOwner(imported.name);if(owner&&owner!==current.adminId)throw Error('This progress file belongs to a different account.');const count=Store.stars(imported.state),countText=count+' '+(count===1?'star':'stars'),mapping=imported.name===current.name?'':'This file is named '+imported.name+'. You are choosing to use it for '+current.name+'. ';confirm('Replace this profile’s progress?',mapping+'This replaces '+current.name+'’s progress with '+countText+' after current adventure updates. Other profiles are unchanged.',async stamp=>{if(!valid(ticket))return;await A.replace(imported.state,{stamp});message('Progress imported: '+countText+'.');});}catch(e){if(valid(ticket))message(e.message);}});
function update(){if(!admin())return;$('completionCount').textContent=inputs.filter(i=>i.checked).length+' / '+inputs.length+' challenges marked done. Changes are not saved yet.';}
function choose(){if(!admin())return;selected=C.visibleCampaigns.find(c=>c.id===Number($('editAdventure').value));if(!selected)return;editContext=A.editContext(selected.id);const a=A.snapshot().adventures[selected.id],list=$('completionChecklist');list.replaceChildren();inputs=[];for(const [i,s]of selected.scenes.entries()){const label=document.createElement('label'),input=document.createElement('input'),text=document.createElement('span');input.type='checkbox';input.checked=!!a?.completedScenes.includes(s.id);input.dataset.sceneId=s.id;input.dataset.challengeIndex=String(i);text.textContent=(i+1)+'. '+s.title;input.addEventListener('change',update);label.append(input,text);list.append(label);inputs.push(input);}update();}
function renderGrid(){
 if(!admin()||!$('progressDialog').open)return;
 const list=$('completionChecklist');list.replaceChildren();
 const state=A.snapshot(),ordered=window.CatalogWorlds.group(C.visibleCampaigns).flatMap(w=>w.adventures);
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
 $('cancelCompletion').textContent='Close';$('completionError').textContent='';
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

