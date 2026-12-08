(function(root){
'use strict';
const V=root.VarietyPuzzles,types=[...root.EscapePuzzles.types,'tile-fit','layer-lift','tower-view','word-detective','date-sort','one-liar','score-path','letter-charades','balance-pose'];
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
const colors=['#cce9fa','#e3dbf9','#ffd9cb','#cfebd6','#f7dfb7','#e7d9ed','#d5e8e6'];
function picture(label,viewBox='0 0 360 320'){const s=svgNode('svg',{'viewBox':viewBox,role:'img','aria-label':label});s.classList.add('reasoning-picture');return s;}
function renderNew(p,box,api,state,refresh){
 if(root.EscapeUI.render(p,box,api,state,refresh))return true;
 if(p.type==='tile-fit'){
  const T=root.TilingPuzzles;state.fit=T.restore(p,state.fit);const fit=state.fit,act=a=>{state.fit=T.act(p,fit,a);refresh();},palette=el('div',undefined,'fit-palette');
  // A common square canvas includes every allowed rotation, so one unit stays one size.
  const canvas=Math.max(...p.pieces.flatMap(piece=>T.variants(piece.shape).flatMap(shape=>[Math.max(...shape.map(q=>q[0]))+1,Math.max(...shape.map(q=>q[1]))+1])))*24+8;
  p.pieces.forEach((piece,i)=>{const b=button('',()=>act({kind:'tool',id:piece.id}),'fit-tool');b.setAttribute('data-fit-piece',piece.id);b.setAttribute('aria-pressed',String(fit.tool===piece.id));const shape=T.turn(piece.shape,fit.turns[piece.id]||0),w=Math.max(...shape.map(q=>q[0]))+1,h=Math.max(...shape.map(q=>q[1]))+1,s=picture('Piece '+piece.id,'0 0 '+canvas+' '+canvas);for(const[x,y]of shape)svgNode('rect',{x:(canvas-w*24)/2+x*24+1,y:(canvas-h*24)/2+y*24+1,width:22,height:22,fill:colors[i],stroke:'#355567'},s);b.append(el('strong',piece.id),s,el('small',fit.cells.filter(x=>x===piece.id).length+' / '+piece.shape.length));palette.append(b);});
  const scroll=el('div',undefined,'fit-scroll'),board=el('div',undefined,'fit-board');board.style.setProperty('--fit-columns',String(p.width));board.style.minWidth=(p.width*48+(p.width-1)*4)+'px';fit.cells.forEach((id,i)=>{const b=button(id||'·',()=>act({kind:'paint',index:i}),'fit-cell');b.setAttribute('data-fit-cell',String(i));b.setAttribute('aria-label','Row '+(Math.floor(i/p.width)+1)+', column '+(i%p.width+1)+': '+(id||'empty'));if(id)b.style.background=colors[p.pieces.findIndex(q=>q.id===id)];board.append(b);});scroll.append(board);
  const erase=button('Erase squares',()=>act({kind:'tool',id:'erase'}));erase.setAttribute('aria-pressed',String(fit.tool==='erase'));const note=el('p',fit.note||'Choose a piece, then tap its squares. Pieces may turn, but not flip.','map-note');note.setAttribute('role','status');box.append(palette,button('Rotate selected',()=>act({kind:'turn'})),erase,note,scroll,button('Undo',()=>act({kind:'undo'})),button('Reset board',()=>act({kind:'reset'})),button('Check fit',()=>api.check(fit.cells),'primary'));return true;
 }
 if(p.type==='layer-lift'){
  const order=[];for(const id of Array.isArray(state.removed)?state.removed:[])if(p.objects.some(o=>o.id===id)&&!order.includes(id))order.push(id);state.removed=order;
  const s=picture('Overlapping lettered '+p.kind+'. Inspect which edges cover other edges.');svgNode('circle',{cx:180,cy:160,r:16,fill:'#ffe3a7',stroke:'#6d5735'},s);const key=svgNode('text',{x:180,y:166,'text-anchor':'middle'},s);key.textContent='★';
  p.objects.forEach((o,i)=>{svgNode('polygon',{points:o.points.map(q=>q.join(',')).join(' '),fill:colors[i],stroke:'#354955','stroke-width':3},s);const t=svgNode('text',{x:o.label[0],y:o.label[1]+5,'text-anchor':'middle','font-size':16,'font-weight':800,fill:'#233b48'},s);t.textContent=o.id;});
  const choices=el('div',undefined,'choices');for(const o of [...p.objects].sort((a,b)=>a.id.localeCompare(b.id))){const b=button(o.id,()=>{state.removed=[...order,o.id];refresh();});b.setAttribute('data-layer-id',o.id);b.disabled=order.includes(o.id);choices.append(b);}
  const line=root.PuzzleControls.orderedAnswer(order,{emptyText:'Tap the letters to plan a top-to-bottom order.'});line.classList.add('layer-order');const check=button('Check order',()=>api.check(order),'primary');check.disabled=order.length!==p.objects.length;
  box.append(s,choices,line,button('Undo choice',()=>{state.removed=order.slice(0,-1);refresh();}),button('Reset order',()=>{state.removed=[];refresh();}),check);return true;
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
  if(!p.hideHeights)box.append(s,plan);else box.append(s);box.append(el('h3',p.direction.toUpperCase()+' photo'),...(p.direction==='top'?[el('p','BACK — far edge','map-note')]:[]),board,el('p',p.direction==='top'?'FRONT — near edge':'Bottom row = ground','map-note'),button('Undo',()=>{if(history.length){state.cells=history.at(-1);state.history=history.slice(0,-1);refresh();}}),button('Clear photo',()=>{state.cells=Array(size).fill(false);state.history=[];refresh();}),button('Check photo',()=>api.check(cells),'primary'));return true;
 }
 if(p.type==='word-detective'){
  const clues=el('div',undefined,'word-clues');for(const c of p.clues){const card=el('article',undefined,'liar-claim');card.append(el('strong',c.guess.toUpperCase()),el('p',c.exact+' correct letter'+(c.exact===1?'':'s')+' in the right spot'),el('p',c.misplaced+' correct letter'+(c.misplaced===1?'':'s')+' in a different spot'));clues.append(card);}
  const form=el('form',undefined,'answer-form'),label=el('label','Your three-letter word'),input=root.PuzzleControls.input();input.id='wordAnswer';label.htmlFor=input.id;input.maxLength=3;input.autocomplete='off';input.autocapitalize='none';input.spellcheck=false;input.value=state.word||'';input.addEventListener('input',()=>{state.word=input.value;api.save();});const submit=el('button','Check word','primary');submit.type='submit';form.append(label,input,submit);form.addEventListener('submit',e=>{e.preventDefault();api.check(input.value);});box.append(clues,form);return true;
 }
 return false;
}
function render(p,box,api){
 box.classList.add('variety-controls');
 const local=api.local();if(local.varietyVersion!==p.varietyVersion){local.varietyVersion=p.varietyVersion;local.varietyState={};}
 if(!local.varietyState||typeof local.varietyState!=='object'||Array.isArray(local.varietyState))local.varietyState={};
 const state=local.varietyState,refresh=()=>{api.save();api.render();};
 if(renderNew(p,box,api,state,refresh))return;
 if(p.type==='date-sort'){
  const order=Array.isArray(state.order)?state.order.filter((id,i,a)=>p.cards.some(c=>c.id===id)&&a.indexOf(id)===i):[],cards=el('div',undefined,'date-cards');
  for(const card of p.cards){const b=button(card.label,()=>{state.order=[...order,card.id];refresh();});b.setAttribute('data-date-id',card.id);b.setAttribute('aria-label',card.label+' (month/day/year)');b.disabled=order.includes(card.id);cards.append(b);}
  const answer=root.PuzzleControls.orderedAnswer(order,{emptyText:'Tap a date card to start.',label:id=>p.cards.find(c=>c.id===id).label});
  box.append(el('p','Month / Day / Year','date-format'),cards,answer,button('Undo',()=>{state.order=order.slice(0,-1);refresh();}),button('Clear timeline',()=>{state.order=[];refresh();}),button('Check timeline',()=>api.check(order),'primary'));return;
 }
 if(p.type==='one-liar'){
  const claims=el('ul',undefined,'clues logic-clue-list');
  for(const claim of p.statements){const item=el('li',undefined,'logic-clue-card');item.append(el('strong',claim.speaker+':','logic-clue-speaker'),document.createTextNode(' '+claim.text));claims.append(item);}
  const choices=root.PuzzleControls.choices(p.people,{select:person=>api.check(person),decorate:(b,person)=>{b.setAttribute('data-liar',person);}});
  const ask=String(p.prompt||'').toLowerCase().includes('who is lying')?[]:[el('h3','Who is telling the lie?')];
  box.append(claims,...ask,choices);return;
 }
 if(p.type==='score-path'){
  const current=V.scorePath(p,state.path),path=current.valid?state.path:[0],result=V.scorePath(p,path),at=path.at(-1),scroll=el('div',undefined,'score-path-scroll'),board=el('div',undefined,'score-path-board');board.style.setProperty('--path-columns',String(p.width));board.style.minWidth=(p.width*48+(p.width-1)*4)+'px';
  const canMove=i=>i>=0&&i<p.grid.length&&p.grid[i].kind!=='water'&&(i===at+p.width||i===at+1&&Math.floor(i/p.width)===Math.floor(at/p.width));
  const move=i=>{if(canMove(i)){state.path=[...path,i];refresh();}};
  const budget=Number.isInteger(p.budget),icons={grass:'·',apple:'🍎',pear:'🍐',wall:'🧱',water:'🌊',stone:'▦'};
  p.grid.forEach((tile,i)=>{const start=i===0,end=i===p.grid.length-1,b=button('',()=>move(i),'path-cell path-'+tile.kind);b.setAttribute('data-path-cell',String(i));b.setAttribute('aria-label','Row '+(Math.floor(i/p.width)+1)+', column '+(i%p.width+1)+': '+(start?'start':end?'finish':budget?'stone tile':tile.kind)+(budget?', costs '+tile.value+(tile.value===1?' stone unit':' stone units'):tile.value?', '+tile.value+' points':'')+(i===at?', you are here':''));b.disabled=!canMove(i);b.append(el('span',start?'Start':end?'Finish':budget?String(tile.value):icons[tile.kind],'path-icon'),el('small',budget?(start||end?'':tile.value===1?'stone':'stones'):tile.kind==='water'?'Blocked':tile.value>0?'+'+tile.value:tile.value<0?String(tile.value):''));if(i===at)b.append(el('span','●','path-position'));else if(path.includes(i))b.append(el('span','✓','path-visited'));board.append(b);});scroll.append(board);
  const points=el('p',budget?'Stones used: '+result.score+' of '+p.budget:'Points: '+result.score,'path-points');points.setAttribute('role','status');
  const right=button('Right →',()=>move(at+1)),down=button('Down ↓',()=>move(at+p.width));right.disabled=!canMove(at+1);down.disabled=!canMove(at+p.width);
  const undo=button('Undo move',()=>{state.path=path.slice(0,-1);refresh();});undo.disabled=path.length===1;
  const check=button('Check route',()=>api.check(path,root.PuzzleFeedback.path(p,path)),'primary');check.disabled=!result.finished;
  box.append(el('p',budget?'Each number is the stone units spent when you enter that tile.':'🍎 +1 · 🍐 +3 · 🧱 −6 · 🌊 cannot cross','path-legend'),points,scroll,el('div',undefined,'path-directions direction-controls'));
  box.children[box.children.length-1].append(down,right);box.append(undo,button('Start path again',()=>{state.path=[0];refresh();}),check);return;
 }
 if(p.type==='letter-charades'){
  const poseTip=p.poseTip||(p.instruction&&p.instruction!==p.prompt?p.instruction:'');
  const secret=el('div',undefined,'performance-target performance-secret charades-secret');
  secret.setAttribute('aria-label',`Secret letter: ${p.letter}.${poseTip?' '+poseTip:''}`);
  secret.append(el('h3','Your secret letter: '+p.letter),art(p));
  if(poseTip)secret.append(el('p',poseTip,'pose-instruction'));
  box.append(secret,el('p','Seated gestures, drawings, and solo practice all count.','performance-note'),button('My friend guessed the letter',()=>api.check({tried:true}),'primary'),button('I practiced the letter myself',()=>api.check({tried:true}),'secondary'));return;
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
