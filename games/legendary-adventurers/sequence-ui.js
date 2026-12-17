(function(root){'use strict';
root.SequenceUI={};
root.SequenceUI.create=function(api){
const {node,button,svgEl}=root.PuzzleDOM;
const {local,setLocal,check,key,stopVoice,seededShuffle}=api;
const renderPlay=api.render;
const colorHex={Red:'#e35d6a',Orange:'#f2994a',Yellow:'#f2cf5b',Green:'#49a87a',Blue:'#4e97d8',Purple:'#9b6fd6'};
function renderPageOrder(p,box){
 const pages=seededShuffle(p.pages,'page-order-v1');if(pages.every((pg,i)=>pg.id===p.answer[i])&&pages.length>1)[pages[0],pages[1]]=[pages[1],pages[0]];
 const validIds=pages.map(pg=>pg.id),tokens=Array.isArray(local().cardTokens)?local().cardTokens.filter((x,i,a)=>validIds.includes(x)&&a.indexOf(x)===i).slice(0,p.answer.length):[];
 const list=node('div',undefined,'page-order-cards');list.setAttribute('role','group');list.setAttribute('aria-label','Diary pages to put in order');
 for(const pg of pages){
  const pos=tokens.indexOf(pg.id),b=button('',()=>{if(pos<0&&tokens.length<p.answer.length){setLocal('cardTokens',[...tokens,pg.id]);renderPlay();}},'secondary page-order-card'+(pos>=0?' is-selected':''));
  b.dataset.cardValue=pg.id;b.dataset.pageId=pg.id;b.disabled=pos>=0;b.setAttribute('aria-pressed',String(pos>=0));
  b.append(node('span',pos>=0?String(pos+1):'·','page-order-badge'),node('span',pg.text,'page-order-text'));
  b.setAttribute('aria-label',(pos>=0?`Position ${pos+1}: `:'')+pg.text);list.append(b);
 }
 const undo=button('Undo',()=>{setLocal('cardTokens',tokens.slice(0,-1));renderPlay();});undo.disabled=!tokens.length;
 const reset=button('Reset puzzle',()=>{setLocal('cardTokens',[]);renderPlay();});reset.disabled=!tokens.length;
 box.append(list,undo,reset,button('Check answer',()=>check(tokens.join(' ')),'primary'));
}
function renderRainbowBridge(p,box){
 const options=seededShuffle(p.options||p.answer,'rainbow-palette-v1');if(options.every((c,i)=>c===p.answer[i])&&options.length>1)[options[0],options[1]]=[options[1],options[0]];
 const rep=!!p.allowRepeat,tokens=Array.isArray(local().cardTokens)?local().cardTokens.filter((x,i,a)=>options.includes(x)&&(rep||a.indexOf(x)===i)).slice(0,p.answer.length):[];
 if(p.startColors){const start=node('div',undefined,'rainbow-start');start.append(node('strong','Starting row'));const row=node('div',undefined,'rainbow-start-row');row.setAttribute('role','group');row.setAttribute('aria-label','Starting row: '+p.startColors.join(', '));for(const c of p.startColors){const chip=node('span',undefined,'rainbow-start-chip');const sw=node('span',undefined,'color-order-swatch');sw.style.background=colorHex[c]||'#ccc';chip.append(sw,node('span',c));row.append(chip);}start.append(row);const rules=node('ol',undefined,'clues reasoning-facts');for(const r of p.rules||[])rules.append(node('li',r));start.append(rules);box.append(start);}
 const bridge=node('div',undefined,'rainbow-bridge'),arch=svgEl('svg',{viewBox:'0 0 360 110','aria-hidden':'true',class:'rainbow-arch'});
 svgEl('path',{d:'M20 96 Q180 4 340 96',fill:'none',stroke:'#d7e8e0','stroke-width':18,'stroke-linecap':'round'},arch);bridge.append(arch);
 const slots=node('div',undefined,'rainbow-slots');slots.setAttribute('role','group');slots.setAttribute('aria-label','Rainbow bridge light slots');
 for(let i=0;i<p.answer.length;i++){
  const color=tokens[i],slot=node('div',undefined,'rainbow-slot'+(color?' is-filled':''));slot.dataset.slotIndex=String(i);
  const dot=node('span',color?'':String(i+1),'rainbow-dot');if(color)dot.style.background=colorHex[color]||'#ccc';
  // Blank slots keep their geometry and accessible empty label.
  slot.append(dot,node('span',color||'','rainbow-slot-label'));slot.setAttribute('aria-label',`Light ${i+1}: ${color||'empty'}`);slots.append(slot);
 }
 bridge.append(slots);
 const pad=node('div',undefined,'sequence-pad visual-order-palette rainbow-palette');pad.setAttribute('role','group');pad.setAttribute('aria-label','Bridge light colors');
 for(const color of options){
  const used=!rep&&tokens.includes(color),full=tokens.length>=p.answer.length,b=button('',()=>{if(!used&&!full){setLocal('cardTokens',[...tokens,color]);renderPlay();}},'secondary color-order-btn');
  b.dataset.cardValue=color;b.disabled=used||full;b.setAttribute('aria-pressed',String(used));
  const sw=node('span',undefined,'color-order-swatch');sw.style.background=colorHex[color]||'#ccc';b.append(sw,node('span',color));pad.append(b);
 }
 const undo=button('Undo',()=>{setLocal('cardTokens',tokens.slice(0,-1));renderPlay();});undo.disabled=!tokens.length;
 const reset=button('Reset puzzle',()=>{setLocal('cardTokens',[]);renderPlay();});reset.disabled=!tokens.length;
 box.append(bridge,pad,undo,reset,button('Check answer',()=>check(tokens.join(' ')),'primary'));
}
function renderPianoKeys(p,box){
 const options=p.options||[...new Set(p.answer)],tokens=Array.isArray(local().cardTokens)?local().cardTokens.filter(x=>options.includes(x)).slice(0,p.answer.length):[];
 const ref=node('div',undefined,'piano-reference');ref.setAttribute('role','group');ref.setAttribute('aria-label','Reference melody: '+(p.referenceMelody||[]).join(', '));
 ref.append(node('span','Music card:','piano-half-label'));
 const refNotes=node('div',undefined,'piano-ref-notes');for(const note of p.referenceMelody||[]){const chip=node('span',undefined,'piano-ref-chip');const sw=node('span',undefined,'color-order-swatch');sw.style.background=colorHex[note]||'#ccc';chip.append(sw,node('span',note));refNotes.append(chip);}ref.append(refNotes);
 const halves=node('div',undefined,'piano-slots'),halfLen=Math.ceil(p.answer.length/2);
 for(const [label,start,end]of [['Forward (1–'+halfLen+')',0,halfLen],['Backward ('+(halfLen+1)+'–'+p.answer.length+')',halfLen,p.answer.length]]){
  const row=node('div',undefined,'piano-half');row.append(node('span',label,'piano-half-label'));
  const strip=node('div',undefined,'piano-slot-strip');
  for(let i=start;i<end;i++){const color=tokens[i],slot=node('span',undefined,'piano-slot'+(color?' is-filled':''));slot.dataset.slotIndex=String(i);const sw=node('span',color?'':String(i+1),'piano-slot-dot');if(color)sw.style.background=colorHex[color]||'#ccc';slot.append(sw,node('span',color||'·','piano-slot-name'));slot.setAttribute('aria-label',`Note ${i+1}: ${color||'empty'}`);strip.append(slot);}
  row.append(strip);halves.append(row);
 }
 const keys=node('div',undefined,'sequence-pad visual-order-palette piano-keys');keys.setAttribute('role','group');keys.setAttribute('aria-label','Colored piano keys');
 for(const color of options){
  const b=button('',()=>{if(tokens.length<p.answer.length){setLocal('cardTokens',[...tokens,color]);renderPlay();}},'secondary piano-key');
  b.dataset.cardValue=color;b.style.setProperty('--key-color',colorHex[color]||'#ccc');
  const sw=node('span',undefined,'color-order-swatch');sw.style.background=colorHex[color]||'#ccc';b.append(sw,node('span',color));keys.append(b);
 }
 const undo=button('Undo',()=>{setLocal('cardTokens',tokens.slice(0,-1));renderPlay();});undo.disabled=!tokens.length;
 const reset=button('Reset puzzle',()=>{setLocal('cardTokens',[]);renderPlay();});reset.disabled=!tokens.length;
 box.append(ref,halves,keys,undo,reset,button('Check answer',()=>check(tokens.join(' ')),'primary'));
}
function renderTonePad(p,box){
 const tones=['Low','Middle','High'],tokens=Array.isArray(local().cardTokens)?local().cardTokens.filter(x=>tones.includes(x)).slice(0,p.answer.length):[];
 const slots=node('div',undefined,'tone-slots');slots.setAttribute('role','group');slots.setAttribute('aria-label','Your tone pattern');
 for(let i=0;i<p.answer.length;i++){
  const t=tokens[i],slot=node('div',undefined,'tone-slot'+(t?' is-filled tone-'+t.toLowerCase():''));
  slot.append(node('span',String(i+1),'tone-slot-num'),node('strong',t||'·','tone-slot-label'));
  slots.append(slot);
 }
 const pad=node('div',undefined,'tone-pad');pad.setAttribute('role','group');pad.setAttribute('aria-label','Choose a tone');
 for(const t of tones){
  const b=button('',()=>{if(tokens.length<p.answer.length){setLocal('cardTokens',[...tokens,t]);renderPlay();}},'secondary tone-btn tone-'+t.toLowerCase());
  b.dataset.cardValue=t;b.setAttribute('aria-label',`${t} tone`);
  b.append(node('span',t==='Low'?'🔉':t==='Middle'?'🔊':'🔔','tone-icon'),node('strong',t));
  pad.append(b);
 }
 const previewRow=node('div',undefined,'tone-preview-row'),previewButtons=new Map();previewRow.setAttribute('role','group');previewRow.setAttribute('aria-label','Test tones');previewRow.append(node('span','Test:','tone-preview-label'));
 for(const t of tones){
  const pb=button('♪ '+t,()=>window.AdventureListening?.previewTone(t,{scope:key()}),'secondary tone-preview-btn');
  pb.dataset.tonePreview=t;pb.setAttribute('aria-label',`Test ${t} sound`);previewButtons.set(t,pb);previewRow.append(pb);
 }
 window.AdventureListening?.registerPreviews?.(previewButtons,key());
 const undo=button('Undo',()=>{setLocal('cardTokens',tokens.slice(0,-1));renderPlay();});undo.disabled=!tokens.length;
 const reset=button('Reset puzzle',()=>{setLocal('cardTokens',[]);renderPlay();});reset.disabled=!tokens.length;
 box.append(previewRow,slots,pad,undo,reset,button('Check answer',()=>check(tokens.join(' ')),'primary'));
}
// Scene-authored interaction metadata scopes these shared controls; memory and legacy piano stay separate.
function renderApprovedSequence(p,box){
 const UI=root.PuzzleControls,count=p.answer.length;
 let items,renderItem=UI.interactionContent,sourceClass='',decorate=(b,item)=>{b.dataset.cardValue=item.id;if(p.presentation==='lineup')b.classList.add('compact-card');};
 if(p.presentation==='lineup'){items=seededShuffle(p.lineupItems,'lineup-palette-v1');sourceClass='lineup-palette';}
 else if(p.presentation==='page-order'){
  items=seededShuffle(p.pages,'page-order-v1').map(pg=>({id:pg.id,label:pg.text}));sourceClass='page-order-cards';
  renderItem=(b,item)=>b.append(node('span',item.label,'page-order-text'));
  decorate=(b,item)=>{b.classList.add('page-order-card');b.dataset.cardValue=item.id;b.dataset.pageId=item.id;};
 }else if(p.presentation==='rainbow-bridge'){
  items=seededShuffle(p.options||p.answer,'rainbow-palette-v1').map(id=>({id,label:id}));sourceClass='visual-order-palette rainbow-palette';
  renderItem=(b,item)=>{const sw=node('span',undefined,'color-order-swatch');sw.style.background=colorHex[item.id]||'#ccc';b.append(sw,node('span',item.label));};
  decorate=(b,item)=>{b.classList.add('color-order-btn');b.dataset.cardValue=item.id;};
 }else if(p.presentation==='tone-pad'){
  items=['Low','Middle','High'].map((id,i)=>({id,label:id,icon:['🔉','🔊','🔔'][i]}));sourceClass='tone-pad';
  renderItem=(b,item)=>b.append(node('span',item.icon,'tone-icon'),node('strong',item.label));
  decorate=(b,item)=>{b.classList.add('tone-btn','tone-'+item.id.toLowerCase());b.dataset.cardValue=item.id;b.setAttribute('aria-label',item.id+' tone');};
 }else{items=(p.options||p.answer).map(id=>({id,label:p.optionLabels?.[id]||id}));if(p.optionLabels)sourceClass='text-sequence-palette';}
 if(['lineup','page-order','rainbow-bridge'].includes(p.presentation)&&items.every((it,i)=>it.id===p.answer[i])&&items.length>1)[items[0],items[1]]=[items[1],items[0]];
 const ids=items.map(it=>it.id),rep=!!(p.allowRepeat||p.interaction.allowRepeat),values=Array.isArray(local().cardTokens)?local().cardTokens.filter((id,i,a)=>ids.includes(id)&&(rep||a.indexOf(id)===i)).slice(0,count):[];
 const change=next=>{setLocal('cardTokens',next);renderPlay();};
 if(p.interaction.family==='placement'){
  const state=local().lineupPlacement||(local().lineupPlacement={cells:Array(count).fill(''),history:[],selection:null}),ui=UI.placementControls({items,count,state,sourceClass:'lineup-palette',decorateSource:decorate,decorateDestination:(b,i)=>{b.dataset.lineupSlot=i;},submit:cells=>check(cells.join(' ')),refresh:changed=>{if(changed)api.feedback('');renderPlay();},ariaLabel:p.paletteAria||'Objects'}),answer=node('div',undefined,'interaction-answers');answer.style.setProperty('--answer-count',count);answer.setAttribute('role','group');answer.setAttribute('aria-label',p.slotsAria||'Positions from left to right');answer.append(...ui.slots);
  box.append(...UI.interactionIntro(p.interaction.instruction),ui.palette,answer,...ui.actions);return;
 }
 if(p.startColors){const start=node('div',undefined,'rainbow-start'),row=node('div',undefined,'rainbow-start-row');start.append(node('strong','Starting row'));row.setAttribute('role','group');row.setAttribute('aria-label','Starting row: '+p.startColors.join(', '));for(const id of p.startColors){const chip=node('span',undefined,'rainbow-start-chip');renderItem(chip,{id,label:id});row.append(chip);}const rules=node('ol',undefined,'clues reasoning-facts');for(const r of p.rules||[])rules.append(node('li',r));start.append(row,rules);box.append(start);}
 if(p.presentation==='tone-pad'){
  const row=node('div',undefined,'tone-preview-row'),buttons=new Map();row.setAttribute('role','group');row.setAttribute('aria-label','Test tones');row.append(node('span','Test:','tone-preview-label'));
  for(const it of items){const b=button('♪ '+it.id,()=>root.AdventureListening?.previewTone(it.id,{scope:key()}),'secondary tone-preview-btn');b.dataset.tonePreview=it.id;b.setAttribute('aria-label','Test '+it.id+' sound');buttons.set(it.id,b);row.append(b);}root.AdventureListening?.registerPreviews?.(buttons,key());box.append(row);
 }
 const ui=UI.sequenceControls({items,values,count,allowRepeat:rep,renderItem,sourceClass,decorate,change,submit:tokens=>check(tokens.join(' '))});
 let answer;
 if(p.presentation==='rainbow-bridge'){
  answer=node('div',undefined,'rainbow-bridge interaction-custom-answer');const arch=svgEl('svg',{viewBox:'0 0 360 110','aria-hidden':'true',class:'rainbow-arch'});svgEl('path',{d:'M20 96 Q180 4 340 96',fill:'none',stroke:'#d7e8e0','stroke-width':18,'stroke-linecap':'round'},arch);const slots=node('div',undefined,'rainbow-slots');slots.setAttribute('role','group');slots.setAttribute('aria-label','Rainbow bridge light slots');
  for(let i=0;i<count;i++){const color=values[i],slot=node('div',undefined,'rainbow-slot'+(color?' is-filled':''));slot.dataset.slotIndex=i;const dot=node('span',color?'':'·','rainbow-dot');if(color)dot.style.background=colorHex[color]||'#ccc';slot.append(dot,node('span',color||'','rainbow-slot-label'));slot.setAttribute('aria-label','Light '+(i+1)+': '+(color||'empty'));slots.append(slot);}answer.append(arch,slots);
 }else{answer=UI.answerSlots(values,{count,items,renderItem,cls:p.presentation==='page-order'?'page-order-answer':p.presentation==='tone-pad'?'tone-slots':p.optionLabels?'text-sequence-answer':'' ,ariaLabel:p.slotsAria||'Your answer'});if(p.presentation==='tone-pad')[...answer.children].forEach((cell,i)=>{cell.classList.add('tone-slot');if(values[i]){cell.classList.add('is-filled');cell.querySelector('strong').classList.add('tone-slot-label');}});}
 box.append(...UI.interactionIntro(p.interaction.instruction),ui.palette,answer,...ui.actions);
}

function renderTokenCards(p,box){
 // Compact diary, labeled text and illustrated sequence presentations are intentional.
 // Do not route them through shared placement sizing: PR #230 made short cards excessively tall.
 const compactSequence=p.interaction?.family==='sequence'&&(p.presentation==='page-order'||p.presentation==='lineup'||!!p.optionLabels);
 if(!compactSequence&&p.interaction&&['placement','sequence'].includes(p.interaction.family)){renderApprovedSequence(p,box);return;}
 if(p.type==='sequence'&&p.presentation==='page-order'){renderPageOrder(p,box);return;}
 if(p.type==='sequence'&&p.presentation==='rainbow-bridge'){renderRainbowBridge(p,box);return;}
 if(p.type==='sequence'&&p.presentation==='piano-keys'){renderPianoKeys(p,box);return;}
 if(p.type==='sequence'&&p.presentation==='tone-pad'){renderTonePad(p,box);return;}
 if(p.type==='sequence'&&p.presentation==='lineup'){
  const items=seededShuffle(p.lineupItems,'lineup-palette-v1');if(items.every((it,i)=>it.id===p.answer[i])&&items.length>1)[items[0],items[1]]=[items[1],items[0]];
  const validIds=items.map(it=>it.id),tokens=Array.isArray(local().cardTokens)?local().cardTokens.filter((x,i,a)=>validIds.includes(x)&&a.indexOf(x)===i).slice(0,p.answer.length):[];
  const pad=window.PuzzleControls.ordered(items,tokens.map(id=>items.find(it=>it.id===id)),{compact:true,icon:it=>it.icon,label:it=>it.label,select:it=>{if(!tokens.includes(it.id)&&tokens.length<p.answer.length){setLocal('cardTokens',[...tokens,it.id]);renderPlay();}},decorate:(b,it)=>{b.dataset.cardValue=it.id;}});
  pad.classList.add('lineup-palette');pad.setAttribute('role','group');pad.setAttribute('aria-label',p.paletteAria||'Choices');
  const answer=node('div',undefined,'compact-lineup-answer');answer.style.setProperty('--answer-count',p.answer.length);answer.setAttribute('role','group');answer.setAttribute('aria-label',p.slotsAria||'Your answer');
 for(let i=0;i<p.answer.length;i++){const item=items.find(it=>it.id===tokens[i]),slot=node('div',undefined,'compact-lineup-slot');slot.setAttribute('aria-label',`Position ${i+1}: ${item?.label||'empty'}`);if(item)window.PuzzleControls.interactionContent(slot,item);else slot.append(node('strong','·'));answer.append(slot);}
  const undo=button('Undo',()=>{setLocal('cardTokens',tokens.slice(0,-1));renderPlay();});undo.disabled=!tokens.length;
  const reset=button('Reset puzzle',()=>{setLocal('cardTokens',[]);renderPlay();});reset.disabled=!tokens.length;
  box.append(pad,answer,undo,reset,button('Check answer',()=>check(tokens.join(' ')),'primary'));
  return;
 }
 if(p.type==='memory'&&p.recallMode==='missing-object'){
  const numeric=p.recallKind==='numbers',kind=numeric?'number':'word',cards='memory-'+kind+'-cards',card='memory-'+kind+'-card';
  if(numeric&&local().recallVersion!==p.recallVersion){local().recallVersion=p.recallVersion;local().hidden=false;local().missingChoice='';}
  const list=node('div',undefined,'memory-items '+cards);
  if(!local().hidden)for(const item of p.items)list.append(node('span',item,card));
  list.hidden=!!local().hidden;box.append(list);
  if(!local().hidden){box.append(button(numeric?'Hide numbers':'Hide and recall',()=>{stopVoice();local().missingChoice='';setLocal('hidden',true);renderPlay();},'primary'));return;}
  const remaining=node('div',undefined,'memory-remaining '+cards);
  remaining.setAttribute('role','group');remaining.setAttribute('aria-label','Remaining items');
  for(const item of p.remainingItems)remaining.append(node('span',item,card));
  box.append(remaining,button(numeric?'Show numbers again':'Show words again',()=>{local().missingChoice='';setLocal('hidden',false);renderPlay();},'secondary'));
  if(numeric){
   const form=node('form',undefined,'answer-form'),label=node('label',p.missingQuestion||'Which number is missing?'),input=window.PuzzleControls.input();
   input.id='answer';label.htmlFor='answer';input.inputMode='numeric';input.autocomplete='off';input.maxLength=2;input.placeholder='Enter the missing number';input.value=local().missingChoice||'';
   input.addEventListener('input',()=>setLocal('missingChoice',input.value));
   const submit=node('button','Check answer','primary');submit.type='submit';form.append(label,input,submit);
   form.addEventListener('submit',event=>{event.preventDefault();check(input.value);});box.append(form);return;
  }
  box.append(node('p','Which one is missing?','memory-section-label'));
  const chosen=typeof local().missingChoice==='string'&&p.options.includes(local().missingChoice)?local().missingChoice:'';
  const choices=node('div',undefined,'memory-word-cards memory-missing-choices');choices.setAttribute('role','group');choices.setAttribute('aria-label','Choose the missing item');
  for(const item of p.options){const b=button(item,()=>{setLocal('missingChoice',item);renderPlay();},'secondary memory-word-card'+(chosen===item?' is-selected':''));b.dataset.cardValue=item;b.setAttribute('aria-pressed',String(chosen===item));choices.append(b);}
  const reset=button('Reset puzzle',()=>{setLocal('missingChoice','');renderPlay();});reset.disabled=!chosen;box.append(choices,reset,button('Check answer',()=>check(chosen),'primary'));return;
 }
 if(p.recallKind==='numbers'&&local().recallVersion!==p.recallVersion){local().recallVersion=p.recallVersion;local().hidden=false;local().cardTokens=[];}
 const isWordMemory=p.type==='memory'&&p.recallKind!=='numbers';
 if(p.type==='memory'){
  const list=node('div',undefined,p.recallKind==='numbers'?'memory-items memory-number-cards':'memory-items memory-word-cards');
  if(!local().hidden)for(const item of p.items)list.append(node('span',item,p.recallKind==='numbers'?'memory-number-card':'memory-word-card'));
  list.hidden=!!local().hidden;
  box.append(list);
  if(!local().hidden){box.append(button('Hide and recall',()=>{stopVoice();setLocal('hidden',true);renderPlay();},'primary'));return;}
  box.append(button(p.recallKind==='numbers'?'Show numbers again':'Show words again',()=>{setLocal('cardTokens',[]);setLocal('hidden',false);renderPlay();},'secondary'));
 }
 const options=[...new Set(p.options||p.answer)].sort((a,b)=>String(a).localeCompare(String(b)));
 const uniqueMemory=p.type==='memory'&&new Set(p.items).size===p.items.length;
 const tokens=Array.isArray(local().cardTokens)?local().cardTokens.filter((x,i,a)=>options.includes(x)&&(!uniqueMemory||a.indexOf(x)===i)).slice(0,p.answer.length):[];
 const pad=window.PuzzleControls.ordered(options,tokens,{allowRepeat:!uniqueMemory,label:x=>p.optionLabels?.[x]||String(x),cls:isWordMemory?'secondary memory-word-card':'secondary',select:x=>{if(tokens.length<p.answer.length&&(!uniqueMemory||!tokens.includes(x))){setLocal('cardTokens',[...tokens,x]);renderPlay();}},decorate:(card,x)=>{card.dataset.cardValue=String(x);if(p.recallKind==='numbers')card.classList.add('memory-number-card');if(isWordMemory&&tokens.includes(x))card.classList.add('is-used');if(p.icingTray)card.append(node('span',undefined,'icing-swatch icing-'+String(x).toLowerCase()));}});
 pad.className=(p.optionLabels?'sequence-pad labeled-sequence':'sequence-pad')+(p.recallKind==='numbers'?' memory-number-cards':isWordMemory?' memory-word-cards':'');
 const undo=button('Undo',()=>{setLocal('cardTokens',tokens.slice(0,-1));renderPlay();});undo.disabled=!tokens.length;
 const emptyText=isWordMemory?(p.recallMode==='backward'?'Tap each word in reverse order, from last to first.':'Tap each word in order.'):'Your answer will appear here.';
 const answer=window.PuzzleControls.orderedAnswer(tokens,{emptyText,label:x=>p.optionLabels?.[x]||String(x)});
 if(isWordMemory){
  const reset=button('Reset puzzle',()=>{setLocal('cardTokens',[]);renderPlay();});reset.disabled=!tokens.length;
  box.append(pad,answer,undo,reset,button('Check answer',()=>check(tokens.join(' ')),'primary'));
 }else{
  box.append(pad,answer,undo,button('Check answer',()=>check(tokens.join(' ')),'primary'));
 }
}
return {render:renderTokenCards};
};
})(window);
