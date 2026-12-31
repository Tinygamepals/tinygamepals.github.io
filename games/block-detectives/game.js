(function(){
'use strict';
const E=window.BlockEngine,R=window.BlockRenderer,$=id=>document.getElementById(id);
let state,selected=null,countdown;
const title=s=>s[0].toUpperCase()+s.slice(1);
const isBuildMode=()=>Boolean(state&&(state.mode==='m2'||state.mode==='m3'));
const isLocked=pos=>Boolean(pos&&state.locks[pos.y][pos.x]!==null);
const hasEdits=()=>state.answer.some((row,y)=>row.some((h,x)=>h!==state.initial[y][x]));
const modeLabels={m1:'Find the View',m2:'Finish the Tower',m3:'Build a Tower'};

function pulseClass(el,name){
 el.classList.remove(name);
 void el.offsetWidth;
 el.classList.add(name);
}
const missionLabel=(mode,size)=>modeLabels[mode]+' · '+size+'×'+size;
const bestKey=(mode,size)=>'block-detectives-best-v1-'+mode+'-'+size;
const sessionBests=new Map();
function readBest(key){
 const current=sessionBests.get(key)||0;
 try{
  const saved=Number(localStorage.getItem(key));
  if(Number.isSafeInteger(saved)&&saved>current)return saved;
 }catch{} // Storage may be blocked. Keep playing with in-memory records.
 return current;
}
function updateBest(){
 // Find the View puzzles have no explicit mode in the engine.
 const key=bestKey(state.mode||'m1',state.size);
 if(state.score<=readBest(key))return false;
 sessionBests.set(key,state.score);
 try{localStorage.setItem(key,String(state.score));}catch{}
 return true;
}
function syncSetup(){
 const fields=$('settings').elements;
 const mode=fields.mode.value,size=fields.size.value;
 const best=readBest(bestKey(mode,size));
 $('bestScore').textContent=best?'★ '+best:'No record yet';
 $('bestMission').textContent=missionLabel(mode,size);
 $('views').hidden=mode==='m3';
 $('m1Views').hidden=mode!=='m1';
 $('m2Views').hidden=mode!=='m2';
}
let camera=0,turnFrame;
function drawModel(){
 if(!state)return;
 const build=isBuildMode();
 R.draw($('model'),build?state.answer:state.building,camera,build?{selected,locks:state.mode==='m2'?state.locks:null}:null);
}
function renderReferences(){
 const container=$('references');
 container.style.setProperty('--ref-cols',state.viewNames.length);
 container.replaceChildren();
 for(const view of state.viewNames){
  const card=document.createElement('div');
  card.className='ref-card';
  const heading=document.createElement('p');
  heading.className='ref-title';
  heading.textContent=title(view)+' view';
  const grid=document.createElement('div');
  grid.className='ref-grid';
  grid.style.setProperty('--cols',state.size);
  grid.setAttribute('role','img');
  grid.setAttribute('aria-label',title(view)+' target view');
  for(const on of state.views[view]){
   const cell=document.createElement('span');
   cell.className='ref-cell'+(on?' on':'');
   grid.append(cell);
  }
  const note=document.createElement('p');
  note.className='map-note';
  note.textContent=view==='top'?'Front':'Bottom = ground';
  card.append(heading,grid,note);
  container.append(card);
 }
}
function firstEditable(){
 for(let y=0;y<state.size;y++)for(let x=0;x<state.size;x++){
  if(state.locks[y][x]===null)return {x,y};
 }
 return {x:0,y:0};
}
function update(animateFeedback=false){
 const solved=state.status==='solved',wrong=state.status==='wrong';
 $('score').querySelector('strong').textContent=state.score;
 if(isBuildMode()){
  const edited=hasEdits();
  [...$('selector').children].forEach((b,i)=>{
   const x=i%state.size,y=Math.floor(i/state.size);
   const h=state.answer[y][x],locked=state.locks[y][x]!==null;
   const isSel=Boolean(selected&&selected.x===x&&selected.y===y);
   b.classList.toggle('occupied',h>0);
   b.classList.toggle('locked',locked);
   b.classList.toggle('selected',isSel);
   b.replaceChildren();
   const mark=document.createElement('span');
   mark.textContent=h>0?'■':'·';
   mark.setAttribute('aria-hidden','true');
   b.append(mark);
   if(locked){
    const badge=document.createElement('span');
    badge.className='lock-badge';
    badge.textContent='🔒';
    badge.setAttribute('aria-hidden','true');
    b.append(badge);
   }
   b.setAttribute('aria-pressed',String(isSel));
   b.setAttribute('aria-label','Row '+(y+1)+', column '+(x+1)+(locked?', locked':'')+(h>0?', occupied':', empty'));
   b.disabled=solved;
  });
  const selectedLocked=Boolean(selected&&isLocked(selected));
  const canEdit=!solved&&Boolean(selected)&&!selectedLocked;
  const height=selected?state.answer[selected.y][selected.x]:0;
  $('lockNote').hidden=!(state.mode==='m2'&&!solved&&selectedLocked);
  $('removeBlock').disabled=!canEdit||height<=0;
  $('addBlock').disabled=!canEdit||height>=state.size;
  $('reset').disabled=solved||!edited;
  $('check').disabled=state.status!=='playing'||!edited;
 }else{
  [...$('grid').children].forEach((b,i)=>{
   const on=state.answer[i];
   b.textContent=on?'■':'·';
   b.setAttribute('aria-pressed',String(on));
   b.disabled=solved;
  });
  $('reset').disabled=solved||!state.answer.some(Boolean);
  $('check').disabled=state.status!=='playing'||!state.answer.some(Boolean);
 }
 $('check').hidden=solved;
 $('reset').hidden=solved;
 const fb=$('feedback');
 fb.textContent=wrong?'Try again!':'';
 fb.classList.toggle('success',solved);
 if(animateFeedback){
  if(solved)pulseClass($('score'),'pop');
  else if(wrong)pulseClass(fb,'shake');
 }
}
function showPuzzle(){
 cancelAnimationFrame(turnFrame);
 camera=state.turn;
 const build=isBuildMode();
 $('references').hidden=!build;
 $('builder').hidden=!build;
 $('m1Answer').hidden=build;
 $('modeBadge').textContent=missionLabel(state.mode||'m1',state.size);
 if(build){
  $('question').textContent=state.mode==='m2'?'Match both views':'Match all three views';
  renderReferences();
  selected=firstEditable();
  $('selector').style.setProperty('--cols',state.size);
  $('selector').replaceChildren();
  for(let i=0;i<state.size*state.size;i++){
   const x=i%state.size,y=Math.floor(i/state.size);
   const b=document.createElement('button');
   b.type='button';b.className='bonus-cell selector-cell';
   b.addEventListener('click',()=>{
    if(state.status==='solved')return;
    selected={x,y};drawModel();update();
   });
   $('selector').append(b);
  }
 }else{
  selected=null;
  $('question').textContent='Draw the '+state.targetView+' view';
  $('orientation').textContent=state.targetView==='top'?'Front':'Bottom row = ground';
  $('grid').style.setProperty('--cols',state.size);
  $('grid').replaceChildren();
  state.answer.forEach((_,i)=>{
   const b=document.createElement('button');
   b.type='button';b.className='bonus-cell';
   b.setAttribute('aria-label','Row '+(Math.floor(i/state.size)+1)+', column '+(i%state.size+1));
   b.addEventListener('click',()=>{
    if(state.status==='solved')return;
    state.answer[i]=!state.answer[i];state.status='playing';update();
   });
   $('grid').append(b);
  });
 }
 drawModel();update();$('question').focus({preventScroll:true});
 window.scrollTo(0,0);
}
function adjustSelected(delta){
 if(!isBuildMode()||state.status==='solved'||!selected||isLocked(selected))return;
 const next=state.answer[selected.y][selected.x]+delta;
 if(next<0||next>state.size)return;
 state.answer[selected.y][selected.x]=next;
 state.status='playing';
 drawModel();update();
}
function rotateBy(delta){
 if(!state)return;
 // Retarget from the displayed angle so rapid taps never snap to the previous destination.
 cancelAnimationFrame(turnFrame);
 state.turn+=delta;
 const from=camera,start=performance.now();
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 function step(now){
  const t=reduced?1:Math.min(1,Math.max(0,now-start)/350);
  camera=state.turn+(from-state.turn)*(1-t)**2;
  drawModel();
  if(t<1)turnFrame=requestAnimationFrame(step);
 }
 step(start);
}
$('settings').addEventListener('change',syncSetup);
syncSetup();
$('settings').addEventListener('submit',event=>{
 event.preventDefault();
 const data=new FormData(event.currentTarget);
 const mode=data.get('mode')||'m1',size=Number(data.get('size'));
 state=mode==='m1'?E.nextPuzzle(size,data.get('view')):E.nextBuildPuzzle(mode,size,mode==='m2'?data.get('pair'):'all');
 $('app').classList.add('playing');
 $('setup').hidden=true;$('allGames').hidden=true;$('play').hidden=false;$('back').hidden=false;$('modeBadge').hidden=false;$('score').hidden=false;
 showPuzzle();
});
$('back').addEventListener('click',()=>{
 clearInterval(countdown);
 cancelAnimationFrame(turnFrame);
 state=null;selected=null;
 $('app').classList.remove('playing');
 $('setup').hidden=false;$('allGames').hidden=false;$('play').hidden=true;$('back').hidden=true;$('modeBadge').hidden=true;$('score').hidden=true;
 syncSetup();
 $('settings').querySelector('button').focus({preventScroll:true});
 window.scrollTo(0,0);
});
for(const [id,delta] of [['left',-1],['right',1]])$(id).addEventListener('click',()=>rotateBy(delta));
$('removeBlock').addEventListener('click',()=>adjustSelected(-1));
$('addBlock').addEventListener('click',()=>adjustSelected(1));
$('reset').addEventListener('click',()=>{
 if(state.status==='solved')return;
 if(isBuildMode()){
  if(!hasEdits())return;
  state.answer=state.initial.map(row=>row.slice());
  state.status='playing';drawModel();update();
 }else{
  if(!state.answer.some(Boolean))return;
  state.answer.fill(false);state.status='playing';update();
 }
});
$('check').addEventListener('click',()=>{
 if(isBuildMode()?!hasEdits():!state.answer.some(Boolean))return;
 state=E.submit(state);
 update(true);
 if(state.status!=='solved')return;
 const message=updateBest()?'🏆 New best! ★ '+state.score:'Correct! +1';
 let seconds=3;
 const showCountdown=()=>{ $('feedback').textContent=message+' · Next puzzle in '+seconds; };
 showCountdown();
 countdown=setInterval(()=>{
  seconds--;
  if(seconds>0)return showCountdown();
  clearInterval(countdown);
  state=isBuildMode()?E.nextBuildPuzzle(state.mode,state.size,state.preference,state.score,state):E.nextPuzzle(state.size,state.preference,state.score,state);
  showPuzzle();
 },1000);
});
document.addEventListener('keydown',event=>{
 if(!state||$('play').hidden||event.metaKey||event.ctrlKey||event.altKey)return;
 if(event.key==='ArrowLeft'){event.preventDefault();rotateBy(-1);}
 else if(event.key==='ArrowRight'){event.preventDefault();rotateBy(1);}
 else if(isBuildMode()&&(event.key==='+'||event.key==='=')){event.preventDefault();adjustSelected(1);}
 else if(isBuildMode()&&event.key==='-'){event.preventDefault();adjustSelected(-1);}
});
})();
