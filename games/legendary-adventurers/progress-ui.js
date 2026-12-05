(function(){
'use strict';
const T=window.ProgressTools,P=window.AdventureProfiles,A=window.AdventureProgress,C=window.AdventureCatalog,E=window.AdventureEngine,B=window.BonusEngine,$=id=>document.getElementById(id);let selected,draft=[],inputs=[];
function message(text){$('progressStatus').textContent=text;}
function confirm(title,text,action){$('confirmTitle').textContent=title;$('confirmText').textContent=text;$('confirmDialog').returnValue='';const done=()=>{$('confirmDialog').removeEventListener('close',done);if($('confirmDialog').returnValue==='confirm')action();};$('confirmDialog').addEventListener('close',done);$('confirmDialog').showModal();}
$('progressProfile').textContent='Choose profiles when importing or exporting. Completion edits apply to '+P.current().name+' only.';
let fileMode='export',fileRows=[];
const slotLabel=(id,profiles)=>'Slot '+id.slice(1)+' — '+(profiles.find(p=>p.id===id)?.name||'New profile');
function fileError(text){$('profileFileError').textContent=text;}
function countSelection(){const count=fileRows.filter(r=>r.check.checked).length;$('fileSelectionCount').textContent=count+' profile'+(count===1?'':'s')+' selected.';$('profileFileConfirm').disabled=count===0;fileError('');}
function showFiles(mode,profiles){
 fileMode=mode;fileRows=[];const stored=P.storedProfiles(),list=$('fileProfiles');list.replaceChildren();
 $('profileFileTitle').textContent=mode==='export'?'Export profiles':'Import profiles';$('profileFileIntro').textContent=mode==='export'?'Choose the profiles to save together in one file.':'Choose the saved profiles to import and their destination slots. Selected slots will receive the saved names and progress. Unselected profiles stay unchanged.';$('profileFileConfirm').textContent=mode==='export'?'Download selected profiles':'Import selected profiles';
 profiles.forEach((profile,i)=>{const row=document.createElement('div'),label=document.createElement('label'),check=document.createElement('input'),text=document.createElement('span');row.className='file-profile-row';check.type='checkbox';check.checked=mode==='import'||profile.id===P.current().id;check.setAttribute('data-file-profile',profile.id);text.textContent=profile.name+' · '+(mode==='export'?'Slot '+profile.id.slice(1):E.stars(profile.main)+' stars · '+profile.main.completed.length+' completed adventures');label.append(check,text);row.append(label);let target=null;
  if(mode==='import'){const group=document.createElement('div'),targetLabel=document.createElement('label');group.className='file-profile-target';target=document.createElement('select');target.id='file-target-'+i;targetLabel.htmlFor=target.id;targetLabel.textContent='Import into';for(const id of ['p1','p2','p3']){const opt=document.createElement('option');opt.value=id;opt.textContent=slotLabel(id,stored);target.append(opt);}target.value=profile.id;target.addEventListener('change',()=>fileError(''));group.append(targetLabel,target);row.append(group);}
  check.addEventListener('change',countSelection);fileRows.push({profile,check,target});list.append(row);
 });countSelection();$('profileFileDialog').showModal();
}
$('fileSelectAll').addEventListener('click',()=>{fileRows.forEach(r=>r.check.checked=true);countSelection();});
$('profileFileCancel').addEventListener('click',()=>$('profileFileDialog').close());
$('exportProgress').addEventListener('click',()=>{try{showFiles('export',P.storedProfiles());}catch(e){message(e.message);}});
$('importProgress').addEventListener('click',()=>{$('progressFile').value='';$('progressFile').click();});
$('progressFile').addEventListener('change',async()=>{const file=$('progressFile').files[0];if(!file)return;try{if(file.size>T.MAX_FILE_BYTES)throw Error('Choose a progress file smaller than 15 MB.');showFiles('import',T.readProfiles(await file.text(),E,C,B,P.current().id));}catch(e){message(e.message);}});
$('profileFileConfirm').addEventListener('click',()=>{try{
 const chosen=fileRows.filter(r=>r.check.checked);if(!chosen.length)throw Error('Select at least one profile.');
 if(fileMode==='export'){
  const records=P.readRecords(chosen.map(r=>r.profile.id)),profiles=records.map(record=>{try{const file=record.id===P.current().id?A.snapshot():T.pack(record.main===null?E.fresh():JSON.parse(record.main),record.boards===null?{version:1,catalogVersion:2,entries:{}}:JSON.parse(record.boards),record.name),valid=T.validate(JSON.stringify(file),E,C,B);return{id:record.id,name:record.name,main:valid.main,boards:valid.boards};}catch(e){throw Error(record.name+': '+e.message);}});
  const blob=new Blob([JSON.stringify(T.packProfiles(profiles),null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='legendary-adventurers-profiles-'+new Date().toISOString().slice(0,10)+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),30000);$('profileFileDialog').close();message('Progress file prepared for '+profiles.map(p=>p.name).join(', ')+'. Save it to your device.');
 }else{
  const records=chosen.map(r=>({id:r.target.value,name:r.profile.name,main:JSON.stringify(r.profile.main),boards:JSON.stringify(r.profile.boards)})),plan=P.planImport(records),summary=plan.names.map(p=>'Slot '+p.id.slice(1)+': '+p.before+' → '+p.after).join('; ');
  confirm('Import selected profiles?',summary+'. This replaces these profiles’ names, progress and saved boards. Unselected profiles stay unchanged.',()=>{try{P.applyImport(plan);$('profileFileDialog').close();window.location.hash='#home';window.location.reload();}catch(e){fileError(e.message);}});
 }
 }catch(e){fileError(e.message);}});
function update(){draft=inputs.map(input=>input.checked);$('completionCount').textContent=draft.filter(Boolean).length+' / '+draft.length+' challenges marked done. Changes are not saved yet.';}
function choose(){try{$('completionError').textContent='';const file=A.snapshot();selected=C.campaigns.find(c=>c.id===Number($('editAdventure').value));draft=T.completion(file.main,selected);inputs=[];const list=$('completionChecklist');list.replaceChildren();selected.scenes.forEach((scene,i)=>{const label=document.createElement('label'),input=document.createElement('input'),text=document.createElement('span');input.type='checkbox';input.checked=draft[i];input.setAttribute('data-challenge-index',String(i));input.addEventListener('change',update);text.textContent=(i+1)+'. '+scene.title;label.append(input,text);inputs.push(input);list.append(label);});update();}catch(e){message(e.message);}}
$('editProgress').addEventListener('click',()=>{try{const file=A.snapshot(),select=$('editAdventure');select.replaceChildren();for(const c of C.visibleCampaigns){const option=document.createElement('option');option.value=String(c.id);option.textContent=c.icon+' '+c.title;select.append(option);}select.value=String(file.main.active);$('completionProfile').textContent='Editing '+P.current().name+' only.';choose();$('progressDialog').showModal();}catch(e){message(e.message);}});
$('editAdventure').addEventListener('change',choose);
$('markAllDone').addEventListener('click',()=>{inputs.forEach(input=>input.checked=true);update();});
$('markAllNotDone').addEventListener('click',()=>{inputs.forEach(input=>input.checked=false);update();});
$('cancelCompletion').addEventListener('click',()=>$('progressDialog').close());
$('saveCompletion').addEventListener('click',()=>{const id=selected.id,flags=[...draft];confirm('Save completion changes?',`For ${P.current().name}: ${selected.title} will have ${flags.filter(Boolean).length} of ${flags.length} challenges marked done. Saved inputs and hints are kept.`,()=>{try{const file=A.snapshot(),c=C.campaigns.find(c=>c.id===id),next=T.edit(file.main,file.boards,c,flags);A.replace(T.pack(next.main,next.boards,P.current().name));$('progressDialog').close();message('Completion updated for '+P.current().name+'.');}catch(e){message(e.message);$('completionError').textContent=e.message;}});});
})();
