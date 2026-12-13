(function(root){'use strict';
root.AnswerUI={};
root.AnswerUI.create=function(api){
const {node,button}=root.PuzzleDOM;
const {local,setLocal,check}=api;
const renderPlay=api.render,say=api.feedback;

function answerForm(p,box){if(p.type==='code'&&p.availableDigits){renderShellCode(p,box);return;}const form=node('form',undefined,'answer-form'),label=node('label',p.type==='expression'?'Your number sentence':p.type==='memory'||p.type==='sequence'?'Your answer, in order':'Your answer');label.htmlFor='answer';const input=window.PuzzleControls.input();input.id='answer';input.autocomplete='off';input.maxLength=240;input.setAttribute('aria-describedby','puzzlePrompt feedback');input.value=typeof local().text==='string'?local().text:'';
 if(p.type==='code'){input.inputMode='numeric';input.className='code';input.maxLength=p.answer.length;input.placeholder='·'.repeat(p.answer.length);}else if(p.type==='number'||(p.type==='choice'&&p.options.every(x=>/^\d+$/.test(String(x)))))input.inputMode='numeric';else input.inputMode='text';input.addEventListener('input',()=>setLocal('text',input.value));form.append(label,input);
 if(p.type==='expression'){const pad=node('div',undefined,'expression-pad');for(const x of [...new Set(p.operands.map(String)),'+','−','×','÷','(',')'])pad.append(button(x,()=>{input.value+=x;setLocal('text',input.value);input.focus();}));pad.append(button('Clear',()=>{if(input.value){input.value='';setLocal('text','');}}));form.append(pad);}

 const submit=node('button','Check answer','primary');submit.type='submit';form.append(submit);form.addEventListener('submit',event=>{event.preventDefault();if(p.type==='memory'&&!local().hidden){say('Hide the objects first, then try to recall them. Looking again is always allowed.');return;}check(input.value);});box.append(form);}
function renderShellCode(p,box){const text=typeof local().text==='string'&&[...local().text].every(x=>p.availableDigits.includes(x))&&(!p.singleUse||new Set(local().text).size===local().text.length)?local().text:'';const form=node('form',undefined,'answer-form'),slots=node('div',undefined,'code-slots');slots.setAttribute('role','group');slots.setAttribute('aria-label','Your four-digit code');for(let i=0;i<p.answer.length;i++){const cell=node('span',text[i]??'·','code-slot');cell.setAttribute('aria-label','Code position '+(i+1)+': '+(text[i]??'empty'));slots.append(cell);}form.append(node('p','Your code','map-note'),slots);const pad=node('div',undefined,'shell-digit-pad');for(const digit of p.availableDigits){const b=button('',()=>{const value=local().text||'';if(value.length<p.answer.length&&(!p.singleUse||!value.includes(digit))){setLocal('text',value+digit);renderPlay();}},'secondary shell-digit');b.dataset.codeDigit=digit;b.setAttribute('aria-label','Shell '+digit);b.disabled=!!p.singleUse&&text.includes(digit);b.append(node('span','🐚','shell-icon'),node('strong',digit));pad.append(b);}const submit=node('button','Check answer','primary');submit.type='submit';submit.dataset.uiAction='check';form.addEventListener('submit',event=>{event.preventDefault();check(local().text||'');});form.append(pad,button('Undo',()=>{if(text){setLocal('text',text.slice(0,-1));renderPlay();}}),button('Reset puzzle',()=>{if(text){setLocal('text','');renderPlay();}}),submit);box.append(form);}
function renderCode(p,box){
 if(p.type==='code'&&p.clues){const clues=node('ul',undefined,'clues code-clues');for(const c of p.clues){const li=node('li'),counts=node('span',undefined,'clue-counts');const phrases=p.matchMode==='position-only'?[`${c.exact} ${c.exact===1?'digit':'digits'} in the correct position`]:[`${c.exact} right spot`,`${c.misplaced} right digit, wrong spot`];for(const phrase of phrases)counts.append(node('span',phrase,'clue-phrase'));li.setAttribute('aria-label',c.guess+'. '+phrases.join(', '));li.append(node('strong',c.guess,'clue-guess'),counts);clues.append(li);}box.append(clues);}
 answerForm(p,box);
}
return {render:renderCode};
};
})(window);
