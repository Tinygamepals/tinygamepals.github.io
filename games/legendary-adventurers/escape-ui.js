(function(root){
'use strict';
const X=root.EscapePuzzles;
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function button(text,fn,cls='secondary'){return root.PuzzleControls.button(text,fn,cls);}
function shape(tag,attrs,parent){const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const[k,v]of Object.entries(attrs))n.setAttribute(k,String(v));if(parent)parent.append(n);return n;}
function digital(p){const w=40+p.answer.length*65,h=110,s=shape('svg',{viewBox:'0 0 '+w+' '+h,role:'img','aria-label':p.orientation==='mirror'?p.answer.length+'-digit digital display seen in a mirror':'Four-digit digital display mounted upside down'});s.classList.add('escape-display');shape('rect',{x:1,y:1,width:w-2,height:h-2,rx:14,fill:'#153542'},s);const g=shape('g',{transform:p.orientation==='mirror'?'translate('+w+' 0) scale(-1 1)':'translate('+w+' 110) rotate(180)'},s),lines=[[5,0,33,0],[38,6,38,35],[38,45,38,74],[5,80,33,80],[0,45,0,74],[0,6,0,35],[5,40,33,40]];
 [...p.answer].forEach((digit,i)=>{const cell=shape('g',{transform:'translate('+(30+i*65)+' 15)'},g);for(let j=0;j<7;j++){const[a,b,c,d]=lines[j];shape('line',{x1:a,y1:b,x2:c,y2:d,stroke:X.segments[digit].includes(j)?'#aaf3d2':'#224751','stroke-width':6,'stroke-linecap':'round'},cell);}});return s;}
function codeForm(box,state,api,length=4){const form=el('form',undefined,'answer-form'),label=el('label',length===2?'Your two-digit code':length===3?'Your three-digit code':'Your four-digit code'),input=root.PuzzleControls.input();input.id='escapeAnswer';label.htmlFor=input.id;input.inputMode='numeric';input.autocomplete='off';input.maxLength=length;input.value=typeof state.entry==='string'?state.entry:'';input.addEventListener('input',()=>{const prev=state.entry||'';state.entry=input.value;if(prev!==input.value&&!api.solved)api.feedback?.('');});const submit=el('button','Check code','primary');submit.type='submit';form.append(label,input,submit);form.addEventListener('submit',e=>{e.preventDefault();api.check(input.value);});box.append(form);}
function renderBalance(p,box,api,state,refresh){
 // Respect per-puzzle weighing bound from EscapePuzzles instead of hardcoding 3 weighings.
 const limit=X.maxWeighings(p);
 const value=X.restoreBalance(p,state.balance);state.balance=value;const key=x=>JSON.stringify({left:x.left,right:x.right,trials:x.trials,guess:x.guess}),act=a=>{const next=X.balanceAct(p,value,a);state.balance=next;refresh(a.kind!=='tool'&&key(value)!==key(next));},last=value.trials.at(-1),art=shape('svg',{viewBox:'0 0 360 160',role:'img','aria-label':last?(last.result==='even'?'Last weighing balanced':last.result+' pan was heavier'):'Balance scale, no weighing yet'});art.classList.add('escape-scale');shape('path',{d:'M180 55 L150 145 L210 145 Z',fill:'#cce9fa',stroke:'#35596c','stroke-width':3},art);const g=shape('g',{transform:'rotate('+(last?.result==='left'?-10:last?.result==='right'?10:0)+' 180 55)'},art);shape('path',{d:'M45 55 H315 M65 55 V110 M295 55 V110 M25 110 Q65 145 105 110 Z M255 110 Q295 145 335 110 Z',stroke:'#35596c','stroke-width':4,fill:'#e3dbf9'},g);
 const status=el('p',last?(last.result==='even'?'Last weighing: both pans balance.':'Last weighing: '+last.result+' pan is heavier.'):'No result yet. Choose boxes for both pans.','scale-result');status.setAttribute('role','status');
 const tools=el('div',undefined,'scale-tools');for(const[id,text]of [['left','Left pan'],['right','Right pan']]){const b=button(text,()=>act({kind:'tool',value:id}));b.setAttribute('aria-pressed',String(value.tool===id));tools.append(b);}const grid=el('div',undefined,'scale-boxes');for(let n=1;n<=p.boxes;n++){const side=value.left.includes(n)?'left':value.right.includes(n)?'right':'aside',b=button(String(n)+(side==='left'?' · L':side==='right'?' · R':''),()=>act({kind:'box',value:n}),'scale-box scale-box-'+side);b.setAttribute('data-scale-box',String(n));b.setAttribute('aria-label','Box '+n+', '+(side==='aside'?'off the scale':side+' pan'));grid.append(b);}
 const pans=el('p','Left pan: '+(value.left.join(', '))+' · Right pan: '+(value.right.join(', ')),'scale-pans'),weigh=button('Weigh boxes',()=>act({kind:'weigh'}),'primary');weigh.disabled=value.trials.length>=limit||!X.validPans(p,value.left,value.right);const history=el('ol',undefined,'scale-history');for(const t of value.trials)history.append(el('li','Left ['+t.left.join(', ')+'] vs right ['+t.right.join(', ')+']: '+(t.result==='even'?'balanced':t.result+' heavier')));
 const form=el('form',undefined,'answer-form'),label=el('label','Which box is heavier?'),input=root.PuzzleControls.input();input.id='heavyBoxAnswer';label.htmlFor=input.id;input.inputMode='numeric';input.maxLength=2;input.autocomplete='off';input.value=value.guess;input.addEventListener('input',()=>{const prev=state.balance.guess||'';state.balance.guess=input.value;if(prev!==input.value&&!api.solved)api.feedback?.('');});const check=el('button','Check heavier box','primary');check.type='submit';form.append(label,input,button('Start over',()=>act({kind:'retry'})),check);form.addEventListener('submit',e=>{e.preventDefault();const trials=state.balance.trials,proven=X.candidates(p,trials).length===1;api.check({trials,guess:input.value},!proven?(trials.length>=limit?'Start over and try a different weighing strategy.':"Your weighings haven't proven which box is heavier yet."):'Look at your weighing results again.');});
 box.append(art,status,el('p','Weighings used: '+value.trials.length+' / '+limit,'scale-count'),tools,grid,pans,weigh,button('Clear plan',()=>act({kind:'clear'})),history,form);return true;
}
function renderHiddenReveal(p,box,api,state){
 const symbols=p.symbolChoices, {width,height,rx,ry,handle}=X.hiddenRevealLayout(p),art=shape('svg',{viewBox:'0 0 '+width+' '+height,role:'group','aria-label':symbols?'Sock shop room':'Ballet room with a movable magic mirror',class:'hidden-reveal-room'+(symbols?' puzzle-facts':'')});
 if(symbols){
  shape('rect',{width,height,fill:'#FFF1DC'},art);shape('rect',{y:155,width,height:55,fill:'#E8CAA2'},art);shape('rect',{x:18,y:25,width:85,height:75,rx:4,fill:'#C4E6FB',stroke:'#AA8159','stroke-width':5},art);shape('path',{d:'M60 25V100 M18 62H103',stroke:'#AA8159','stroke-width':4},art);shape('rect',{x:230,y:30,width:67,height:126,rx:5,fill:'#BC8A60'},art);shape('circle',{cx:283,cy:95,r:5,fill:'#F9DB82'},art);
 }else{
 shape('rect',{width,height,fill:'#f8e9f3'},art);
 shape('rect',{y:176,width,height:height-176,fill:'#eed9bd'},art);
 shape('path',{d:'M0 176H320 M0 218H320 M0 250H320 M95 176L70 265 M225 176L250 265',fill:'none',stroke:'#d5b891','stroke-width':1.5},art);
 shape('rect',{x:254,y:53,width:49,height:123,rx:5,fill:'#c29373',stroke:'#95694f','stroke-width':2},art);
 shape('rect',{x:260,y:60,width:37,height:108,rx:3,fill:'#e2b995',stroke:'#95694f'},art);
 shape('circle',{cx:268,cy:116,r:3,fill:'#95694f'},art);
 shape('rect',{x:14,y:148,width:84,height:8,rx:3,fill:'#b28770'},art);
 for(const x of [19,87])shape('rect',{x,y:156,width:6,height:23,fill:'#b28770'},art);
 }
 const digits=new Map();
 for(const o of p.objects){
  const g=shape('g',{'aria-label':o.label,role:'img'},art);
  if(o.icon==='🎵')shape('rect',{x:o.x-20,y:o.y-15,width:40,height:29,rx:5,fill:'#ceb8e9',stroke:'#8066aa','stroke-width':2},g);
  shape('text',{x:o.x,y:o.y,'dominant-baseline':'central','text-anchor':'middle','font-size':symbols?42:o.icon==='🎵'?23:37},g).textContent=o.icon;
 }
 const mirror=shape('g',{tabindex:0,role:'group','aria-label':'Magic mirror. Drag or use arrow keys.',class:'hidden-reveal-mirror'},art);
 if(symbols){shape('rect',{x:-rx,y:-ry,width:2*rx,height:2*ry,rx:10,fill:'#D7A74C'},mirror);shape('rect',{x:-rx+6,y:-ry+6,width:2*rx-12,height:2*ry-12,rx:6,fill:'#D9F0FF'},mirror);shape('path',{d:'M-28 8L-2 -22 M-8 24L28 -17',stroke:'white','stroke-width':3},mirror);}else{
 shape('rect',{x:-6,y:ry-3,width:12,height:handle+3,rx:5,fill:'#d6a648',stroke:'#90682a','stroke-width':2},mirror);
 shape('ellipse',{cx:0,cy:0,rx,ry,fill:'#d9f5ff','fill-opacity':.38,stroke:'#b88b39','stroke-width':5},mirror);
 shape('path',{d:'M-18 -8Q-16 -23 -5 -26',fill:'none',stroke:'#fff','stroke-width':3,'stroke-linecap':'round'},mirror);
 }
 for(const o of p.objects.filter(o=>o.digit!==undefined||o.symbol!==undefined)){
  const symbol=symbols?.find(v=>v.id===o.symbol);const n=shape('text',{x:o.x,y:o.y,'dominant-baseline':'central','text-anchor':'middle','font-size':symbol?38:29,'font-weight':900,fill:symbol?.color||'#653795',stroke:symbol?'none':'white','stroke-width':4,'paint-order':'stroke',visibility:'hidden','pointer-events':'none','aria-hidden':'true'},art);n.textContent=symbol?.icon??o.digit;digits.set(o.id,n);
 }
 const status=el('span',undefined,'hidden-reveal-status');status.setAttribute('role','status');let pos=state.mirror||p.mirrorStart,drag=null;
 function move(x,y){
  pos=state.mirror={x:Math.max(rx,Math.min(width-rx,x)),y:Math.max(ry,Math.min(height-ry-handle,y))};
  mirror.setAttribute('transform','translate('+pos.x+' '+pos.y+')');
  const found=X.hiddenRevealClues(p,pos),ids=new Set(found.map(o=>o.id));
  for(const [id,n] of digits)n.setAttribute('visibility',ids.has(id)?'visible':'hidden');
  const message=found.map(o=>o.label+': '+(symbols?.find(v=>v.id===o.symbol)?.label??o.digit)).join(', ');
  if(status.textContent!==message)status.textContent=message;
 }
 function local(e){const pt=art.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(art.getScreenCTM().inverse());}
 mirror.addEventListener('pointerdown',e=>{if(api.solved||drag||e.button!==0)return;e.preventDefault();const pt=local(e);drag={id:e.pointerId,x:pt.x-pos.x,y:pt.y-pos.y};mirror.setPointerCapture(e.pointerId);});
 mirror.addEventListener('pointermove',e=>{if(drag?.id!==e.pointerId)return;const pt=local(e);move(pt.x-drag.x,pt.y-drag.y);});
 for(const event of ['pointerup','pointercancel','lostpointercapture'])mirror.addEventListener(event,e=>{if(drag?.id===e.pointerId)drag=null;});
 mirror.addEventListener('keydown',e=>{const delta={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];if(!delta||api.solved)return;e.preventDefault();move(pos.x+delta[0],pos.y+delta[1]);});
 move(pos.x,pos.y);
 if(symbols){
  const selected=api.solved?X.hiddenRevealAnswer(p):(state.symbolSelection||[]).filter(id=>symbols.some(o=>o.id===id));
  const count=el('p',undefined,'card-answer'),submit=button('Check answer',()=>api.check(selected),'primary');
  const row=root.PuzzleControls.choices(symbols,{label:o=>o.icon,textual:false,selected:o=>selected.includes(o.id),disabled:()=>api.solved,select:o=>{if(api.solved)return;const i=selected.indexOf(o.id);if(i>=0)selected.splice(i,1);else if(selected.length<3)selected.push(o.id);else return;state.symbolSelection=[...selected];api.feedback('');paint();},decorate:(b,o)=>{b.dataset.symbolChoice=o.id;b.setAttribute('aria-label',o.label);b.style.color=o.color;}});row.classList.add('hidden-symbol-choices');
  function paint(){for(const b of row.querySelectorAll('button'))b.setAttribute('aria-pressed',String(selected.includes(b.dataset.symbolChoice)));count.textContent=selected.length+' / 3 selected';submit.disabled=api.solved||selected.length!==3;}
  // The movement hint must be visible before the child starts searching the room.
  paint();box.append(el('p',p.instructionText),art,status,row,count,submit);return true;
 }
 const note=el('div',undefined,'hidden-reveal-note');for(const r of p.order)note.append(el('p',r.text));
 box.append(art,status,note);codeForm(box,state,api,p.order.length);box.querySelector('#escapeAnswer').form.querySelector('button[type="submit"]').textContent='Check answer';return true;
}
function render(p,box,api,state,refresh){if(!X.types.includes(p.type))return false;if(p.type==='escape-hidden-reveal')return renderHiddenReveal(p,box,api,state);if(p.type==='escape-balance')return renderBalance(p,box,api,state,refresh);
 if(p.type==='escape-wheel'){
  const art=shape('svg',{viewBox:'0 0 320 320',role:'img','aria-label':'Stationary wheel. Start at the star at the top. Clockwise basket digits: '+p.digits.join(', ')});art.classList.add('escape-wheel','puzzle-facts');shape('circle',{cx:160,cy:160,r:108,fill:'#f2f7fa',stroke:'#688b9d','stroke-width':3},art);for(let i=0;i<8;i++){const angle=i*Math.PI/4,x=160+108*Math.sin(angle),y=160-108*Math.cos(angle);shape('line',{x1:160,y1:160,x2:x,y2:y,stroke:'#c3d8e0','stroke-width':2},art);shape('circle',{cx:x,cy:y,r:22,fill:i===0?'#e3dbf9':'#cce9fa',stroke:'#35596c','stroke-width':2},art);const text=shape('text',{x,y:y+7,'text-anchor':'middle','font-size':23,'font-weight':800,fill:'#233b48'},art);text.textContent=p.digits[i];}const star=shape('text',{x:160,y:20,'text-anchor':'middle','font-size':19,fill:'#5b4098'},art);star.textContent='★ Start';const cw=shape('text',{x:160,y:161,'text-anchor':'middle','font-size':34,fill:'#35596c'},art);cw.textContent='↻';const label=shape('text',{x:160,y:183,'text-anchor':'middle','font-size':12,fill:'#35596c'},art);label.textContent='Clockwise';const turns=el('ol',undefined,'wheel-turns puzzle-facts');turns.setAttribute('aria-label','Turns: '+p.turns.map(t=>t.direction+' '+t.steps+' baskets').join(', '));for(const turn of p.turns)turns.append(el('li',(turn.direction==='clockwise'?'↻ Clockwise ':'↺ Counterclockwise ')+turn.steps+' baskets'));box.append(art,turns);codeForm(box,state,api,3);return true;
 }
 if(p.type==='escape-punch'){
  const key=el('section',undefined,'punch-key');key.append(el('h3','The punch key'),el('p','Add the values of the dark punched holes. A tag with no holes means 0.'));const values=el('div',undefined,'punch-values');p.weights.forEach((weight,i)=>{const part=el('div');part.append(el('small','Position '+(i+1)),el('strong',String(weight)));values.append(part);});key.append(values);
  const tags=el('div',undefined,'punch-tags');for(const tag of p.tags){const card=el('article',undefined,'punch-tag'),art=shape('svg',{viewBox:'0 0 120 84',role:'img','aria-label':'Tag '+tag.number+', punched positions: '+(tag.holes.flatMap((hole,i)=>hole?[i+1]:[]).join(', ')||'none')});shape('rect',{x:2,y:2,width:116,height:80,rx:10,fill:'#fbefcf',stroke:'#a58d5c','stroke-width':2},art);tag.holes.forEach((hole,i)=>{const label=shape('text',{x:24+i*36,y:24,'text-anchor':'middle','font-size':12,fill:'#5d512f'},art);label.textContent=String(i+1);shape('circle',{cx:24+i*36,cy:51,r:11,fill:hole?'#153542':'#fbefcf',stroke:hole?'#153542':'#b6a47e','stroke-width':2},art);});card.append(el('strong','Tag '+tag.number),art);tags.append(card);}box.append(key,tags);codeForm(box,state,api);return true;
 }
 if(p.type==='escape-digital'){if(p.showMirrorSide){const pair=el('div',undefined,'digital-mirror-pair puzzle-facts'),left=el('div',undefined,'digital-mirror-side'),right=el('div',undefined,'digital-mirror-side');const w=40+p.answer.length*65,blank=shape('svg',{viewBox:'0 0 '+w+' 110',role:'img','aria-label':'Unknown real code',class:'escape-display'});shape('rect',{x:1,y:1,width:w-2,height:108,rx:14,fill:'#153542'},blank);for(let i=0;i<p.answer.length;i++)shape('text',{x:40+i*65,y:73,'text-anchor':'middle','font-size':40,fill:'#aaf3d2'},blank).textContent='?';left.append(el('span','Real world'),blank);right.append(el('span','Reflection'),digital(p));pair.append(left,right);box.append(pair);}else if(p.panels){for(const panel of p.panels){box.append(el('h3',panel.icon+' '+panel.name),digital({...panel,orientation:p.orientation}));}}else box.append(digital(p));codeForm(box,state,api,p.answer.length);return true;}
 if(p.type==='escape-cipher'&&p.wordCipher){
  const letter=el('div',undefined,'word-cipher-letter');letter.append(el('p',p.letterPrefix),el('strong',[...p.cards].sort((a,b)=>a.position-b.position).map(c=>c.icon).join(' ')));
  const key=el('div',undefined,'word-cipher-key');for(const k of p.pictureKey){const tile=el('div',undefined,'cipher-mapping');tile.append(el('span',k.icon),el('strong',k.glyph));tile.setAttribute('aria-label',k.name+' equals '+k.glyph);key.append(tile);}
  const form=el('form',undefined,'answer-form'),label=el('label','Secret word'),input=root.PuzzleControls.input({id:'escapeAnswer',maxLength:p.cards.length,value:state.entry||''});label.htmlFor=input.id;input.autocapitalize='characters';input.spellcheck=false;input.placeholder='Enter the secret word';input.addEventListener('input',()=>{if(state.entry!==input.value&&!api.solved)api.feedback?.('');state.entry=input.value;});
  const reset=button('Reset puzzle',()=>{state.entry='';input.value='';api.feedback?.('');});const submit=el('button','Check answer','primary');submit.type='submit';form.append(label,input,reset,submit);form.addEventListener('submit',e=>{e.preventDefault();api.check(input.value);});box.append(letter,el('p','Secret candy alphabet','map-note'),key,form);return true;
 }
 if(p.type==='escape-cipher'){
  const board=el('div',undefined,'cipher-clue-board'),cards=el('div',undefined,'cipher-posters');for(const card of p.cards){const item=el('article',undefined,'cipher-poster');item.append(el('small','Card '+card.position),el('span',card.icon,'escape-symbol'));item.setAttribute('aria-label','Card '+card.position+', '+card.name);cards.append(item);}const keys=el('div',undefined,'cipher-notes'),pictures=el('section'),numbers=el('section');function mapping(left,right,label){const row=el('div',undefined,'cipher-mapping');row.setAttribute('aria-label',label);row.append(el('span',left),el('span','='),el('span',right));return row;}for(const k of p.pictureKey)pictures.append(mapping(k.icon,k.glyph,k.name+' equals '+k.glyph));for(const k of p.numberKey)numbers.append(mapping(k.glyph,String(k.digit),k.glyph+' equals '+k.digit));keys.append(pictures,numbers);board.append(cards,keys);box.append(board);codeForm(box,state,api);box.querySelector('#escapeAnswer').form.querySelector('button[type="submit"]').textContent='Check answer';return true;
 }
 if(p.type==='escape-shoes'&&p.shoeRule==='prime'){
  const shelf=el('div',undefined,'escape-shoe-shelf escape-shoe-shelf--rule'),selected=state.selectedShoe;
  for(const shoe of p.shoes){
   const card=button('',()=>{state.selectedShoe=shoe.size;refresh();},'secondary escape-shoe-card'),art=shape('svg',{viewBox:'0 0 48 60','aria-hidden':'true'}),g=shape('g',{transform:shoe.direction==='up'?'rotate(180 24 30)':''},art);
   shape('path',{d:'M14 26 L14 9 Q24 2 34 9 L34 26 Q43 42 34 54 Q24 59 14 54 Q5 42 14 26Z',fill:'#efb3ca',stroke:'#a85c83','stroke-width':1.5},g);
   shape('ellipse',{cx:24,cy:14,rx:6,ry:5,fill:'#a85c83'},g);shape('path',{d:'M15 27 L33 44 M33 27 L15 44',stroke:'#fff0f5','stroke-width':3,fill:'none'},g);
   card.setAttribute('aria-label','Size '+shoe.size+', toe points '+shoe.direction);card.setAttribute('aria-pressed',String(selected===shoe.size));card.dataset.puzzleFocus='shoe-'+shoe.size;
   card.append(art,el('strong',String(shoe.size)));shelf.append(card);
  }
  const check=button('Check answer',()=>api.check(selected),'primary');check.disabled=!p.shoes.some(sh=>sh.size===selected);box.append(shelf,check);return true;
 }
 const maxSize=Math.max(...p.shoes.map(sh=>sh.size)),shelf=el('div',undefined,'escape-shoe-shelf');for(const shoe of p.shoes){const card=el('article',undefined,'escape-shoe-card'),s=shape('svg',{viewBox:'0 0 90 140',role:'img','aria-label':'Size '+shoe.size+', toe points '+shoe.direction}),sc=(0.52+0.48*((shoe.size-1)/Math.max(1,maxSize-1))).toFixed(3),rot=shoe.direction==='down'?' rotate(180)':'',g=shape('g',{transform:`translate(45 70)${rot} scale(${sc}) translate(-45 -70)`},s);shape('path',{d:'M32 10 Q13 16 18 49 L26 119 Q28 132 48 130 Q68 128 66 112 L62 72 Q77 38 64 18 Q53 3 32 10 Z',fill:'#cce9fa',stroke:'#35596c','stroke-width':3},g);shape('path',{d:'M30 47 L56 52 M31 59 L57 64 M33 71 L58 76 M35 83 L59 88',fill:'none',stroke:'#6d5f8e','stroke-width':4},g);shape('ellipse',{cx:42,cy:111,rx:11,ry:10,fill:'#e3dbf9',stroke:'#35596c'},g);card.append(s,el('strong','Size '+shoe.size));shelf.append(card);}
 const count=p.shoes.length,order=Array.isArray(state.order)?state.order.filter(v=>['up','down'].includes(v)).slice(0,count):[];state.order=order;
 const lock=el('div',undefined,'shoe-lock');lock.setAttribute('role','list');lock.setAttribute('aria-label','Numbered lock');for(let i=0;i<count;i++){const slot=el('div',undefined,'shoe-lock-slot');slot.setAttribute('role','listitem');slot.setAttribute('aria-label','Lock position '+(i+1)+': '+(order[i]||'empty'));slot.append(el('small',String(i+1)),el('strong',order[i]==='up'?'↑':order[i]==='down'?'↓':'·'));lock.append(slot);}
 const controls=el('div',undefined,'escape-shoe-controls'),add=direction=>{if(order.length<count){state.order=[...order,direction];refresh(true);}},up=button('↑ Up',()=>add('up')),down=button('↓ Down',()=>add('down'));up.disabled=down.disabled=order.length>=count;controls.append(up,down);const check=button('Check shoe code',()=>api.check(order),'primary');check.disabled=order.length!==count;
 box.append(shelf,el('h3','The lock'),lock,controls,button('Undo step',()=>{state.order=order.slice(0,-1);refresh(order.length>0);}),button('Clear code',()=>{state.order=[];refresh(order.length>0);}),check);return true;
}
root.EscapeUI={render};
})(window);
