(function(root){'use strict';
root.MazeUI={create(api){
const {node,button}=root.PuzzleDOM;
const {$,local,setLocal,arrayValue,check,current,puzzle,isSolved,focusControl,captureActive}=api;
const renderPlay=api.render,say=api.feedback,E=root.AdventureEngine;
let mazeAnimation=null;
function cancelAnimation(){if(mazeAnimation){mazeAnimation.onfinish=null;mazeAnimation.cancel();mazeAnimation=null;}}
function renderOrderedMaze(p,box){
 const moves=Array.isArray(local().orderedMoves)?local().orderedMoves.filter(d=>['up','down','left','right'].includes(d)):[];
 const trail=[[...p.start]];let pos=[...p.start];
 for(const d of moves){const next=E.mazeMove(pos,d,p);if(next[0]!==pos[0]||next[1]!==pos[1]){pos=next;trail.push([...pos]);}}
 const arrows={up:'↑',right:'→',down:'↓',left:'←'};
 const grid=node('div',undefined,'maze ordered-maze'+(p.currents?' canal-maze':''));grid.style.gridTemplateColumns=`repeat(${p.width},minmax(0,1fr))`;
 const curDesc=p.currents?' Currents: '+Object.entries(p.currents).map(([xy,dir])=>{const [cx,cy]=xy.split(',').map(Number);return `column ${cx+1} row ${cy+1} ${dir}`;}).join('; ')+'.':'';
 grid.setAttribute('role','img');grid.setAttribute('aria-label',`${p.boardAria||'Floor map'}. You are at column ${pos[0]+1}, row ${pos[1]+1}.${p.currents&&p.end?` Goal is column ${p.end[0]+1}, row ${p.end[1]+1}.`:''} ${moves.length} steps taken.${curDesc}`);
 for(let y=0;y<p.height;y++)for(let x=0;x<p.width;x++){
  const wall=p.walls.some(w=>w[0]===x&&w[1]===y),here=pos[0]===x&&pos[1]===y,visited=trail.some(t=>t[0]===x&&t[1]===y),isStart=p.start[0]===x&&p.start[1]===y,cur=p.currents?.[x+','+y],isGoal=!p.orderedPath&&p.end&&p.end[0]===x&&p.end[1]===y;
  const cls='maze-cell'+(wall?' wall':'')+(cur?' is-current':'')+(here?' is-here':'')+(isGoal?' is-goal':'')+(!wall&&visited?' is-trail':'');
  const cell=node('span',undefined,cls);
  if(wall)cell.textContent='×';
  else if(here&&cur){cell.append(node('span',p.actor||'🪥','maze-actor'),node('span',arrows[cur],'maze-current-badge'));cell.dataset.current=cur;}
  else if(here)cell.textContent=p.actor||'🕵️';
  else if(isGoal)cell.textContent=p.goalIcon||'🐉';
  else if(cur){const ar=node('span',arrows[cur],'maze-current-arrow');ar.setAttribute('aria-hidden','true');cell.append(ar);cell.dataset.current=cur;}
  else cell.textContent=isStart?'🚩':visited?'•':'·';
  grid.append(cell);
 }
 box.append(grid);
 const controls=node('div',undefined,'directions');
 for(const [d,label,col,row]of [['up','Up',2,1],['left','Left',1,2],['down','Down',2,2],['right','Right',3,2]]){
  const b=button(label,()=>{const forced=p.currents?.[pos[0]+','+pos[1]];if(forced&&forced!==d){say('The canal current only flows '+forced+' from this tile. Follow the arrow or tap Undo.');return;}const next=E.mazeMove(pos,d,p);if(next[0]===pos[0]&&next[1]===pos[1]){say(p.blockedMessage||'The hallway wall blocks that move.');return;}setLocal('orderedMoves',[...moves,d]);renderPlay();focusControl(label);});
  b.style.gridColumn=String(col);b.style.gridRow=String(row);controls.append(b);
 }
 const undo=button('Undo',()=>{setLocal('orderedMoves',moves.slice(0,-1));renderPlay();});undo.disabled=!moves.length;
 const reset=button('Reset puzzle',()=>{setLocal('orderedMoves',[]);renderPlay();});reset.disabled=!moves.length;
 box.append(controls,node('p',`Steps taken: ${moves.length}`,'card-answer'),undo,reset,button('Check our destination',()=>check({position:pos,moves}),'primary'));
}
function renderCountRoute(p,box){
 const start=p.start[1]*p.width+p.start[0],end=p.end[1]*p.width+p.end[0],stored=local().routePath;
 const legal=path=>Array.isArray(path)&&path[0]===start&&new Set(path).size===path.length&&path.every((n,i)=>Number.isInteger(n)&&n>=0&&n<p.width*p.height&&(!i||Math.abs(n%p.width-path[i-1]%p.width)+Math.abs(Math.floor(n/p.width)-Math.floor(path[i-1]/p.width))===1))&&!path.slice(0,-1).includes(end);
 const path=legal(stored)?stored:[start],pos=path.at(-1),board=node('div',undefined,'count-route-board');board.style.setProperty('--route-cols',String(p.width));board.setAttribute('role','group');board.setAttribute('aria-label','Visited-room clues. Rows from top to bottom: '+p.rowCounts.join(', ')+'. Columns from left to right: '+p.columnCounts.join(', ')+'. Diamond: row '+(p.start[1]+1)+', column '+(p.start[0]+1)+'. Door: row '+(p.end[1]+1)+', column '+(p.end[0]+1)+'.');
 board.append(node('span','', 'route-corner'));for(const n of p.columnCounts)board.append(node('strong',String(n),'route-count'));
 for(let y=0;y<p.height;y++){board.append(node('strong',String(p.rowCounts[y]),'route-count'));for(let x=0;x<p.width;x++){const i=y*p.width+x,cell=node('span',i===pos?'🐾':i===start?'💎':i===end?'🚪':'','route-room'+(path.includes(i)?' is-visited':''));cell.setAttribute('aria-label',`Room row ${y+1}, column ${x+1}${path.includes(i)?', visited':''}${i===pos?', current position':''}`);if(path.includes(i)){const j=path.indexOf(i);for(const next of [path[j-1],path[j+1]].filter(n=>n!==undefined)){const dx=next%p.width-x,dy=Math.floor(next/p.width)-y;cell.classList.add(dx===1?'to-right':dx===-1?'to-left':dy===1?'to-down':'to-up');}}board.append(cell);}}
 const controls=node('div',undefined,'directions');for(const [d,label,dx,dy,col,row]of [['up','Up',0,-1,2,1],['left','Left',-1,0,1,2],['down','Down',0,1,2,2],['right','Right',1,0,3,2]]){const b=button(label,()=>{if(pos===end)return;const x=pos%p.width+dx,y=Math.floor(pos/p.width)+dy,n=y*p.width+x;if(x<0||y<0||x>=p.width||y>=p.height||path.includes(n)){say('Choose an unvisited neighboring room.');return;}setLocal('routePath',[...path,n]);renderPlay();});b.style.gridColumn=String(col);b.style.gridRow=String(row);controls.append(b);}
 const undo=button('Undo',()=>{setLocal('routePath',path.slice(0,-1));renderPlay();});undo.disabled=path.length===1;
 box.append(board,controls,undo,button('Reset puzzle',()=>{if(path.length>1)setLocal('routePath',[start]);renderPlay();}),button('Check answer',()=>check(path),'primary'));
}
function slidingInit(p){return {position:[...p.start]};}
function slidingState(p){const st=local().sliding;return E.slideStateValid(p,st)?st:slidingInit(p);}
// Distinguish the sliding character's current square from the otherwise uniform board.
function renderSlidingMaze(p,box){cancelAnimation();const state=slidingState(p),history=Array.isArray(local().mazeUndo)?local().mazeUndo.filter(s=>E.slideStateValid(p,s)).slice(-100):[],actorName=p.actorName||'Captain Buttons',grid=node('div',undefined,'maze sliding-maze');grid.style.gridTemplateColumns=`repeat(${p.width},minmax(0,1fr))`;grid.setAttribute('role','img');grid.setAttribute('aria-label',`${p.boardAria||'Slippery island'}. ${actorName} at column ${state.position[0]+1}, row ${state.position[1]+1}. Goal at column ${p.end[0]+1}, row ${p.end[1]+1}. Rocks stop sliding.`);for(let y=0;y<p.height;y++)for(let x=0;x<p.width;x++){const wall=p.walls.some(w=>w[0]===x&&w[1]===y),cell=node('span',wall?'🪨':x===p.end[0]&&y===p.end[1]?p.goalIcon||'🚪':'·','maze-cell'+(wall?' wall':''));cell.dataset.mazeCell=String(y*p.width+x);if(x===state.position[0]&&y===state.position[1]){cell.classList.add('is-current');cell.textContent='';cell.append(node('span',p.actor||'🦦','sliding-captain'));}grid.append(cell);}box.append(grid);const controls=node('div',undefined,'directions');for(const [d,label,col,row]of [['up','Up',2,1],['left','Left',1,2],['down','Down',2,2],['right','Right',3,2]]){const b=button(label,()=>moveSlidingMaze(d));b.dataset.slideDirection=d;b.style.gridColumn=String(col);b.style.gridRow=String(row);controls.append(b);}box.append(controls);const possible=['up','right','down','left'].some(d=>E.slideMove(state,d,p)!==state),atEnd=state.position[0]===p.end[0]&&state.position[1]===p.end[1];if(!possible&&!atEnd)box.append(node('p',`${actorName} is stuck. Use Undo to try another turn.`,'maze-stuck'));const undo=button('Undo',()=>{if(!history.length)return;local().sliding=history.at(-1);local().mazeUndo=history.slice(0,-1);if(!isSolved())say('');renderPlay();focusControl('Undo');});undo.disabled=!history.length;box.append(undo,button('Reset puzzle',()=>{const before=slidingState(p),init=slidingInit(p);local().sliding=init;local().mazeUndo=[];if(!isSolved()&&JSON.stringify(before)!==JSON.stringify(init))say('');renderPlay();}),button('Check answer',()=>{const cur=slidingState(p);check(cur);},'primary'));}
function moveSlidingMaze(d){if(isSolved()||mazeAnimation?.playState==='running')return;const p=puzzle(),old=slidingState(p),next=E.slideMove(old,d,p);if(next===old){say('A rock or the edge blocks that direction. Try another direction.');return;}const history=Array.isArray(local().mazeUndo)?local().mazeUndo.filter(s=>E.slideStateValid(p,s)):[];local().mazeUndo=[...history,structuredClone(old)].slice(-100);local().sliding=next;if(!isSolved())say('');renderPlay();focusControl(d[0].toUpperCase()+d.slice(1));const cells=$('puzzleControls').querySelectorAll('[data-maze-cell]'),from=cells[old.position[1]*p.width+old.position[0]].getBoundingClientRect(),to=cells[next.position[1]*p.width+next.position[0]].getBoundingClientRect(),actor=$('puzzleControls').querySelector('.sliding-captain');if(actor.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const stillActive=captureActive(),anim=actor.animate([{transform:`translate(${from.x-to.x}px,${from.y-to.y}px)`},{transform:'translate(0,0)'}],{duration:Math.min(500,160+(Math.abs(old.position[0]-next.position[0])+Math.abs(old.position[1]-next.position[1]))*55),easing:'linear'});mazeAnimation=anim;for(const b of $('puzzleControls').querySelectorAll('[data-slide-direction]'))b.disabled=true;anim.onfinish=()=>{if(mazeAnimation!==anim)return;mazeAnimation=null;if(!stillActive())return;for(const b of $('puzzleControls').querySelectorAll('[data-slide-direction]'))b.disabled=false;};}}
function moveMaze(d){if($('playScreen').hidden||!current()||puzzle().type!=='maze'||isSolved())return;const p=puzzle();if(p.movement==='slide'){moveSlidingMaze(d);return;}if(p.orderedPath||p.currents){const moves=Array.isArray(local().orderedMoves)?local().orderedMoves:[];let pos=[...p.start];for(const m of moves)pos=E.mazeMove(pos,m,p);const forced=p.currents?.[pos[0]+','+pos[1]];if(forced&&forced!==d){say('The canal current only flows '+forced+' from this tile. Follow the arrow or tap Undo.');return;}const next=E.mazeMove(pos,d,p);if(next[0]===pos[0]&&next[1]===pos[1]){say(p.blockedMessage||'The hallway wall blocks that move.');return;}setLocal('orderedMoves',[...moves,d]);renderPlay();focusControl(d[0].toUpperCase()+d.slice(1));return;}const v=arrayValue('position',p.start),next=E.mazeMove(v,d,p);if(next[0]===v[0]&&next[1]===v[1]){say('A wall or the edge blocks that move. Try another direction.');return;}setLocal('position',next);renderPlay();focusControl(d[0].toUpperCase()+d.slice(1));}
function render(p,box){
 if(p.movement==='count-route')return renderCountRoute(p,box);
 if(p.orderedPath||p.currents)return renderOrderedMaze(p,box);
 if(p.movement==='slide')return renderSlidingMaze(p,box);
{let v=arrayValue('position',p.start);if(v[0]<0||v[1]<0||v[0]>=p.width||v[1]>=p.height||p.walls.some(w=>w[0]===v[0]&&w[1]===v[1]))v=[...p.start];const grid=node('div',undefined,'maze');grid.setAttribute('role','img');grid.setAttribute('aria-label',`Maze. You are at column ${v[0]+1}, row ${v[1]+1}. Goal is column ${p.end[0]+1}, row ${p.end[1]+1}. Walls: ${p.walls.map(w=>'column '+(w[0]+1)+' row '+(w[1]+1)).join('; ')}.`);for(let y=0;y<p.height;y++)for(let x=0;x<p.width;x++){const wall=p.walls.some(w=>w[0]===x&&w[1]===y);grid.append(node('span',wall?'×':v[0]===x&&v[1]===y?'🐾':p.end[0]===x&&p.end[1]===y?(p.goalIcon||'💎'):'·','maze-cell'+(wall?' wall':'')));}box.append(grid);const controls=node('div',undefined,'directions');for(const [d,label,col,row]of [['up','Up',2,1],['left','Left',1,2],['down','Down',2,2],['right','Right',3,2]]){const b=button(label,()=>moveMaze(d));b.style.gridColumn=String(col);b.style.gridRow=String(row);controls.append(b);}box.append(controls,button('Check our destination',()=>check(v),'primary'));}
}
return {render,move:moveMaze,cancel:cancelAnimation};
}};
})(window);
