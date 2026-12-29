(function(root){
'use strict';
const V=root.VarietyPuzzles,types=[...root.EscapePuzzles.types,'tile-fit','layer-lift','tower-view','word-detective','date-sort','one-liar','score-path','letter-charades','balance-pose'];
let poseTimer=null;
function cancel(){if(poseTimer!==null){clearTimeout(poseTimer);poseTimer=null;}}
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function button(text,action,cls='secondary'){return root.PuzzleControls.button(text,action,cls);}
function art(p,seated=false){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 220 240');svg.setAttribute('role','img');svg.setAttribute('aria-label',seated?'Seated version of '+p.name:p.type==='letter-charades'?'Body pose illustrating letter '+p.letter:p.name+' illustration');svg.classList.add('pose-illustration');
 function shape(tag,attrs){const n=document.createElementNS(ns,tag);for(const [key,value]of Object.entries(attrs))n.setAttribute(key,String(value));svg.append(n);return n;}
 function line(points,color='#24675e',width=12){shape('polyline',{points,fill:'none',stroke:color,'stroke-width':width,'stroke-linecap':'round','stroke-linejoin':'round'});}
 line('20,224 200,224','#c2d6cd',3);
 if(seated){line('72,130 72,204 140,204 140,140','#95a9af',7);shape('circle',{cx:107,cy:42,r:19,fill:'#f2c9a3',stroke:'#3a5961','stroke-width':3});line('107,72 107,136 143,148 178,144');line('107,136 90,165 90,215');line('107,84 55,100');line('107,84 160,70');return svg;}
 if(p.pose==='airplane'){shape('circle',{cx:54,cy:55,r:19,fill:'#f2c9a3',stroke:'#3a5961','stroke-width':3});line('78,80 126,120 116,216');line('126,120 196,100');line('86,87 39,112');line('86,87 133,53');return svg;}
 shape('circle',{cx:110,cy:37,r:19,fill:'#f2c9a3',stroke:'#3a5961','stroke-width':3});line('110,67 110,139');
 // Keep letter charades social: another person guesses before the player confirms completion.
 if(p.type==='letter-charades'){
  const letter=p.letter;
  if(letter==='M'){line('106,86 65,58 68,115');line('114,86 155,58 152,115');}
  else if(letter==='K'){line('110,82 168,50');line('110,82 83,121');}
  else if(letter==='T'){line('44,83 176,83');}
  else if(letter==='I'){line('104,82 100,18');line('116,82 120,18');}
  else if(letter==='L'){line('106,82 106,18');line('110,83 176,83');}
  else line('110,82 55,52'),line('110,82 165,52');
  if(letter==='X'||letter==='V')line('110,139 67,214'),line('110,139 153,214');
  else if(letter==='K')line('110,139 110,214'),line('110,139 167,181');
  else if(letter==='I'||letter==='L')line('104,139 102,214'),line('116,139 118,214');
  else line('110,139 91,214'),line('110,139 129,214');
 }else if(p.pose==='flamingo'){line('110,139 106,215');line('110,139 151,150 128,169');line('110,83 51,102');line('110,83 169,102');}
 else{line('110,139 95,215');line('110,139 171,168');line('110,83 51,104');line('110,83 166,53');}
 return svg;
}
function svgNode(tag,attrs,parent){const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const[k,v]of Object.entries(attrs))n.setAttribute(k,String(v));if(parent)parent.append(n);return n;}
// Shared minimal art for the magic collection path; legend and board use identical pearl sizes.
function magicArt(kind){
 const svg=svgNode('svg',{viewBox:'0 0 60 60','aria-hidden':'true',focusable:'false',class:'magic-art'});
 const shape=(tag,attrs)=>svgNode(tag,attrs,svg);
 if(kind==='actor'){
  shape('path',{d:'M34 12 Q28 3 20 9 Q14 14 20 20 L10 24 L24 29 Q30 31 25 37 Q17 48 29 51 Q40 55 39 43 Q38 38 33 41',fill:'#f1c66c',stroke:'#b77b35','stroke-width':2,'stroke-linejoin':'round','stroke-linecap':'round'});
  shape('path',{d:'M32 25 Q47 21 40 34 L31 34',fill:'#f8e6ad',stroke:'#b77b35','stroke-width':1.5});
  shape('circle',{cx:26,cy:16,r:2.5,fill:'#3a3426'});
 }else if(kind==='chest'){
  shape('rect',{x:10,y:28,width:40,height:22,rx:4,fill:'#bd935c',stroke:'#775c3e','stroke-width':2});
  shape('path',{d:'M10 28 V20 Q30 4 50 20 V28 Z',fill:'#d3b17d',stroke:'#775c3e','stroke-width':2});
  shape('rect',{x:25,y:25,width:10,height:13,rx:2,fill:'#e6cb83',stroke:'#775c3e'});
 }else{
  const r=kind==='pearl-large'?17:9,dark=kind==='pearl-dark';
  shape('circle',{cx:30,cy:30,r,fill:dark?'#68737d':'#e2e8ed',stroke:dark?'#49535c':'#a0aeb9','stroke-width':1.3});
  shape('circle',{cx:30-r*.3,cy:30-r*.35,r:r*.28,fill:'white',opacity:.85});
 }
 return svg;
}
const colors=['#cce9fa','#e3dbf9','#ffd9cb','#cfebd6','#f7dfb7','#e7d9ed','#d5e8e6'];
function picture(label,viewBox='0 0 360 320'){const s=svgNode('svg',{'viewBox':viewBox,role:'img','aria-label':label});s.classList.add('reasoning-picture');return s;}
// Shared grid-piece artwork, counters, controls and board for tile fitting and marked partitions.
function renderFitGrid(box,pieces,width,cells,tool,turns,{select,paint,rotate,erase,marker=()=>'',decoratePiece=()=>{},decorateCell=()=>{}}){
 const T=root.TilingPuzzles,palette=el('div',undefined,'fit-palette'),canvas=Math.max(...pieces.flatMap(piece=>T.variants(piece.shape).flatMap(shape=>[Math.max(...shape.map(q=>q[0]))+1,Math.max(...shape.map(q=>q[1]))+1])))*13-1;
 pieces.forEach((piece,i)=>{const b=button('',()=>select(piece.id),'fit-tool'),used=cells.filter(x=>x===piece.id).length,complete=used>=piece.shape.length;b.dataset.fitPiece=piece.id;b.disabled=complete;b.classList.toggle('fit-tool--used',complete);b.setAttribute('aria-pressed',String(!complete&&tool===piece.id));const shape=T.turn(piece.shape,turns[piece.id]||0),w=Math.max(...shape.map(q=>q[0]))+1,h=Math.max(...shape.map(q=>q[1]))+1,s=picture('Piece '+piece.id,'0 0 '+canvas+' '+canvas);for(const[x,y]of shape)svgNode('rect',{x:(canvas-(w*13-1))/2+x*13+.25,y:(canvas-(h*13-1))/2+y*13+.25,width:11.5,height:11.5,fill:colors[i],stroke:'#355567','stroke-width':.5,'data-fit-square':''},s);b.append(el('strong',piece.id),s,el('small',used+' / '+piece.shape.length));decoratePiece(b,piece.id);palette.append(b);});
 const scroll=el('div',undefined,'fit-scroll'),board=el('div',undefined,'fit-board');scroll.dataset.puzzleScroll='fit-board';box.classList.add('consistent-fit');box.style.setProperty('--fit-board-units',String((width*13-1)/12));board.style.setProperty('--fit-columns',String(width));cells.forEach((id,i)=>{const mark=marker(i),b=button(mark||id||'',()=>paint(i),'fit-cell');b.dataset.fitCell=String(i);b.setAttribute('aria-label','Row '+(Math.floor(i/width)+1)+', column '+(i%width+1)+': '+(mark?mark+', ':'')+(id||'empty'));if(id)b.style.background=colors[pieces.findIndex(q=>q.id===id)];decorateCell(b,i,id);board.append(b);});scroll.append(board);
 const tools=el('div',undefined,'fit-edit-tools'),rot=button('Rotate',rotate),er=button('Erase',erase);rot.disabled=!pieces.some(piece=>piece.id===tool&&cells.filter(id=>id===tool).length<piece.shape.length);er.setAttribute('aria-pressed',String(tool==='erase'));tools.append(rot,er);return{palette,tools,scroll};
}
function renderNew(p,box,api,state,refresh){
 if(root.EscapeUI.render(p,box,api,state,refresh))return true;
 // Canonical fitting UI: The Garden That Grew Overnight / The Gardening Machine, shared at every tier.
 // Preserve equal palette card sizes, shared miniature artwork scale and counters; board cells stay touch-sized.
 if(p.type==='tile-fit'){
  const T=root.TilingPuzzles;state.fit=T.restore(p,state.fit);const fit=state.fit,act=a=>{const prev=fit.cells;state.fit=T.act(p,fit,a);if(!['tool','turn'].includes(a.kind)&&JSON.stringify(prev)!==JSON.stringify(state.fit.cells))api.feedback?.('');refresh(false);};
  const {palette:piecePalette,tools,scroll}=renderFitGrid(box,p.pieces,p.width,fit.cells,fit.tool,fit.turns,{select:id=>act({kind:'tool',id}),paint:index=>act({kind:'paint',index}),rotate:()=>act({kind:'turn'}),erase:()=>act({kind:'tool',id:'erase'})});
  const note=el('p',fit.note||'Choose a piece, then tap its squares. Pieces may turn, but not flip.','map-note');note.setAttribute('role','status');if(p.placementInstruction)box.append(el('p',p.placementInstruction,'placement-instruction'));box.append(piecePalette,tools,...(!p.placementInstruction||fit.note?[note]:[]),scroll,button('Undo',()=>act({kind:'undo'})),button('Reset board',()=>act({kind:'reset'})),button('Check fit',()=>api.check(fit.cells),'primary'));return true;
 }
 if(p.type==='layer-lift'){
  const order=[];for(const id of Array.isArray(state.removed)?state.removed:[])if(p.objects.some(o=>o.id===id)&&!order.includes(id))order.push(id);state.removed=order;
  const pillows=p.kind==='pillows',s=picture(pillows?'Overlapping pillows marked with moon, star, raindrop and clover. Inspect which edges cover other edges.':'Overlapping lettered '+p.kind+'. Inspect which edges cover other edges.',pillows?'0 0 320 240':undefined);
  if(pillows)svgNode('rect',{x:10,y:10,width:300,height:220,rx:14,fill:'#e4f2f9'},s);else{svgNode('circle',{cx:180,cy:160,r:16,fill:'#ffe3a7',stroke:'#6d5735'},s);const key=svgNode('text',{x:180,y:166,'text-anchor':'middle'},s);key.textContent='★';}
  p.objects.forEach((o,i)=>{if(pillows){const [x,y,width,height]=o.rect,g=svgNode('g',{transform:'rotate('+o.turn.join(' ')+')'},s);svgNode('rect',{x,y,width,height,rx:18,fill:o.color,stroke:o.stroke,'stroke-width':2},g);svgNode('text',{x:o.label[0],y:o.label[1],'font-size':26},g).textContent=o.symbol;}else{svgNode('polygon',{points:o.points.map(q=>q.join(',')).join(' '),fill:colors[i],stroke:'#354955','stroke-width':3},s);const t=svgNode('text',{x:o.label[0],y:o.label[1]+5,'text-anchor':'middle','font-size':16,'font-weight':800,fill:'#233b48'},s);t.textContent=o.id;}});
  // Keep the symbol picture completely static until the complete order is checked.
  const items=pillows?p.symbolOrder.map(id=>p.objects.find(o=>o.id===id)):[...p.objects].sort((a,b)=>a.id.localeCompare(b.id)),choices=el('div',undefined,pillows?'choices playground-choices playground-four':'choices');for(const o of items){const b=button(pillows?o.symbol:o.id,()=>{state.removed=[...order,o.id];refresh();});b.setAttribute('data-layer-id',o.id);if(pillows)b.setAttribute('aria-label',o.id+' pillow');b.disabled=api.solved||order.includes(o.id);choices.append(b);}
  const line=root.PuzzleControls.orderedAnswer(pillows?order.map(id=>p.objects.find(o=>o.id===id).symbol):order,{emptyText:pillows?'Your order will appear here.':'Tap the letters to plan a top-to-bottom order.'});line.classList.add('layer-order');const check=button('Check order',()=>api.check(order),'primary');check.disabled=api.solved||order.length!==p.objects.length;
  box.append(s,choices,line,button('Undo choice',()=>{state.removed=order.slice(0,-1);refresh(order.length>0);}),button('Reset order',()=>{state.removed=[];refresh(order.length>0);}),check);return true;
 }
 if(p.type==='tower-view'){
  const B=root.TowerPuzzles,s=picture('Tower heights. Back is the far row; front is the near row. Left and right are labelled.','0 0 420 340'),dx=38,dy=19,z=26,ox=210,oy=140;
  const pt=(x,y,h)=>[ox+(x-y)*dx,oy+(x+y)*dy-h*z],poly=(points,fill)=>svgNode('polygon',{points:points.map(q=>q.join(',')).join(' '),fill,stroke:'#365b70','stroke-width':1.5},s);
  for(let y=0;y<p.height;y++)for(let x=0;x<p.width;x++){const h=p.heights[y][x];poly([pt(x,y,0),pt(x+1,y,0),pt(x+1,y+1,0),pt(x,y+1,0)],'#eef4f7');for(let a=0;a<h;a++){poly([pt(x+1,y,a),pt(x+1,y+1,a),pt(x+1,y+1,a+1),pt(x+1,y,a+1)],'#a7cce0');poly([pt(x,y+1,a),pt(x+1,y+1,a),pt(x+1,y+1,a+1),pt(x,y+1,a+1)],'#cce9fa');}if(h)poly([pt(x,y,h),pt(x+1,y,h),pt(x+1,y+1,h),pt(x,y+1,h)],'#e8f5fc');}
  if(p.direction==='top'){s.replaceChildren();const model=root.IsometricCubes.geometry(p.heights,[0,0],0);s.setAttribute('viewBox','45 120 300 210');s.setAttribute('aria-label','Cube wall. Back is the far edge; front is the near edge. Left and right are labelled.');for(const floor of model.floors)svgNode('polygon',{points:floor.points.map(q=>q.join(',')).join(' '),fill:'#eef4f7',stroke:'#365b70'},s);for(const face of model.faces)svgNode('polygon',{points:face.points.map(q=>q.join(',')).join(' '),fill:face.side==='top'?'#e8f5fc':face.side==='left'?'#cce9fa':'#a7cce0',stroke:'#365b70','stroke-width':1.5},s);}
  for(const[text,x,y]of (p.direction==='top'?[['BACK',245,158],['RIGHT',292,266],['FRONT',123,319],['LEFT',78,232]]:[['BACK',285,117],['RIGHT',335,245],['FRONT',120,315],['LEFT',62,185]])){const t=svgNode('text',{x,y,'font-size':15,'font-weight':800,'text-anchor':'middle',fill:'#304c60'},s);t.textContent=text;}
  // A labelled floor plan makes occluded stack heights readable without giving a side photo.
  const plan=el('table',undefined,'tower-plan'),caption=el('caption','Floor plan: numbers are stack heights (back row at top)');plan.append(caption);for(const row of p.heights){const tr=el('tr');for(const h of row)tr.append(el('td',String(h)));plan.append(tr);}
  const n=p.direction==='top'?p.width:B.profile(p).length,size=p.direction==='top'?p.width*p.height:n*p.maxHeight,cells=Array.isArray(state.cells)&&state.cells.length===size?state.cells.map(v=>v===true):Array(size).fill(false),history=Array.isArray(state.history)?state.history:[],board=el('div',undefined,'fit-board tower-photo');board.style.setProperty('--fit-columns',String(n));cells.forEach((on,i)=>{const b=button(on?'■':'·',()=>{state.history=[...history,cells].slice(-50);state.cells=cells.map((v,j)=>j===i?!v:v);refresh();},'fit-cell');b.setAttribute('data-view-cell',String(i));b.setAttribute('aria-label','Photo row '+(Math.floor(i/n)+1)+', column '+(i%n+1));b.setAttribute('aria-pressed',String(on));board.append(b);});
  if(!p.hideHeights)box.append(s,plan);else box.append(s);box.append(el('h3',p.direction.toUpperCase()+' photo'),...(p.direction==='top'?[el('p','BACK — far edge','map-note')]:[]),board,el('p',p.direction==='top'?'FRONT — near edge':'Bottom row = ground','map-note'),button('Undo',()=>{if(history.length){state.cells=history.at(-1);state.history=history.slice(0,-1);refresh();}}),button('Clear photo',()=>{state.cells=Array(size).fill(false);state.history=[];refresh(cells.some(Boolean));}),button('Check photo',()=>api.check(cells),'primary'));return true;
 }
 if(p.type==='word-detective'){
  const clues=el('div',undefined,'word-clues');for(const c of p.clues){const card=el('article',undefined,'liar-claim');card.append(el('strong',c.guess.toUpperCase()),el('p',c.exact+' correct letter'+(c.exact===1?'':'s')+' in the right spot'),el('p',c.misplaced+' correct letter'+(c.misplaced===1?'':'s')+' in a different spot'));clues.append(card);}
  const form=el('form',undefined,'answer-form'),label=el('label','Your three-letter word'),input=root.PuzzleControls.input();input.id='wordAnswer';label.htmlFor=input.id;input.maxLength=3;input.autocomplete='off';input.autocapitalize='none';input.spellcheck=false;input.value=state.word||'';input.addEventListener('input',()=>{const prev=state.word||'';state.word=input.value;if(prev!==input.value&&!api.solved)api.feedback?.('');});const submit=el('button','Check word','primary');submit.type='submit';form.append(label,input,submit);form.addEventListener('submit',e=>{e.preventDefault();api.check(input.value);});box.append(clues,form);return true;
 }
 return false;
}
function render(p,box,api){
 box.classList.add('variety-controls');
 const local=api.local();if(local.varietyVersion!==p.varietyVersion){local.varietyVersion=p.varietyVersion;local.varietyState={};}
 if(!local.varietyState||typeof local.varietyState!=='object'||Array.isArray(local.varietyState))local.varietyState={};
 const state=local.varietyState,refresh=(clear=true)=>{if(clear&&!api.solved)api.feedback?.('');api.render();};
 if(renderNew(p,box,api,state,refresh))return;
 if(p.type==='date-sort'){
  const order=Array.isArray(state.order)?state.order.filter((id,i,a)=>p.cards.some(c=>c.id===id)&&a.indexOf(id)===i):[],cards=el('div',undefined,'date-cards');
  for(const card of p.cards){const b=button(card.label,()=>{state.order=[...order,card.id];refresh();});b.setAttribute('data-date-id',card.id);b.setAttribute('aria-label',card.label+' (month/day/year)');b.disabled=order.includes(card.id);cards.append(b);}
  const answer=root.PuzzleControls.orderedAnswer(order,{emptyText:'Tap a date card to start.',label:id=>p.cards.find(c=>c.id===id).label});
  box.append(el('p','Month / Day / Year','date-format'),cards,answer,button('Undo',()=>{state.order=order.slice(0,-1);refresh(order.length>0);}),button('Clear timeline',()=>{state.order=[];refresh(order.length>0);}),button('Check timeline',()=>api.check(order),'primary'));return;
 }
 if(p.type==='one-liar'){
  const claims=el('ul',undefined,'clues logic-clue-list');
  for(const claim of p.statements){const item=el('li',undefined,'logic-clue-card');item.append(el('strong',claim.speaker+':','logic-clue-speaker'),document.createTextNode(' '+claim.text));claims.append(item);}
  const choices=root.PuzzleControls.choices(p.people,{select:person=>api.check(person),decorate:(b,person)=>{b.setAttribute('data-liar',person);}});
  const ask=String(p.prompt||'').toLowerCase().includes('who is lying')?[]:[el('h3','Who is telling the lie?')];
  box.append(claims,...ask,choices);return;
 }
 if(p.type==='score-path'){
  const current=V.scorePath(p,state.path),path=current.valid?state.path:[0],result=V.scorePath(p,path),at=path.at(-1),scroll=el('div',undefined,'score-path-scroll'),board=el('div',undefined,'score-path-board');board.style.setProperty('--path-columns',String(p.width));
  const canMove=i=>i>=0&&i<p.grid.length&&p.grid[i].kind!=='water'&&(i===at+p.width||i===at+1&&Math.floor(i/p.width)===Math.floor(at/p.width));
  const move=i=>{if(canMove(i)){state.path=[...path,i];refresh();}};
  // Visited tiles use green highlighting, never ticks; the dot still identifies the current position.
  const numeric=p.collectionTheme==='numbers',magic=p.collectionTheme==='pearls',budget=Number.isInteger(p.budget);if(magic)board.classList.add('magic-path-board');if(budget)board.classList.add('exact-budget-board');if(numeric)board.classList.add('numeric-path-board');const icons={grass:'·',apple:'🍎',pear:'🍐',wall:'🧱',water:'🌊',stone:'▦'};
  p.grid.forEach((tile,i)=>{const start=i===0,end=i===p.grid.length-1,b=button('',()=>move(i),'path-cell path-'+tile.kind);b.setAttribute('data-path-cell',String(i));b.setAttribute('aria-label','Row '+(Math.floor(i/p.width)+1)+', column '+(i%p.width+1)+': '+(start?'start':end?'finish':budget?'stone tile':tile.kind)+(budget?', costs '+tile.value+(tile.value===1?' stone unit':' stone units'):tile.value?', '+tile.value+' points':'')+(i===at?', you are here':path.includes(i)?', visited':''));b.disabled=!canMove(i);if(magic){if(i===at)b.append(magicArt('actor'));else if(end)b.append(magicArt('chest'));else if(tile.value&&!path.includes(i))b.append(magicArt(tile.kind));}else if(numeric){b.append(el('span',i===at?p.actor:end?p.goalIcon:start?'':String(tile.value),'path-icon'));}else b.append(el('span',start?'Start':end?'Finish':budget?(tile.value===0?'':String(tile.value)):icons[tile.kind],'path-icon'),...(!budget?[el('small',tile.kind==='water'?'Blocked':tile.value>0?'+'+tile.value:tile.value<0?String(tile.value):'')]:[]));if(path.includes(i))b.classList.add('path-traversed');if(i===at&&!magic&&!numeric)b.append(el('span','●','path-position'));board.append(b);});scroll.append(board);
  const points=el('p',magic?'Magic: '+result.score:budget?'Stones used: '+result.score+' of '+p.budget:(p.scoreLabel||'Points')+': '+result.score,'path-points');points.setAttribute('role','status');
  const right=button('Right →',()=>move(at+1)),down=button('Down ↓',()=>move(at+p.width));right.disabled=!canMove(at+1);down.disabled=!canMove(at+p.width);
  const undo=button(magic?'Undo':'Undo move',()=>{state.path=path.slice(0,-1);refresh();});undo.disabled=path.length===1;
  const check=button(magic?'Check answer':'Check route',()=>api.check(path,root.PuzzleFeedback.path(p,path)),'primary');check.disabled=!result.finished;
  const legend=el('div',undefined,'magic-path-legend');if(magic)for(const [kind,label] of [['pearl-small','+1'],['pearl-large','+3'],...(p.grid.some(c=>c.value<0)?[['pearl-dark','−1']]:[])]){const item=el('span',undefined,'magic-legend-item');item.append(magicArt(kind),el('span',label));legend.append(item);}
  if(magic||numeric)box.append(points,...(magic?[legend]:[]),scroll,el('div',undefined,'path-directions direction-controls'));else box.append(el('p',budget?'Numbers show the cost of entering a tile. Empty tiles cost zero.':'🍎 +1 · 🍐 +3 · 🧱 −6 · 🌊 cannot cross','path-legend'),points,scroll,el('div',undefined,'path-directions direction-controls'));
  box.children[box.children.length-1].append(down,right);box.append(undo,button(magic?'Reset puzzle':'Start path again',()=>{state.path=[0];refresh(path.length>1);}),check);return;
 }
 // Keep letter charades social: another person guesses before the player confirms completion.
 if(p.type==='letter-charades'){
  const poseTip=p.poseTip||(p.instruction&&p.instruction!==p.prompt?p.instruction:'');
  const secret=el('div',undefined,'performance-target performance-secret charades-secret');
  secret.setAttribute('aria-label',`Secret letter: ${p.letter}.${poseTip?' '+poseTip:''}`);
  secret.append(el('h3','Your secret letter: '+p.letter),art(p));
  if(poseTip)secret.append(el('p',poseTip,'pose-instruction'));
  box.append(secret,el('p','Use your hands or body; seated gestures count too. Let another person guess your letter.','performance-note'),button('They guessed it',()=>api.check({tried:true}),'primary'));return;
 }
 if(p.type==='balance-pose'){
  cancel();
  const seated=state.posture==='seated',choose=posture=>{state.posture=posture;state.startedAt=null;cancel();refresh(false);};
  const standing=button('Standing pose',()=>choose('standing')),sitting=button('Seated pose',()=>choose('seated'));standing.setAttribute('aria-pressed',String(!seated));sitting.setAttribute('aria-pressed',String(seated));
  const started=Number.isFinite(state.startedAt)&&state.startedAt<=Date.now()?state.startedAt:null,remaining=started===null?10:Math.max(0,10-Math.floor((Date.now()-started)/1000)),clock=el('p',String(remaining)+' seconds','pose-clock');clock.setAttribute('role','status');clock.setAttribute('aria-live','polite');
  const finish=button('I held the pose',()=>{if(Number.isFinite(state.startedAt)&&Date.now()-state.startedAt>=10000)api.check({tried:true,heldSeconds:Math.floor((Date.now()-state.startedAt)/1000)});},'primary');finish.disabled=started===null||remaining>0;
  box.append(el('h3',p.name),standing,sitting,art(p,seated),el('p',seated?p.seated:p.instruction,'pose-instruction'),clock,button(started===null?'Start 10 seconds':'Restart timer',()=>{state.startedAt=Date.now();refresh(false);}),finish);
  const tick=()=>{
   poseTimer=null;
   if(!api.active()||!clock.isConnected||api.local().varietyState?.startedAt!==started)return;
   const left=Math.max(0,10-Math.floor((Date.now()-started)/1000));
   clock.textContent=left+' seconds';
   finish.disabled=left>0;
   if(left>0)poseTimer=setTimeout(tick,Math.min(1000,10000-(Date.now()-started)));
  };
  if(started!==null&&remaining>0)poseTimer=setTimeout(tick,Math.min(1000,10000-(Date.now()-started)));
 }
}
function createSpatial(api){
const {node,button,svgEl}=root.PuzzleDOM;
const {local,setLocal,arrayValue,check,isSolved}=api;
const renderPlay=api.render,say=api.feedback;
const TRAIL_STYLES={
 paper:{color:'#1b8a5a',off:0,label:'Paper'},
 paw:{color:'#e07a22',off:-9,label:'Paw'},
 shoe:{color:'#3568c4',off:9,label:'Shoe'}
};
function renderSubsetSum(p,box){
 const validIds=p.items.map(x=>x.id),selected=Array.isArray(local().subset)?local().subset.filter((x,i,a)=>validIds.includes(x)&&a.indexOf(x)===i):[],history=Array.isArray(local().subsetUndo)?local().subsetUndo:[];
 const commit=next=>{local().subsetUndo=[...history,[...selected]].slice(-50);local().subset=next;if(!isSolved())say('');renderPlay();};
 const maxCols=Math.max(...p.items.map(x=>x.cols)),maxRows=Math.max(...p.items.map(x=>x.rows));
 const grid=node('div',undefined,'battery-grid');grid.setAttribute('role','group');grid.setAttribute('aria-label','Battery packs');
 grid.style.setProperty('--battery-max-cols',String(maxCols));grid.style.setProperty('--battery-max-rows',String(maxRows));
 for(const item of p.items){
  const on=selected.includes(item.id),b=button('',()=>commit(on?selected.filter(x=>x!==item.id):[...selected,item.id]),'secondary battery-pack'+(on?' is-selected':''));
  b.dataset.subsetItem=item.id;b.setAttribute('aria-pressed',String(on));
  b.setAttribute('aria-label',`${item.label}: ${item.rows} rows of ${item.cols} cells${on?', selected':''}`);
  const header=node('div',undefined,'battery-pack-head');header.append(node('strong',item.label));
  const stage=node('div',undefined,'battery-cells-stage');
  const cells=node('div',undefined,'battery-cells');cells.style.setProperty('--cols',String(item.cols));
  for(let k=0;k<item.rows*item.cols;k++)cells.append(node('span','','battery-cell'));
  stage.append(cells);b.append(header,stage);grid.append(b);
 }
 const undo=button('Undo',()=>{if(!history.length)return;local().subset=history.at(-1);local().subsetUndo=history.slice(0,-1);if(!isSolved())say('');renderPlay();});undo.disabled=!history.length;
 const reset=button('Reset puzzle',()=>{local().subset=[];local().subsetUndo=[];if(selected.length&&!isSolved())say('');renderPlay();});reset.disabled=!selected.length&&!history.length;
 box.append(grid,node('p',selected.length?'Selected: '+selected.map(id=>p.items.find(x=>x.id===id).label).join(', '):'Tap battery packs to select them.','card-answer'),undo,reset,button('Check answer',()=>check(selected),'primary'));
}
function renderGridSelect(p,box){
 if(p.codeInput){
  if(p.moves&&p.moves.length){
   const row=node('div',undefined,'move-cards');row.setAttribute('role','list');row.setAttribute('aria-label','Moves: '+p.moves.map(m=>`${m.count} ${m.dir}`).join(', '));
   for(const m of p.moves){const card=node('div',undefined,'move-card');card.setAttribute('role','listitem');card.append(node('span',m.arrow,'move-arrow'),node('strong',String(m.count),'move-count'));row.append(card);}
   box.append(row);
  }
  const w=p.width,h=p.height,cellSize=56,mL=24,mT=24,W=mL+w*cellSize,H=mT+h*cellSize;
  const wrap=node('div',undefined,'grid-select-wrap grid-code-wrap');
  const svg=svgEl('svg',{viewBox:`0 0 ${W} ${H}`,role:'img',class:'grid-select-svg grid-code-svg','aria-label':p.gridAria||`${w} by ${h} numbered map`},wrap);
  for(let x=0;x<w;x++){const t=svgEl('text',{x:mL+x*cellSize+cellSize/2,y:16,'text-anchor':'middle','font-size':13,'font-weight':800,fill:'#355962'},svg);t.textContent=String(x+1);}
  for(let y=0;y<h;y++){const t=svgEl('text',{x:11,y:mT+y*cellSize+cellSize/2+5,'text-anchor':'middle','font-size':13,'font-weight':800,fill:'#355962'},svg);t.textContent=String(y+1);}
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const isStart=p.showStart!==false&&p.start&&p.start[0]===x&&p.start[1]===y,isFinish=p.finish&&p.finish[0]===x&&p.finish[1]===y;
   svgEl('rect',{x:mL+x*cellSize+2,y:mT+y*cellSize+2,width:cellSize-4,height:cellSize-4,rx:6,fill:isFinish?'#fff2cc':isStart?'#e8f3f8':'#fafcfb',stroke:'#c3d4d1','stroke-width':1.5},svg);
   if(isStart){const t=svgEl('text',{x:mL+x*cellSize+cellSize/2,y:mT+y*cellSize+15,'text-anchor':'middle','font-size':9.5,'font-weight':800,fill:'#1c4a58'},svg);t.textContent=p.startLabel||'START';}
   if(isFinish){const t=svgEl('text',{x:mL+x*cellSize+cellSize/2,y:mT+y*cellSize+cellSize/2+9,'text-anchor':'middle','font-size':24},svg);t.textContent=p.finishIcon||'✏️';}
  }
  if(p.trails){
   const order=['shoe','paw','paper'];
   const sorted=[...p.trails].sort((a,b)=>order.indexOf(a.kind)-order.indexOf(b.kind));
   for(const tr of sorted){
    const st=TRAIL_STYLES[tr.kind]||TRAIL_STYLES.paper,off=st.off;
    const pts=tr.points.map(([x,y])=>`${(mL+x*cellSize+cellSize/2+off).toFixed(1)},${(mT+y*cellSize+cellSize/2+off).toFixed(1)}`).join(' ');
    svgEl('polyline',{points:pts,fill:'none',stroke:'#fafcfb','stroke-width':9.5,'stroke-linecap':'round','stroke-linejoin':'round','pointer-events':'none'},svg);
    svgEl('polyline',{points:pts,fill:'none',stroke:st.color,'stroke-width':5.5,'stroke-linecap':'round','stroke-linejoin':'round','pointer-events':'none','data-trail':tr.kind},svg);
   }
   const legend=node('div',undefined,'trail-legend');
   for(const k of ['paper','paw','shoe']){
    const item=node('span',undefined,'trail-legend-item');
    const sw=node('span','','trail-swatch');sw.style.background=TRAIL_STYLES[k].color;
    item.append(sw,node('span',TRAIL_STYLES[k].label));legend.append(item);
   }
   wrap.append(legend);
  }
  box.append(wrap);
  const form=node('form',undefined,'answer-form'),inp=window.PuzzleControls.input({id:'gridCode',mode:'numeric',value:local().gridCode||'',maxLength:4});
  inp.placeholder=p.placeholder||'Enter code';inp.setAttribute('aria-label',p.placeholder||'Enter code');
  inp.addEventListener('input',()=>{const prev=local().gridCode||'';local().gridCode=inp.value;if(prev!==inp.value&&!isSolved())say('');});
  form.append(inp,button('Check answer',()=>{},'primary'));
  form.querySelector('button').type='submit';
  form.addEventListener('submit',e=>{e.preventDefault();check(inp.value);});
  box.append(form);
  return;
 }
 const picked=Array.isArray(local().gridPick)&&local().gridPick.length===2?local().gridPick:null,history=Array.isArray(local().gridUndo)?local().gridUndo:[];
 const commit=pt=>{if(picked&&picked[0]===pt[0]&&picked[1]===pt[1])return;local().gridUndo=[...history,picked].slice(-50);local().gridPick=pt;if(!isSolved())say('');renderPlay();};
 if(p.compass){const comp=node('p','↑ North (up) · ↓ South (down) · ← West (left) · → East (right)','compass-bar');box.append(comp);}
 if(p.steps&&p.steps.length){const ul=node('ul',undefined,'clues reasoning-facts');for(const st of p.steps)ul.append(node('li',st));box.append(ul);}
 const w=p.width,h=p.height,cellSize=56,W=w*cellSize,H=h*cellSize;
 const wrap=node('div',undefined,'grid-select-wrap');
 const svg=svgEl('svg',{viewBox:`0 0 ${W} ${H}`,role:'group',class:'grid-select-svg','aria-label':p.gridAria||`${w} by ${h} floor map`},wrap);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const isSel=picked&&picked[0]===x&&picked[1]===y,isStart=p.start&&p.start[0]===x&&p.start[1]===y,isFinish=p.finish&&p.finish[0]===x&&p.finish[1]===y;
  const g=svgEl('g',{'data-grid-cell':`${x},${y}`,role:'button',tabindex:isSolved()?-1:0,'aria-pressed':String(!!isSel),'aria-label':`Column ${x+1}, row ${y+1}${isStart?', start':''}${isFinish?', finish':''}${isSel?', selected':''}`},svg);
  svgEl('rect',{x:x*cellSize+2,y:y*cellSize+2,width:cellSize-4,height:cellSize-4,rx:6,fill:isSel?'#d5ebdf':isFinish?'#fff2cc':isStart?'#e8f3f8':'#fafcfb',stroke:isSel?'#156b5d':'#c3d4d1','stroke-width':isSel?3:1.5},g);
  if(isStart){const t=svgEl('text',{x:x*cellSize+cellSize/2,y:y*cellSize+16,'text-anchor':'middle','font-size':10,'font-weight':800,fill:'#24505e'},g);t.textContent=p.startLabel||'START';}
  if(isFinish){const t=svgEl('text',{x:x*cellSize+cellSize/2,y:y*cellSize+cellSize/2+8,'text-anchor':'middle','font-size':22},g);t.textContent=p.finishIcon||'✏️';}
  g.addEventListener('click',()=>{if(!isSolved())commit([x,y]);});
  g.addEventListener('keydown',e=>{if(!isSolved()&&['Enter',' '].includes(e.key)){e.preventDefault();commit([x,y]);}});
 }
 box.append(wrap);
 const undo=button('Undo',()=>{if(!history.length)return;local().gridPick=history.at(-1);local().gridUndo=history.slice(0,-1);if(!isSolved())say('');renderPlay();});undo.disabled=!history.length;
 const reset=button('Reset puzzle',()=>{local().gridPick=null;local().gridUndo=[];if(picked&&!isSolved())say('');renderPlay();});reset.disabled=!picked&&!history.length;
 box.append(node('p',picked?`Selected square: column ${picked[0]+1}, row ${picked[1]+1}`:'Tap a square on the map to choose it.','card-answer'),undo,reset,button('Check answer',()=>check(picked||[-1,-1]),'primary'));
}
function renderEqualSector(p,box){
 const validCuts=arr=>Array.isArray(arr)?[...new Set(arr.map(Number).filter(n=>Number.isInteger(n)&&n>=0&&n<p.directions&&(!p.availableDirections||p.availableDirections.includes(n+1))))]:[];
 const selected=validCuts(local().sectorCuts),history=Array.isArray(local().sectorHistory)?local().sectorHistory.map(validCuts):[];
 const commit=next=>{local().sectorHistory=[...history,[...selected]].slice(-50);local().sectorCuts=next;if(!isSolved())say('');renderPlay();};
 const svg=svgEl('svg',{viewBox:'0 0 260 260',role:'img',class:'sector-cake','aria-label':`Round chocolate cake with ${selected.length} of ${p.cuts} straight cuts selected`});
 svgEl('circle',{cx:130,cy:130,r:108,fill:'#f7e6c9',stroke:'#c79a56','stroke-width':4},svg);
 svgEl('circle',{cx:130,cy:130,r:96,fill:'#6c4129',stroke:'#4a2b19','stroke-width':4},svg);
 svgEl('circle',{cx:130,cy:130,r:86,fill:'none',stroke:'#8e5b3c','stroke-width':2,'stroke-dasharray':'6 6'},svg);
 for(let i=0;i<p.directions;i++){
  const rad=(i*Math.PI)/p.directions-Math.PI/2,x1=130+96*Math.cos(rad),y1=130+96*Math.sin(rad),x2=130-96*Math.cos(rad),y2=130-96*Math.sin(rad),on=selected.includes(i);
  svgEl('line',{x1,y1,x2,y2,stroke:on?'#fff4c2':'rgba(255,244,194,0.22)','stroke-width':on?5:1.5,'stroke-linecap':'round','stroke-dasharray':on?'none':'4 6'},svg);
  const lx=130+114*Math.cos(rad),ly=130+114*Math.sin(rad),t=svgEl('text',{x:lx,y:ly+4,'text-anchor':'middle','font-size':12,'font-weight':800,fill:on?'#175c4f':'#6a5d52'},svg);t.textContent=String(i+1);
 }
 svgEl('circle',{cx:130,cy:130,r:6,fill:'#f8d98c',stroke:'#4a2b19','stroke-width':2},svg);
 const status=node('p',`Cuts selected: ${selected.length} / ${p.cuts}`,'sector-status');status.setAttribute('role','status');
 const controls=node('div',undefined,'sector-controls');
 for(let i=0;i<p.directions;i++){
  if(p.availableDirections&&!p.availableDirections.includes(i+1))continue;
  const on=selected.includes(i),deg=Math.round(i*180/p.directions),b=button('',()=>commit(on?selected.filter(x=>x!==i):[...selected,i]),'secondary sector-cut-btn');
  b.dataset.sectorCut=String(i);b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',`Cut ${i+1} (${deg} degrees)${on?', selected':''}`);
  const mini=svgEl('svg',{viewBox:'0 0 32 32','aria-hidden':'true',class:'sector-cut-icon'});
  svgEl('circle',{cx:16,cy:16,r:13,fill:'#f7e6c9',stroke:'#7a5539','stroke-width':2},mini);
  const rad=(i*Math.PI)/p.directions-Math.PI/2;
  svgEl('line',{x1:16+11*Math.cos(rad),y1:16+11*Math.sin(rad),x2:16-11*Math.cos(rad),y2:16-11*Math.sin(rad),stroke:'#175c4f','stroke-width':3,'stroke-linecap':'round'},mini);
  b.append(mini,node('span','Cut '+(i+1)));controls.append(b);
 }
 const undo=button('Undo',()=>{if(!history.length)return;local().sectorCuts=history.at(-1);local().sectorHistory=history.slice(0,-1);if(!isSolved())say('');renderPlay();});undo.disabled=!history.length;
 const reset=button('Reset puzzle',()=>{local().sectorCuts=[];local().sectorHistory=[];if(selected.length&&!isSolved())say('');renderPlay();});reset.disabled=!selected.length&&!history.length;
 box.append(svg,status,controls,undo,reset,button('Check answer',()=>check(selected),'primary'));
}
function renderGrid(p,box){
{const givens=p.givens||Array(9).fill(0),values=[...arrayValue('grid',givens)],grid=node('div',undefined,'grid-board');values.forEach((v,i)=>{const input=window.PuzzleControls.input();input.type='text';input.inputMode='numeric';input.maxLength=1;input.autocomplete='off';input.value=v?String(v):'';if(givens[i]){input.value=String(givens[i]);values[i]=givens[i];input.readOnly=true;input.classList.add('grid-given');}input.setAttribute('aria-label',`Row ${Math.floor(i/3)+1}, column ${i%3+1}${givens[i]?', given '+givens[i]:''}`);input.addEventListener('input',()=>{const d=input.value.replace(/\D/g,'').slice(-1),prev=values[i];input.value=d;values[i]=d?Number(d):0;if(prev!==values[i]){setLocal('grid',[...values]);}});grid.append(input);});const reset=button('Reset puzzle',()=>{if(JSON.stringify(values)!==JSON.stringify(givens))setLocal('grid',[...givens]);renderPlay();});const checkBtn=button('Check answer',()=>check(values),'primary');box.append(grid,reset,checkBtn);return;}
}
return {subset:renderSubsetSum,grid:renderGridSelect,sector:renderEqualSector,numberGrid:renderGrid};
}
root.VarietyUI={renderFitGrid,createSpatial,supports:type=>types.includes(type),render,cancel};
})(window);
