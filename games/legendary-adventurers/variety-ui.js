(function(root){
'use strict';
const V=root.VarietyPuzzles,types=['date-sort','one-liar','score-path','letter-charades','balance-pose'];
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function button(text,action,cls='secondary'){const b=el('button',text,cls);b.type='button';b.addEventListener('click',action);return b;}
function art(p,seated=false){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 220 240');svg.setAttribute('role','img');svg.setAttribute('aria-label',seated?'Seated version of '+p.name:p.type==='letter-charades'?'Body pose illustrating letter '+p.letter:p.name+' illustration');svg.classList.add('pose-illustration');
 function shape(tag,attrs){const n=document.createElementNS(ns,tag);for(const [key,value]of Object.entries(attrs))n.setAttribute(key,String(value));svg.append(n);return n;}
 function line(points,color='#24675e',width=12){shape('polyline',{points,fill:'none',stroke:color,'stroke-width':width,'stroke-linecap':'round','stroke-linejoin':'round'});}
 line('20,224 200,224','#c2d6cd',3);
 if(seated){line('72,130 72,204 140,204 140,140','#95a9af',7);shape('circle',{cx:107,cy:42,r:19,fill:'#f2c9a3',stroke:'#3a5961','stroke-width':3});line('107,72 107,136 143,148 178,144');line('107,136 90,165 90,215');line('107,84 55,100');line('107,84 160,70');return svg;}
 if(p.pose==='airplane'){shape('circle',{cx:54,cy:55,r:19,fill:'#f2c9a3',stroke:'#3a5961','stroke-width':3});line('78,80 126,120 116,216');line('126,120 196,100');line('86,87 39,112');line('86,87 133,53');return svg;}
 shape('circle',{cx:110,cy:37,r:19,fill:'#f2c9a3',stroke:'#3a5961','stroke-width':3});line('110,67 110,139');
 if(p.type==='letter-charades'){
  const letter=p.letter;
  if(letter==='M'){line('106,86 65,58 68,115');line('114,86 155,58 152,115');}
  else if(letter==='K'){line('110,82 168,50');line('110,82 83,121');}
  else if(letter==='T'){line('44,83 176,83');}
  else line('110,82 55,52'),line('110,82 165,52');
  if(letter==='X')line('110,139 67,214'),line('110,139 153,214');
  else if(letter==='K')line('110,139 110,214'),line('110,139 167,181');
  else line('110,139 91,214'),line('110,139 129,214');
 }else if(p.pose==='flamingo'){line('110,139 106,215');line('110,139 151,150 128,169');line('110,83 51,102');line('110,83 169,102');}
 else{line('110,139 95,215');line('110,139 171,168');line('110,83 51,104');line('110,83 166,53');}
 return svg;
}
function render(p,box,api){
 box.classList.add('variety-controls');
 const local=api.local();if(local.varietyVersion!==p.varietyVersion){local.varietyVersion=p.varietyVersion;local.varietyState={};api.save();}
 if(!local.varietyState||typeof local.varietyState!=='object'||Array.isArray(local.varietyState))local.varietyState={};
 const state=local.varietyState,refresh=()=>{api.save();api.render();};
 if(p.type==='date-sort'){
  const order=Array.isArray(state.order)?state.order.filter((id,i,a)=>p.cards.some(c=>c.id===id)&&a.indexOf(id)===i):[],cards=el('div',undefined,'date-cards');
  for(const card of p.cards){const b=button(card.label,()=>{state.order=[...order,card.id];refresh();});b.setAttribute('data-date-id',card.id);b.setAttribute('aria-label',card.label+' (month/day/year)');b.disabled=order.includes(card.id);cards.append(b);}
  const line=el('ol',undefined,'date-line');for(const id of order)line.append(el('li',p.cards.find(c=>c.id===id).label));
  box.append(el('p','Month / Day / Year','date-format'),cards,el('h3','Your timeline: earliest → latest'),order.length?line:el('p','Tap a date card to start.','map-note'),button('Undo',()=>{state.order=order.slice(0,-1);refresh();}),button('Clear timeline',()=>{state.order=[];refresh();}),button('Check timeline',()=>api.check(order),'primary'));return;
 }
 if(p.type==='one-liar'){
  const claims=el('div',undefined,'liar-claims');for(const claim of p.statements){const card=el('article',undefined,'liar-claim');card.append(el('h3',claim.speaker),el('p',claim.text));claims.append(card);}
  const choices=el('div',undefined,'choices');for(const person of p.people){const b=button(person,()=>api.check(person),'choice');b.setAttribute('data-liar',person);choices.append(b);}box.append(claims,el('h3','Who is telling the lie?'),choices);return;
 }
 if(p.type==='score-path'){
  const current=V.scorePath(p,state.path),path=current.valid?state.path:[0],result=V.scorePath(p,path),at=path.at(-1),scroll=el('div',undefined,'score-path-scroll'),board=el('div',undefined,'score-path-board');board.style.setProperty('--path-columns',String(p.width));board.style.minWidth=(p.width*48+(p.width-1)*4)+'px';
  const canMove=i=>i>=0&&i<p.grid.length&&p.grid[i].kind!=='water'&&(i===at+p.width||i===at+1&&Math.floor(i/p.width)===Math.floor(at/p.width));
  const move=i=>{if(canMove(i)){state.path=[...path,i];refresh();}};
  const icons={grass:'·',apple:'🍎',pear:'🍐',wall:'🧱',water:'🌊'};
  p.grid.forEach((tile,i)=>{const start=i===0,end=i===p.grid.length-1,b=button('',()=>move(i),'path-cell path-'+tile.kind);b.setAttribute('data-path-cell',String(i));b.setAttribute('aria-label','Row '+(Math.floor(i/p.width)+1)+', column '+(i%p.width+1)+': '+(start?'start':end?'finish':tile.kind)+(tile.value?', '+tile.value+' points':'')+(i===at?', you are here':''));b.disabled=!canMove(i);b.append(el('span',start?'Start':end?'Finish':icons[tile.kind],'path-icon'),el('small',tile.kind==='water'?'Blocked':tile.value>0?'+'+tile.value:tile.value<0?String(tile.value):''));if(i===at)b.append(el('span','●','path-position'));else if(path.includes(i))b.append(el('span','✓','path-visited'));board.append(b);});scroll.append(board);
  const points=el('p','Points: '+result.score,'path-points');points.setAttribute('role','status');
  const right=button('Right →',()=>move(at+1)),down=button('Down ↓',()=>move(at+p.width));right.disabled=!canMove(at+1);down.disabled=!canMove(at+p.width);
  const undo=button('Undo move',()=>{state.path=path.slice(0,-1);refresh();});undo.disabled=path.length===1;
  const check=button('Check route',()=>api.check(path),'primary');check.disabled=!result.finished;
  box.append(el('p','🍎 +1 · 🍐 +3 · 🧱 −6 · 🌊 cannot cross','path-legend'),points,scroll,el('div',undefined,'path-directions'));
  box.children[box.children.length-1].append(right,down);box.append(undo,button('Start path again',()=>{state.path=[0];refresh();}),check);return;
 }
 if(p.type==='letter-charades'){
  if(state.phase==='guess'){
   box.append(el('h3','Guessers: what letter is the performer making?'));
   const form=el('form',undefined,'letter-guess-form'),label=el('label','Your letter guess'),input=el('input');input.id='charadeGuess';label.htmlFor=input.id;input.maxLength=1;input.autocomplete='off';input.autocapitalize='characters';input.value=state.guess||'';input.addEventListener('input',()=>{state.guess=input.value;api.save();});const submit=el('button','Check letter','primary');submit.type='submit';form.append(label,input,submit);form.addEventListener('submit',event=>{event.preventDefault();api.check({mode:'group',guess:input.value});});box.append(form,button('Performer: show my letter again',()=>{state.phase='prepare';state.guess='';refresh();}));
  }else{
   box.append(el('h3','Your secret letter: '+p.letter),art(p),el('p',p.instruction,'pose-instruction'));
   if(state.phase==='solo')box.append(el('p','Copy the illustrated letter shape with your body.'),button('I made the letter pose',()=>api.check({mode:'solo',tried:true}),'primary'),button('Play with guessers instead',()=>{state.phase='prepare';refresh();}));
   else box.append(el('p','Only the performer should look at this card. Make the shape, then hide it for your guessers.','map-note'),button('Hide my letter',()=>{state.phase='guess';state.guess='';refresh();},'primary'),button('Play solo',()=>{state.phase='solo';refresh();}));
  }return;
 }
 if(p.type==='balance-pose'){
  const seated=state.posture==='seated',choose=posture=>{state.posture=posture;state.startedAt=null;refresh();};
  const standing=button('Standing pose',()=>choose('standing')),sitting=button('Seated pose',()=>choose('seated'));standing.setAttribute('aria-pressed',String(!seated));sitting.setAttribute('aria-pressed',String(seated));
  const started=Number.isFinite(state.startedAt)&&state.startedAt<=Date.now()?state.startedAt:null,remaining=started===null?10:Math.max(0,10-Math.floor((Date.now()-started)/1000)),clock=el('p',String(remaining)+' seconds','pose-clock');clock.setAttribute('role','status');clock.setAttribute('aria-live','polite');
  const finish=button('I held the pose',()=>{if(Number.isFinite(state.startedAt)&&Date.now()-state.startedAt>=10000)api.check({tried:true,heldSeconds:Math.floor((Date.now()-state.startedAt)/1000)});},'primary');finish.disabled=started===null||remaining>0;
  box.append(el('h3',p.name),standing,sitting,art(p,seated),el('p',seated?p.seated:p.instruction,'pose-instruction'),clock,button(started===null?'Start 10 seconds':'Restart timer',()=>{state.startedAt=Date.now();refresh();}),finish);
  if(started!==null&&remaining>0)api.schedule(()=>{if(api.active()&&api.local().varietyState?.startedAt===started)api.render();},Math.min(1000,10000-(Date.now()-started)));
 }
}
root.VarietyUI={supports:type=>types.includes(type),render};
})(window);
