(function(root){
'use strict';
const D=root.PuzzleDOM;
const V=root.VarietyPuzzles,types=[...root.EscapePuzzles.types,'tile-fit','layer-lift','tower-view','word-detective','date-sort','one-liar','score-path','letter-charades','balance-pose'];
function el(tag,text,cls){const n=D.element(tag);if(text!==undefined)D.text(n,text);if(cls)D.prop(n,'className',cls);return n;}
function button(text,action,cls='secondary'){return root.PuzzleControls.button(text,action,cls);}
function art(p,seated=false){
 const ns='http://www.w3.org/2000/svg',svg=D.element('svg',ns);D.attr(svg,'viewBox','0 0 220 240');D.attr(svg,'role','img');D.attr(svg,'aria-label',seated?'Seated version of '+p.name:p.type==='letter-charades'?'Body pose illustrating letter '+p.letter:p.name+' illustration');D.addClass(svg,'pose-illustration');
 function shape(tag,attrs){const n=D.element(tag,ns);for(const [key,value]of Object.entries(attrs))D.attr(n,key,String(value));D.append(svg,n);return n;}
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
function svgNode(tag,attrs,parent){const n=D.element(tag,'http://www.w3.org/2000/svg');for(const[k,v]of Object.entries(attrs))D.attr(n,k,String(v));if(parent)D.append(parent,n);return n;}
const colors=['#cce9fa','#e3dbf9','#ffd9cb','#cfebd6','#f7dfb7','#e7d9ed','#d5e8e6'];
function picture(label,viewBox='0 0 360 320'){const s=svgNode('svg',{'viewBox':viewBox,role:'img','aria-label':label});D.addClass(s,'reasoning-picture');return s;}
function renderNew(p,box,api,state,refresh){
 if(root.EscapeUI.render(p,box,api,state,refresh))return true;
 if(p.type==='tile-fit'){
  const T=root.TilingPuzzles;state.fit=T.restore(p,state.fit);const fit=state.fit,act=a=>{state.fit=T.act(p,fit,a);refresh();},palette=el('div',undefined,'fit-palette');
  // A common square canvas includes every allowed rotation, so one unit stays one size.
  const canvas=Math.max(...p.pieces.flatMap(piece=>T.variants(piece.shape).flatMap(shape=>[Math.max(...shape.map(q=>q[0]))+1,Math.max(...shape.map(q=>q[1]))+1])))*52+4;
  p.pieces.forEach((piece,i)=>{const b=button('',()=>act({kind:'tool',id:piece.id}),'fit-tool');D.attr(b,'data-fit-piece',piece.id);D.attr(b,'aria-pressed',String(fit.tool===piece.id));const shape=T.turn(piece.shape,fit.turns[piece.id]||0),w=Math.max(...shape.map(q=>q[0]))+1,h=Math.max(...shape.map(q=>q[1]))+1,s=picture('Piece '+piece.id,'0 0 '+canvas+' '+canvas);for(const[x,y]of shape)svgNode('rect',{x:(canvas-(w*52-4))/2+x*52,y:(canvas-(h*52-4))/2+y*52,width:48,height:48,fill:colors[i],stroke:'#355567'},s);D.append(b,el('strong',piece.id),s,el('small',fit.cells.filter(x=>x===piece.id).length+' / '+piece.shape.length));D.append(palette,b);});
  const scroll=el('div',undefined,'fit-scroll'),board=el('div',undefined,'fit-board');D.data(scroll,'puzzleScroll','fit-board');D.data(palette,'puzzleScroll','fit-palette');D.addClass(box,'consistent-fit');D.style(box,'--fit-preview-width',canvas+'px');D.style(board,'--fit-columns',String(p.width));D.style(board,'minWidth',(p.width*48+(p.width-1)*4)+'px');fit.cells.forEach((id,i)=>{const b=button(id||'·',()=>act({kind:'paint',index:i}),'fit-cell');D.attr(b,'data-fit-cell',String(i));D.attr(b,'aria-label','Row '+(Math.floor(i/p.width)+1)+', column '+(i%p.width+1)+': '+(id||'empty'));if(id)D.style(b,'background',colors[p.pieces.findIndex(q=>q.id===id)]);D.append(board,b);});D.append(scroll,board);
  const erase=button('Erase squares',()=>act({kind:'tool',id:'erase'}));D.attr(erase,'aria-pressed',String(fit.tool==='erase'));const note=el('p',fit.note||'Choose a piece, then tap its squares. Pieces may turn, but not flip.','map-note');D.attr(note,'role','status');D.append(box,palette,button('Rotate selected',()=>act({kind:'turn'})),erase,note,scroll,button('Undo',()=>act({kind:'undo'})),button('Reset board',()=>act({kind:'reset'})),button('Check fit',()=>api.check(fit.cells),'primary'));return true;
 }
 if(p.type==='layer-lift'){
  const order=[];for(const id of Array.isArray(state.removed)?state.removed:[])if(p.objects.some(o=>o.id===id)&&!order.includes(id))order.push(id);state.removed=order;
  const s=picture('Overlapping lettered '+p.kind+'. Inspect which edges cover other edges.');svgNode('circle',{cx:180,cy:160,r:16,fill:'#ffe3a7',stroke:'#6d5735'},s);const key=svgNode('text',{x:180,y:166,'text-anchor':'middle'},s);D.text(key,'★');
  p.objects.forEach((o,i)=>{svgNode('polygon',{points:o.points.map(q=>q.join(',')).join(' '),fill:colors[i],stroke:'#354955','stroke-width':3},s);const t=svgNode('text',{x:o.label[0],y:o.label[1]+5,'text-anchor':'middle','font-size':16,'font-weight':800,fill:'#233b48'},s);D.text(t,o.id);});
  const choices=el('div',undefined,'choices');for(const o of [...p.objects].sort((a,b)=>a.id.localeCompare(b.id))){const b=button(o.id,()=>{state.removed=[...order,o.id];refresh();});D.attr(b,'data-layer-id',o.id);D.prop(b,'disabled',order.includes(o.id));D.append(choices,b);}
  const line=root.PuzzleControls.orderedAnswer(order,{emptyText:'Tap the letters to plan a top-to-bottom order.'});D.addClass(line,'layer-order');const check=button('Check order',()=>api.check(order),'primary');D.prop(check,'disabled',order.length!==p.objects.length);
  D.append(box,s,choices,line,button('Undo choice',()=>{state.removed=order.slice(0,-1);refresh();}),button('Reset order',()=>{state.removed=[];refresh();}),check);return true;
 }
 if(p.type==='tower-view'){
  const B=root.TowerPuzzles,s=picture('Tower heights. Back is the far row; front is the near row. Left and right are labelled.','0 0 420 340'),dx=38,dy=19,z=26,ox=210,oy=140;
  const pt=(x,y,h)=>[ox+(x-y)*dx,oy+(x+y)*dy-h*z],poly=(points,fill)=>svgNode('polygon',{points:points.map(q=>q.join(',')).join(' '),fill,stroke:'#365b70','stroke-width':1.5},s);
  for(let y=0;y<p.height;y++)for(let x=0;x<p.width;x++){const h=p.heights[y][x];poly([pt(x,y,0),pt(x+1,y,0),pt(x+1,y+1,0),pt(x,y+1,0)],'#eef4f7');for(let a=0;a<h;a++){poly([pt(x+1,y,a),pt(x+1,y+1,a),pt(x+1,y+1,a+1),pt(x+1,y,a+1)],'#a7cce0');poly([pt(x,y+1,a),pt(x+1,y+1,a),pt(x+1,y+1,a+1),pt(x,y+1,a+1)],'#cce9fa');}if(h)poly([pt(x,y,h),pt(x+1,y,h),pt(x+1,y+1,h),pt(x,y+1,h)],'#e8f5fc');}
  if(p.direction==='top'){D.children(s,);const model=root.IsometricCubes.geometry(p.heights,[0,0],0);D.attr(s,'viewBox','45 120 300 210');D.attr(s,'aria-label','Cube wall. Back is the far edge; front is the near edge. Left and right are labelled.');for(const floor of model.floors)svgNode('polygon',{points:floor.points.map(q=>q.join(',')).join(' '),fill:'#eef4f7',stroke:'#365b70'},s);for(const face of model.faces)svgNode('polygon',{points:face.points.map(q=>q.join(',')).join(' '),fill:face.side==='top'?'#e8f5fc':face.side==='left'?'#cce9fa':'#a7cce0',stroke:'#365b70','stroke-width':1.5},s);}
  for(const[text,x,y]of (p.direction==='top'?[['BACK',245,158],['RIGHT',292,266],['FRONT',123,319],['LEFT',78,232]]:[['BACK',285,117],['RIGHT',335,245],['FRONT',120,315],['LEFT',62,185]])){const t=svgNode('text',{x,y,'font-size':15,'font-weight':800,'text-anchor':'middle',fill:'#304c60'},s);D.text(t,text);}
  // A labelled floor plan makes occluded stack heights readable without giving a side photo.
  const plan=el('table',undefined,'tower-plan'),caption=el('caption','Floor plan: numbers are stack heights (back row at top)');D.append(plan,caption);for(const row of p.heights){const tr=el('tr');for(const h of row)D.append(tr,el('td',String(h)));D.append(plan,tr);}
  const n=p.direction==='top'?p.width:B.profile(p).length,size=p.direction==='top'?p.width*p.height:n*p.maxHeight,cells=Array.isArray(state.cells)&&state.cells.length===size?state.cells.map(v=>v===true):Array(size).fill(false),history=Array.isArray(state.history)?state.history:[],board=el('div',undefined,'fit-board tower-photo');D.style(board,'--fit-columns',String(n));cells.forEach((on,i)=>{const b=button(on?'■':'·',()=>{state.history=[...history,cells].slice(-50);state.cells=cells.map((v,j)=>j===i?!v:v);refresh();},'fit-cell');D.attr(b,'data-view-cell',String(i));D.attr(b,'aria-label','Photo row '+(Math.floor(i/n)+1)+', column '+(i%n+1));D.attr(b,'aria-pressed',String(on));D.append(board,b);});
  if(!p.hideHeights)D.append(box,s,plan);else D.append(box,s);D.append(box,el('h3',p.direction.toUpperCase()+' photo'),...(p.direction==='top'?[el('p','BACK — far edge','map-note')]:[]),board,el('p',p.direction==='top'?'FRONT — near edge':'Bottom row = ground','map-note'),button('Undo',()=>{if(history.length){state.cells=history.at(-1);state.history=history.slice(0,-1);refresh();}}),button('Clear photo',()=>{state.cells=Array(size).fill(false);state.history=[];refresh();}),button('Check photo',()=>api.check(cells),'primary'));return true;
 }
 if(p.type==='word-detective'){
  const clues=el('div',undefined,'word-clues');for(const c of p.clues){const card=el('article',undefined,'liar-claim');D.append(card,el('strong',c.guess.toUpperCase()),el('p',c.exact+' correct letter'+(c.exact===1?'':'s')+' in the right spot'),el('p',c.misplaced+' correct letter'+(c.misplaced===1?'':'s')+' in a different spot'));D.append(clues,card);}
  const form=el('form',undefined,'answer-form'),label=el('label','Your three-letter word'),input=root.PuzzleControls.input();D.prop(input,'id','wordAnswer');D.prop(label,'htmlFor',input.id);D.prop(input,'maxLength',3);D.prop(input,'autocomplete','off');input.autocapitalize='none';input.spellcheck=false;D.prop(input,'value',state.word||'');D.on(input,'input',()=>{state.word=input.value;api.save();});const submit=el('button','Check word','primary');D.prop(submit,'type','submit');D.append(form,label,input,submit);D.on(form,'submit',e=>{e.preventDefault();api.check(input.value);});D.append(box,clues,form);return true;
 }
 return false;
}
function render(p,box,api){
 D.addClass(box,'variety-controls');
 const local=api.local();if(local.varietyVersion!==p.varietyVersion){local.varietyVersion=p.varietyVersion;local.varietyState={};}
 if(!local.varietyState||typeof local.varietyState!=='object'||Array.isArray(local.varietyState))local.varietyState={};
 const state=local.varietyState,refresh=()=>{api.save();api.refresh();};
 if(renderNew(p,box,api,state,refresh))return;
 if(p.type==='date-sort'){
  const order=Array.isArray(state.order)?state.order.filter((id,i,a)=>p.cards.some(c=>c.id===id)&&a.indexOf(id)===i):[],cards=el('div',undefined,'date-cards');
  for(const card of p.cards){const b=button(card.label,()=>{state.order=[...order,card.id];refresh();});D.attr(b,'data-date-id',card.id);D.attr(b,'aria-label',card.label+' (month/day/year)');D.prop(b,'disabled',order.includes(card.id));D.append(cards,b);}
  const answer=root.PuzzleControls.orderedAnswer(order,{emptyText:'Tap a date card to start.',label:id=>p.cards.find(c=>c.id===id).label});
  D.append(box,el('p','Month / Day / Year','date-format'),cards,answer,button('Undo',()=>{state.order=order.slice(0,-1);refresh();}),button('Clear timeline',()=>{state.order=[];refresh();}),button('Check timeline',()=>api.check(order),'primary'));return;
 }
 if(p.type==='one-liar'){
  const claims=el('ul',undefined,'clues logic-clue-list');
  for(const claim of p.statements){const item=el('li',undefined,'logic-clue-card');D.append(item,el('strong',claim.speaker+':','logic-clue-speaker'),document.createTextNode(' '+claim.text));D.append(claims,item);}
  const choices=root.PuzzleControls.choices(p.people,{select:person=>api.check(person),decorate:(b,person)=>{D.attr(b,'data-liar',person);}});
  const ask=String(p.prompt||'').toLowerCase().includes('who is lying')?[]:[el('h3','Who is telling the lie?')];
  D.append(box,claims,...ask,choices);return;
 }
 if(p.type==='score-path'){
  const current=V.scorePath(p,state.path),path=current.valid?state.path:[0],result=V.scorePath(p,path),at=path.at(-1),scroll=el('div',undefined,'score-path-scroll'),board=el('div',undefined,'score-path-board');D.style(board,'--path-columns',String(p.width));D.style(board,'minWidth',(p.width*48+(p.width-1)*4)+'px');
  const canMove=i=>i>=0&&i<p.grid.length&&p.grid[i].kind!=='water'&&(i===at+p.width||i===at+1&&Math.floor(i/p.width)===Math.floor(at/p.width));
  const move=i=>{if(canMove(i)){state.path=[...path,i];refresh();}};
  const budget=Number.isInteger(p.budget),icons={grass:'·',apple:'🍎',pear:'🍐',wall:'🧱',water:'🌊',stone:'▦'};
  p.grid.forEach((tile,i)=>{const start=i===0,end=i===p.grid.length-1,b=button('',()=>move(i),'path-cell path-'+tile.kind);D.attr(b,'data-path-cell',String(i));D.attr(b,'aria-label','Row '+(Math.floor(i/p.width)+1)+', column '+(i%p.width+1)+': '+(start?'start':end?'finish':budget?'stone tile':tile.kind)+(budget?', costs '+tile.value+(tile.value===1?' stone unit':' stone units'):tile.value?', '+tile.value+' points':'')+(i===at?', you are here':''));D.prop(b,'disabled',!canMove(i));D.append(b,el('span',start?'Start':end?'Finish':budget?String(tile.value):icons[tile.kind],'path-icon'),el('small',budget?(start||end?'':tile.value===1?'stone':'stones'):tile.kind==='water'?'Blocked':tile.value>0?'+'+tile.value:tile.value<0?String(tile.value):''));if(i===at)D.append(b,el('span','●','path-position'));else if(path.includes(i))D.append(b,el('span','✓','path-visited'));D.append(board,b);});D.append(scroll,board);
  const points=el('p',budget?'Stones used: '+result.score+' of '+p.budget:'Points: '+result.score,'path-points');D.attr(points,'role','status');
  const right=button('Right →',()=>move(at+1)),down=button('Down ↓',()=>move(at+p.width));D.prop(right,'disabled',!canMove(at+1));D.prop(down,'disabled',!canMove(at+p.width));
  const undo=button('Undo move',()=>{state.path=path.slice(0,-1);refresh();});D.prop(undo,'disabled',path.length===1);
  const check=button('Check route',()=>api.check(path,root.PuzzleFeedback.path(p,path)),'primary');D.prop(check,'disabled',!result.finished);
  D.append(box,el('p',budget?'Each number is the stone units spent when you enter that tile.':'🍎 +1 · 🍐 +3 · 🧱 −6 · 🌊 cannot cross','path-legend'),points,scroll,el('div',undefined,'path-directions direction-controls'));
  D.append(D.elements(box).at(-1),down,right);D.append(box,undo,button('Start path again',()=>{state.path=[0];refresh();}),check);return;
 }
 if(p.type==='letter-charades'){
  const poseTip=p.poseTip||(p.instruction&&p.instruction!==p.prompt?p.instruction:'');
  const secret=el('div',undefined,'performance-target performance-secret charades-secret');
  D.attr(secret,'aria-label',`Secret letter: ${p.letter}.${poseTip?' '+poseTip:''}`);
  D.append(secret,el('h3','Your secret letter: '+p.letter),art(p));
  if(poseTip)D.append(secret,el('p',poseTip,'pose-instruction'));
  D.append(box,secret,el('p','Seated gestures, drawings, and solo practice all count.','performance-note'),button('My friend guessed it!',()=>api.check({tried:true}),'primary'),button('I practiced the letter myself',()=>api.check({tried:true}),'secondary'));return;
 }
 if(p.type==='balance-pose'){
  const seated=state.posture==='seated',choose=posture=>{state.posture=posture;state.startedAt=null;refresh();};
  const standing=button('Standing pose',()=>choose('standing')),sitting=button('Seated pose',()=>choose('seated'));D.attr(standing,'aria-pressed',String(!seated));D.attr(sitting,'aria-pressed',String(seated));
  const started=Number.isFinite(state.startedAt)&&state.startedAt<=Date.now()?state.startedAt:null,remaining=started===null?10:Math.max(0,10-Math.floor((Date.now()-started)/1000)),clock=el('p',String(remaining)+' seconds','pose-clock');D.attr(clock,'role','status');D.attr(clock,'aria-live','polite');
  const finish=button('I held the pose',()=>{if(Number.isFinite(state.startedAt)&&Date.now()-state.startedAt>=10000)api.check({tried:true,heldSeconds:Math.floor((Date.now()-state.startedAt)/1000)});},'primary');D.prop(finish,'disabled',started===null||remaining>0);
  D.append(box,el('h3',p.name),standing,sitting,art(p,seated),el('p',seated?p.seated:p.instruction,'pose-instruction'),clock,button(started===null?'Start 10 seconds':'Restart timer',()=>{state.startedAt=Date.now();refresh();}),finish);
  if(started!==null&&remaining>0){const tick=()=>{if(!api.active()||api.local().varietyState?.startedAt!==started)return;const left=Math.max(0,10-Math.floor((Date.now()-started)/1000));D.text(clock,left+' seconds');D.prop(finish,'disabled',left>0);if(left>0)api.schedule(tick,Math.min(1000,10000-(Date.now()-started)),{key:'pose-countdown'});};api.schedule(tick,Math.min(1000,10000-(Date.now()-started)),{key:'pose-countdown'});}
 }
}
function createSpatial(api){
const {node,button,svgEl}=root.PuzzleDOM;
const {local,setLocal,arrayValue,save,check,isSolved}=api;
const refreshPuzzle=api.refresh,say=api.feedback;
const TRAIL_STYLES={
 paper:{color:'#1b8a5a',off:0,label:'Paper'},
 paw:{color:'#e07a22',off:-9,label:'Paw'},
 shoe:{color:'#3568c4',off:9,label:'Shoe'}
};
function renderSubsetSum(p,box){
 const validIds=p.items.map(x=>x.id),selected=Array.isArray(local().subset)?local().subset.filter((x,i,a)=>validIds.includes(x)&&a.indexOf(x)===i):[],history=Array.isArray(local().subsetUndo)?local().subsetUndo:[];
 const commit=next=>{local().subsetUndo=[...history,[...selected]].slice(-50);local().subset=next;save();refreshPuzzle();};
 const maxCols=Math.max(...p.items.map(x=>x.cols)),maxRows=Math.max(...p.items.map(x=>x.rows));
 const grid=node('div',undefined,'battery-grid');D.attr(grid,'role','group');D.attr(grid,'aria-label','Battery packs');
 D.style(grid,'--battery-max-cols',String(maxCols));D.style(grid,'--battery-max-rows',String(maxRows));
 for(const item of p.items){
  const on=selected.includes(item.id),b=button('',()=>commit(on?selected.filter(x=>x!==item.id):[...selected,item.id]),'secondary battery-pack'+(on?' is-selected':''));
  D.data(b,'subsetItem',item.id);D.attr(b,'aria-pressed',String(on));
  D.attr(b,'aria-label',`${item.label}: ${item.rows} rows of ${item.cols} cells${on?', selected':''}`);
  const header=node('div',undefined,'battery-pack-head');D.append(header,node('strong',item.label));
  const stage=node('div',undefined,'battery-cells-stage');
  const cells=node('div',undefined,'battery-cells');D.style(cells,'--cols',String(item.cols));
  for(let k=0;k<item.rows*item.cols;k++)D.append(cells,node('span','','battery-cell'));
  D.append(stage,cells);D.append(b,header,stage);D.append(grid,b);
 }
 const undo=button('Undo',()=>{if(!history.length)return;local().subset=history.at(-1);local().subsetUndo=history.slice(0,-1);save();refreshPuzzle();});D.prop(undo,'disabled',!history.length);
 const reset=button('Reset puzzle',()=>{local().subset=[];local().subsetUndo=[];save();refreshPuzzle();});D.prop(reset,'disabled',!selected.length&&!history.length);
 D.append(box,grid,node('p',selected.length?'Selected: '+selected.map(id=>p.items.find(x=>x.id===id).label).join(', '):'Tap battery packs to select them.','card-answer'),undo,reset,button('Check answer',()=>check(selected),'primary'));
}
function renderGridSelect(p,box){
 if(p.codeInput){
  if(p.moves&&p.moves.length){
   const row=node('div',undefined,'move-cards');D.attr(row,'role','list');D.attr(row,'aria-label','Moves: '+p.moves.map(m=>`${m.count} ${m.dir}`).join(', '));
   for(const m of p.moves){const card=node('div',undefined,'move-card');D.attr(card,'role','listitem');D.append(card,node('span',m.arrow,'move-arrow'),node('strong',String(m.count),'move-count'));D.append(row,card);}
   D.append(box,row);
  }
  const w=p.width,h=p.height,cellSize=56,mL=24,mT=24,W=mL+w*cellSize,H=mT+h*cellSize;
  const wrap=node('div',undefined,'grid-select-wrap grid-code-wrap');
  const svg=svgEl('svg',{viewBox:`0 0 ${W} ${H}`,role:'img',class:'grid-select-svg grid-code-svg','aria-label':p.gridAria||`${w} by ${h} numbered map`},wrap);
  for(let x=0;x<w;x++){const t=svgEl('text',{x:mL+x*cellSize+cellSize/2,y:16,'text-anchor':'middle','font-size':13,'font-weight':800,fill:'#355962'},svg);D.text(t,String(x+1));}
  for(let y=0;y<h;y++){const t=svgEl('text',{x:11,y:mT+y*cellSize+cellSize/2+5,'text-anchor':'middle','font-size':13,'font-weight':800,fill:'#355962'},svg);D.text(t,String(y+1));}
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const isStart=p.showStart!==false&&p.start&&p.start[0]===x&&p.start[1]===y,isFinish=p.finish&&p.finish[0]===x&&p.finish[1]===y;
   svgEl('rect',{x:mL+x*cellSize+2,y:mT+y*cellSize+2,width:cellSize-4,height:cellSize-4,rx:6,fill:isFinish?'#fff2cc':isStart?'#e8f3f8':'#fafcfb',stroke:'#c3d4d1','stroke-width':1.5},svg);
   if(isStart){const t=svgEl('text',{x:mL+x*cellSize+cellSize/2,y:mT+y*cellSize+15,'text-anchor':'middle','font-size':9.5,'font-weight':800,fill:'#1c4a58'},svg);D.text(t,p.startLabel||'START');}
   if(isFinish){const t=svgEl('text',{x:mL+x*cellSize+cellSize/2,y:mT+y*cellSize+cellSize/2+9,'text-anchor':'middle','font-size':24},svg);D.text(t,p.finishIcon||'✏️');}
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
    const sw=node('span','','trail-swatch');D.style(sw,'background',TRAIL_STYLES[k].color);
    D.append(item,sw,node('span',TRAIL_STYLES[k].label));D.append(legend,item);
   }
   D.append(wrap,legend);
  }
  D.append(box,wrap);
  const form=node('form',undefined,'answer-form'),inp=window.PuzzleControls.input({id:'gridCode',mode:'numeric',value:local().gridCode||'',maxLength:4});
  inp.placeholder=p.placeholder||'Enter code';D.attr(inp,'aria-label',p.placeholder||'Enter code');
  D.on(inp,'input',()=>{local().gridCode=inp.value;save();});
  D.append(form,inp,button('Check answer',()=>{},'primary'));
  D.query(form,'button').type='submit';
  D.on(form,'submit',e=>{e.preventDefault();check(inp.value);});
  D.append(box,form);
  return;
 }
 const picked=Array.isArray(local().gridPick)&&local().gridPick.length===2?local().gridPick:null,history=Array.isArray(local().gridUndo)?local().gridUndo:[];
 const commit=pt=>{local().gridUndo=[...history,picked].slice(-50);local().gridPick=pt;save();refreshPuzzle();};
 if(p.compass){const comp=node('p','↑ North (up) · ↓ South (down) · ← West (left) · → East (right)','compass-bar');D.append(box,comp);}
 if(p.steps&&p.steps.length){const ul=node('ul',undefined,'clues reasoning-facts');for(const st of p.steps)D.append(ul,node('li',st));D.append(box,ul);}
 const w=p.width,h=p.height,cellSize=56,W=w*cellSize,H=h*cellSize;
 const wrap=node('div',undefined,'grid-select-wrap');
 const svg=svgEl('svg',{viewBox:`0 0 ${W} ${H}`,role:'group',class:'grid-select-svg','aria-label':p.gridAria||`${w} by ${h} floor map`},wrap);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const isSel=picked&&picked[0]===x&&picked[1]===y,isStart=p.start&&p.start[0]===x&&p.start[1]===y,isFinish=p.finish&&p.finish[0]===x&&p.finish[1]===y;
  const g=svgEl('g',{'data-grid-cell':`${x},${y}`,role:'button',tabindex:isSolved()?-1:0,'aria-pressed':String(!!isSel),'aria-label':`Column ${x+1}, row ${y+1}${isStart?', start':''}${isFinish?', finish':''}${isSel?', selected':''}`},svg);
  svgEl('rect',{x:x*cellSize+2,y:y*cellSize+2,width:cellSize-4,height:cellSize-4,rx:6,fill:isSel?'#d5ebdf':isFinish?'#fff2cc':isStart?'#e8f3f8':'#fafcfb',stroke:isSel?'#156b5d':'#c3d4d1','stroke-width':isSel?3:1.5},g);
  if(isStart){const t=svgEl('text',{x:x*cellSize+cellSize/2,y:y*cellSize+16,'text-anchor':'middle','font-size':10,'font-weight':800,fill:'#24505e'},g);D.text(t,p.startLabel||'START');}
  if(isFinish){const t=svgEl('text',{x:x*cellSize+cellSize/2,y:y*cellSize+cellSize/2+8,'text-anchor':'middle','font-size':22},g);D.text(t,p.finishIcon||'✏️');}
  D.on(g,'click',()=>{if(!isSolved())commit([x,y]);});
  D.on(g,'keydown',e=>{if(!isSolved()&&['Enter',' '].includes(e.key)){e.preventDefault();commit([x,y]);}});
 }
 D.append(box,wrap);
 const undo=button('Undo',()=>{if(!history.length)return;local().gridPick=history.at(-1);local().gridUndo=history.slice(0,-1);save();refreshPuzzle();});D.prop(undo,'disabled',!history.length);
 const reset=button('Reset puzzle',()=>{local().gridPick=null;local().gridUndo=[];save();refreshPuzzle();});D.prop(reset,'disabled',!picked&&!history.length);
 D.append(box,node('p',picked?`Selected square: column ${picked[0]+1}, row ${picked[1]+1}`:'Tap a square on the map to choose it.','card-answer'),undo,reset,button('Check answer',()=>check(picked||[-1,-1]),'primary'));
}
function renderEqualSector(p,box){
 const validCuts=arr=>Array.isArray(arr)?[...new Set(arr.map(Number).filter(n=>Number.isInteger(n)&&n>=0&&n<p.directions&&(!p.availableDirections||p.availableDirections.includes(n+1))))]:[];
 const selected=validCuts(local().sectorCuts),history=Array.isArray(local().sectorHistory)?local().sectorHistory.map(validCuts):[];
 const commit=next=>{local().sectorHistory=[...history,[...selected]].slice(-50);local().sectorCuts=next;save();refreshPuzzle();};
 const svg=svgEl('svg',{viewBox:'0 0 260 260',role:'img',class:'sector-cake','aria-label':`Round chocolate cake with ${selected.length} of ${p.cuts} straight cuts selected`});
 svgEl('circle',{cx:130,cy:130,r:108,fill:'#f7e6c9',stroke:'#c79a56','stroke-width':4},svg);
 svgEl('circle',{cx:130,cy:130,r:96,fill:'#6c4129',stroke:'#4a2b19','stroke-width':4},svg);
 svgEl('circle',{cx:130,cy:130,r:86,fill:'none',stroke:'#8e5b3c','stroke-width':2,'stroke-dasharray':'6 6'},svg);
 for(let i=0;i<p.directions;i++){
  const rad=(i*Math.PI)/p.directions-Math.PI/2,x1=130+96*Math.cos(rad),y1=130+96*Math.sin(rad),x2=130-96*Math.cos(rad),y2=130-96*Math.sin(rad),on=selected.includes(i);
  svgEl('line',{x1,y1,x2,y2,stroke:on?'#fff4c2':'rgba(255,244,194,0.22)','stroke-width':on?5:1.5,'stroke-linecap':'round','stroke-dasharray':on?'none':'4 6'},svg);
  const lx=130+114*Math.cos(rad),ly=130+114*Math.sin(rad),t=svgEl('text',{x:lx,y:ly+4,'text-anchor':'middle','font-size':12,'font-weight':800,fill:on?'#175c4f':'#6a5d52'},svg);D.text(t,String(i+1));
 }
 svgEl('circle',{cx:130,cy:130,r:6,fill:'#f8d98c',stroke:'#4a2b19','stroke-width':2},svg);
 const status=node('p',`Cuts selected: ${selected.length} / ${p.cuts}`,'sector-status');D.attr(status,'role','status');
 const controls=node('div',undefined,'sector-controls');
 for(let i=0;i<p.directions;i++){
  if(p.availableDirections&&!p.availableDirections.includes(i+1))continue;
  const on=selected.includes(i),deg=Math.round(i*180/p.directions),b=button('',()=>commit(on?selected.filter(x=>x!==i):[...selected,i]),'secondary sector-cut-btn');
  D.data(b,'sectorCut',String(i));D.attr(b,'aria-pressed',String(on));D.attr(b,'aria-label',`Cut ${i+1} (${deg} degrees)${on?', selected':''}`);
  const mini=svgEl('svg',{viewBox:'0 0 32 32','aria-hidden':'true',class:'sector-cut-icon'});
  svgEl('circle',{cx:16,cy:16,r:13,fill:'#f7e6c9',stroke:'#7a5539','stroke-width':2},mini);
  const rad=(i*Math.PI)/p.directions-Math.PI/2;
  svgEl('line',{x1:16+11*Math.cos(rad),y1:16+11*Math.sin(rad),x2:16-11*Math.cos(rad),y2:16-11*Math.sin(rad),stroke:'#175c4f','stroke-width':3,'stroke-linecap':'round'},mini);
  D.append(b,mini,node('span','Cut '+(i+1)));D.append(controls,b);
 }
 const undo=button('Undo',()=>{if(!history.length)return;local().sectorCuts=history.at(-1);local().sectorHistory=history.slice(0,-1);save();refreshPuzzle();});D.prop(undo,'disabled',!history.length);
 const reset=button('Reset puzzle',()=>{local().sectorCuts=[];local().sectorHistory=[];save();refreshPuzzle();});D.prop(reset,'disabled',!selected.length&&!history.length);
 D.append(box,svg,status,controls,undo,reset,button('Check answer',()=>check(selected),'primary'));
}
function renderGrid(p,box){
{const givens=p.givens||Array(9).fill(0),values=arrayValue('grid',givens),grid=node('div',undefined,'grid-board');values.forEach((v,i)=>{const input=window.PuzzleControls.input();D.prop(input,'type','text');D.prop(input,'inputMode','numeric');D.prop(input,'maxLength',1);D.prop(input,'autocomplete','off');D.prop(input,'value',v?String(v):'');if(givens[i]){D.prop(input,'value',String(givens[i]));values[i]=givens[i];D.prop(input,'readOnly',true);D.addClass(input,'grid-given');}D.attr(input,'aria-label',`Row ${Math.floor(i/3)+1}, column ${i%3+1}${givens[i]?', given '+givens[i]:''}`);D.on(input,'input',()=>{const d=input.value.replace(/\D/g,'').slice(-1);D.prop(input,'value',d);values[i]=d?Number(d):0;setLocal('grid',values);if(!isSolved())say('');});D.append(grid,input);});const reset=button('Reset puzzle',()=>{const fresh=[...givens];setLocal('grid',fresh);say('');refreshPuzzle();});const checkBtn=button('Check answer',()=>check(values),'primary');D.append(box,grid,reset,checkBtn);return;}
}
return {subset:renderSubsetSum,grid:renderGridSelect,sector:renderEqualSector,numberGrid:renderGrid};
}
root.VarietyUI={createSpatial,supports:type=>types.includes(type),render};
})(window);
