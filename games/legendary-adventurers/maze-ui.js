(function(root){'use strict';
const D=root.PuzzleDOM;
root.MazeUI={create(api){
const {node,button}=root.PuzzleDOM;
const {$,local,setLocal,arrayValue,save,check,current,puzzle,isSolved,captureActive}=api;
const refreshPuzzle=api.refresh,say=api.feedback,E=root.AdventureEngine;
let mazeAnimation=null;
function renderOrderedMaze(p,box){
 const moves=Array.isArray(local().orderedMoves)?local().orderedMoves.filter(d=>['up','down','left','right'].includes(d)):[];
 const trail=[[...p.start]];let pos=[...p.start];
 for(const d of moves){const next=E.mazeMove(pos,d,p);if(next[0]!==pos[0]||next[1]!==pos[1]){pos=next;trail.push([...pos]);}}
 const arrows={up:'↑',right:'→',down:'↓',left:'←'};
 const grid=node('div',undefined,'maze ordered-maze'+(p.currents?' canal-maze':''));D.style(grid,'gridTemplateColumns',`repeat(${p.width},minmax(0,1fr))`);
 const curDesc=p.currents?' Currents: '+Object.entries(p.currents).map(([xy,dir])=>{const [cx,cy]=xy.split(',').map(Number);return `column ${cx+1} row ${cy+1} ${dir}`;}).join('; ')+'.':'';
 D.attr(grid,'role','img');D.attr(grid,'aria-label',`${p.boardAria||'Floor map'}. You are at column ${pos[0]+1}, row ${pos[1]+1}.${p.currents&&p.end?` Goal is column ${p.end[0]+1}, row ${p.end[1]+1}.`:''} ${moves.length} steps taken.${curDesc}`);
 for(let y=0;y<p.height;y++)for(let x=0;x<p.width;x++){
  const wall=p.walls.some(w=>w[0]===x&&w[1]===y),here=pos[0]===x&&pos[1]===y,visited=trail.some(t=>t[0]===x&&t[1]===y),isStart=p.start[0]===x&&p.start[1]===y,cur=p.currents?.[x+','+y],isGoal=!p.orderedPath&&p.end&&p.end[0]===x&&p.end[1]===y;
  const cls='maze-cell'+(wall?' wall':'')+(cur?' is-current':'')+(here?' is-here':'')+(isGoal?' is-goal':'')+(!wall&&visited?' is-trail':'');
  const cell=node('span',undefined,cls);
  if(wall)D.text(cell,'×');
  else if(here&&cur){D.append(cell,node('span',p.actor||'🪥','maze-actor'),node('span',arrows[cur],'maze-current-badge'));D.data(cell,'current',cur);}
  else if(here)D.text(cell,p.actor||'🕵️');
  else if(isGoal)D.text(cell,p.goalIcon||'🐉');
  else if(cur){const ar=node('span',arrows[cur],'maze-current-arrow');D.attr(ar,'aria-hidden','true');D.append(cell,ar);D.data(cell,'current',cur);}
  else D.text(cell,isStart?'🚩':visited?'•':'·');
  D.append(grid,cell);
 }
 D.append(box,grid);
 const controls=node('div',undefined,'directions');
 for(const [d,label,col,row]of [['up','Up',2,1],['left','Left',1,2],['down','Down',2,2],['right','Right',3,2]]){
  const b=button(label,()=>{const forced=p.currents?.[pos[0]+','+pos[1]];if(forced&&forced!==d){say('The canal current only flows '+forced+' from this tile. Follow the arrow or tap Undo.');return;}const next=E.mazeMove(pos,d,p);if(next[0]===pos[0]&&next[1]===pos[1]){say(p.blockedMessage||'The hallway wall blocks that move.');return;}setLocal('orderedMoves',[...moves,d]);refreshPuzzle();});
  D.style(b,'gridColumn',String(col));D.style(b,'gridRow',String(row));D.append(controls,b);
 }
 const undo=button('Undo',()=>{setLocal('orderedMoves',moves.slice(0,-1));refreshPuzzle();});D.prop(undo,'disabled',!moves.length);
 const reset=button('Reset puzzle',()=>{setLocal('orderedMoves',[]);refreshPuzzle();});D.prop(reset,'disabled',!moves.length);
 D.append(box,controls,node('p',`Steps taken: ${moves.length}`,'card-answer'),undo,reset,button('Check our destination',()=>check({position:pos,moves}),'primary'));
}
function renderCountRoute(p,box){
 const start=p.start[1]*p.width+p.start[0],end=p.end[1]*p.width+p.end[0],stored=local().routePath;
 const legal=path=>Array.isArray(path)&&path[0]===start&&new Set(path).size===path.length&&path.every((n,i)=>Number.isInteger(n)&&n>=0&&n<p.width*p.height&&(!i||Math.abs(n%p.width-path[i-1]%p.width)+Math.abs(Math.floor(n/p.width)-Math.floor(path[i-1]/p.width))===1))&&!path.slice(0,-1).includes(end);
 const path=legal(stored)?stored:[start],pos=path.at(-1),board=node('div',undefined,'count-route-board');D.style(board,'--route-cols',String(p.width));D.attr(board,'role','group');D.attr(board,'aria-label','Visited-room clues. Rows from top to bottom: '+p.rowCounts.join(', ')+'. Columns from left to right: '+p.columnCounts.join(', ')+'. Diamond: row '+(p.start[1]+1)+', column '+(p.start[0]+1)+'. Door: row '+(p.end[1]+1)+', column '+(p.end[0]+1)+'.');
 D.append(board,node('span','', 'route-corner'));for(const n of p.columnCounts)D.append(board,node('strong',String(n),'route-count'));
 for(let y=0;y<p.height;y++){D.append(board,node('strong',String(p.rowCounts[y]),'route-count'));for(let x=0;x<p.width;x++){const i=y*p.width+x,cell=node('span',i===pos?'🐾':i===start?'💎':i===end?'🚪':'','route-room'+(path.includes(i)?' is-visited':''));D.attr(cell,'aria-label',`Room row ${y+1}, column ${x+1}${path.includes(i)?', visited':''}${i===pos?', current position':''}`);if(path.includes(i)){const j=path.indexOf(i);for(const next of [path[j-1],path[j+1]].filter(n=>n!==undefined)){const dx=next%p.width-x,dy=Math.floor(next/p.width)-y;D.addClass(cell,dx===1?'to-right':dx===-1?'to-left':dy===1?'to-down':'to-up');}}D.append(board,cell);}}
 const controls=node('div',undefined,'directions');for(const [d,label,dx,dy,col,row]of [['up','Up',0,-1,2,1],['left','Left',-1,0,1,2],['down','Down',0,1,2,2],['right','Right',1,0,3,2]]){const b=button(label,()=>{if(pos===end)return;const x=pos%p.width+dx,y=Math.floor(pos/p.width)+dy,n=y*p.width+x;if(x<0||y<0||x>=p.width||y>=p.height||path.includes(n)){say('Choose an unvisited neighboring room.');return;}setLocal('routePath',[...path,n]);refreshPuzzle();});D.style(b,'gridColumn',String(col));D.style(b,'gridRow',String(row));D.append(controls,b);}
 const undo=button('Undo',()=>{setLocal('routePath',path.slice(0,-1));refreshPuzzle();});D.prop(undo,'disabled',path.length===1);
 D.append(box,board,controls,undo,button('Reset puzzle',()=>{setLocal('routePath',[start]);refreshPuzzle();}),button('Check answer',()=>check(path),'primary'));
}
function slidingState(p){return E.slideStateValid(p,local().sliding)?local().sliding:{position:[...p.start]};}
function renderSlidingMaze(p,box){const state=slidingState(p),history=Array.isArray(local().mazeUndo)?local().mazeUndo.filter(s=>E.slideStateValid(p,s)).slice(-100):[],grid=node('div',undefined,'maze sliding-maze');D.style(grid,'gridTemplateColumns',`repeat(${p.width},minmax(0,1fr))`);D.attr(grid,'role','img');D.attr(grid,'aria-label',`Slippery island. Captain at column ${state.position[0]+1}, row ${state.position[1]+1}. Treasure door at column ${p.end[0]+1}, row ${p.end[1]+1}. Rocks stop sliding.`);for(let y=0;y<p.height;y++)for(let x=0;x<p.width;x++){const wall=p.walls.some(w=>w[0]===x&&w[1]===y),cell=node('span',wall?'🪨':x===p.end[0]&&y===p.end[1]?p.goalIcon||'🚪':'·','maze-cell'+(wall?' wall':''));D.data(cell,'mazeCell',String(y*p.width+x));if(x===state.position[0]&&y===state.position[1]){D.text(cell,'');D.append(cell,node('span',p.actor||'🦦','sliding-captain'));}D.append(grid,cell);}D.append(box,grid);const controls=node('div',undefined,'directions');for(const [d,label,col,row]of [['up','Up',2,1],['left','Left',1,2],['down','Down',2,2],['right','Right',3,2]]){const b=button(label,()=>moveSlidingMaze(d));D.data(b,'slideDirection',d);D.style(b,'gridColumn',String(col));D.style(b,'gridRow',String(row));D.append(controls,b);}D.append(box,controls);const possible=['up','right','down','left'].some(d=>E.slideMove(state,d,p)!==state);if(!possible&&!E.slideFinished(p,state))D.append(box,node('p','Captain Buttons is stuck. Use Undo to try another turn.','maze-stuck'));const undo=button('Undo',()=>{if(!history.length)return;cancelMotion();local().sliding=history.at(-1);local().mazeUndo=history.slice(0,-1);save();refreshPuzzle();});D.prop(undo,'disabled',!history.length);D.append(box,undo,button('Reset puzzle',()=>{cancelMotion();local().sliding={position:[...p.start]};local().mazeUndo=[];save();refreshPuzzle();}),button('Check answer',()=>check(slidingState(p)),'primary'));}
function moveSlidingMaze(d){if(isSolved()||mazeAnimation?.playState==='running')return;const p=puzzle(),old=slidingState(p),next=E.slideMove(old,d,p);if(next===old){say('A rock or the edge blocks that direction. Try another direction.');return;}const history=Array.isArray(local().mazeUndo)?local().mazeUndo.filter(s=>E.slideStateValid(p,s)):[];local().mazeUndo=[...history,structuredClone(old)].slice(-100);local().sliding=next;save();refreshPuzzle();const cells=$('puzzleControls').querySelectorAll('[data-maze-cell]'),from=cells[old.position[1]*p.width+old.position[0]].getBoundingClientRect(),to=cells[next.position[1]*p.width+next.position[0]].getBoundingClientRect(),actor=$('puzzleControls').querySelector('.sliding-captain');if(actor.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const stillActive=captureActive();mazeAnimation=actor.animate([{transform:`translate(${from.x-to.x}px,${from.y-to.y}px)`},{transform:'translate(0,0)'}],{duration:Math.min(500,160+(Math.abs(old.position[0]-next.position[0])+Math.abs(old.position[1]-next.position[1]))*55),easing:'linear'});for(const b of $('puzzleControls').querySelectorAll('[data-slide-direction]'))D.prop(b,'disabled',true);mazeAnimation.onfinish=mazeAnimation.oncancel=()=>{if(!stillActive())return;mazeAnimation=null;for(const b of $('puzzleControls').querySelectorAll('[data-slide-direction]'))D.prop(b,'disabled',false);};}}
function moveMaze(d){if($('playScreen').hidden||!current()||puzzle().type!=='maze'||isSolved())return;const p=puzzle();if(p.movement==='slide'){moveSlidingMaze(d);return;}if(p.orderedPath||p.currents){const moves=Array.isArray(local().orderedMoves)?local().orderedMoves:[];let pos=[...p.start];for(const m of moves)pos=E.mazeMove(pos,m,p);const forced=p.currents?.[pos[0]+','+pos[1]];if(forced&&forced!==d){say('The canal current only flows '+forced+' from this tile. Follow the arrow or tap Undo.');return;}const next=E.mazeMove(pos,d,p);if(next[0]===pos[0]&&next[1]===pos[1]){say(p.blockedMessage||'The hallway wall blocks that move.');return;}setLocal('orderedMoves',[...moves,d]);refreshPuzzle();return;}const v=arrayValue('position',p.start),next=E.mazeMove(v,d,p);if(next[0]===v[0]&&next[1]===v[1]){say('A wall or the edge blocks that move. Try another direction.');return;}setLocal('position',next);refreshPuzzle();}
function render(p,box){
 if(p.movement==='count-route')return renderCountRoute(p,box);
 if(p.orderedPath||p.currents)return renderOrderedMaze(p,box);
 if(p.movement==='slide')return renderSlidingMaze(p,box);
{let v=arrayValue('position',p.start);if(v[0]<0||v[1]<0||v[0]>=p.width||v[1]>=p.height||p.walls.some(w=>w[0]===v[0]&&w[1]===v[1]))v=[...p.start];const grid=node('div',undefined,'maze');D.attr(grid,'role','img');D.attr(grid,'aria-label',`Maze. You are at column ${v[0]+1}, row ${v[1]+1}. Goal is column ${p.end[0]+1}, row ${p.end[1]+1}. Walls: ${p.walls.map(w=>'column '+(w[0]+1)+' row '+(w[1]+1)).join('; ')}.`);for(let y=0;y<p.height;y++)for(let x=0;x<p.width;x++){const wall=p.walls.some(w=>w[0]===x&&w[1]===y);D.append(grid,node('span',wall?'×':v[0]===x&&v[1]===y?'🐾':p.end[0]===x&&p.end[1]===y?(p.goalIcon||'💎'):'·','maze-cell'+(wall?' wall':'')));}D.append(box,grid);const controls=node('div',undefined,'directions');for(const [d,label,col,row]of [['up','Up',2,1],['left','Left',1,2],['down','Down',2,2],['right','Right',3,2]]){const b=button(label,()=>moveMaze(d));D.style(b,'gridColumn',String(col));D.style(b,'gridRow',String(row));D.append(controls,b);}D.append(box,controls,button('Check our destination',()=>check(v),'primary'));}
}
function cancelMotion(){if(mazeAnimation){const old=mazeAnimation;mazeAnimation=null;old.cancel();}}
return {render,move:moveMaze,cancel:cancelMotion};
}};
})(window);
