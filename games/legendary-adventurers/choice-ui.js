(function(root){'use strict';
root.ChoiceUI={};
root.ChoiceUI.create=function(api){
const {node,button,svgEl}=root.PuzzleDOM;
const {local,setLocal,check,seededShuffle}=api;
const renderPlay=api.render;
const starGridSvg=root.PuzzleFactsUI.starGridSvg;
function render(p,box){
 if(p.shellGame)return renderShellGame(p,box);
 if(p.giftChoices)return renderGiftChoices(p,box);
 if(p.cubeNet)return renderCubeNet(p,box);
 if(p.mirrorScene)return renderMirrorScene(p,box);
 if(p.sharingTowers)return renderSharingTowers(p,box);
 if(p.leverReasoning)return renderLeverReasoning(p,box);
 if(Array.isArray(p.toggleOptions))return renderToggleLogic(p,box);
 if(p.choiceCards)return renderChoiceCards(p,box);
 if(p.type==='choice'&&p.illustration==='chests'){const choices=root.PuzzleControls.choices(p.options,{select:check,cls:'choice chest-choice',textual:false,decorate:b=>{const text=node('span',b.textContent);b.replaceChildren(chestSvg(),text);}});choices.classList.add('chest-choices');box.append(choices);return;}
 if(p.options.every(x=>/^\d+$/.test(String(x))))return api.answer(p,box);
 const choices=root.PuzzleControls.choices(p.options,{select:o=>selectChoice(p,o),selected:o=>p.selectionFeedback&&choiceSelected(p,o)});if(p.trailChoices)choices.classList.add('trail-choices');else if(p.arrowRows)choices.classList.add('arrow-pattern-choices');box.append(choices);
}

 // Retain the chosen answer on retry and completion for opted-in illustrated choice layouts.
 function choiceSelected(p,value){return api.isSolved()?p.answers.includes(value):local().visualChoice===value;}
 function selectChoice(p,value){if(api.isSolved())return;if(p.selectionFeedback)setLocal('visualChoice',value);check(value);if(p.selectionFeedback&&!api.isSolved())renderPlay();}
 // Gift art is shared by the hidden-hat game and illustrated gift choices.
 function giftArt(card={},swipeId){
  const s=svgEl('svg',{viewBox:card.mirror?'0 0 100 150':'0 0 100 90','aria-hidden':'true',class:'gift-art'}),color=card.color||'#d95b5b';
  const draw=(y,small=false,parent=s)=>{const g=svgEl('g',{transform:small?'translate(18 '+y+') scale(.64)':'translate(0 '+y+')'},parent);svgEl('rect',{x:13,y:30,width:74,height:55,rx:4,fill:color},g);svgEl('rect',{x:8,y:24,width:84,height:14,rx:3,fill:color,stroke:'#ffffff','stroke-opacity':.18,'stroke-width':2},g);svgEl('rect',{x:44,y:24,width:12,height:61,fill:'#f4d16a'},g);svgEl('path',{d:'M50 24 Q17 -5 28 17 Q34 25 50 24 Q83 -5 72 17 Q66 25 50 24',fill:'none',stroke:'#f4d16a','stroke-width':6},g);return g;};
  if(card.mirror){
   svgEl('rect',{x:10,y:4,width:80,height:76,rx:7,fill:swipeId?'#dce7ed':'#dcebf4',stroke:'#8eafc3','stroke-width':2},s);
   if(swipeId)svgEl('path',{d:'M20 61 L43 22 M42 64 L66 24',stroke:'#f3f7f8','stroke-width':5,'stroke-linecap':'round',opacity:.65},s);
   const reflection=svgEl('g',{'pointer-events':'none'},s);
   if(swipeId)svgEl('rect',{x:11,y:5,width:78,height:74,rx:6,fill:'#dcebf4'},reflection);
   draw(8,true,reflection);if(card.feet)for(const cx of [39,61])svgEl('ellipse',{cx,cy:66,rx:7,ry:4,fill:'#795438'},reflection);draw(62);
   if(swipeId)bindGiftSwipe(s,reflection,card,swipeId);
  }
  else{const g=draw(0);if(card.symbol){svgEl('rect',{x:59,y:43,width:23,height:25,rx:4,fill:'#fff9e7'},g);svgEl('text',{x:70,y:61,'font-size':16,'text-anchor':'middle'},g).textContent=card.symbol;}}
  return s;
 }
 // A press reveals only the continuous swipe trail; release, cancellation or loss of capture hides it immediately.
 function bindGiftSwipe(art,reflection,card,id){
  const mask=svgEl('mask',{id,maskUnits:'userSpaceOnUse',x:0,y:0,width:100,height:150},svgEl('defs',{},art));
  const trail=svgEl('path',{d:'',fill:'none',stroke:'white','stroke-width':24,'stroke-linecap':'round','stroke-linejoin':'round'},mask);
  const keyboard=svgEl('rect',{x:10,y:4,width:80,height:76,fill:'white',visibility:'hidden'},mask);
  reflection.setAttribute('mask','url(#'+id+')');
  const hit=svgEl('rect',{x:10,y:4,width:80,height:76,rx:7,fill:'transparent',tabindex:api.isSolved()?-1:0,role:'button','aria-label':card.value+' foggy mirror. Swipe, or hold Space to reveal.',class:'gift-swipe-target','data-gift-swipe':card.value},art);
  art.removeAttribute('aria-hidden');art.setAttribute('role','group');art.setAttribute('aria-label',card.value+' present and mirror');
  let pointer=null,trace='',held=false;
  const point=e=>{const pt=art.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(art.getScreenCTM().inverse());};
  const clear=()=>{pointer=null;trace='';held=false;trail.setAttribute('d','');keyboard.setAttribute('visibility','hidden');hit.setAttribute('aria-label',card.value+' foggy mirror. Swipe, or hold Space to reveal.');};
  hit.addEventListener('pointerdown',e=>{if(api.isSolved()||pointer!==null||held||e.button!==0)return;e.preventDefault();pointer=e.pointerId;hit.setPointerCapture(pointer);const pt=point(e);trace='M'+pt.x+' '+pt.y+' l.01 0';trail.setAttribute('d',trace);});
  hit.addEventListener('pointermove',e=>{if(pointer!==e.pointerId)return;e.preventDefault();const pt=point(e);trace+=' L'+pt.x+' '+pt.y;trail.setAttribute('d',trace);});
  for(const event of ['pointerup','pointercancel','lostpointercapture'])hit.addEventListener(event,e=>{if(pointer===e.pointerId)clear();});
  hit.addEventListener('keydown',e=>{if(![' ','Enter'].includes(e.key)||api.isSolved()||pointer!==null)return;e.preventDefault();if(held)return;held=true;keyboard.setAttribute('visibility','visible');hit.setAttribute('aria-label',card.value+' reflection: '+(card.feet?'shoes sticking out':'ordinary present'));});
  hit.addEventListener('keyup',e=>{if(![' ','Enter'].includes(e.key))return;e.preventDefault();if(held)clear();});
  hit.addEventListener('blur',()=>{if(held)clear();});
 }
 function renderGiftChoices(p,box){
  if(p.giftTag){const ref=node('div',p.giftTag,'gift-tag-mirror puzzle-facts');ref.setAttribute('aria-label','Mirrored gift tag: '+p.giftTag);box.append(ref);}
  if(p.swipeGiftMirrors){const row=node('div',undefined,'gift-choices gift-swipe-mirrors');p.giftChoices.forEach((c,i)=>row.append(giftArt(c,'gift-swipe-mask-'+i)));box.append(row,node('p','Which present has someone hiding inside?','gift-swipe-question evidence-question'));}
  const choices=root.PuzzleControls.choices(p.giftChoices,{label:c=>c.value,textual:false,selected:c=>choiceSelected(p,c.value),disabled:()=>api.isSolved(),select:c=>selectChoice(p,c.value),decorate:(b,c)=>{b.replaceChildren(giftArt(p.swipeGiftMirrors?{...c,mirror:false}:c));b.dataset.giftChoice=c.value;b.setAttribute('aria-label',!p.swipeGiftMirrors&&c.mirror?c.value+' present'+(c.feet?', reflection shows shoes':''):c.value+' present');}});choices.classList.add('gift-choices');box.append(choices);
 }
 // The starting clue and swap order are always available; restore the original hat position after optional animation, never reveal the answer.
 // Position labels stay fixed while identical presents move; answers use separate shared choice controls.
 function renderShellGame(p,box){
  const solved=api.isSolved(),board=node('div',undefined,'shell-game-board'),letters=['A','B','C'],slots=[0,1,2],cards=[];
  let playing=false;
  board.setAttribute('role','img');board.setAttribute('aria-label','The Santa hat starts in present '+letters[p.shellGame.startIndex]);
  const swap=([a,b])=>{const i=slots.indexOf(a),j=slots.indexOf(b);slots[i]=b;slots[j]=a;};
  const offset=slot=>'calc('+slot*100+'% + '+slot+' * var(--shell-gap))';
  const layout=()=>cards.forEach((card,i)=>{card.style.transform='translateX('+offset(slots[i])+')';card.dataset.shellSlot=String(slots[i]);});
  const reset=()=>{slots.splice(0,3,0,1,2);layout();cards.forEach((card,i)=>{card.querySelector('.shell-hat').hidden=i!==p.shellGame.startIndex;});};
  const ready=()=>{api.schedule(()=>{if(!board.isConnected)return;reset();playing=false;replay.disabled=solved;},2500);};
  const replay=button('Start animation',()=>{if(!playing&&!solved)start();},'secondary','shell-replay');
  replay.disabled=solved;
  for(let i=0;i<3;i++){
   const card=node('div',undefined,'shell-present'),mark=node('span','🎅','shell-hat');mark.hidden=i!==p.shellGame.startIndex;mark.setAttribute('aria-hidden','true');card.append(mark,giftArt());cards.push(card);board.append(card);
  }
  const labels=node('div',undefined,'shell-position-labels');letters.forEach(letter=>labels.append(node('span',letter)));board.append(labels);
  const order=node('div',undefined,'shell-swap-order');order.append(node('strong','Swap order'));const steps=node('div',undefined,'shell-swap-steps');
  p.shellGame.swaps.forEach(([a,b],i)=>{if(i)steps.append(node('span','→','shell-swap-arrow'));steps.append(node('span',letters[a]+' ↔ '+letters[b],'shell-swap-step'));});order.append(steps);
  const help=node('div',undefined,'shell-help');help.append(node('span','Need help?'),replay);
  const choices=root.PuzzleControls.choices(p.options,{label:o=>letters[p.options.indexOf(o)],textual:false,selected:o=>choiceSelected(p,o),disabled:()=>solved,select:o=>selectChoice(p,o),decorate:(b,o)=>{const letter=letters[p.options.indexOf(o)];b.replaceChildren(giftArt(),node('span',letter));b.dataset.shellChoice=letter;b.setAttribute('aria-label',letter+' present');}});choices.classList.add('gift-choices','shell-answers');
  const start=()=>{if(!board.isConnected||solved)return;playing=true;reset();replay.disabled=true;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
   const step=n=>{if(!board.isConnected)return;if(n===p.shellGame.swaps.length){ready();return;}const pair=p.shellGame.swaps[n],a=cards[slots.indexOf(pair[0])],b=cards[slots.indexOf(pair[1])];const fromA=pair[0],fromB=pair[1];
    if(reduce){a.classList.add('shell-moving');b.classList.add('shell-moving');}
    else{const move=(card,from,to,lift)=>card.animate([{transform:'translateX('+offset(from)+')'},{transform:'translate('+offset((from+to)/2)+','+lift+'px)'},{transform:'translateX('+offset(to)+')'}],{duration:650,easing:'ease-in-out'});move(a,fromA,fromB,-22);move(b,fromB,fromA,22);}
    api.schedule(()=>{if(!board.isConnected)return;swap(pair);layout();a.classList.remove('shell-moving');b.classList.remove('shell-moving');api.schedule(()=>step(n+1),160);},650);
   };
   api.schedule(()=>{if(!board.isConnected)return;cards[p.shellGame.startIndex].querySelector('.shell-hat').hidden=true;step(0);},1050);
  };
  // Use the shared evidence question separator and regular question typography.
  box.append(board,order,help,node('p','Where is the talking Santa hat now?','shell-game-question evidence-question'),choices);layout();
 }
 // Cross-net faces are hinged to the center (tail to bottom); a correct choice folds before earning success.
 function renderCubeNet(p,box){
  const solved=api.isSolved(),st=local(),net=node('div',undefined,'cube-net puzzle-facts'),stage=node('div',undefined,'cube-net-stage');
  net.setAttribute('role','img');net.setAttribute('aria-label','Cube net: '+p.cubeNet.faces.map(f=>f.label).join(', '));
  const face=(i,cls)=>{const f=p.cubeNet.faces[i],n=node('div',undefined,'cube-net-face '+cls);const tile=node('span',f.icon,'cube-net-tile');tile.style.backgroundColor=f.color;n.append(tile);return n;};
  const center=face(2,'cube-net-center'),top=face(0,'cube-net-top'),left=face(1,'cube-net-left'),right=face(3,'cube-net-right'),bottom=face(4,'cube-net-bottom'),tail=face(5,'cube-net-tail');bottom.append(tail);center.append(top,left,right,bottom);stage.append(center);net.append(stage);box.append(net);
  if(solved)net.classList.add('is-folded');
  const selected=solved?p.answers[0]:st.cubeSelection;
  const choices=root.PuzzleControls.choices(p.options,{compact:true,icon:o=>p.cubeNet.faces.find(f=>f.label===o).icon,selected:o=>o===selected,disabled:()=>solved,select:o=>{if(st.cubeFolding||solved)return;setLocal('cubeSelection',o);for(const b of choices.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.cubeChoice===o));submit.disabled=false;},decorate:(b,o)=>{b.dataset.cubeChoice=o;}});
  const submit=button('Check answer',()=>{const value=st.cubeSelection;if(st.cubeFolding||solved||!p.options.includes(value))return;if(value!==root.VarietyPuzzles.cubeNetAnswer(p)){check(value);return;}st.cubeFolding=true;submit.disabled=true;net.classList.add('is-folded');api.schedule(()=>{st.cubeFolding=false;check(value);},matchMedia('(prefers-reduced-motion: reduce)').matches?0:750);},'primary');submit.disabled=solved||!selected||!!st.cubeFolding;
  if(st.cubeFolding)net.classList.add('is-folded');box.append(choices,submit);
 }
 // Visual mirror choices use full-width answer rows, retaining shared selection feedback on retry and completion.
 function renderMirrorScene(p,box){
  const pair=node('div',undefined,'scene-mirror-pair puzzle-facts'),left=node('div',undefined,'scene-mirror-world'),right=node('div',undefined,'scene-mirror-reflection');
  left.append(node('strong','Real world'),node('span',p.mirrorScene.join(' '),'scene-mirror-icons'));right.append(node('strong','Mirror'),node('span','❔','scene-mirror-icons'));pair.append(left,right);
  const selected=api.isSolved()?p.answers[0]:local().mirrorSelection;
  const options=root.PuzzleControls.choices(p.options,{textual:false,selected:o=>o===selected,select:o=>{
   if(api.isSolved())return;
   setLocal('mirrorSelection',o);
   [...options.querySelectorAll('button')].forEach((b,i)=>b.setAttribute('aria-pressed',String(p.options[i]===o)));
   check(o);
  }});options.classList.add('scene-mirror-choices');box.append(pair,options);
 }
 // Equal sharing remains a reasoning choice; show the equal towers only after a correct answer.
 function renderSharingTowers(p,box){
  const {total,item,guests}=p.sharingTowers,solved=api.isSolved(),height=total/guests.length;
  const facts=node('div',undefined,'sharing-towers puzzle-facts'),tray=node('div',undefined,'sharing-tray'),plates=node('div',undefined,'sharing-plates');tray.setAttribute('aria-label',total+' sandwiches');
  for(let i=0;i<total;i++){const piece=node('span',item);if(solved)piece.style.visibility='hidden';tray.append(piece);}if(solved)tray.setAttribute('aria-label','All sandwiches shared');
  for(const guest of guests){
   const plate=node('div',undefined,'sharing-plate'),art=svgEl('svg',{viewBox:'0 0 80 100',role:'img','aria-label':solved?height+' sandwiches on a plate':'Empty plate'});
   svgEl('ellipse',{cx:40,cy:87,rx:34,ry:10,fill:'#B9DDF0',stroke:'#84AFCA'},art);svgEl('ellipse',{cx:40,cy:85,rx:24,ry:5,fill:'#E8F6FF'},art);
   if(solved)for(let j=0;j<height;j++)svgEl('text',{x:40,y:87-j*16,'text-anchor':'middle','font-size':34},art).textContent=item;
   plate.append(node('span',guest,'sharing-guest'),art);plates.append(plate);
  }
  facts.append(tray,plates);box.append(facts);const choices=root.PuzzleControls.choices(p.options,{select:check,selected:o=>solved&&String(o)===String(height),disabled:()=>solved});choices.classList.add('sharing-choices');box.append(choices);
 }

 // Canonical lever reasoning UI: The Enormous Lever. Shared choice selection and explicit check.
 function renderLeverReasoning(p,box){
  const P=root.PlanningActivities,l=p.leverReasoning,st=local(),solved=api.isSolved(),selected=p.options.includes(st.leverSelection)?st.leverSelection:'',checked=p.options.includes(st.leverChecked)?st.leverChecked:'';
  const s=svgEl('svg',{viewBox:'0 0 360 184',class:'lever-reasoning-art',role:'img','aria-label':'Treasure chest on the left, duck on the right, with a pivot in the middle. '+(P.leverOutcome(l.initial)==='level'?'The lever is level.':'The left side is lower.')});
  const pivot=svgEl('path',{d:'M180 100 L150 155 H210 Z',fill:'#9baeb8',stroke:'#607780','stroke-width':2},s);
  const label=svgEl('text',{x:180,y:174,'text-anchor':'middle','font-size':12,fill:'currentColor'},s);label.textContent='Pivot';
  const beam=svgEl('g',{class:'lever-reasoning-beam'},s);
  svgEl('rect',{x:13,y:95,width:334,height:10,rx:4,fill:'#987450'},beam);
  const chest=svgEl('g',{class:'lever-reasoning-object'},beam);
  svgEl('rect',{x:-30,y:53,width:60,height:41,rx:6,fill:'#a36c36',stroke:'#704726','stroke-width':2},chest);
  svgEl('path',{d:'M-30 66 H30 M-17 54 V94 M17 54 V94',fill:'none',stroke:'#e8bc55','stroke-width':5},chest);
  const chestText=svgEl('text',{x:0,y:46,'text-anchor':'middle','font-size':12,fill:'currentColor'},chest);chestText.textContent='Heavy chest';
  const duck=svgEl('g',{class:'lever-reasoning-object'},beam);
  const duckIcon=svgEl('text',{x:0,y:91,'text-anchor':'middle','font-size':37},duck);duckIcon.textContent='🐤';
  const duckText=svgEl('text',{x:0,y:48,'text-anchor':'middle','font-size':12,fill:'currentColor'},duck);duckText.textContent='Light duck';
  const extra=svgEl('text',{x:0,y:31,'text-anchor':'middle','font-size':29},chest);const duckExtra=svgEl('text',{x:0,y:22,'text-anchor':'middle','font-size':22},duck);
  function paint(state){const outcome=P.leverOutcome(state);beam.style.transform='rotate('+(outcome==='left'?-10:outcome==='right'?10:0)+'deg)';chest.style.transform='translateX('+(180-state.left*32)+'px)';duck.style.transform='translateX('+(180+state.right*32)+'px)';extra.textContent=state.hippo?'🦛':'';duckExtra.textContent=state.skate?'🛹':state.sit?'🧘':state.eat?'🍉':state.quack?'QUACK!':'';s.dataset.leverOutcome=outcome;}
  paint(l.initial);box.append(s);
  if(checked){const result=P.leverResult(p,checked);if(st.leverAnimate){st.leverAnimate=false;api.schedule(()=>{if(s.isConnected)paint(result);},50);}else paint(result);}
  const row=root.PuzzleControls.choices(p.options,{select:o=>{if(solved)return;setLocal('leverSelection',o);st.leverChecked='';paint(l.initial);for(const choice of row.querySelectorAll('button'))choice.setAttribute('aria-pressed',String(choice.dataset.leverChoice===o));checkButton.disabled=false;},selected:o=>o===selected,disabled:()=>solved,decorate:(b,o)=>{b.dataset.leverChoice=o;}});
  row.classList.add('lever-reasoning-choices');
  const checkButton=button('Check answer',()=>{const value=st.leverSelection;if(solved||!p.options.includes(value))return;st.leverChecked=value;st.leverAnimate=true;const result=P.leverResult(p,value),outcome=P.leverOutcome(result);const explanation=outcome==='left'?'The left side goes down.':outcome==='right'?'The right side goes down.':'The lever is level.';check(value,p.wrongFeedback?.[value]||explanation+' Think about how distance from the pivot changes the push.');if(!api.isSolved())renderPlay();},'primary');
  checkButton.disabled=solved||!selected;box.append(row,checkButton);
 }

function chestSvg(){const s=svgEl('svg',{viewBox:'0 0 160 100','aria-hidden':'true',class:'chest-illustration'});for(const [tag,attrs]of [['path',{d:'M16 42 Q16 12 80 12 Q144 12 144 42 V88 H16 Z',fill:'#b97c45',stroke:'#704726','stroke-width':5}],['path',{d:'M16 42 H144 M42 18 V88 M118 18 V88',fill:'none',stroke:'#e8bc55','stroke-width':8}],['rect',{x:68,y:38,width:24,height:24,rx:4,fill:'#f4cf65',stroke:'#704726','stroke-width':3}],['circle',{cx:80,cy:49,r:3.5,fill:'#704726'}]])svgEl(tag,attrs,s);return s;}
function hidingBoxSvg(card){const s=svgEl('svg',{viewBox:'0 0 120 84','aria-hidden':'true',class:'hiding-box-svg'});svgEl('rect',{x:0,y:0,width:120,height:84,rx:10,fill:'#f4f8f7'},s);const sym=svgEl('text',{x:60,y:26,'text-anchor':'middle','font-size':22,fill:'#d68a1c'},s);sym.textContent=card.symbol==='moon'?'🌙':'⭐';const fill=card.boxColor==='red'?'#d95f5f':'#4a88c7',stroke=card.boxColor==='red'?'#8a2d2d':'#234f7a';svgEl('rect',{x:30,y:38,width:60,height:36,rx:6,fill,stroke,'stroke-width':3},s);svgEl('line',{x1:30,y1:50,x2:90,y2:50,stroke,'stroke-width':2.5},s);svgEl('circle',{cx:60,cy:56,r:3.5,fill:'#fff4cc'},s);return s;}
function renderChoiceCards(p,box){
 const cards=p.shuffleChoices?seededShuffle(p.choiceCards,'choice-cards-v1'):p.choiceCards;
 if(p.type==='logic'&&cards.some(c=>c.quote)){
  const clues=root.PuzzleFactsUI.speakerClueList(cards);
  const choices=window.PuzzleControls.choices(cards,{label:c=>c.label||String(c.value),select:c=>check(c.value),decorate:(b,c)=>{b.dataset.choiceValue=String(c.value);}});
  box.append(clues,choices);
  return;
 }
 if(p.compactChoices){
  const choices=window.PuzzleControls.choices(cards,{compact:true,icon:c=>c.icon||'',label:c=>c.label||String(c.value),select:c=>selectChoice(p,c.value),selected:c=>p.selectionFeedback&&choiceSelected(p,c.value),decorate:(b,c)=>{b.dataset.choiceValue=String(c.value);if(c.ariaLabel)b.setAttribute('aria-label',c.ariaLabel);}});
  box.append(choices);
  return;
 }
 // Arrow sequences need one full-width option per row, regardless of option count.
 // Canonical row template: Oliver’s Mirror Mail.
 const grid=node('div',undefined,'choices illustrated-choices'+(cards.some(c=>Array.isArray(c.arrows))?' illustrated-choices--arrows':cards.length===3?' illustrated-choices--3':cards.length===4?' illustrated-choices--4':''));
 if(p.choiceColumns===2)grid.classList.add('illustrated-choices--two');
 for(const card of cards){
  const b=button('',()=>selectChoice(p,card.value),'choice illustrated-choice'+(card.arrows?' arrow-choice':'')+(card.stars?' star-grid-choice':''));b.dataset.choiceValue=String(card.value);if(p.selectionFeedback)b.setAttribute('aria-pressed',String(choiceSelected(p,card.value)));
  if(card.illustration==='hiding-box')b.append(hidingBoxSvg(card));
  else if(card.stars){b.append(starGridSvg(p.starGrid?.size||3,card.stars));if(card.ariaLabel)b.setAttribute('aria-label',card.ariaLabel);}
  else if(card.icon)b.append(node('span',card.icon,'choice-card-icon'));
  if(card.label)b.append(node('strong',card.label,'choice-card-title'));
  if(card.arrows){const row=node('div',undefined,'arrow-row');for(const a of card.arrows)row.append(node('span',a,'arrow-card'));b.append(row);b.setAttribute('aria-label',(card.label?card.label+': ':'')+card.arrows.join(', '));}
  if(card.quote)b.append(node('span',card.quote,'choice-card-quote'));
  if(card.details){const ul=node('ul',undefined,'choice-card-details');for(const d of card.details)ul.append(node('li',d));b.append(ul);}
  grid.append(b);
 }
 box.append(grid);
}
function renderLampPanel(p,box){
 const selected=(local().toggled||[]).filter(id=>p.toggleOptions.some(o=>o.id===id)),solved=api.isSolved();
 const panel=node('div',undefined,'control-lamp-panel'),lamps=node('div',undefined,'control-lamp-row'),switches=node('div',undefined,'control-switch-row');
 lamps.setAttribute('role','group');lamps.setAttribute('aria-label','Current warning lamps');
 for(const rule of p.lampRules){
  const on=rule.switches.some(id=>selected.includes(id)),item=node('div',undefined,'control-lamp-item'),lamp=node('span',undefined,'control-lamp '+rule.color+(on?' is-on':''));
  lamp.setAttribute('aria-hidden','true');item.dataset.lamp=rule.color;item.dataset.on=String(on);item.append(lamp,node('strong',rule.label),node('span',on?'ON':'OFF','control-lamp-state'));lamps.append(item);
 }
 switches.setAttribute('role','group');switches.setAttribute('aria-label',p.toggleGroupLabel);
 for(const opt of p.toggleOptions){
  const on=selected.includes(opt.id),b=button('',()=>{if(solved)return;setLocal('toggled',on?selected.filter(id=>id!==opt.id):[...selected,opt.id]);renderPlay();},'secondary control-switch');
  b.dataset.switchToggle=opt.id;b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',opt.label+': '+(on?'on':'off'));b.disabled=solved;
  const track=node('span',undefined,'control-switch-track');track.setAttribute('aria-hidden','true');b.append(node('strong',opt.label),track,node('span',on?'ON':'OFF','control-lamp-state'));switches.append(b);
 }
 panel.append(lamps,switches);box.append(panel);
 const rules=node('div',undefined,'control-lamp-rules');rules.append(node('strong','How the lamps work'));
 for(const rule of p.lampRules){
  const row=node('div',undefined,'control-lamp-rule'),dot=node('span',undefined,'control-lamp '+rule.color+' is-on');
  dot.setAttribute('aria-hidden','true');const names=rule.switches.join(' or '),text='Lights up when switch '+names+' is on'+(rule.switches.length>1?', or both.':'.');
  row.append(dot,node('span',text));row.setAttribute('aria-label',rule.label+' lamp. '+text);rules.append(row);
 }
 const submit=button('Check answer',()=>check(selected),'primary'),reset=button('Reset puzzle',()=>{setLocal('toggled',[]);renderPlay();});submit.disabled=solved;reset.disabled=solved||!selected.length;box.append(rules,submit,reset);
}
function renderToggleLogic(p,box){
 if(p.lampRules)return renderLampPanel(p,box);
 const valid=p.toggleOptions.map(o=>o.id||o),selected=Array.isArray(local().toggled)?local().toggled.filter((x,i,a)=>valid.includes(x)&&a.indexOf(x)===i):[];
 const group=node('div',undefined,'switch-toggle-group');group.setAttribute('role','group');group.setAttribute('aria-label',p.toggleGroupLabel||(p.bellCount?'Piano keys':'Switch settings'));if(p.bellCount)group.classList.add('bell-keys');
 for(const opt of p.toggleOptions){
  const id=opt.id||opt,label=opt.label||String(opt),on=selected.includes(id);
  const b=button('',()=>{const next=on?selected.filter(x=>x!==id):[...selected,id];setLocal('toggled',next);renderPlay();},'secondary switch-toggle'+(on?' is-selected':''));
  b.dataset.switchToggle=id;b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',`${label}: ${on?'on':'off'}`);
  if(p.bellCount){const swatch=node('span',undefined,'bell-key-swatch');swatch.style.backgroundColor=opt.color;b.append(swatch,node('strong',label,'switch-toggle-label'),node('span',opt.bells.join(', '),'bell-key-numbers'));b.setAttribute('aria-label',`${label}, bells ${opt.bells.join(', ')}`);}else b.append(node('strong',label,'switch-toggle-label'),node('span',on?'On':'Off','switch-toggle-state'));group.append(b);
 }
 const reset=button('Reset puzzle',()=>{setLocal('toggled',[]);renderPlay();});reset.disabled=!selected.length;
 box.append(group,reset,button('Check answer',()=>check(selected),'primary'));
}
return {render};
};
})(window);
