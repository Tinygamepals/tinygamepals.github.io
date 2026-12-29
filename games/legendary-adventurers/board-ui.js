(function(root){'use strict';
const E=root.BoardEngine,views=new WeakMap();
const CLOCK_ANIMATION_MS=500,signedClockOffset=offset=>offset>=660?offset-720:(offset||0);
function clockAnimationEnabled(){return typeof root.requestAnimationFrame==='function'&&typeof root.performance?.now==='function'&&!root.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;}
function clockMotionOffset(motion,now){const t=Math.max(0,Math.min(1,(now-motion.start)/CLOCK_ANIMATION_MS));return motion.from+(motion.to-motion.from)*t*t*(3-2*t);}
function render(p,box,api){const current=p,copy=api.scene.widgetCopy||{},view=views.get(api.local())||{tool:'',turn:0,support:0};views.set(api.local(),view);let tool=view.tool,notice='';const supportViews={get:()=>view.turn,set:(_,n)=>{view.turn=n;}},checkButton=document.createElement('button'),undoButton=document.createElement('button');
function session(){return api.local().board;}
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function btn(text,action,cls='secondary'){return root.PuzzleControls.button(text,action,cls);}
function chooseTools(p){switch(p.mechanic){case'tile_placement':case'partition':return p.mechanic==='partition'?E.partitionNames(p):Object.keys(p.data.pieces);case'reflection':return['A','B','C','D','.'];case'graph_coloring':return p.data.colors;case'constraint_assignment':return p.data.gates;case'sequential_transform':return['red','green','blue','yellow'];case'latin_grid':return p.data.symbols;default:return[];}}
const marks={sun:'☀',moon:'☾',leaf:'♧',star:'★',red:'● R',green:'◆ G',blue:'▲ B',yellow:'★ Y',gold:'★',A:'★ A',B:'☾ B',C:'△ C',D:'◆ D','.':'·'};
const animalIcons={Bat:'🦇',Cat:'🐱',Owl:'🦉',Fox:'🦊',Frog:'🐸'};
function label(x){return marks[x]?marks[x]+(['sun','moon','leaf','star'].includes(x)?' '+x:''):String(x);}
function focusAction(name){const b=[...box.querySelectorAll('[data-action]')].find(b=>b.getAttribute('data-action')===name);if(b)b.focus({preventScroll:true});}
function beginClockMotion(before,after){if(p.mechanic!=='clock'||!p.data.minutes||before.state.offset===after.state.offset)return;if(!clockAnimationEnabled()){view.clockMotion=null;return;}const now=root.performance.now(),from=view.clockMotion?clockMotionOffset(view.clockMotion,now):signedClockOffset(before.state.offset);view.clockMotion={from,to:signedClockOffset(after.state.offset),start:now};}
function act(action,name){if(api.solved)return;const old=session(),next=E.reduce(current,old,action),unchanged=JSON.stringify(next.state)===JSON.stringify(old.state),clockTest=p.mechanic==='clock'&&['clock-move','clock-reset'].includes(action.kind);if(clockTest&&unchanged)return;beginClockMotion(old,next);notice=unchanged?'That move cannot change the board. Try another move or use Undo.':'';api.local().board=next;api.render();if(!clockTest)api.feedback(notice);if(name)focusAction(name);}
function control(text,action,name,cls='secondary'){const b=btn(text,()=>act(action,name),cls);if(name)b.setAttribute('data-action',name);return b;}
function svg(w,h,title){const n=document.createElementNS('http://www.w3.org/2000/svg','svg');n.setAttribute('viewBox',`0 0 ${w} ${h}`);n.setAttribute('role','img');n.setAttribute('aria-label',title);n.classList.add('bonus-art');return n;}
function shape(parent,tag,attrs,text){const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,String(v));if(text!==undefined)n.textContent=text;parent.append(n);return n;}
// Graph-coloring palette and nodes share exactly the same paint colors.
const graphInk={red:'#cb665d',blue:'#72a8cf',green:'#70ac8a',gold:'#e7bd56',sun:'#f4d36e',moon:'#8fb7e0',leaf:'#7ec19a',star:'#c49ee2'};
function palette(p,box){const values=chooseTools(p);if(!values.length)return;if(p.mechanic==='partition'){if(!values.includes(tool)||E.partitionFull(p,session().state,tool))tool='';}else if(!values.includes(tool))tool=values[0];const coloring=p.mechanic==='graph_coloring',equal=coloring||['reflection','latin_grid','sequential_transform'].includes(p.mechanic);const area=el('div',undefined,'bonus-palette'+(equal?' bonus-palette--equal':''));if(equal)area.style.setProperty('--tool-count',String(values.length));area.setAttribute('role','group');area.setAttribute('aria-label','Choose what to place');for(const value of values){const b=btn(p.mechanic==='tile_placement'||p.mechanic==='partition'?value==='dot'?'dot · 1 square':value==='I'?'I · 2 squares':value==='L'?'L · 3 squares':(p.data.piecePrefix||'Garden ')+value:label(value),()=>{tool=value;view.tool=value;api.render();focusAction('tool-'+value);},'bonus-tool');b.setAttribute('data-action','tool-'+value);b.disabled=E.partitionFull(p,session().state,value);b.setAttribute('aria-pressed',String(!b.disabled&&tool===value));if(coloring){b.classList.add('graph-color-pill');b.style.setProperty('--graph-paint',graphInk[value]);b.setAttribute('aria-label',value);b.textContent=marks[value]?.split(' ')[0]||value;}if(p.mechanic==='partition'){const text=b.textContent;b.textContent='';b.append(el('span',text));b.classList.add('partition-tool');}area.append(b);}box.append(area);return area;}
// Each renderer owns placement: reference material stays outside the editing group.
function placement(p,box,instruction){const group=el('div',undefined,'bonus-placement');if(instruction)group.append(el('p',instruction,'placement-instruction'));palette(p,group);box.append(group);return group;}
function board(box,cols,count,draw,aria='Puzzle board'){const wrap=el('div',undefined,'bonus-scroll'),grid=el('div',undefined,'bonus-board');grid.style.setProperty('--cols',String(cols));grid.style.setProperty('--rows',String(Math.ceil(count/cols)));grid.setAttribute('role','group');grid.setAttribute('aria-label',aria);for(let i=0;i<count;i++)grid.append(draw(i));wrap.append(grid);box.append(wrap);return grid;}
function cell(text,action,i,aria,selected=false){const b=control(text,action,'cell-'+i,'bonus-cell');b.setAttribute('aria-label',aria);b.setAttribute('aria-pressed',String(selected));return b;}
function rowTokens(box,items,title){const area=el('div',undefined,'bonus-token-row');area.setAttribute('aria-label',title);for(const item of items)area.append(el('span',label(item),'bonus-token'));box.append(area);}
function list(box,texts){const ul=el('ul',undefined,'bonus-rules');for(const text of texts)ul.append(el('li',text));box.append(ul);}
function summary(box,text){box.append(el('p',text,'bonus-live'));}
// Label only the original Front and Right edges when visible; rotate labels with the model, never label a flat photo.
function orientationLabels(art,front,right,angle,turn=0){const sides=[['Front','Right'],['Right',null],[null,null],[null,'Front']][((turn%4)+4)%4];for(const [name,[x,y],rotation] of [[sides[0],front,angle],[sides[1],right,-angle]].filter(([name])=>name))shape(art,'text',{x,y,transform:`rotate(${rotation} ${x} ${y})`,'text-anchor':'middle','font-size':18,'font-weight':700,fill:'#2d5960','data-orientation':name.toLowerCase()},name);}
function drawCubeFaces(art,model){
 const points=ps=>ps.map(point=>point.join(',')).join(' ');
 for(const floor of model.floors)shape(art,'polygon',{points:points(floor.points),fill:floor.marked?'#eee4fb':'#f2f5f3',stroke:floor.marked?'#6a459c':'#c3d5cf','stroke-width':floor.marked?2:1});
 const colors={right:'#6faea7',left:'#a4d1c8',top:'#d9eee7'},marked={right:'#7653a2',left:'#ad8bd0',top:'#e0cef4'};
 for(const face of model.faces)shape(art,'polygon',{points:points(face.points),fill:(face.marked?marked:colors)[face.side],stroke:face.marked?'#49306f':'#2d5960','stroke-width':1.6,'stroke-linejoin':'round','data-stack':face.source.join(','),'data-side':face.side});
}
function supportModel(box,heights,damaged,turn,title,fixed=false){
 const marks=damaged==null?[]:Array.isArray(damaged?.[0])?damaged:[damaged];
 const model=window.IsometricCubes.geometry(heights,damaged,turn),art=svg(360,320,title+'. Turn to inspect hidden cubes. Front and Right labels follow the original edges when visible.'+(marks.length>2?' A through D mark the adjustable stacks.':marks.length>1?' A and B mark the adjustable stacks.':marks.length?' The star marks the adjustable stack.':''));art.classList.add('support-model');art.setAttribute('data-turn',String(model.turn));
 drawCubeFaces(art,model);
 const labels=model.markers.length>1?['A','B','C','D']:['★'];
 model.markers.forEach((m,i)=>{const [x,y]=m.flag,[ax,ay]=m.anchor;shape(art,'line',{x1:x,y1:y+12,x2:ax,y2:ay-3,stroke:'#67438f','stroke-width':1.5,'stroke-dasharray':'3 4',opacity:.7});const badge=shape(art,'circle',{cx:x,cy:y,r:15,fill:'#f4edfc',stroke:'#67438f','stroke-width':1.5});badge.classList.add('support-marker');shape(art,'text',{x,y:y+6,'text-anchor':'middle','font-size':labels[i]==='★'?21:16,'font-weight':'800',fill:'#58377d'},labels[i]);});
 orientationLabels(art,[132,288],[228,288],28,model.turn);
 box.append(art);
}
function modelTurnControls(p){const turns=el('div',undefined,'bonus-actions support-edit-controls');for(const [text,delta]of [['Turn left',-1],['Turn right',1]]){const name=delta<0?'view-left':'view-right',b=btn(text,()=>{supportViews.set(p.id,((supportViews.get(p.id)||0)+delta+4)%4);api.render();});b.setAttribute('data-action',name);b.setAttribute('data-view-turn','true');turns.append(b);}return turns;}
function renderWidget(p,s,box){checkButton.disabled=false;const d=p.data,m=p.mechanic,copy=api.scene.widgetCopy||{};
 // Partition and tile fitting share the same visual editor, but retain independent validation and history.
 if(m==='partition'){
  const pieces=E.partitionNames(p).map(id=>({id,shape:d.shape})),marker=i=>d.lanterns.some(([x,y])=>y*d.width+x===i)?d.markerIcon||'🏮':'';
  const available=id=>pieces.some(piece=>piece.id===id)&&!E.partitionFull(p,s,id);
  if(tool!=='erase'&&!pieces.some(piece=>piece.id===tool))tool=pieces[0].id;
  view.tool=tool;view.partitionTurns ||= {};
  const editor=el('div',undefined,'bonus-placement');
  editor.append(el('p','Choose a piece, then tap its squares.','placement-instruction'));
  const {palette,tools,scroll}=root.VarietyUI.renderFitGrid(editor,pieces,d.width,s.cells,tool,view.partitionTurns,{
   select:id=>{view.tool=id;api.render();focusAction('tool-'+id);},
   rotate:()=>{view.partitionTurns[tool]=((view.partitionTurns[tool]||0)+1)%4;api.render();},
   erase:()=>{view.tool='erase';api.render();},
   paint:i=>{const old=s.cells[i];if(tool==='erase'||old===tool||old&&E.partitionFull(p,s,old)){if(old)act({kind:'paint',index:i,value:old},'cell-'+i);return;}if(old){api.feedback('Erase that square first.');return;}act({kind:'paint',index:i,value:tool},'cell-'+i);},
   marker,
   decoratePiece:(node,id)=>{node.dataset.action='tool-'+id;},
   decorateCell:(node,i,id)=>{node.dataset.action='cell-'+i;if(id)node.dataset.piece=id;}
  });
  editor.append(palette,tools,scroll);box.append(editor);return;
 }
 if(m==='tile_placement'){
  const w=d.board[0].length,h=d.board.length;
  list(box,d.rules||['L piece: three squares in a bent corner. I piece: two beside one another. Dot: one square.','Choose a piece, then tap its squares; tap again to erase. Pieces may rotate.']);
  const editor=placement(p,box);
  board(editor,w,w*h,i=>{const value=s.cells[i],b=cell(value||'',{kind:'paint',index:i,value:tool},i,`Column ${i%w+1}, row ${Math.floor(i/w)+1}, ${value||'empty'}`,!!value);if(value)b.dataset.piece=value;return b;});return;
 }
 // Canonical row reflection template: Oliver’s Mirror Mail; each answer stays on one left-aligned row.
 if(m==='arrow_reflection'){
  const ref=el('div',undefined,'mirror-prompt'),row=el('div',undefined,'arrow-row');for(const a of d.row)row.append(el('span',a,'arrow-card'));
  const mirror=el('div',undefined,'mirror-line');mirror.append(el('span','Mirror','mirror-tag'));ref.append(row,mirror);box.append(ref);
  const choices=el('div',undefined,'choices illustrated-choices illustrated-choices--arrows');
  d.options.forEach((arrows,i)=>{const value=arrows.join(''),b=control('',{kind:'arrow-choice',value},'arrow-'+i,'choice illustrated-choice arrow-choice');b.setAttribute('aria-pressed',String(s.choice===value));b.setAttribute('aria-label',String.fromCharCode(65+i)+': '+arrows.join(', '));b.append(el('strong',String.fromCharCode(65+i),'choice-card-title'));const line=el('div',undefined,'arrow-row');for(const a of arrows)line.append(el('span',a,'arrow-card'));b.append(line);choices.append(b);});box.append(choices);return;
 }
 // Both grid tiers use 3×3; Legendary edits only the missing clues on both cards.
 if(m==='reflection'&&d.mirrored){
  const editor=el('div',undefined,'bonus-placement');editor.append(el('p','Use clues from both cards to fill every missing square. A dot means empty; a question mark means missing.','placement-instruction'));palette(p,editor);
  const clues=[...d.grid.join(''),...d.mirrored.join('')],pair=el('div',undefined,'mirror-pair');
  for(let side=0;side<2;side++){const part=el('div',undefined,'mirror-pair-card');part.append(el('h3',side?'Reflection':'Original'));board(part,3,9,i=>{const index=side*9+i,v=s.cells[index],aria=(side?'Reflection':'Original')+' row '+(Math.floor(i/3)+1)+', column '+(i%3+1)+': '+(v==='?'?'missing':label(v));if(clues[index]!=='?'){const fixed=el('span',label(v),'bonus-reference-cell');fixed.setAttribute('aria-label',aria);return fixed;}const b=cell(label(v),{kind:'paint',index,value:tool},index,aria,v!=='?');b.classList.add('mirror-editable');return b;});pair.append(part);}editor.append(pair);box.append(editor);return;
 }
 if(m==='reflection'){box.append(el('h3','Original card'));const ref=el('div',undefined,'bonus-mirror-reference');board(ref,d.grid[0].length,d.grid.length*d.grid[0].length,i=>el('span',label(d.grid.join('')[i]),'bonus-reference-cell'),'Original rune card');ref.append(el('span','║ Mirror','bonus-mirror'));box.append(ref);box.append(el('h3','Your mirror image'));const editor=el('div',undefined,'bonus-placement');editor.append(el('p','Choose a symbol below, then tap a square in your mirror image.','placement-instruction'));const paletteRow=el('div',undefined,'bonus-mirror-track');palette(p,paletteRow);editor.append(paletteRow);const answer=el('div',undefined,'bonus-mirror-answer');editor.append(answer);board(answer,3,9,i=>cell(label(s.cells[i]),{kind:'paint',index:i,value:tool},i,`Reflection row ${Math.floor(i/3)+1}, column ${i%3+1}: ${s.cells[i]}`,s.cells[i]!=='.'));box.append(editor);return;}
 if(m==='weighted_path'){const w=d.grid[0].length;board(box,w,d.grid.length*w,i=>{const x=i%w,y=Math.floor(i/w),visited=s.path.some(c=>c[0]===x&&c[1]===y),last=s.path.at(-1),here=last[0]===x&&last[1]===y;return el('span',(here?'🐾 ':eqCell([x,y],d.end)?'⚑ ':'')+d.grid[y][x],visited?'bonus-reference-cell visited':'bonus-reference-cell');}).classList.add('route-grid-board');const controls=el('div',undefined,'bonus-actions direction-controls');controls.append(control('Down',{kind:'move',value:'D'},'down'),control('Right',{kind:'move',value:'R'},'right'));box.append(controls);summary(box,`Energy used: ${E.pathInfo(p,s.path).cost}. The start is free.`);return;}
 if(m==='restricted_navigation'){
  const turnReq=E.needsTurnCount(p);
  if(turnReq)box.append(el('h3','1. Program Beta'));
  box.append(el('p',copy.robotInstruction||'Guide Beta to the medicine using as few commands as possible. Beta starts facing right and can only move forward or turn left.','robot-instructions'));
  const r=E.robot(p,s.commands),w=d.grid[0].length,arrows=['↑','→','↓','←'];
  board(box,w,d.grid.length*w,i=>{const x=i%w,y=Math.floor(i/w),isRobot=x===r.x&&y===r.y,isWall=d.grid[y][x]==='#',isWay=d.waypoint&&eqCell([x,y],d.waypoint)&&!r.collected,isGoal=eqCell([x,y],d.goal);return el('span',isRobot?'🤖 '+arrows[r.dir]:isWall?'×':isWay?(copy.waypointIcon||'🔧'):isGoal?(copy.robotGoalIcon||'⚑'):'·',isWall?'bonus-reference-cell wall':'bonus-reference-cell');},'Robot grid. '+(d.waypoint?(r.collected?'Wrench collected. ':'Wrench at column '+(d.waypoint[0]+1)+', row '+(d.waypoint[1]+1)+'. '):'')+'Goal at column '+(d.goal[0]+1)+', row '+(d.goal[1]+1)+'.').classList.add('route-grid-board');
  const controls=el('div',undefined,'bonus-actions');controls.append(control('Forward',{kind:'command',value:'F'},'forward'),control('Turn left',{kind:'command',value:'L'},'left'));box.append(controls);
  if(d.waypoint)summary(box,r.collected?'Wrench: collected 🔧':'Wrench: not yet collected');
  if(!turnReq)return;
  box.append(el('h3','2. Count the left turns'));
  const form=el('form',undefined,'answer-form'),label=el('label',copy.turnQuestion||'How many left turns does Beta need in your shortest program?','robot-instructions'),input=root.PuzzleControls.input({mode:'numeric'});input.id='robotLeftTurns';label.htmlFor=input.id;input.inputMode='numeric';input.autocomplete='off';input.maxLength=64;input.value=session().leftTurnEntry??'';
  input.addEventListener('input',()=>{api.local().board=E.reduce(p,session(),{kind:'left-turn-answer',value:input.value});notice='';document.getElementById('feedback').textContent='';});form.append(label,input);form.addEventListener('submit',event=>{event.preventDefault();checkButton.click();});box.append(form);return;
 }
 if(m==='layer_order'){const art=svg(350,290,'Four overlapping rugs: moon underneath star, sun and leaf. Observe the visible overlapping edges.'),fills={moon:'#b7c9f0',star:'#f5d888',sun:'#efa890',leaf:'#a4d5b5'};for(const name of d.bottomToTop){const [x,y,w,h]=d.rectangles[name];shape(art,'rect',{x:25+x*32,y:20+y*32,width:w*32,height:h*32,rx:5,fill:fills[name],stroke:'#244b55','stroke-width':3});shape(art,'text',{x:32+x*32,y:42+y*32,fill:'#183d48','font-size':17},label(name));}box.append(art);pickOrder(box,d.bottomToTop,s.order);box.append(root.PuzzleControls.orderedAnswer(s.order,{emptyText:'Tap the rugs in lifting order.'}));return;}
 // The shared block-photo template keeps the two 3-column grids compact on every viewport.
 if(m==='top_view'){
  const model=el('div',undefined,'block-photo-model');supportModel(model,d.heights,null,supportViews.get(p.id)||0,copy.modelDescription||'Block model');box.append(model,modelTurnControls(p));
  const pair=el('div',undefined,'block-photo-grids'),plan=el('section'),answer=el('section');
  plan.append(el('h3','Block heights'),el('p','Numbers show how many blocks are stacked.','block-photo-description'),el('p','Back','block-photo-direction'));
  const w=d.heights[0].length;board(plan,w,d.heights.length*w,i=>el('span',String(d.heights.flat()[i]),'bonus-reference-cell'),'Block heights');
  plan.append(el('p','Front','block-photo-direction'));
  const photo=E.blockPhoto(d),dir=d.direction||'top';
  answer.append(el('h3','Your picture'),el('p','Tap the squares that show blocks.','block-photo-description'),el('p',dir.charAt(0).toUpperCase()+dir.slice(1)+' view','block-photo-direction'));
  board(answer,photo.width,photo.width*photo.height,i=>cell(s.selected.includes(i)?'■':'·',{kind:'toggle',index:i},i,`Photo column ${i%photo.width+1}, row ${Math.floor(i/photo.width)+1}${s.selected.includes(i)?', marked':', empty'}`,s.selected.includes(i)),'Photo answer');
  if(dir!=='top')answer.append(el('p','Bottom row = ground','map-note'));
  pair.append(plan,answer);box.append(pair);return;
 }
 if(m==='resource_exchange'||m==='resource_optimization'){const sparkLabel=copy.resourceNames?.spark||'sparks',moonLabel=copy.resourceNames?.moon||'moons',items=m==='resource_exchange'?s.inventory:{spark:s.sparks,moon:s.moons,egg:s.eggs};rowTokens(box,Object.entries(items).map(([k,v])=>`${v} ${copy.resourceNames?.[k]||k}`),'Your resources');const controls=el('div',undefined,'bonus-trades');if(m==='resource_exchange')d.rules.forEach(([n,from,k,to],i)=>controls.append(control(`${n} ${from} ⇢ ${k} ${to}`,{kind:'trade',index:i},'trade-'+i)));else{d.trades.forEach(([cost,gain],i)=>controls.append(control(`${cost} ${sparkLabel} ⇢ ${gain} ${moonLabel}`,{kind:'trade',index:i},'trade-'+i)));controls.append(control(`${d.moonsPerEgg} ${moonLabel} ⇢ 1 ${copy.eggName||'egg'}`,{kind:'trade',index:2},'trade-2'));}box.append(controls);return;}
 if(m==='balance'){
  rowTokens(box,['moon = 2 feathers','sun = moon + feather'],'Balance rules');const art=svg(360,170,'Two suns and one moon on the left; an unknown number of feathers on the right. This diagram stays still.');art.classList.add('balance-scale-art');shape(art,'path',{d:'M180 55 L150 145 L210 145 Z',fill:'#8db9ad',stroke:'#244b55','stroke-width':3});const group=shape(art,'g',{transform:'rotate(-10 180 55)'});shape(group,'path',{d:'M50 55 H310 M65 55 V110 M295 55 V110',stroke:'#244b55','stroke-width':5,fill:'none'});shape(group,'text',{x:5,y:135,fill:'#183d48','font-size':20},'☀ ☀ ☾');shape(group,'text',{x:235,y:135,fill:'#183d48','font-size':18},'? feathers');
  const form=el('form',undefined,'answer-form'),label=el('label','How many feathers on the right?'),input=root.PuzzleControls.input({mode:'numeric'});input.id='featherAnswer';label.htmlFor=input.id;input.inputMode='numeric';input.autocomplete='off';input.maxLength=4;input.value=s.count?String(s.count):'';checkButton.disabled=!input.value;
  input.addEventListener('input',()=>{const valid=/^\d{1,4}$/.test(input.value);api.local().board=E.reduce(p,session(),{kind:'feather-answer',value:valid?Number(input.value):0});notice='';checkButton.disabled=!valid;undoButton.disabled=!session().undo.length;document.getElementById('feedback').textContent='';});form.append(label,input);form.addEventListener('submit',event=>{event.preventDefault();checkButton.click();});box.append(art,form);return;
 }
 if(m==='ordering'||m==='reverse_swaps'){
  const names=m==='reverse_swaps'?d.final:d.characters;
  if(m==='reverse_swaps'){box.append(el('h3','The final seats'),root.PuzzleControls.cardRow(d.final,{icon:name=>animalIcons[name]||'',label:String,ariaLabel:'Final animal row'}));list(box,d.swaps.map(([a,b],i)=>`Swap ${i+1}: seats ${a} and ${b}.`));}
  else list(box,['Cat is first.','Frog is immediately after Owl.','Fox is not beside Cat.']);
  // Unoccupied slots have no visible empty caption; keep the accessible label.
  const seats=Array.from({length:names.length},(_,i)=>s.order[i]||''),pool=el('div',undefined,'seat-pool'),row=el('div',undefined,'seat-destinations');
  box.append(el('p','Choose an animal, then tap a numbered seat. Tap a seated animal to select it; tap its seat again to return it to the pool.','placement-instruction'));
  // Placement contract: keep used sources visible and disabled; select placed pieces at their destination.
  // Selection alone updates shared aria-pressed styling without rebuilding the board.
  const selectSeat=name=>{if(api.solved)return;view.seatTool=name;for(const b of pool.children)b.setAttribute('aria-pressed',String(!b.disabled&&b.dataset.seatAnimal===name));for(const b of row.children)b.setAttribute('aria-pressed',String(!!name&&b.dataset.seatedAnimal===name));};
  for(const name of names){const b=btn('',()=>selectSeat(name),'secondary seat-animal');b.dataset.seatAnimal=name;b.dataset.action='seat-tool-'+name;b.disabled=seats.includes(name);b.classList.toggle('seat-in-pool',!b.disabled);b.setAttribute('aria-pressed',String(!b.disabled&&view.seatTool===name));b.append(el('span',animalIcons[name]||'', 'activity-icon'),el('span',name));pool.append(b);}
  seats.forEach((name,i)=>{const b=btn('',()=>{if(view.seatTool){const chosen=view.seatTool;view.seatTool='';act({kind:'seat',index:i,value:chosen},'seat-'+i);}else if(name)selectSeat(name);},'secondary seat-destination');b.dataset.action='seat-'+i;b.dataset.seatedAnimal=name;b.setAttribute('aria-pressed',String(!!name&&view.seatTool===name));b.setAttribute('aria-label','Seat '+(i+1)+': '+(name||'empty'));b.append(el('strong','Seat '+(i+1)),el('span',animalIcons[name]||'·','activity-icon'),el('span',name||''));row.append(b);});box.append(pool,row);return;
 }
 if(m==='sequential_transform'){box.append(el('h3','Before the spells'));rowTokens(box,d.initial,'Starting rune row');box.append(el('h3','The three spells'));list(box,['1. All red runes become blue, and all blue runes become red.','2. Green becomes yellow.','3. Swap the first and last runes.']);box.append(el('h3','Your prediction'));const editor=placement(p,box,'Choose a rune below, then tap a square to place it.');board(editor,s.row.length,s.row.length,i=>cell(label(s.row[i]),{kind:'paint',index:i,value:tool},i,`Rune ${i+1}: ${s.row[i]}`,false));return;}
 if(m==='coordinate_decode'){if(d.steps){const dirText={up:'↑ Up',down:'↓ Down',left:'← Left',right:'→ Right'};rowTokens(box,['Start: '+d.columns[d.start[0]]+d.rows[d.start[1]],...d.steps.map(step=>dirText[step])],'Start square and moves');}else rowTokens(box,d.coordinates,'Coordinates');const chart=el('div',undefined,'coordinate-chart');chart.style.setProperty('--cols',d.columns.length);chart.setAttribute('role','group');chart.setAttribute('aria-label','Letter chart');chart.append(el('span'));for(const col of d.columns)chart.append(el('span',col,'coordinate-axis'));d.grid.forEach((row,y)=>{chart.append(el('span',String(d.rows[y]),'coordinate-axis'));Array.from(row).forEach((letter,x)=>{const i=y*d.columns.length+x,coordinate=d.columns[x]+d.rows[y];chart.append(cell(letter,{kind:'coordinate',index:i},i,coordinate+', letter '+letter,s.taps.includes(i)));});});box.append(chart);summary(box,'Collected: '+(s.taps.map(i=>d.grid[Math.floor(i/d.columns.length)][i%d.columns.length]).join('')||'none'));return;}
 if(m==='clock'){
  const [h,m]=d.start.split(':').map(Number),target=signedClockOffset(s.offset),art=svg(300,260,d.mirrored?'Mirror reflection of an analog clock':'Analog clock');
  if(view.clockMotion&&(!clockAnimationEnabled()||view.clockMotion.to!==target))view.clockMotion=null;
  const motion=view.clockMotion;
  const cx=150,cy=128,r=110;art.setAttribute('data-clock','');
  const face=shape(art,'g',d.mirrored?{transform:`translate(${cx*2} 0) scale(-1 1)`}:{});
  shape(face,'circle',{cx,cy,r,fill:'#f1f8f3',stroke:'#2c6665','stroke-width':5,'data-clock-face':''});
  for(let n=0;n<60;n++){const a=n*Math.PI/30,outer=103,inner=n%5===0?97:101;shape(face,'path',{d:`M ${cx+outer*Math.sin(a)} ${cy-outer*Math.cos(a)} L ${cx+inner*Math.sin(a)} ${cy-inner*Math.cos(a)}`,stroke:'#2c6665','stroke-width':n%5===0?2:1,fill:'none'});}
  for(let n=1;n<=12;n++){const angle=n*Math.PI/6;shape(face,'text',{x:cx+82*Math.sin(angle),y:cy+6-82*Math.cos(angle),'text-anchor':'middle','font-size':17,fill:'#183d48'},n);}
  // Shared absolute paths and hub; see board-registry.js for the full contract.
  const hands=[['hour',53,7,360],['minute',76,4,30]].map(([name,length,width,denominator])=>({length,denominator,path:shape(face,'path',{fill:'none',stroke:'#244b55','stroke-width':width,'stroke-linecap':'round','data-clock-hand':name})}));
  function drawHands(offset){const minutes=h*60+m+offset;for(const {length,denominator,path}of hands){const angle=minutes*Math.PI/denominator;path.setAttribute('d',`M ${cx} ${cy} L ${cx+length*Math.sin(angle)} ${cy-length*Math.cos(angle)}`);}}
  drawHands(motion?clockMotionOffset(motion,root.performance.now()):target);
  shape(face,'circle',{cx,cy,r:5,fill:'#244b55','data-clock-hub':''});
  if(motion){const frame=now=>{if(!art.isConnected||view.clockMotion!==motion)return;drawHands(clockMotionOffset(motion,now));if(now-motion.start<CLOCK_ANIMATION_MS)root.requestAnimationFrame(frame);else{view.clockMotion=null;drawHands(target);}};root.requestAnimationFrame(frame);}
  const form=el('form',undefined,'answer-form'),label=el('label','Enter the time (H:MM)'),input=root.PuzzleControls.input({id:'clockAnswer',mode:'text',value:s.answer,maxLength:5});label.htmlFor=input.id;input.placeholder='H:MM';
  input.addEventListener('input',()=>{api.local().board=E.reduce(p,session(),{kind:'clock-answer',value:input.value});undoButton.disabled=!session().undo.length;document.getElementById('feedback').textContent='';});
  form.append(label,input);form.addEventListener('submit',e=>{e.preventDefault();checkButton.click();});box.append(art);
  // Only elapsed-time questions offer optional clock manipulation; validation always uses d.start.
  if(d.minutes){const experiment=el('section',undefined,'clock-experiment'),heading=el('h3','Test the clock (±1 hr)'),controls=el('div',undefined,'clock-test-controls');controls.setAttribute('role','group');controls.setAttribute('aria-label','Test the clock');const back=control('−30 min',{kind:'clock-move',value:-30},'clock-backward'),forward=control('+30 min',{kind:'clock-move',value:30},'clock-forward'),resetClock=control('Reset',{kind:'clock-reset'},'clock-reset');back.setAttribute('aria-label','Move backward 30 minutes');forward.setAttribute('aria-label','Move forward 30 minutes');resetClock.setAttribute('aria-label','Reset clock');back.disabled=!E.clockMoveAllowed(s.offset,-30);forward.disabled=!E.clockMoveAllowed(s.offset,30);controls.append(back,forward,resetClock);experiment.append(heading,controls);box.append(experiment);}
  box.append(form);return;
 }
 // Canonical fold/unfold UI: Snowflakes for Breakfast. Folded 2×2 and unfolded sheet share cell scale; show only actual creases.
 if(m==='fold_unfold'){const w=d.width,h=d.height;box.append(el('h3','Punched holes in the folded sheet'));const refGrid=board(box,2,4,i=>el('span',d.holes.some(([x,y])=>y*2+x===i)?'○ hole':'·','bonus-reference-cell'));refGrid.classList.add('bonus-board--scaled');refGrid.style.setProperty('--full-cols',String(w));list(box,[h===4?'First: fold right onto left. Then: bottom onto top.':'Fold right onto left once.','Predict before unfolding. Every punched hole goes through all layers.']);box.append(el('h3','Your unfolded sheet'));board(box,w,w*h,i=>{const b=cell(s.selected.includes(i)?'○':'·',{kind:'toggle',index:i},i,`Sheet column ${i%w+1}, row ${Math.floor(i/w)+1}${s.selected.includes(i)?', hole':', no hole'}`,s.selected.includes(i));if(i%w===1)b.style.borderRight='4px dashed #658d9a';if(h===4&&Math.floor(i/w)===1)b.style.borderBottom='4px dashed #658d9a';return b;});return;}
 if(m==='graph_coloring'){
  palette(p,box);const positions=d.positions||[[65,50],[210,35],[145,150],[285,140],[220,245]],art=svg(350,285,(d.theme==='flowers'?'Flower garden vines. Connections: ':'Connected lanes. Connections: ')+d.edges.map(e=>Array.from(e).join(' to ')).join(', ')),ink=graphInk;
  art.setAttribute('role','group');
  for(const edge of d.edges){const a=positions[d.nodes.indexOf(edge[0])],b=positions[d.nodes.indexOf(edge[1])];shape(art,'line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:d.theme==='flowers'?'#4e8d62':'#6c9594','stroke-width':4});}
  d.nodes.forEach((name,i)=>{const [x,y]=positions[i],g=shape(art,'g',{role:'button',tabindex:api.solved?-1:0,'data-action':'node-'+i,'aria-label':(d.theme==='flowers'?'Flower ':'Lane ')+name+': '+(s.colors[i]||'unpainted')+'. Paint with '+tool});if(d.theme==='flowers')for(let k=0;k<5;k++){const a=k*2*Math.PI/5-Math.PI/2;shape(g,'circle',{cx:(x+22*Math.cos(a)).toFixed(1),cy:(y+22*Math.sin(a)).toFixed(1),r:12,fill:ink[s.colors[i]]||'#edf5ef',stroke:'#285a5c','stroke-width':2});}shape(g,'circle',{cx:x,cy:y,r:26,fill:ink[s.colors[i]]||'#edf5ef',stroke:'#285a5c','stroke-width':3});shape(g,'text',{x,y:y+5,'text-anchor':'middle','font-size':19,fill:'#183d48'},name);const paint=()=>act({kind:'paint',index:i,value:tool},'node-'+i);g.addEventListener('click',paint);g.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();paint();}});});box.append(art);return;
 }
 if(m==='domino_chain'){
  const info=E.domino(p,s.chain),rotatable=E.dominoCanRotate(p);rowTokens(box,[`${copy.startLabel||'Clock'} ${d.start}`,...info.placed.map(v=>v.join(' | ')),`${copy.endLabel||'Bell'} ${d.end}`],'Your chain');
  if(s.chain.includes(view.stoneTool))view.stoneTool=null;
  const controls=el('div',undefined,'bonus-actions domino-palette');d.stones.forEach((stone,i)=>{const flipped=rotatable&&view.stoneFlips?.[i],ends=flipped?[...stone].reverse():stone,b=btn(ends.join(' | '),()=>{if(!rotatable){if(stone[0]!==info.end){api.feedback('That end does not match the chain. Choose another link.');return;}act({kind:'stone',index:i},'');return;}view.stoneTool=i;api.render();},'secondary');b.dataset.action='stone-'+i;b.disabled=s.chain.includes(i);b.setAttribute('aria-pressed',String(view.stoneTool===i));controls.append(b);});box.append(controls);
  if(!rotatable)return;
  const index=view.stoneTool,selected=Number.isInteger(index)&&!s.chain.includes(index),actions=el('div',undefined,'bonus-actions'),turn=btn(copy.rotateLabel||'Turn selected link',()=>{if(!selected)return;view.stoneFlips={...view.stoneFlips,[index]:!view.stoneFlips?.[index]};api.render();}),connect=btn(copy.connectLabel||'Connect link',()=>{if(!selected)return;const stone=rotatable&&view.stoneFlips?.[index]?[...d.stones[index]].reverse():d.stones[index];if(stone[0]!==info.end){api.feedback(rotatable?'That end does not match the chain. Turn the link or choose another one.':'That end does not match the chain. Choose another link.');return;}view.stoneTool=null;act({kind:'stone',index},'');});turn.dataset.action='turn-link';connect.dataset.action='connect-link';turn.disabled=connect.disabled=!selected;if(rotatable)actions.append(turn);actions.append(connect);box.append(actions);return;
 }
 if(m==='cycle_prediction'){
  // Canonical UI template: Beta and the Delivery Disaster / Catch That Robot! (patrol-clock).
  // All tiers share this directed loop and distinct-station choices; scale circles to keep arrows clear.
  const named=!!d.stationNames,loop=svg(420,named?170:165,'Start at A. Route: '+d.cycle.map(st=>named?`${st} (${d.stationNames[st]})`:st).join(' to ')+'. The final '+d.cycle.at(-1)+' returns to the starting '+d.cycle[0]+'.');loop.classList.add('patrol-loop');
  const left=named?48:28,right=named?372:392,step=(right-left)/(d.cycle.length-1),r=named?22:(d.cycle.length>6?21:24),y=55;
  for(let i=0;i<d.cycle.length-1;i++){const x=left+i*step;shape(loop,'path',{d:`M${x+r+1} ${y} H${x+step-r-3} m-8 -6 l8 6 -8 6`,fill:'none',stroke:'#386b69','stroke-width':3});}
  if(named)shape(loop,'path',{d:`M${right+r} ${y} H405 Q412 ${y} 412 ${y+10} V142 Q412 154 400 154 H22 Q10 154 10 142 V${y+10} Q10 ${y} 18 ${y} H${left-r-2} m-8 -6 l8 6 -8 6`,fill:'none',stroke:'#386b69','stroke-width':3});
  else shape(loop,'path',{d:`M${right} ${y+r+1} V140 Q${right} 155 ${right-15} 155 H${left+15} Q${left} 155 ${left} 140 V${y+r+3} m-7 10 l7 -10 7 10`,fill:'none',stroke:'#386b69','stroke-width':3});
  d.cycle.forEach((station,i)=>{const x=left+i*step;shape(loop,'circle',{cx:x,cy:y,r,fill:'#edf5ef',stroke:'#386b69','stroke-width':2});shape(loop,'text',{x,y:y+8,'text-anchor':'middle','font-size':named?22:(d.cycle.length>6?21:24),'font-weight':700,fill:'#183d48'},station);if(named)shape(loop,'text',{x,y:y+41,'text-anchor':'middle','font-size':12,'font-weight':700,fill:'#183d48'},d.stationNames[station]);});shape(loop,'text',{x:left,y:22,'text-anchor':'middle','font-size':19,fill:'#183d48'},'Start');box.append(loop);
  box.append(el('p',copy.cycleQuestion||`Where will the robot be after ${d.moves} moves?`,'cycle-question'));
  const controls=el('div',undefined,'bonus-actions station-choices');for(const station of [...new Set(d.cycle)]){const b=control(station,{kind:'station',value:station},'station-'+station);b.setAttribute('aria-pressed',String(s.station===station));controls.append(b);}box.append(controls);return;
 }
 if(m==='voxel_reconstruction'){
  const dual=Array.isArray(d.directions),fixedPhoto=!!d.direction||dual,turn=supportViews.get(p.id)||0,cols=E.damagedList(d),multi=Array.isArray(d.damagedColumns),marks=multi?cols.map(c=>c.pos):d.damaged;
  const selIdx=multi?Math.max(0,Math.min(cols.length-1,view.support||0)):0,selCol=cols[selIdx];
  if(dual){
   const refs=el('div',undefined,'snow-globe-references');
   for(const direction of d.directions){const panel=el('section'),photo=E.blockPhoto({...d,direction}),art=svg(156,208,'Original '+direction+' view. Bottom row is ground.');art.classList.add('support-photo');art.dataset.direction=direction;
    for(let i=0;i<photo.width*4;i++){const row=Math.floor(i/photo.width),col=i%photo.width,on=row>=4-photo.height&&photo.selected.includes((row-(4-photo.height))*photo.width+col);shape(art,'rect',{x:col*52,y:row*52,width:52,height:52,fill:on?'#a4d1c8':'#f2f5f3',stroke:on?'#2d5960':'#c3d5cf','stroke-width':1.6});}panel.append(el('h4',direction==='front'?'Front view':'Right view'),art);refs.append(panel);}
   box.append(refs,el('hr',undefined,'inspection-divider'),el('p',p.instruction,'evidence-question'));
   const panel=el('section',undefined,'snow-globe-model');supportModel(panel,s.heights,marks,turn,'Your sculpture',true);box.append(panel);
   box.append(modelTurnControls(p));
   const picker=el('div',undefined,'bonus-actions snow-globe-picker');cols.forEach((col,i)=>{const name='ABCD'[i],b=btn(name+' ('+s.heights[col.pos[1]][col.pos[0]]+')',()=>{view.support=i;api.render();focusAction('support-'+i);},'secondary');b.dataset.action='support-'+i;b.setAttribute('aria-pressed',String(selIdx===i));picker.append(b);});box.append(picker);
   const edit=el('div',undefined,'bonus-actions'),minus=control('Remove block',{kind:'cube',index:selIdx,value:-1},'cube-minus'),plus=control('Add block',{kind:'cube',index:selIdx,value:1},'cube-plus'),height=s.heights[selCol.pos[1]][selCol.pos[0]];
   minus.disabled=height<=selCol.remaining;plus.disabled=height>=d.maxHeight;edit.append(minus,plus);box.append(edit);return;
  }
  box.append(el('h3',copy.repairHeading||(multi?'1. Rebuild both supports':'1. Repair the ★ stack')));
  box.append(el('p',copy.repairInstruction||(multi?'Choose Support A or Support B, then add or remove blocks to match the '+d.direction+' view.':'Turn the models to look at them from different sides. Add or remove cubes from the ★ stack to match the builder’s plan.'),'support-instructions'));
  const models=el('div',undefined,'bonus-support-models');
  for(const [title,heights]of [[copy.targetLabel||(fixedPhoto?'Original '+d.direction+' view':'Builder’s plan'),d.heights],[copy.currentLabel||(multi?'Your supports now':'Your support now'),s.heights]]){const panel=el('section');panel.append(el('h4',title));if(fixedPhoto&&heights===d.heights){
    // The reference is a silhouette only; never expose the original 3D structure.
    const photo=E.blockPhoto(d),art=svg(360,320,'Original '+d.direction+' view. Bottom row is ground.');
    art.classList.add('support-model','support-photo');art.dataset.direction=d.direction;
    const size=52,left=(360-photo.width*size)/2,top=(320-4*size)/2;
    for(let i=0;i<photo.width*4;i++){const row=Math.floor(i/photo.width),col=i%photo.width,on=photo.selected.includes((row-(4-photo.height))*photo.width+col)&&row>=4-photo.height;shape(art,'rect',{x:left+col*size,y:top+row*size,width:size,height:size,fill:on?'#a4d1c8':'#f2f5f3',stroke:on?'#2d5960':'#c3d5cf','stroke-width':1.6});}
    panel.append(art);
   }else supportModel(panel,heights,marks,turn,title,fixedPhoto);models.append(panel);}box.append(models);
  const turns=modelTurnControls(p);box.append(turns);
  if(multi){
   const picker=el('div',undefined,'bonus-actions');
   cols.forEach((col,i)=>{const name=['A','B'][i]||String(i+1),b=btn(`Support ${name} (${s.heights[col.pos[1]][col.pos[0]]})`,()=>{view.support=i;api.render();focusAction('support-'+i);},'secondary');b.dataset.action='support-'+i;b.setAttribute('aria-pressed',String(selIdx===i));picker.append(b);});
   box.append(picker);box.append(el('p','A and B mark the two damaged columns. Intact columns stay locked.','map-note'));
  }else box.append(el('p','★ marks the stack you can change.','map-note'));
  const minus=control(multi?'Remove block':'Remove a cube',{kind:'cube',index:selIdx,value:-1},'cube-minus'),plus=control(multi?'Add block':'Add a cube',{kind:'cube',index:selIdx,value:1},'cube-plus');
  if(multi&&s.heights[selCol.pos[1]][selCol.pos[0]]<=selCol.remaining)minus.disabled=true;
  if(s.heights[selCol.pos[1]][selCol.pos[0]]>=(d.maxHeight||6))plus.disabled=true;
  turns.append(minus,plus);
  box.append(el('h3',d.countMode==='added'?'2. Count the blocks you added':'2. Count all the cubes'));
  box.append(el('p',copy.countInstruction||(d.countMode==='added'?'How many blocks did you add altogether?':'How many cubes are in your repaired support? Remember to count the hidden cubes too.'),'support-instructions'));
  const form=el('form',undefined,'answer-form'),label=el('label',d.countMode==='added'?'How many blocks did you add?':'How many cubes altogether?'),input=root.PuzzleControls.input({mode:'numeric'});input.id='cubeTotal';label.htmlFor=input.id;input.inputMode='numeric';input.autocomplete='off';input.maxLength=64;input.value=typeof session().totalEntry==='string'?session().totalEntry:s.total?String(s.total):'';
  input.addEventListener('input',()=>{const text=input.value,value=Number(text);if(/^\d+$/.test(text)&&Number.isSafeInteger(value)&&value<=40)api.local().board=E.reduce(p,session(),{kind:'total',value:value-session().state.total});session().totalEntry=text;notice='';undoButton.disabled=!session().undo.length;document.getElementById('feedback').textContent='';});
  form.append(label,input);form.addEventListener('submit',event=>{event.preventDefault();checkButton.click();});box.append(form);return;
 }
 if(m==='constraint_assignment'){palette(p,box);const controls=el('div',undefined,'bonus-actions');d.creatures.forEach((name,i)=>controls.append(control(`${name}: ${s.assignments[i]||'choose gate'}`,{kind:'paint',index:i,value:tool},'creature-'+i)));box.append(controls);return;}
 if(m==='subset_sum'){
  const controls=el('div',undefined,'bonus-actions');
  if(d.packs){controls.style.display='grid';controls.style.gridTemplateColumns='repeat(3,minmax(0,1fr))';}
  d.values.forEach((value,i)=>{const b=control(d.packs?'':`◇ ${value}`,{kind:'toggle',index:i},'crystal-'+i);b.setAttribute('aria-pressed',String(s.selected.includes(i)));
   if(d.packs){const [cols,rows]=d.packs[i],art=svg(100,90,'Crystal pack '+String.fromCharCode(65+i)),compact=d.packs.some(([w,h])=>w>5||h>3);for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const cx=50-(cols-1)*(compact?7:9)+x*(compact?14:18),cy=45-(rows-1)*(compact?6.5:12)+y*(compact?13:24);shape(art,'path',compact?{d:'M0 0 l7 6 -2 10 -5 4 -5 -4 -2 -10 Z',transform:`translate(${cx} ${cy-5}) scale(.65)`,fill:'#a9dcea',stroke:'#467b9d','stroke-width':1}:{d:`M${cx} ${cy-9} l7 6 -2 10 -5 4 -5 -4 -2 -10 Z`,fill:'#a9dcea',stroke:'#467b9d','stroke-width':1});}b.append(art,el('span','Pack '+String.fromCharCode(65+i)));}controls.append(b);
  });box.append(controls);summary(box,d.packs?(d.count?`${s.selected.length} / ${d.count} packs selected`:`${s.selected.length} packs selected. Target: ${d.target} crystals.`):`${s.selected.length} of ${d.count} crystals selected. Target: ${d.target} energy.`);return;
 }
 // Canonical Latin square template: The Dancing Flowerpots. Use the same board and palette at every tier.
 if(m==='latin_grid'){const n=d.symbols.length;palette(p,box);board(box,n,s.cells.length,i=>{const given=!!d.grid.flat()[i],b=cell(marks[s.cells[i]]||'·',{kind:'paint',index:i,value:tool},i,`Row ${Math.floor(i/n)+1}, column ${i%n+1}: ${s.cells[i]||'empty'}${given?', etched and fixed':''}`,false);b.disabled=given;b.classList.toggle('latin-given',given);if(given)b.dataset.fixed='true';return b;},'Symbol grid');return;}
 if(m==='set_deduction'&&copy.mapLandmarks){
  const landmarks=copy.mapLandmarks;
  function landmark(art,l){const {x,y,kind}=l,group=shape(art,'g',{transform:`translate(${x} ${y})`}),line=(d,color='#644d2b',width=3)=>shape(group,'path',{d,fill:'none',stroke:color,'stroke-width':width,'stroke-linecap':'round'});
   if(kind==='palm'){line('M0 15 Q-4 0 2 -10','#8a6337',5);for(const d of ['M2 -10 Q-16 -22 -18 -5','M2 -10 Q18 -24 20 -6','M2 -10 Q1 -28 -7 -21'])line(d,'#2e8650',5);}
   if(kind==='shell'){shape(group,'ellipse',{cx:0,cy:12,rx:19,ry:8,fill:'#b7b2a8',stroke:'#6f716c'});shape(group,'path',{d:'M-13 3 Q-23 -16 -8 -15 Q0 -25 8 -15 Q23 -16 13 3 L2 13 Z',fill:'#f2c4a7',stroke:'#99664d','stroke-width':2});for(const x of [-8,0,8])line(`M${x} -10 L0 10`,'#b77a5b',1);}
   if(kind==='bell'){shape(group,'rect',{x:-12,y:-16,width:24,height:34,fill:'#ddbe89',stroke:'#795f3e','stroke-width':2});shape(group,'path',{d:'M-17 -16 L0 -29 L17 -16 Z',fill:'#a36a49',stroke:'#795f3e'});shape(group,'path',{d:'M-7 3 Q-8 -10 0 -10 Q8 -10 7 3 L10 6 H-10 Z',fill:'#e4b244',stroke:'#7b622f'});shape(group,'circle',{cx:0,cy:9,r:3,fill:'#795f3e'});}
   if(kind==='cave'){shape(group,'path',{d:'M-22 17 L-16 -4 L0 -17 L18 -7 L23 17 Z',fill:'#9d9b88',stroke:'#626756','stroke-width':2});shape(group,'path',{d:'M-10 17 V5 Q-9 -8 0 -7 Q10 -6 10 5 V17 Z',fill:'#334747'});}
   if(kind==='pond'){shape(group,'ellipse',{cx:0,cy:3,rx:24,ry:14,fill:'#8bd0df',stroke:'#3c8b99','stroke-width':2});line('M-13 1 Q-6 -4 0 1 T13 1','#e0f5f2',2);}
   if(kind==='table'){shape(group,'path',{d:'M-21 -9 L13 -9 L23 0 H-13 Z',fill:'#c49563',stroke:'#79563a','stroke-width':2});line('M-10 1 L-15 18 M13 1 L19 18 M-23 9 H23 M-18 10 L-20 18 M18 10 L21 18');}
  }
  const maps=el('div',undefined,'treasure-map-grid');for(const [name,places]of Object.entries(d.copies)){const b=control('',{kind:'map',value:name},'map-'+name,'secondary treasure-map-choice'),art=svg(200,190,'Map '+name);b.setAttribute('aria-pressed',String(s.choice===name));b.setAttribute('aria-label','Map '+name+'. '+places.map(id=>landmarks.find(l=>l.id===id).name).join(', '));art.setAttribute('aria-hidden','true');shape(art,'path',{d:'M10 8 Q90 0 190 9 L193 178 Q100 188 8 180 Z',fill:'#fff2d4',stroke:'#ba9259','stroke-width':2});shape(art,'path',{d:'M30 35 Q10 65 27 95 Q16 140 47 162 Q110 184 177 164 Q190 121 174 80 Q175 33 135 25 Q75 8 30 35 Z',fill:'#e0e6bd',stroke:'#86a580','stroke-width':1.5});shape(art,'text',{x:180,y:24,'text-anchor':'middle','font-size':11,fill:'#6c6851'},'N');shape(art,'path',{d:'M180 28 V42 m-4 -8 l4 -6 4 6',stroke:'#6c6851',fill:'none'});for(const id of places)landmark(art,landmarks.find(l=>l.id===id));b.append(el('strong','Map '+name),art);maps.append(b);}box.append(maps);const legend=el('div',undefined,'map-landmark-legend');for(const l of landmarks){const item=el('span'),art=svg(60,60,l.name);art.setAttribute('aria-hidden','true');landmark(art,{...l,x:30,y:31});item.append(art,el('span',l.name));legend.append(item);}box.append(legend);return;
 }
 if(m==='set_deduction'&&d.landmarks){
  // Use copy.cardPrefix so non-map record comparisons don't mislabel items as Maps.
  const cardPrefix=copy.cardPrefix||'Map ',grid=el('div',undefined,'treasure-map-grid');
  for(const [name,places]of Object.entries(d.copies)){
   const listItems=places.map(id=>d.landmarks[id]||{icon:'',name:id});
   const b=control('',{kind:'map',value:name},'map-'+name,'secondary moon-map-card');
   b.setAttribute('aria-pressed',String(s.choice===name));
   b.setAttribute('aria-label',cardPrefix+name+': '+listItems.map(l=>l.name).join(', '));
   b.append(el('strong',cardPrefix+name,'moon-map-title'));
   const items=el('ul',undefined,'moon-map-landmarks');
   for(const l of listItems){const li=el('li',undefined,'moon-map-landmark');li.append(el('span',l.icon,'moon-map-icon'),el('span',l.name,'moon-map-name'));items.append(li);}
   b.append(items);grid.append(b);
  }
  box.append(grid);return;
 }
 if(m==='set_deduction'){const positions=[[55,45],[145,40],[235,60],[75,140],[170,155],[260,150]],art=svg(320,195,'Six labeled landmarks on a treasure island');shape(art,'path',{d:'M20 100 Q10 15 130 18 Q280 0 302 96 Q310 192 155 180 Q30 205 20 100',fill:'#d9eacb',stroke:'#729b7c','stroke-width':3});positions.forEach(([x,y],i)=>{shape(art,'circle',{cx:x,cy:y,r:18,fill:'#fff8dc',stroke:'#537b68','stroke-width':2});shape(art,'text',{x,y:y+6,'text-anchor':'middle','font-size':18,fill:'#183d48'},i+1);});box.append(art);const controls=el('div',undefined,'bonus-map-copies');for(const [name,places]of Object.entries(d.copies)){const b=control(`Map ${name}: landmarks ${places.join(', ')}`,{kind:'map',value:name},'map-'+name);b.setAttribute('aria-pressed',String(s.choice===name));controls.append(b);}box.append(controls);}
}
function eqCell(a,b){return a[0]===b[0]&&a[1]===b[1];}
function pickOrder(box,names,order,{compact=false,icon=()=>''}={}){const controls=root.PuzzleControls.ordered(names,order,{compact,icon,select:name=>act({kind:'pick',value:name},'pick-'+name),decorate:(b,name)=>b.dataset.action='pick-'+name});if(!compact)controls.className='bonus-actions';box.append(controls);}

