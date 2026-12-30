(function(){
'use strict';
const E=window.BlockEngine,R=window.BlockRenderer,$=id=>document.getElementById(id);
let state,selected=null;
const title=s=>s[0].toUpperCase()+s.slice(1);
const isBuildMode=()=>Boolean(state&&(state.mode==='m2'||state.mode==='m3'));
const isLocked=pos=>Boolean(pos&&state.locks[pos.y][pos.x]!==null);
const hasEdits=()=>state.answer.some((row,y)=>row.some((h,x)=>h!==state.initial[y][x]));
function syncModeOptions(){
 const mode=$('settings').querySelector('input[name="mode"]:checked')?.value||'m1';
 $('m1Views').hidden=mode!=='m1';
 $('m2Views').hidden=mode!=='m2';
}
function drawModel(){
 R.draw($('model'),isBuildMode()?state.answer:state.building,state.turn,isBuildMode()?{selected}:null);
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
  note.textContent=view==='top'?'Front':'Bottom row = ground';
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
function update(){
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
   b.textContent=locked?'🔒':h>0?'■':'·';
   b.setAttribute('aria-pressed',String(isSel));
   b.setAttribute('aria-label','Row '+(y+1)+', column '+(x+1)+(locked?', locked':'')+(h>0?', occupied':', empty'));
   b.disabled=solved;
  });
  const canEdit=!solved&&Boolean(selected)&&!isLocked(selected);
  const height=selected?state.answer[selected.y][selected.x]:0;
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
 $('next').hidden=!solved;
 $('feedback').textContent=solved?'Correct! +1':wrong?'Try again!':'';
 $('feedback').classList.toggle('success',solved);
}
function showPuzzle(){
 const build=isBuildMode();
 $('references').hidden=!build;
 $('builder').hidden=!build;
 $('m1Answer').hidden=build;
 if(build){
  $('question').textContent=state.mode==='m2'?'Complete the building to match both views.':'Build a building that matches all three views.';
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
  $('question').textContent=state.targetView==='top'?'What does the building look like from above?':'What does the building look like from the '+state.targetView+'?';
  $('direction').textContent=title(state.targetView)+' view';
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
for(const radio of $('settings').querySelectorAll('input[name="mode"]'))radio.addEventListener('change',syncModeOptions);
syncModeOptions();
$('settings').addEventListener('submit',event=>{
 event.preventDefault();
 const data=new FormData(event.currentTarget);
 const mode=data.get('mode')||'m1',size=Number(data.get('size'));
 state=mode==='m1'?E.nextPuzzle(size,data.get('view')):E.nextBuildPuzzle(mode,size,mode==='m2'?data.get('pair'):'all');
 $('setup').hidden=true;$('allGames').hidden=true;$('play').hidden=false;$('back').hidden=false;$('score').hidden=false;
 showPuzzle();
});
$('back').addEventListener('click',()=>{
 state=null;selected=null;
 $('setup').hidden=false;$('allGames').hidden=false;$('play').hidden=true;$('back').hidden=true;$('score').hidden=true;
 $('settings').querySelector('button').focus({preventScroll:true});
 window.scrollTo(0,0);
});
for(const [id,delta] of [['left',-1],['right',1]])$(id).addEventListener('click',()=>{
 state.turn=(state.turn+delta+4)%4;drawModel();
});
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
 state=E.submit(state);update();
 if(state.status==='solved')$('next').focus({preventScroll:true});
});
$('next').addEventListener('click',()=>{
 if(state.status!=='solved')return;
 state=isBuildMode()?E.nextBuildPuzzle(state.mode,state.size,state.preference,state.score,state):E.nextPuzzle(state.size,state.preference,state.score,state);
 showPuzzle();
});
})();
