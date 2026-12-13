(function(root){'use strict';
const D=root.PuzzleDOM;
root.AnswerUI={};
root.AnswerUI.create=function(api){
const {node,button}=root.PuzzleDOM;
const {local,setLocal,check}=api;
const refreshPuzzle=api.refresh,say=api.feedback;

function answerForm(p,box){if(p.type==='code'&&p.availableDigits){renderShellCode(p,box);return;}const form=node('form',undefined,'answer-form'),label=node('label',p.type==='expression'?'Your number sentence':p.type==='memory'||p.type==='sequence'?'Your answer, in order':'Your answer');D.prop(label,'htmlFor','answer');const input=window.PuzzleControls.input();D.prop(input,'id','answer');D.prop(input,'autocomplete','off');D.prop(input,'maxLength',240);D.attr(input,'aria-describedby','puzzlePrompt feedback');D.prop(input,'value',typeof local().text==='string'?local().text:'');
 if(p.type==='code'){D.prop(input,'inputMode','numeric');D.prop(input,'className','code');D.prop(input,'maxLength',p.answer.length);input.placeholder='·'.repeat(p.answer.length);}else if(p.type==='number'||(p.type==='choice'&&p.options.every(x=>/^\d+$/.test(String(x)))))D.prop(input,'inputMode','numeric');else D.prop(input,'inputMode','text');D.on(input,'input',()=>setLocal('text',input.value));D.append(form,label,input);
 if(p.type==='expression'){const pad=node('div',undefined,'expression-pad');for(const x of [...new Set(p.operands.map(String)),'+','−','×','÷','(',')'])D.append(pad,button(x,()=>{input.value+=x;setLocal('text',input.value);input.focus({preventScroll:true});}));D.append(pad,button('Clear',()=>{D.prop(input,'value','');setLocal('text','');}));D.append(form,pad);}

 const submit=node('button','Check answer','primary');D.prop(submit,'type','submit');D.append(form,submit);D.on(form,'submit',event=>{event.preventDefault();if(p.type==='memory'&&!local().hidden){say('Hide the objects first, then try to recall them. Looking again is always allowed.');return;}check(input.value);});D.append(box,form);}
function renderShellCode(p,box){const text=typeof local().text==='string'&&[...local().text].every(x=>p.availableDigits.includes(x))&&(!p.singleUse||new Set(local().text).size===local().text.length)?local().text:'';const form=node('form',undefined,'answer-form'),slots=node('div',undefined,'code-slots');D.attr(slots,'role','group');D.attr(slots,'aria-label','Your four-digit code');for(let i=0;i<p.answer.length;i++){const cell=node('span',text[i]??'·','code-slot');D.attr(cell,'aria-label','Code position '+(i+1)+': '+(text[i]??'empty'));D.append(slots,cell);}D.append(form,node('p','Your code','map-note'),slots);const pad=node('div',undefined,'shell-digit-pad');for(const digit of p.availableDigits){const b=button('',()=>{const value=local().text||'';if(value.length<p.answer.length&&(!p.singleUse||!value.includes(digit))){setLocal('text',value+digit);refreshPuzzle();}},'secondary shell-digit');D.data(b,'codeDigit',digit);D.attr(b,'aria-label','Shell '+digit);D.prop(b,'disabled',!!p.singleUse&&text.includes(digit));D.append(b,node('span','🐚','shell-icon'),node('strong',digit));D.append(pad,b);}const submit=node('button','Check answer','primary');D.prop(submit,'type','submit');D.data(submit,'uiAction','check');D.on(form,'submit',event=>{event.preventDefault();check(local().text||'');});D.append(form,pad,button('Undo',()=>{setLocal('text',text.slice(0,-1));refreshPuzzle();}),button('Reset puzzle',()=>{setLocal('text','');refreshPuzzle();}),submit);D.append(box,form);}
function renderCode(p,box){
 if(p.type==='code'&&p.clues){const clues=node('ul',undefined,'clues code-clues');for(const c of p.clues){const li=node('li'),counts=node('span',undefined,'clue-counts');const phrases=p.matchMode==='position-only'?[`${c.exact} ${c.exact===1?'digit':'digits'} in the correct position`]:[`${c.exact} right spot`,`${c.misplaced} right digit, wrong spot`];for(const phrase of phrases)D.append(counts,node('span',phrase,'clue-phrase'));D.attr(li,'aria-label',c.guess+'. '+phrases.join(', '));D.append(li,node('strong',c.guess,'clue-guess'),counts);D.append(clues,li);}D.append(box,clues);}
 answerForm(p,box);
}
return {render:renderCode};
};
})(window);