const group=el('div',undefined,'puzzle-action-area'),history=el('div',undefined,'puzzle-button-group');
function action(b,text,kind,fn){b.type='button';b.textContent=text;b.className=kind==='check'?'primary ui-check':'secondary';b.dataset.uiAction=kind;b.addEventListener('click',fn);}
action(undoButton,'Undo','undo',()=>{const before=session(),next=E.reduce(p,before,{kind:'undo'});if(p.mechanic==='voxel_reconstruction'&&next.state.total!==before.state.total)next.totalEntry=String(next.state.total);beginClockMotion(before,next);api.local().board=next;api.render();api.feedback('Undid the last board change.');});
const reset=el('button'),clockExperiment=p.mechanic==='clock'&&p.data.minutes;
if(clockExperiment)action(reset,'Clear','clear',()=>{const before=session();if(!before.state.answer)return;api.local().board=E.reduce(p,before,{kind:'clock-answer',value:''});api.render();api.feedback('');});
else action(reset,'Reset puzzle','reset',()=>{const before=session(),next=E.reduce(p,before,{kind:'reset'});view.seatTool='';if(p.mechanic==='partition'){view.tool='';view.partitionTurns={};}api.local().board=next;api.render();if(JSON.stringify(before.state)!==JSON.stringify(next.state))api.feedback('');});
action(checkButton,'Check answer','check',()=>api.check(session(),root.PuzzleFeedback.board(p,session())));
renderWidget(p,session().state,box);undoButton.disabled=api.solved||!session().undo.length;reset.disabled=api.solved;checkButton.disabled=api.solved||checkButton.disabled;
history.append(undoButton,reset);group.append(history,checkButton);box.append(group);
if(api.solved)for(const n of box.querySelectorAll('button,input,select'))if(n.dataset.viewTurn!=='true')n.disabled=true;
return true;
}
function initialize(p,local){const restored=local.board&&root.BoardEngine.restore(p,JSON.stringify(local.board));local.board=restored||root.BoardEngine.session(p);}
function validate(p,s){if(p.mechanic==='restricted_navigation'&&E.needsTurnCount(p)&&!E.turnAnswerValid(s.state.commands,s.leftTurnEntry))return false;if(p.mechanic==='voxel_reconstruction'&&typeof s.totalEntry==='string'&&(!/^\d+$/.test(s.totalEntry)||!Number.isSafeInteger(Number(s.totalEntry))||Number(s.totalEntry)>40))return false;return E.validate(p,s.state);}
root.BoardUI={render,initialize,validate};
})(window);
