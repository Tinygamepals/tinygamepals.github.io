(function(root){'use strict';
const D=root.PuzzleDOM;
function el(tag,text,cls){const n=D.element(tag);if(text!==undefined)D.text(n,text);if(cls)D.prop(n,'className',cls);return n;}
function render(p,box,api){const local=api.local(),button=root.PuzzleControls.button,empty=()=>p.items.map(()=>''),reset=()=>{local.memoryCells=empty();local.memoryHistory=[];delete local.memoryTool;};if(local.recallVersion!==p.recallVersion){local.recallVersion=p.recallVersion;D.prop(local,'hidden',false);reset();}const cells=Array.isArray(local.memoryCells)&&local.memoryCells.length===p.items.length&&local.memoryCells.every(x=>x===''||p.options.includes(x))?local.memoryCells:empty(),history=Array.isArray(local.memoryHistory)?local.memoryHistory:[],refresh=(options={})=>{api.save();api.refresh(options);};
const board=el('div',undefined,'memory-page-grid');D.style(board,'--memory-cols',String(p.items.length===8?4:3));D.attr(board,'role','group');D.attr(board,'aria-label','Dream pages, left to right across each row');p.items.forEach((value,i)=>{const content=local.hidden?cells[i]||'?':value,card=local.hidden?button('',()=>{if(!p.options.includes(local.memoryTool))return;local.memoryHistory=[...history,[...cells]].slice(-50);local.memoryCells=cells.map((x,j)=>j===i?local.memoryTool:x===local.memoryTool?'':x);refresh();},'secondary dream-page'):el('div',undefined,'dream-page');D.append(card,el('span','Page '+(i+1),'dream-page-label'),el('strong',content,'memory-page-number'));D.data(card,'memoryPage',String(i));D.attr(card,'aria-label','Page '+(i+1)+': '+content);D.append(board,card);});D.append(box,board);
if(!local.hidden){D.append(box,button('Hide and recall',()=>{D.prop(local,'hidden',true);refresh();}));return;}
D.append(box,button('Show numbers again',()=>{reset();D.prop(local,'hidden',false);refresh();}));const pad=root.PuzzleControls.choices([...p.options].sort((a,b)=>Number(a)-Number(b)),{textual:false,select:value=>{local.memoryTool=value;refresh();},selected:value=>local.memoryTool===value,decorate:(b,value)=>{D.data(b,'pageNumber',value);D.addClass(b,'memory-number-card');}});D.prop(pad,'className','memory-number-cards');D.append(box,el('p','Choose a number, then tap its original page.','activity-instruction'),pad);const undo=button('Undo',()=>{if(history.length){local.memoryCells=history.at(-1);local.memoryHistory=history.slice(0,-1);refresh();}});D.prop(undo,'disabled',!history.length);D.append(box,undo,button('Reset puzzle',()=>{reset();refresh();}),button('Check answer',()=>api.check(cells.join(' ')),'primary'));
}
function createTurnRecall(api){
const {node,button}=root.PuzzleDOM;
const {$,local,setLocal,check,puzzle,isSolved,key,schedule,cancelScheduled}=api;
const refreshPuzzle=api.refresh;
function renderNumberMemory(p,box){
 const S=window.SoloChallenges,round=S.memoryRound(p,local().memoryNumbers),display=node('div',undefined,'number-memory-display');D.prop(display,'id','memoryLatest');D.attr(display,'role','status');D.attr(display,'aria-live','polite');D.append(display,node('p',round.last===undefined?'You start.':(round.numbers.length%2?'You chose':'Bella chose'),'memory-speaker'),node('strong',round.last===undefined?'?':String(round.last),'memory-number'));
 const status=round.failed?'You lost this attempt — that number was already used.':round.won?'You and Bella remembered every number!':round.turn==='bella'?"Bella’s turn…":'Your turn. Choose a number.';
 D.append(box,display,node('p',status,'memory-status'));
 const pad=node('div',undefined,'number-memory-pad');for(let n=1;n<=p.max;n++){const b=button(String(n),()=>{const now=S.memoryRound(p,local().memoryNumbers);if(now.failed||now.won||now.turn!=='you')return;setLocal('memoryNumbers',[...now.numbers,n]);if(S.memoryRound(p,local().memoryNumbers).won)check(local().memoryNumbers);else refreshPuzzle();},'secondary');D.attr(b,'data-memory-number',String(n));D.prop(b,'disabled',round.failed||round.won||round.turn==='bella');D.append(pad,b);}D.append(box,pad);
 if(round.failed)D.append(box,button('Try again',()=>{cancelScheduled('bella');setLocal('memoryNumbers',[]);refreshPuzzle();},'primary'));
 if(round.turn==='bella'&&!round.failed&&!round.won&&!isSolved()){
  const turnKey=key(),length=round.numbers.length;
  schedule(()=>{if($('playScreen').hidden||key()!==turnKey||puzzle().type!=='number-memory'||local().memoryNumbers?.length!==length)return;const n=S.bellaNumber(p,local().memoryNumbers);if(n===null)return;setLocal('memoryNumbers',[...local().memoryNumbers,n]);if(S.memoryRound(p,local().memoryNumbers).won)check(local().memoryNumbers);else refreshPuzzle();},1400,{owner:'scene',key:'bella',replace:false});
 }
}
return {render:renderNumberMemory};
}
root.PositionMemoryUI={createTurnRecall,render};})(window);
