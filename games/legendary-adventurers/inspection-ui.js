(function(root){
'use strict';
const I=root.InspectionActivities;
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function button(text,fn,cls='secondary'){return root.PuzzleControls.button(text,fn,cls);}
function marks(parent,items){if(!items)return;const row=el('div',undefined,'evidence-marks');for(const item of items){const mark=item.kind==='ribbon'?document.createElementNS('http://www.w3.org/2000/svg','svg'):el('span',item.symbol||'★','evidence-mark');if(item.kind==='ribbon'){mark.setAttribute('viewBox','0 0 48 48');mark.setAttribute('class','evidence-ribbon');const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d','M24 18 Q4 1 4 17 Q4 31 24 23 Q44 31 44 17 Q44 1 24 18 M19 23 L10 43 L19 38 L23 45 L25 25 M28 23 L38 43 L31 38 L27 45 L24 25');path.setAttribute('fill',item.color);mark.append(path);}mark.style.color=item.color||'#345';mark.setAttribute('role','img');mark.setAttribute('aria-label',item.label);row.append(mark,el('span',item.label));}parent.append(row);}
function evidenceEntry(o){const entry=el('section',undefined,'inspection-evidence');const heading=el('h3'),emoji=el('span',undefined,'evidence-heading-icon');emoji.dataset.icon=o.icon||'';emoji.setAttribute('aria-hidden','true');heading.append(emoji,el('span',o.label));entry.append(heading,el('p',o.text));if(o.sections)entry.setAttribute('aria-label',o.label+'. '+o.text+' '+o.sections.map(section=>section.title+': '+section.items.join(', ')+'.').join(' '));if(o.table){const table=el('table',undefined,'reasoning-table evidence-table'),head=el('thead'),row=el('tr');for(const title of o.table.headers){const th=el('th',title);th.scope='col';row.append(th);}head.append(row);table.append(head);const body=el('tbody');for(const values of o.table.rows){const tr=el('tr');for(const value of values)tr.append(el('td',value));body.append(tr);}table.append(body);entry.append(table);entry.setAttribute('aria-label',o.label+'. '+o.text+'. '+o.table.rows.map(values=>values.join(': ')+'.').join(' '));}marks(entry,o.marks);for(const section of o.sections||[]){const group=el('section',undefined,'evidence-section');group.append(el('h4',section.title));const list=el('ul');for(const title of section.items)list.append(el('li',title));group.append(list);entry.append(group);}for(const record of o.records||[]){const row=el('p',record.label+(record.text?': '+record.text:':'));marks(row,record.marks);entry.append(row);}return entry;}
function worksheetSvg(art){
 const ns='http://www.w3.org/2000/svg',s=document.createElementNS(ns,'svg');
 s.setAttribute('viewBox','0 0 120 132');s.setAttribute('aria-hidden','true');s.classList.add('worksheet-svg');
 const add=(tag,attrs,txt)=>{const n=document.createElementNS(ns,tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,String(v));if(txt!==undefined)n.textContent=txt;s.append(n);return n;};
 add('rect',{x:10,y:6,width:100,height:120,rx:8,fill:'#fffdf7',stroke:'#b7cbc5','stroke-width':2.5});
 for(const y of [44,72,98])add('line',{x1:22,y1:y,x2:98,y2:y,stroke:'#e5efec','stroke-width':1.5});
 add('text',{x:94,y:29,'text-anchor':'middle','font-size':20},art.sticker||'⭐');
 add('text',{x:56,y:66,'text-anchor':'middle','font-size':art.subject.length>5?16:22,'font-weight':'800','font-family':'system-ui, -apple-system, sans-serif',fill:'#183d48'},art.subject);
 if(art.mark==='coffee'){
  add('circle',{cx:88,cy:104,r:13,fill:'none',stroke:'#8c5830','stroke-width':3.5,opacity:'0.78'});
  add('circle',{cx:89.5,cy:105,r:11,fill:'none',stroke:'#b47a4c','stroke-width':1.5,opacity:'0.55'});
 }else{
  add('text',{x:88,y:111,'text-anchor':'middle','font-size':20},'🐾');
 }
 return s;
}
function render(p,box,api){
 if(p.type!=='inspection')return false;
 const local=api.local();if(local.inspection===undefined){local.inspection=I.initial();}if(!I.validState(p,local.inspection)){const old=local.inspection;if(old?.version===1&&Array.isArray(old.inspected)){const candidate={...old,inspected:[...new Set(old.inspected.filter(id=>p.objects.some(o=>o.id===id)))]};local.inspection=I.validState(p,candidate)?candidate:I.initial();}else local.inspection=I.initial();}
 const state=local.inspection,refresh=(next,focus)=>{const y=scrollY;local.inspection=next;api.save();api.render();if(focus){const control=document.getElementById('inspect-'+focus);control?.focus({preventScroll:true});window.scrollTo({top:y,behavior:'instant'});}};
 const inline=p.displayMode==='inline',investigation=el('div',undefined,'inspection-investigation'+(inline?' inspection-inline-evidence':''));
 if(inline){
  investigation.setAttribute('role','group');
  investigation.setAttribute('aria-label',p.evidenceLabel||'Clues');
  for(const object of p.objects){
   const line=el('p',undefined,'inspection-inline-clue');
   if(object.icon){const ic=el('span',object.icon+' ','inline-clue-icon');ic.setAttribute('aria-hidden','true');line.append(ic);}
   line.append(el('strong',(object.shortLabel||object.label)+':','inline-clue-name'),document.createTextNode(' '+object.text));
   investigation.append(line);
  }
  box.append(investigation,el('hr',undefined,'inspection-divider'));
 }else{
  const single=p.displayMode==='single',grouped=single&&Array.isArray(p.groups)&&p.groups.length===2,selected=state.inspected.includes(state.selected)?state.selected:state.inspected.at(-1),grids=[el('div',undefined,'inspection-objects'+(single?' inspection-row':'')),el('div',undefined,'inspection-objects inspection-row')];
  grids.forEach((grid,idx)=>{grid.setAttribute('role','group');grid.setAttribute('aria-label',grouped?p.groups[idx].label:'Objects to inspect');});
  p.objects.forEach((object,i)=>{const seen=state.inspected.includes(object.id),active=selected===object.id,b=button('',()=>refresh(I.inspect(p,local.inspection,object.id),object.id),'secondary inspection-object'+(seen?' is-inspected':'')+(active?' is-current':''));const tick=el('span',seen?'✓':'','inspection-check');tick.setAttribute('aria-hidden','true');b.append(el('span',object.icon,'activity-icon'),el('span',object.shortLabel||object.label),tick);b.id='inspect-'+object.id;b.setAttribute('data-inspect',object.id);b.setAttribute('aria-pressed',String(active));b.setAttribute('aria-label',object.label+(seen?', inspected':', inspect'));if(active)b.setAttribute('aria-current','true');const slot=grouped?(object.group===p.groups[1].id?1:0):(single&&i>=Math.ceil(p.objects.length/2)?1:0);grids[slot].append(b);});
  grids.forEach(grid=>{grid.dataset.count=String(grid.children.length);});
  const evidence=el('section',undefined,'inspection-notebook'+(single?' inspection-central':''));evidence.setAttribute('aria-label',single?'Current evidence':'Discovered evidence');if(single){evidence.tabIndex=0;evidence.setAttribute('role','region');}
  const visible=single?(selected?[selected]:[]):state.inspected;if(!visible.length){if(single)evidence.classList.add('is-empty');evidence.append(el('p',single?'Tap an object to inspect it.':'Your discovered clues will stay here.','activity-instruction'));}for(const id of visible)evidence.append(evidenceEntry(p.objects.find(o=>o.id===id)));
  if(grouped)investigation.append(el('h3',p.groups[0].label,'inspection-group-heading'),grids[0],evidence,el('h3',p.groups[1].label,'inspection-group-heading'),grids[1]);
  else{investigation.append(grids[0],evidence);if(single)investigation.append(grids[1]);}
  box.append(investigation,el('hr',undefined,'inspection-divider'));
 }
 let undo;const form=el('form',undefined,'answer-form inspection-answers');
 for(const f of p.fields){const group=el('div',undefined,'inspection-field');
  if(f.kind==='choice'){group.append(el('p',f.label,'inspection-question'));const visual=f.options.some(o=>o.worksheetArt),structured=!visual&&f.options.some(o=>Array.isArray(o.details)),compact=!visual&&!structured&&f.presentation==='compact';const choices=root.PuzzleControls.choices(f.options,{compact,cls:'secondary'+(visual?' inspection-visual-card':structured?' inspection-choice-card':''),label:option=>(visual||structured)?'':option.label,icon:option=>(visual||structured)?'':(option.icon||''),textual:!visual&&!compact,select:option=>refresh(I.answer(p,local.inspection,f.id,option.id)),selected:option=>state.answers[f.id]===option.id,decorate:(b,option)=>{b.dataset.evidenceField=f.id;b.dataset.evidenceChoice=option.id;if(state.answers[f.id]===option.id)b.className+=' inspection-choice-selected';if(visual){b.textContent='';b.setAttribute('aria-label',option.label||option.id);b.append(worksheetSvg(option.worksheetArt),el('strong',option.title||option.id,'inspection-visual-label'));}else if(structured){b.setAttribute('aria-label',option.label||[option.title,...(option.details||[])].join(', '));const head=el('span',undefined,'inspection-card-head');if(option.icon)head.append(el('span',option.icon,'activity-icon'));head.append(el('strong',option.title||option.label));b.append(head);const ul=el('ul',undefined,'inspection-card-details');for(const d of option.details||[])ul.append(el('li',d));b.append(ul);}}});if(compact){choices.className='inspection-choices compact-card-row';choices.style.setProperty('--compact-cols',String(f.options.length));}else choices.className='inspection-choices'+(visual?' is-visual':structured?' is-structured':'');choices.setAttribute('role','group');choices.setAttribute('aria-label',f.label);group.append(choices);}
  else{const input=root.PuzzleControls.input(),label=el('label',f.inputLabel||f.label,'inspection-question');input.id='evidence-'+f.id;label.htmlFor=input.id;input.inputMode='numeric';input.autocomplete='off';input.maxLength=f.length||64;if(f.kind==='code')input.classList.add('code');input.value=state.answers[f.id]||'';input.setAttribute('data-evidence-input',f.id);input.addEventListener('input',()=>{const next=I.answer(p,local.inspection,f.id,input.value);local.inspection=next;if(undo)undo.disabled=!next.history.length;api.save();});group.append(label,input);}form.append(group);
 }
 const check=button('Check answer',()=>api.check(local.inspection.answers),'primary');form.append(check);form.addEventListener('submit',e=>{e.preventDefault();api.check(local.inspection.answers);});box.append(form);if(api.solved)for(const control of form.querySelectorAll('input,button'))control.disabled=true;
 undo=button('Undo',()=>refresh(I.undo(local.inspection)));undo.disabled=api.solved||!state.history.length;const reset=button('Reset puzzle',()=>refresh(I.initial()));reset.disabled=api.solved;box.append(undo,reset);
 if(api.solved&&p.reveal){const strip=el('div',undefined,'inspection-reveal');strip.setAttribute('aria-label','What happened');p.reveal.forEach((frame,i)=>{const panel=el('section',undefined,'investigation-reveal-card'),icon=el('span',frame.icon,'activity-icon reveal-icon');icon.setAttribute('aria-hidden','true');panel.append(icon,el('p',frame.text,'reveal-text'));strip.append(panel);if(i<p.reveal.length-1){const arrow=el('span','↓','investigation-arrow');arrow.setAttribute('aria-hidden','true');strip.append(arrow);}});box.append(strip);}
 return true;
}
root.InspectionUI={render};
})(window);
