(function(root){'use strict';
root.AnswerUI={};
root.AnswerUI.create=function(api){
const {node,button}=root.PuzzleDOM;
const {local,setLocal,check}=api;
const renderPlay=api.render,say=api.feedback;

function renderFraction(p,box,spec){
 const ops=['+','−','×','÷'],available=p.operands.map(String);for(const n of [spec.numerator,spec.denominator])available.splice(available.indexOf(String(n)),1);
 const state=local().fractionInput||{slots:['','',''],active:0,history:[]},slots=state.slots;
 const form=node('div',undefined,'answer-form'),equation=node('div',undefined,'fraction-equation'),pad=node('div',undefined,'expression-pad');
 function update(next){setLocal('fractionInput',next);renderPlay();}
 function fill(value){const next=[...slots];next[state.active]=value;const open=next.findIndex((v,i)=>!v&&i>state.active),any=next.findIndex(v=>!v);update({slots:next,active:open>=0?open:any>=0?any:state.active,history:[...state.history,{slots:[...slots],active:state.active}].slice(-50)});}
 // Empty fraction slots stay visually blank while retaining their accessible labels.
 function slot(i){const b=button(slots[i]||'',()=>update({...state,active:i}),'secondary fraction-slot');b.dataset.fractionSlot=i;b.setAttribute('aria-label',(i===2?'Operator':'Number')+' blank '+(i+1)+': '+(slots[i]||'empty'));b.setAttribute('aria-pressed',String(state.active===i));return b;}
 const frac=node('span',undefined,'fixed-fraction');frac.setAttribute('aria-label',spec.numerator+' divided by '+spec.denominator);frac.append(node('span',String(spec.numerator)),node('span',String(spec.denominator)));
 equation.append(slot(0),node('span',spec.outer),node('span','('),slot(1),slot(2),frac,node('span',')'),node('span','= 24'));
 const remaining=[...available];for(const i of [0,1])if(i!==state.active&&slots[i]){const j=remaining.indexOf(slots[i]);if(j>=0)remaining.splice(j,1);}
 for(const value of [...new Set(p.operands.map(String)),...ops]){const b=button(value,()=>fill(value));b.disabled=state.active===2?!ops.includes(value):!remaining.includes(value);pad.append(b);}
 const undo=button('Undo',()=>{const prev=state.history.at(-1);if(prev)update({...prev,history:state.history.slice(0,-1)});});undo.disabled=!state.history.length;
 const reset=button('Reset puzzle',()=>update({slots:['','',''],active:0,history:[]}));
 const submit=button('Check answer',()=>check(slots[0]+spec.outer+'('+slots[1]+slots[2]+'('+spec.numerator+'/'+spec.denominator+'))'),'primary');submit.disabled=slots.some(v=>!v);
 form.append(node('p','Your number sentence','map-note'),equation,pad,undo,reset,submit);box.append(form);
}
function answerForm(p,box){const scaffold=root.AdventureEngine.fractionScaffold(p);if(scaffold){renderFraction(p,box,scaffold);return;}if(p.type==='code'&&p.availableDigits){renderShellCode(p,box);return;}const form=node('form',undefined,'answer-form'),label=node('label',p.type==='expression'?'Your number sentence':p.type==='memory'||p.type==='sequence'?'Your answer, in order':'Your answer');label.htmlFor='answer';const input=window.PuzzleControls.input();input.id='answer';input.autocomplete='off';input.maxLength=240;input.setAttribute('aria-describedby','puzzlePrompt feedback');input.value=typeof local().text==='string'?local().text:'';
 // Disable keyboard entry for expression puzzles because number and operator input buttons are available.
 if(p.type==='expression'){input.readOnly=true;input.inputMode='none';input.tabIndex=-1;input.addEventListener('keydown',event=>event.preventDefault());}else if(p.type==='code'){input.inputMode='numeric';input.className='code';input.maxLength=p.answer.length;input.placeholder='·'.repeat(p.answer.length);}else if(p.type==='number'||(p.type==='choice'&&p.options.every(x=>/^\d+$/.test(String(x)))))input.inputMode='numeric';else input.inputMode='text';if(p.type!=='expression')input.addEventListener('input',()=>setLocal('text',input.value));form.append(label,input);
 if(p.type==='expression'){const pad=node('div',undefined,'expression-pad');for(const x of [...new Set(p.operands.map(String)),'+','−','×','÷','(',')'])pad.append(button(x,()=>{input.value+=x;setLocal('text',input.value);}));pad.append(button('Clear',()=>{if(input.value){input.value='';setLocal('text','');}}));form.append(pad);}

 const submit=node('button','Check answer','primary');submit.type=p.type==='expression'?'button':'submit';if(p.type==='expression')submit.addEventListener('click',()=>check(input.value));form.append(submit);form.addEventListener('submit',event=>{event.preventDefault();if(p.type==='expression')return;if(p.type==='memory'&&!local().hidden){say('Hide the objects first, then try to recall them. Looking again is always allowed.');return;}check(input.value);});box.append(form);}
// Finite shell codes share placement selection/history, preserving raw string codes and leading zeros.
function renderShellCode(p,box){
 const UI=root.PuzzleControls,n=p.answer.length,items=p.availableDigits.map(id=>({id,label:id,icon:'🐚'}));
 const state=local().shellCode||(local().shellCode={cells:Array(n).fill(''),history:[],selection:null});
 const content=(el,item)=>{el.append(node('span',item.icon,'shell-icon'),node('strong',item.label));};
 const ui=UI.placementControls({items,count:n,state,renderItem:content,sourceClass:'shell-digit-pad',destinationClass:'code-slot',decorateSource:(b,item)=>{b.dataset.codeDigit=item.id;b.setAttribute('aria-label','Shell '+item.id);b.classList.add('shell-digit');},decorateDestination:(b,i,item)=>{b.dataset.codeSlot=i;b.setAttribute('aria-label','Code position '+(i+1)+': '+(item?.label||'empty'));},submit:cells=>check(cells.join('')),refresh:changed=>{if(changed){local().text=state.cells.every(Boolean)?state.cells.join(''):'';say('');}renderPlay();}});
 const slots=node('div',undefined,'code-slots interaction-answers');slots.style.setProperty('--answer-count',n);slots.style.gridTemplateColumns='repeat('+n+',minmax(0,1fr))';slots.setAttribute('role','group');slots.setAttribute('aria-label','Your code');slots.append(...ui.slots);
 box.append(...UI.interactionIntro(p.interaction?.instruction||'Match each shell with its correct box.'),ui.palette,slots,...ui.actions);
}
function renderCode(p,box){
 if(p.type==='code'&&p.clues){const clues=node('ul',undefined,'clues code-clues');for(const c of p.clues){const li=node('li'),counts=node('span',undefined,'clue-counts');const phrases=p.matchMode==='position-only'?[`${c.exact} ${c.exact===1?'digit':'digits'} in the correct position`]:[`${c.exact} right spot`,`${c.misplaced} right digit, wrong spot`];for(const phrase of phrases)counts.append(node('span',phrase,'clue-phrase'));li.setAttribute('aria-label',c.guess+'. '+phrases.join(', '));li.append(node('strong',c.guess,'clue-guess'),counts);clues.append(li);}box.append(clues);}
 answerForm(p,box);
}
return {render:renderCode};
};
})(window);
