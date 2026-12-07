(function(root){
'use strict';
const I=root.InspectionActivities;
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function button(text,fn,cls='secondary'){return root.PuzzleControls.button(text,fn,cls);}
function marks(parent,items){if(!items)return;const row=el('div',undefined,'evidence-marks');for(const item of items){const mark=item.kind==='ribbon'?document.createElementNS('http://www.w3.org/2000/svg','svg'):el('span',item.symbol||'★','evidence-mark');if(item.kind==='ribbon'){mark.setAttribute('viewBox','0 0 48 48');mark.setAttribute('class','evidence-ribbon');const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d','M24 18 Q4 1 4 17 Q4 31 24 23 Q44 31 44 17 Q44 1 24 18 M19 23 L10 43 L19 38 L23 45 L25 25 M28 23 L38 43 L31 38 L27 45 L24 25');path.setAttribute('fill',item.color);mark.append(path);}mark.style.color=item.color||'#345';mark.setAttribute('role','img');mark.setAttribute('aria-label',item.label);row.append(mark,el('span',item.label));}parent.append(row);}
function render(p,box,api){
 if(p.type!=='inspection')return false;
 const local=api.local();if(local.inspection===undefined){local.inspection=I.initial();}if(!I.validState(p,local.inspection)){const old=local.inspection;if(old?.version===1&&Array.isArray(old.inspected)){const candidate={...old,inspected:[...new Set(old.inspected.filter(id=>p.objects.some(o=>o.id===id)))]};local.inspection=I.validState(p,candidate)?candidate:I.initial();}else local.inspection=I.initial();}
 const state=local.inspection,refresh=(next,focus)=>{local.inspection=next;api.save();api.render();if(focus){const control=document.getElementById('inspect-'+focus);control?.focus({preventScroll:true});}};
 box.append(el('p','Tap objects to inspect them. Keep any clues you find.','activity-instruction'));
 const grid=el('div',undefined,'inspection-objects');grid.setAttribute('role','group');grid.setAttribute('aria-label','Objects to inspect');
 for(const object of p.objects){const seen=state.inspected.includes(object.id),b=button('',()=>refresh(I.inspect(p,local.inspection,object.id),object.id),'secondary inspection-object');b.append(el('span',object.icon,'activity-icon'),el('span',object.label),el('small',seen?'Inspected':'Inspect'));b.id='inspect-'+object.id;b.setAttribute('data-inspect',object.id);b.setAttribute('aria-label',object.label+(seen?', inspected':', inspect'));grid.append(b);}box.append(grid);
 const evidence=el('section',undefined,'inspection-notebook');evidence.setAttribute('aria-label','Discovered evidence');
 if(!state.inspected.length)evidence.append(el('p','Your discovered clues will stay here.'));
 for(const id of state.inspected){const o=p.objects.find(o=>o.id===id),entry=el('section',undefined,'inspection-evidence');entry.append(el('h3',o.label),el('p',o.text));marks(entry,o.marks);for(const record of o.records||[]){const row=el('p',record.label+(record.text?': '+record.text:':'));marks(row,record.marks);entry.append(row);}evidence.append(entry);}box.append(evidence);
 let undo;const form=el('form',undefined,'answer-form inspection-answers');
 for(const f of p.fields){const group=el('div',undefined,'inspection-field');if(f.kind==='choice')group.append(el('p',f.label,'inspection-question'));
  if(f.kind==='choice'){const choices=root.PuzzleControls.choices(f.options,{cls:'secondary',label:option=>option.label,icon:option=>option.icon,textual:true,select:option=>refresh(I.answer(p,local.inspection,f.id,option.id)),selected:option=>state.answers[f.id]===option.id,decorate:(b,option)=>{b.dataset.evidenceField=f.id;b.dataset.evidenceChoice=option.id;if(state.answers[f.id]===option.id)b.className+=' inspection-choice-selected';}});choices.className='inspection-choices';choices.setAttribute('role','group');choices.setAttribute('aria-label',f.label);group.append(choices);}
  else{const input=root.PuzzleControls.input(),label=el('label',f.inputLabel||f.label);input.id='evidence-'+f.id;label.htmlFor=input.id;input.inputMode='numeric';input.autocomplete='off';input.maxLength=64;input.value=state.answers[f.id]||'';input.setAttribute('data-evidence-input',f.id);input.addEventListener('input',()=>{const next=I.answer(p,local.inspection,f.id,input.value);local.inspection=next;if(undo)undo.disabled=!next.history.length;api.save();});group.append(label,input);}form.append(group);
 }
 const check=button('Check answer',()=>api.check(local.inspection.answers),'primary');form.append(check);form.addEventListener('submit',e=>{e.preventDefault();api.check(local.inspection.answers);});box.append(form);
 undo=button('Undo',()=>refresh(I.undo(local.inspection)));undo.disabled=!state.history.length;box.append(undo,button('Reset puzzle',()=>refresh(I.initial())));
 if(api.solved&&p.reveal){const strip=el('div',undefined,'inspection-reveal');strip.setAttribute('aria-label','What happened');p.reveal.forEach((frame,i)=>{const panel=el('section',undefined,'investigation-reveal-card'),icon=el('span',frame.icon,'activity-icon reveal-icon');icon.setAttribute('aria-hidden','true');panel.append(icon,el('p',frame.text,'reveal-text'));strip.append(panel);if(i<p.reveal.length-1){const arrow=el('span','↓','investigation-arrow');arrow.setAttribute('aria-hidden','true');strip.append(arrow);}});box.append(strip);}
 return true;
}
root.InspectionUI={render};
})(window);
