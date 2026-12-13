(function(root){'use strict';
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function render(p,box,api){const local=api.local(),button=root.PuzzleControls.button,empty=()=>p.items.map(()=>''),reset=()=>{local.memoryCells=empty();local.memoryHistory=[];delete local.memoryTool;};if(local.recallVersion!==p.recallVersion){local.recallVersion=p.recallVersion;local.hidden=false;reset();}const cells=Array.isArray(local.memoryCells)&&local.memoryCells.length===p.items.length&&local.memoryCells.every(x=>x===''||p.options.includes(x))?local.memoryCells:empty(),history=Array.isArray(local.memoryHistory)?local.memoryHistory:[],refresh=(clear=false)=>{if(clear&&!api.solved)api.feedback('');api.render();};
const board=el('div',undefined,'memory-page-grid');board.style.setProperty('--memory-cols',String(p.items.length===8?4:3));board.setAttribute('role','group');board.setAttribute('aria-label','Dream pages, left to right across each row');p.items.forEach((value,i)=>{const content=local.hidden?cells[i]||'?':value,card=local.hidden?button('',()=>{if(!p.options.includes(local.memoryTool)){if(cells[i]){local.memoryTool=cells[i];refresh(false);}return;}const next=cells.map((x,j)=>j===i?local.memoryTool:x===local.memoryTool?'':x);if(JSON.stringify(next)===JSON.stringify(cells))return;local.memoryHistory=[...history,[...cells]].slice(-50);local.memoryCells=next;refresh(true);},'secondary dream-page'):el('div',undefined,'dream-page');card.append(el('span','Page '+(i+1),'dream-page-label'),el('strong',content,'memory-page-number'));card.dataset.memoryPage=String(i);if(local.hidden)card.setAttribute('aria-pressed',String(!!cells[i]&&local.memoryTool===cells[i]));card.setAttribute('aria-label','Page '+(i+1)+': '+content);board.append(card);});box.append(board);
if(!local.hidden){box.append(button('Hide and recall',()=>{local.hidden=true;refresh(false);}));return;}
box.append(button('Show numbers again',()=>{reset();local.hidden=false;refresh(false);}));const pad=root.PuzzleControls.choices([...p.options].sort((a,b)=>Number(a)-Number(b)),{textual:false,select:value=>{local.memoryTool=value;refresh(false);},selected:value=>local.memoryTool===value,decorate:(b,value)=>{b.dataset.pageNumber=value;b.classList.add('memory-number-card');}});pad.className='memory-number-cards';box.append(el('p','Choose a number, then tap its original page.','activity-instruction'),pad);const undo=button('Undo',()=>{if(history.length){const prev=history.at(-1),changed=JSON.stringify(prev)!==JSON.stringify(cells);local.memoryCells=prev;local.memoryHistory=history.slice(0,-1);refresh(changed);}});undo.disabled=!history.length;box.append(undo,button('Reset puzzle',()=>{const changed=cells.some(Boolean);reset();refresh(changed);}),button('Check answer',()=>api.check(cells.join(' ')),'primary'));
}
function createTurnRecall(api){
const {node,button}=root.PuzzleDOM;
const {$,local,setLocal,check,puzzle,isSolved,key,schedule}=api;
const renderPlay=api.render;
function renderNumberMemory(p,box){
 const S=window.SoloChallenges,round=S.memoryRound(p,local().memoryNumbers),display=node('div',undefined,'number-memory-display');display.id='memoryLatest';display.setAttribute('role','status');display.setAttribute('aria-live','polite');display.append(node('p',round.last===undefined?'You start.':(round.numbers.length%2?'You chose':'Bella chose'),'memory-speaker'),node('strong',round.last===undefined?'?':String(round.last),'memory-number'));
 const status=round.failed?'You lost this attempt — that number was already used.':round.won?'You and Bella remembered every number!':round.turn==='bella'?"Bella’s turn…":'Your turn. Choose a number.';
 box.append(display,node('p',status,'memory-status'));
 const pad=node('div',undefined,'number-memory-pad');for(let n=1;n<=p.max;n++){const b=button(String(n),()=>{const now=S.memoryRound(p,local().memoryNumbers);if(now.failed||now.won||now.turn!=='you')return;setLocal('memoryNumbers',[...now.numbers,n]);if(S.memoryRound(p,local().memoryNumbers).won)check(local().memoryNumbers);else renderPlay();},'secondary');b.setAttribute('data-memory-number',String(n));b.disabled=round.failed||round.won||round.turn==='bella';pad.append(b);}box.append(pad);
 if(round.failed)box.append(button('Try again',()=>{setLocal('memoryNumbers',[]);renderPlay();},'primary'));
 if(round.turn==='bella'&&!round.failed&&!round.won&&!isSolved()){
  const turnKey=key(),length=round.numbers.length;
  schedule(()=>{if($('playScreen').hidden||key()!==turnKey||puzzle().type!=='number-memory'||local().memoryNumbers?.length!==length)return;const n=S.bellaNumber(p,local().memoryNumbers);if(n===null)return;setLocal('memoryNumbers',[...local().memoryNumbers,n]);if(S.memoryRound(p,local().memoryNumbers).won)check(local().memoryNumbers);else renderPlay();},1400);
 }
}
return {render:renderNumberMemory};
}
root.PositionMemoryUI={createTurnRecall,render};})(window);
