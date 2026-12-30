(function(){
'use strict';
const E=window.BlockEngine,R=window.BlockRenderer,$=id=>document.getElementById(id);
let state,selected=null,soundOn=true,audioCtx=null;
const title=s=>s[0].toUpperCase()+s.slice(1);
const isBuildMode=()=>Boolean(state&&(state.mode==='m2'||state.mode==='m3'));
const isLocked=pos=>Boolean(pos&&state.locks[pos.y][pos.x]!==null);
const hasEdits=()=>state.answer.some((row,y)=>row.some((h,x)=>h!==state.initial[y][x]));
const modeLabels={m1:'Find the View',m2:'Two Views',m3:'Three Views'};

// Tiny self-contained Web Audio feedback helper; safely no-ops if unavailable.
function ensureAudio(){
 if(!soundOn)return null;
 const Ctx=window.AudioContext||window.webkitAudioContext;
 if(!Ctx)return null;
 if(!audioCtx){try{audioCtx=new Ctx();}catch(_){return null;}}
 if(audioCtx.state==='suspended'){audioCtx.resume().catch(()=>{});}
 return audioCtx;
}
function playTone(kind){
 const ctx=ensureAudio();
 if(!ctx)return;
 const now=ctx.currentTime;
 const tone=(freq,start,dur,gainVal,type='sine')=>{
  const osc=ctx.createOscillator(),gain=ctx.createGain();
  osc.type=type;
  osc.frequency.setValueAtTime(freq,now+start);
  gain.gain.setValueAtTime(0.0001,now+start);
  gain.gain.exponentialRampToValueAtTime(gainVal,now+start+0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001,now+start+dur);
  osc.connect(gain);gain.connect(ctx.destination);
  osc.start(now+start);osc.stop(now+start+dur+0.02);
 };
 if(kind==='add')tone(520,0,0.08,0.08,'triangle');
 else if(kind==='remove')tone(360,0,0.08,0.07,'triangle');
 else if(kind==='tap')tone(440,0,0.055,0.05,'sine');
 else if(kind==='rotate')tone(310,0,0.06,0.04,'sine');
 else if(kind==='win'){tone(523.25,0,0.14,0.09,'triangle');tone(659.25,0.09,0.14,0.09,'triangle');tone(783.99,0.18,0.24,0.1,'triangle');}
 else if(kind==='wrong'){tone(220,0,0.12,0.06,'sawtooth');tone(185,0.09,0.15,0.05,'sawtooth');}
}
function pulseClass(el,name){
 el.classList.remove(name);
 void el.offsetWidth;
 el.classList.add(name);
}
function syncModeOptions(){
 const mode=$('settings').querySelector('input[name="mode"]:checked')?.value||'m1';
 $('m1Views').hidden=mode!=='m1';
 $('m2Views').hidden=mode!=='m2';
}
function drawModel(){
 if(!state)return;
 const build=isBuildMode();
 R.draw($('model'),build?state.answer:state.building,state.turn,build?{selected,locks:state.mode==='m2'?state.locks:null}:null);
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
 $('next').hidden=!solved;
 const fb=$('feedback');
 fb.textContent=solved?'Correct! +1':wrong?'Try again!':'';
 fb.classList.toggle('success',solved);
 if(animateFeedback){
  if(solved)pulseClass($('score'),'pop');
  else if(wrong)pulseClass(fb,'shake');
 }
}
function showPuzzle(){
 const build=isBuildMode();
 $('references').hidden=!build;
 $('builder').hidden=!build;
 $('m1Answer').hidden=build;
 $('modeBadge').textContent=(modeLabels[state.mode||'m1']||'Find the View')+' · '+state.size+'×'+state.size;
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
    selected={x,y};playTone('tap');drawModel();update();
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
    state.answer[i]=!state.answer[i];state.status='playing';playTone('tap');update();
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
 playTone(delta>0?'add':'remove');
 drawModel();update();
}
function rotateBy(delta){
 if(!state)return;
 state.turn=(state.turn+delta+4)%4;
 playTone('rotate');
 drawModel();
}
$('soundToggle').addEventListener('click',()=>{
 soundOn=!soundOn;
 const b=$('soundToggle');
 b.textContent=soundOn?'🔊':'🔇';
 b.setAttribute('aria-pressed',String(soundOn));
 b.setAttribute('aria-label',soundOn?'Sound effects on':'Sound effects off');
 if(soundOn)playTone('tap');
});
for(const radio of $('settings').querySelectorAll('input[name="mode"]'))radio.addEventListener('change',syncModeOptions);
syncModeOptions();
$('settings').addEventListener('submit',event=>{
 event.preventDefault();
 const data=new FormData(event.currentTarget);
 const mode=data.get('mode')||'m1',size=Number(data.get('size'));
 state=mode==='m1'?E.nextPuzzle(size,data.get('view')):E.nextBuildPuzzle(mode,size,mode==='m2'?data.get('pair'):'all');
 $('app').classList.add('playing');
 $('setup').hidden=true;$('allGames').hidden=true;$('play').hidden=false;$('back').hidden=false;$('modeBadge').hidden=false;$('score').hidden=false;
 playTone('tap');
 showPuzzle();
});
$('back').addEventListener('click',()=>{
 state=null;selected=null;
 $('app').classList.remove('playing');
 $('setup').hidden=false;$('allGames').hidden=false;$('play').hidden=true;$('back').hidden=true;$('modeBadge').hidden=true;$('score').hidden=true;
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
  state.status='playing';playTone('remove');drawModel();update();
 }else{
  if(!state.answer.some(Boolean))return;
  state.answer.fill(false);state.status='playing';playTone('remove');update();
 }
});
$('check').addEventListener('click',()=>{
 if(isBuildMode()?!hasEdits():!state.answer.some(Boolean))return;
 state=E.submit(state);
 playTone(state.status==='solved'?'win':'wrong');
 update(true);
 if(state.status==='solved')$('next').focus({preventScroll:true});
});
$('next').addEventListener('click',()=>{
 if(state.status!=='solved')return;
 state=isBuildMode()?E.nextBuildPuzzle(state.mode,state.size,state.preference,state.score,state):E.nextPuzzle(state.size,state.preference,state.score,state);
 playTone('tap');
 showPuzzle();
});
document.addEventListener('keydown',event=>{
 if(!state||$('play').hidden||event.metaKey||event.ctrlKey||event.altKey)return;
 if(event.key==='ArrowLeft'){event.preventDefault();rotateBy(-1);}
 else if(event.key==='ArrowRight'){event.preventDefault();rotateBy(1);}
 else if(isBuildMode()&&(event.key==='+'||event.key==='=')){event.preventDefault();adjustSelected(1);}
 else if(isBuildMode()&&event.key==='-'){event.preventDefault();adjustSelected(-1);}
});
})();
