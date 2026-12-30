(function(){
'use strict';
const E=window.BlockEngine,R=window.BlockRenderer,$=id=>document.getElementById(id);
let state;
const title=s=>s[0].toUpperCase()+s.slice(1);
function drawModel(){R.draw($('model'),state.building,state.turn);}
function update(){
 const solved=state.status==='solved',wrong=state.status==='wrong';
 $('score').querySelector('strong').textContent=state.score;
 [...$('grid').children].forEach((b,i)=>{
  const on=state.answer[i];
  b.textContent=on?'■':'·';
  b.setAttribute('aria-pressed',String(on));
  b.disabled=solved;
 });
 $('reset').disabled=solved||!state.answer.some(Boolean);
 $('check').disabled=state.status!=='playing'||!state.answer.some(Boolean);
 $('check').hidden=solved;
 $('next').hidden=!solved;
 $('feedback').textContent=solved?'Correct! +1':wrong?'Try again!':'';
 $('feedback').classList.toggle('success',solved);
}
function showPuzzle(){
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
 drawModel();update();$('question').focus({preventScroll:true});
 window.scrollTo(0,0);
}
$('settings').addEventListener('submit',event=>{
 event.preventDefault();
 const data=new FormData(event.currentTarget);
 state=E.nextPuzzle(Number(data.get('size')),data.get('view'));
 $('setup').hidden=true;$('allGames').hidden=true;$('play').hidden=false;$('back').hidden=false;$('score').hidden=false;
 showPuzzle();
});
$('back').addEventListener('click',()=>{
 state=null;
 $('setup').hidden=false;$('allGames').hidden=false;$('play').hidden=true;$('back').hidden=true;$('score').hidden=true;
 $('settings').querySelector('button').focus({preventScroll:true});
 window.scrollTo(0,0);
});
for(const [id,delta] of [['left',-1],['right',1]])$(id).addEventListener('click',()=>{
 state.turn=(state.turn+delta+4)%4;drawModel();
});
$('reset').addEventListener('click',()=>{
 if(state.status==='solved'||!state.answer.some(Boolean))return;
 state.answer.fill(false);state.status='playing';update();
});
$('check').addEventListener('click',()=>{
 if(!state.answer.some(Boolean))return;
 state=E.submit(state);update();
 if(state.status==='solved')$('next').focus({preventScroll:true});
});
$('next').addEventListener('click',()=>{
 if(state.status!=='solved')return;
 state=E.nextPuzzle(state.size,state.preference,state.score,state);
 showPuzzle();
});
})();
