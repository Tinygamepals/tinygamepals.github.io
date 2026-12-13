(function(root){'use strict';
const D=root.PuzzleDOM;
root.SequenceUI={};
root.SequenceUI.create=function(api){
const {node,button,svgEl}=root.PuzzleDOM;
const {local,setLocal,check,key,stopVoice,seededShuffle}=api;
const refreshPuzzle=api.refresh;
const colorHex={Red:'#e35d6a',Orange:'#f2994a',Yellow:'#f2cf5b',Green:'#49a87a',Blue:'#4e97d8',Purple:'#9b6fd6'};
function renderPageOrder(p,box){
 const pages=seededShuffle(p.pages,'page-order-v1');if(pages.every((pg,i)=>pg.id===p.answer[i])&&pages.length>1)[pages[0],pages[1]]=[pages[1],pages[0]];
 const validIds=pages.map(pg=>pg.id),tokens=Array.isArray(local().cardTokens)?local().cardTokens.filter((x,i,a)=>validIds.includes(x)&&a.indexOf(x)===i).slice(0,p.answer.length):[];
 const list=node('div',undefined,'page-order-cards');D.attr(list,'role','group');D.attr(list,'aria-label','Diary pages to put in order');
 for(const pg of pages){
  const pos=tokens.indexOf(pg.id),b=button('',()=>{if(pos<0&&tokens.length<p.answer.length){setLocal('cardTokens',[...tokens,pg.id]);refreshPuzzle();}},'secondary page-order-card'+(pos>=0?' is-selected':''));
  D.data(b,'cardValue',pg.id);D.data(b,'pageId',pg.id);D.prop(b,'disabled',pos>=0);D.attr(b,'aria-pressed',String(pos>=0));
  D.append(b,node('span',pos>=0?String(pos+1):'','page-order-badge'),node('span',pg.text,'page-order-text'));
  D.attr(b,'aria-label',(pos>=0?`Position ${pos+1}: `:'')+pg.text);D.append(list,b);
 }
 const undo=button('Undo',()=>{setLocal('cardTokens',tokens.slice(0,-1));refreshPuzzle();});D.prop(undo,'disabled',!tokens.length);
 const reset=button('Reset puzzle',()=>{setLocal('cardTokens',[]);refreshPuzzle();});D.prop(reset,'disabled',!tokens.length);
 D.append(box,list,undo,reset,button('Check answer',()=>check(tokens.join(' ')),'primary'));
}
function renderRainbowBridge(p,box){
 const options=seededShuffle(p.options||p.answer,'rainbow-palette-v1');if(options.every((c,i)=>c===p.answer[i])&&options.length>1)[options[0],options[1]]=[options[1],options[0]];
 const rep=!!p.allowRepeat,tokens=Array.isArray(local().cardTokens)?local().cardTokens.filter((x,i,a)=>options.includes(x)&&(rep||a.indexOf(x)===i)).slice(0,p.answer.length):[];
 if(p.startColors){const start=node('div',undefined,'rainbow-start');D.append(start,node('strong','Starting row'));const row=node('div',undefined,'rainbow-start-row');D.attr(row,'role','group');D.attr(row,'aria-label','Starting row: '+p.startColors.join(', '));for(const c of p.startColors){const chip=node('span',undefined,'rainbow-start-chip');const sw=node('span',undefined,'color-order-swatch');D.style(sw,'background',colorHex[c]||'#ccc');D.append(chip,sw,node('span',c));D.append(row,chip);}D.append(start,row);const rules=node('ol',undefined,'clues reasoning-facts');for(const r of p.rules||[])D.append(rules,node('li',r));D.append(start,rules);D.append(box,start);}
 const bridge=node('div',undefined,'rainbow-bridge'),arch=svgEl('svg',{viewBox:'0 0 360 110','aria-hidden':'true',class:'rainbow-arch'});
 svgEl('path',{d:'M20 96 Q180 4 340 96',fill:'none',stroke:'#d7e8e0','stroke-width':18,'stroke-linecap':'round'},arch);D.append(bridge,arch);
 const slots=node('div',undefined,'rainbow-slots');D.attr(slots,'role','group');D.attr(slots,'aria-label','Rainbow bridge light slots');
 for(let i=0;i<p.answer.length;i++){
  const color=tokens[i],slot=node('div',undefined,'rainbow-slot'+(color?' is-filled':''));D.data(slot,'slotIndex',String(i));
  const dot=node('span',color?'':String(i+1),'rainbow-dot');if(color)D.style(dot,'background',colorHex[color]||'#ccc');
  D.append(slot,dot,node('span',color||'Empty','rainbow-slot-label'));D.attr(slot,'aria-label',`Light ${i+1}: ${color||'empty'}`);D.append(slots,slot);
 }
 D.append(bridge,slots);
 const pad=node('div',undefined,'sequence-pad visual-order-palette rainbow-palette');D.attr(pad,'role','group');D.attr(pad,'aria-label','Bridge light colors');
 for(const color of options){
  const used=!rep&&tokens.includes(color),full=tokens.length>=p.answer.length,b=button('',()=>{if(!used&&!full){setLocal('cardTokens',[...tokens,color]);refreshPuzzle();}},'secondary color-order-btn');
  D.data(b,'cardValue',color);D.prop(b,'disabled',used||full);D.attr(b,'aria-pressed',String(used));
  const sw=node('span',undefined,'color-order-swatch');D.style(sw,'background',colorHex[color]||'#ccc');D.append(b,sw,node('span',color));D.append(pad,b);
 }
 const undo=button('Undo',()=>{setLocal('cardTokens',tokens.slice(0,-1));refreshPuzzle();});D.prop(undo,'disabled',!tokens.length);
 const reset=button('Reset puzzle',()=>{setLocal('cardTokens',[]);refreshPuzzle();});D.prop(reset,'disabled',!tokens.length);
 D.append(box,bridge,pad,undo,reset,button('Check answer',()=>check(tokens.join(' ')),'primary'));
}
function renderPianoKeys(p,box){
 const options=p.options||[...new Set(p.answer)],tokens=Array.isArray(local().cardTokens)?local().cardTokens.filter(x=>options.includes(x)).slice(0,p.answer.length):[];
 const ref=node('div',undefined,'piano-reference');D.attr(ref,'role','group');D.attr(ref,'aria-label','Reference melody: '+(p.referenceMelody||[]).join(', '));
 D.append(ref,node('span','Music card:','piano-half-label'));
 const refNotes=node('div',undefined,'piano-ref-notes');for(const note of p.referenceMelody||[]){const chip=node('span',undefined,'piano-ref-chip');const sw=node('span',undefined,'color-order-swatch');D.style(sw,'background',colorHex[note]||'#ccc');D.append(chip,sw,node('span',note));D.append(refNotes,chip);}D.append(ref,refNotes);
 const halves=node('div',undefined,'piano-slots'),halfLen=Math.ceil(p.answer.length/2);
 for(const [label,start,end]of [['Forward (1–'+halfLen+')',0,halfLen],['Backward ('+(halfLen+1)+'–'+p.answer.length+')',halfLen,p.answer.length]]){
  const row=node('div',undefined,'piano-half');D.append(row,node('span',label,'piano-half-label'));
  const strip=node('div',undefined,'piano-slot-strip');
  for(let i=start;i<end;i++){const color=tokens[i],slot=node('span',undefined,'piano-slot'+(color?' is-filled':''));D.data(slot,'slotIndex',String(i));const sw=node('span',color?'':String(i+1),'piano-slot-dot');if(color)D.style(sw,'background',colorHex[color]||'#ccc');D.append(slot,sw,node('span',color||'·','piano-slot-name'));D.attr(slot,'aria-label',`Note ${i+1}: ${color||'empty'}`);D.append(strip,slot);}
  D.append(row,strip);D.append(halves,row);
 }
 const keys=node('div',undefined,'sequence-pad visual-order-palette piano-keys');D.attr(keys,'role','group');D.attr(keys,'aria-label','Colored piano keys');
 for(const color of options){
  const b=button('',()=>{if(tokens.length<p.answer.length){setLocal('cardTokens',[...tokens,color]);refreshPuzzle();}},'secondary piano-key');
  D.data(b,'cardValue',color);D.style(b,'--key-color',colorHex[color]||'#ccc');
  const sw=node('span',undefined,'color-order-swatch');D.style(sw,'background',colorHex[color]||'#ccc');D.append(b,sw,node('span',color));D.append(keys,b);
 }
 const undo=button('Undo',()=>{setLocal('cardTokens',tokens.slice(0,-1));refreshPuzzle();});D.prop(undo,'disabled',!tokens.length);
 const reset=button('Reset puzzle',()=>{setLocal('cardTokens',[]);refreshPuzzle();});D.prop(reset,'disabled',!tokens.length);
 D.append(box,ref,halves,keys,undo,reset,button('Check answer',()=>check(tokens.join(' ')),'primary'));
}
function renderTonePad(p,box){
 const tones=['Low','Middle','High'],tokens=Array.isArray(local().cardTokens)?local().cardTokens.filter(x=>tones.includes(x)).slice(0,p.answer.length):[];
 const slots=node('div',undefined,'tone-slots');D.attr(slots,'role','group');D.attr(slots,'aria-label','Your tone pattern');
 for(let i=0;i<p.answer.length;i++){
  const t=tokens[i],slot=node('div',undefined,'tone-slot'+(t?' is-filled tone-'+t.toLowerCase():''));
  D.append(slot,node('span',String(i+1),'tone-slot-num'),node('strong',t||'·','tone-slot-label'));
  D.append(slots,slot);
 }
 const pad=node('div',undefined,'tone-pad');D.attr(pad,'role','group');D.attr(pad,'aria-label','Choose a tone');
 for(const t of tones){
  const b=button('',()=>{if(tokens.length<p.answer.length){setLocal('cardTokens',[...tokens,t]);refreshPuzzle();}},'secondary tone-btn tone-'+t.toLowerCase());
  D.data(b,'cardValue',t);D.attr(b,'aria-label',`${t} tone`);
  D.append(b,node('span',t==='Low'?'🔉':t==='Middle'?'🔊':'🔔','tone-icon'),node('strong',t));
  D.append(pad,b);
 }
 const previewRow=node('div',undefined,'tone-preview-row'),previewButtons=new Map();D.attr(previewRow,'role','group');D.attr(previewRow,'aria-label','Test tones');D.append(previewRow,node('span','Test:','tone-preview-label'));
 for(const t of tones){
  const pb=button('♪ '+t,()=>window.AdventureListening?.previewTone(t,{scope:key()}),'secondary tone-preview-btn');
  D.data(pb,'tonePreview',t);D.attr(pb,'aria-label',`Test ${t} sound`);previewButtons.set(t,pb);D.append(previewRow,pb);
 }
 window.AdventureListening?.registerPreviews?.(previewButtons,key());
 const undo=button('Undo',()=>{setLocal('cardTokens',tokens.slice(0,-1));refreshPuzzle();});D.prop(undo,'disabled',!tokens.length);
 const reset=button('Reset puzzle',()=>{setLocal('cardTokens',[]);refreshPuzzle();});D.prop(reset,'disabled',!tokens.length);
 D.append(box,previewRow,slots,pad,undo,reset,button('Check answer',()=>check(tokens.join(' ')),'primary'));
}
function renderTokenCards(p,box){
 if(p.type==='sequence'&&p.presentation==='page-order'){renderPageOrder(p,box);return;}
 if(p.type==='sequence'&&p.presentation==='rainbow-bridge'){renderRainbowBridge(p,box);return;}
 if(p.type==='sequence'&&p.presentation==='piano-keys'){renderPianoKeys(p,box);return;}
 if(p.type==='sequence'&&p.presentation==='tone-pad'){renderTonePad(p,box);return;}
 if(p.type==='sequence'&&p.presentation==='lineup'){
  const items=seededShuffle(p.lineupItems,'lineup-palette-v1');if(items.every((it,i)=>it.id===p.answer[i])&&items.length>1)[items[0],items[1]]=[items[1],items[0]];
  const validIds=items.map(it=>it.id),tokens=Array.isArray(local().cardTokens)?local().cardTokens.filter((x,i,a)=>validIds.includes(x)&&a.indexOf(x)===i).slice(0,p.answer.length):[];
  const pad=window.PuzzleControls.ordered(items,tokens.map(id=>items.find(it=>it.id===id)),{compact:true,icon:it=>it.icon,label:it=>it.label,select:it=>{if(!tokens.includes(it.id)&&tokens.length<p.answer.length){setLocal('cardTokens',[...tokens,it.id]);refreshPuzzle();}},decorate:(b,it)=>{D.data(b,'cardValue',it.id);}});
  D.addClass(pad,'lineup-palette');D.attr(pad,'role','group');D.attr(pad,'aria-label',p.paletteAria||'Choices');
  const answer=window.PuzzleControls.orderedAnswer(tokens,{emptyText:'Tap the cards in order.',label:id=>items.find(it=>it.id===id)?.label||id});
  const undo=button('Undo',()=>{setLocal('cardTokens',tokens.slice(0,-1));refreshPuzzle();});D.prop(undo,'disabled',!tokens.length);
  const reset=button('Reset puzzle',()=>{setLocal('cardTokens',[]);refreshPuzzle();});D.prop(reset,'disabled',!tokens.length);
  D.append(box,pad,answer,undo,reset,button('Check answer',()=>check(tokens.join(' ')),'primary'));
  return;
 }
 if(p.type==='memory'&&p.recallMode==='missing-object'){
  const list=node('div',undefined,'memory-items memory-word-cards');
  if(!local().hidden)for(const item of p.items)D.append(list,node('span',item,'memory-word-card'));
  D.prop(list,'hidden',!!local().hidden);
  D.append(box,list);
  if(!local().hidden){D.append(box,button('Hide and recall',()=>{stopVoice();local().missingChoice='';setLocal('hidden',true);refreshPuzzle({reason:'phase'});},'primary'));return;}
  D.append(box,button('Show words again',()=>{local().missingChoice='';setLocal('hidden',false);refreshPuzzle({reason:'phase'});},'secondary'));
  D.append(box,node('p','Still here:','memory-section-label'));
  const remaining=node('div',undefined,'memory-remaining memory-word-cards');
  D.attr(remaining,'role','group');D.attr(remaining,'aria-label','Remaining items');
  for(const item of p.remainingItems)D.append(remaining,node('span',item,'memory-word-card'));
  D.append(box,remaining,node('p','Which one is missing?','memory-section-label'));
  const chosen=typeof local().missingChoice==='string'&&p.options.includes(local().missingChoice)?local().missingChoice:'';
  const choices=node('div',undefined,'memory-word-cards memory-missing-choices');
  D.attr(choices,'role','group');D.attr(choices,'aria-label','Choose the missing item');
  for(const item of p.options){
   const b=button(item,()=>{setLocal('missingChoice',item);refreshPuzzle();},'secondary memory-word-card'+(chosen===item?' is-selected':''));
   D.data(b,'cardValue',item);D.attr(b,'aria-pressed',String(chosen===item));
   D.append(choices,b);
  }
  const reset=button('Reset puzzle',()=>{setLocal('missingChoice','');refreshPuzzle();});D.prop(reset,'disabled',!chosen);
  D.append(box,choices,reset,button('Check answer',()=>check(chosen),'primary'));
  return;
 }
 if(p.recallKind==='numbers'&&local().recallVersion!==p.recallVersion){local().recallVersion=p.recallVersion;local().hidden=false;local().cardTokens=[];}
 const isWordMemory=p.type==='memory'&&p.recallKind!=='numbers';
 if(p.type==='memory'){
  const list=node('div',undefined,p.recallKind==='numbers'?'memory-items memory-number-cards':'memory-items memory-word-cards');
  if(!local().hidden)for(const item of p.items)D.append(list,node('span',item,p.recallKind==='numbers'?'memory-number-card':'memory-word-card'));
  D.prop(list,'hidden',!!local().hidden);
  D.append(box,list);
  if(!local().hidden){D.append(box,button('Hide and recall',()=>{stopVoice();setLocal('hidden',true);refreshPuzzle({reason:'phase'});},'primary'));return;}
  D.append(box,button(p.recallKind==='numbers'?'Show numbers again':'Show words again',()=>{setLocal('cardTokens',[]);setLocal('hidden',false);refreshPuzzle({reason:'phase'});},'secondary'));
 }
 const options=[...new Set(p.options||p.answer)].sort((a,b)=>String(a).localeCompare(String(b)));
 const uniqueMemory=p.type==='memory'&&new Set(p.items).size===p.items.length;
 const tokens=Array.isArray(local().cardTokens)?local().cardTokens.filter((x,i,a)=>options.includes(x)&&(!uniqueMemory||a.indexOf(x)===i)).slice(0,p.answer.length):[];
 const pad=window.PuzzleControls.ordered(options,tokens,{allowRepeat:!uniqueMemory,label:x=>p.optionLabels?.[x]||String(x),cls:isWordMemory?'secondary memory-word-card':'secondary',select:x=>{if(tokens.length<p.answer.length&&(!uniqueMemory||!tokens.includes(x))){setLocal('cardTokens',[...tokens,x]);refreshPuzzle();}},decorate:(card,x)=>{D.data(card,'cardValue',String(x));if(p.recallKind==='numbers')D.addClass(card,'memory-number-card');if(isWordMemory&&tokens.includes(x))D.addClass(card,'is-used');if(p.icingTray)D.append(card,node('span',undefined,'icing-swatch icing-'+String(x).toLowerCase()));}});
 D.prop(pad,'className',(p.optionLabels?'sequence-pad labeled-sequence':'sequence-pad')+(p.recallKind==='numbers'?' memory-number-cards':isWordMemory?' memory-word-cards':''));
 const undo=button('Undo',()=>{setLocal('cardTokens',tokens.slice(0,-1));refreshPuzzle();});D.prop(undo,'disabled',!tokens.length);
 const emptyText=isWordMemory?(p.recallMode==='backward'?'Tap each word in reverse order, from last to first.':'Tap each word in order.'):'Your answer will appear here.';
 const answer=window.PuzzleControls.orderedAnswer(tokens,{emptyText,label:x=>p.optionLabels?.[x]||String(x)});
 if(isWordMemory){
  const reset=button('Reset puzzle',()=>{setLocal('cardTokens',[]);refreshPuzzle();});D.prop(reset,'disabled',!tokens.length);
  D.append(box,pad,answer,undo,reset,button('Check answer',()=>check(tokens.join(' ')),'primary'));
 }else{
  D.append(box,pad,answer,undo,button('Check answer',()=>check(tokens.join(' ')),'primary'));
 }
}
return {render:renderTokenCards};
};
})(window);
