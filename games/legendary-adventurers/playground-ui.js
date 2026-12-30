(function(root){'use strict';
const R=root.PlaygroundPuzzles,{node,svgEl}=root.PuzzleDOM,C=root.PuzzleControls;
const svg=(viewBox,cls,label)=>svgEl('svg',{viewBox,class:cls,role:'img','aria-label':label});
function select(p,api,value){if(api.solved)return;api.setLocal('visualChoice',value);api.check(value);if(!api.solved)api.render();}
function selected(p,api,o){return api.solved?p.answers.includes(o):api.local().visualChoice===o;}
function model(h,gray=false){
 const n=Math.max(h.length,...h.map(r=>r.length)),grid=Array.from({length:n},(_,y)=>Array.from({length:n},(_,x)=>h[y]?.[x]||0)),m=root.IsometricCubes.geometry(grid,null,0),s=svg('0 0 170 140','playground-block-model', 'Block sculpture'),points=m.faces.flatMap(f=>f.points),xs=points.map(p=>p[0]),ys=points.map(p=>p[1]),g=svgEl('g',{transform:'translate('+(85-(Math.min(...xs)+Math.max(...xs))/2)+' '+(70-(Math.min(...ys)+Math.max(...ys))/2)+')'},s),colors=gray?{top:'#f4f5f5',left:'#c4d0d8',right:'#a8b8c6'}:{top:'#bfe6cb',left:'#77bda1',right:'#4e967b'};
 for(const f of m.faces)svgEl('polygon',{points:f.points.map(p=>p.join(',')).join(' '),fill:colors[f.side],stroke:gray?'#8297a5':'#2d5960','stroke-width':1.5,'stroke-linejoin':'round'},g);return s;
}
function blockMatch(p,box,api){
 const ref=model(p.blockMatch.target,true);ref.classList.add('playground-block-reference');box.append(ref);
 const choices=C.choices(p.options,{textual:false,selected:o=>selected(p,api,o),disabled:()=>api.solved,select:o=>select(p,api,o),decorate:(b,o)=>{b.replaceChildren(model(p.blockMatch.models[p.options.indexOf(o)]),node('span',o));b.dataset.blockChoice=o;b.setAttribute('aria-label','Sculpture '+o);}});// This is a visual separator, not an evidence reference that relocates the prompt.
 choices.classList.add('playground-choices','playground-three','playground-block-choices');box.append(choices);
}
// All bouncing-path attempts keep their pad settings. A miss briefly shows its endpoint, then returns to the start; a success stays at the basket.
function cannon(p,box,api){
 const spec=p.woolCannon,st=api.local(),pads=api.solved?p.answers[0].split('').map(Number):Array.isArray(st.cannonPads)?[...st.cannonPads]:[...spec.initial],s=svg('0 0 320 240','playground-cannon','Wool cannon board. Turn the two pads, then launch.'),point=([x,y])=>[79.5+x*55,39.5+y*55];let running=false;s.setAttribute('role','group');
 for(let y=0;y<spec.height;y++)for(let x=0;x<spec.width;x++)svgEl('rect',{x:52+x*55,y:12+y*55,width:55,height:55,fill:'#eaf5fb',stroke:'#bdd6e3'},s);
 const text=(value,x,y,size,parent=s)=>{const n=svgEl('text',{x,y,'font-size':size,'text-anchor':'middle','dominant-baseline':'central','pointer-events':'none'},parent);n.textContent=value;return n;};
 text('🐑',25,39,34);text('🧺',...point(spec.goal),34).setAttribute('data-cannon-basket','');
 const padEls=spec.pads.map((pos,i)=>{const [x,y]=point(pos),g=svgEl('g',{role:'button',tabindex:api.solved?-1:0,'data-cannon-pad':i,class:'playground-pad'},s);svgEl('rect',{x:x-20,y:y-20,width:40,height:40,rx:8,fill:i?'#bcd9f0':'#f4d574',stroke:i?'#709bc4':'#c3a24d'},g);const line=svgEl('path',{stroke:i?'#507ba8':'#826a34','stroke-width':6,'stroke-linecap':'round'},g);const draw=()=>{line.setAttribute('d',pads[i]?'M'+(x-13)+' '+(y-13)+' L'+(x+13)+' '+(y+13):'M'+(x-13)+' '+(y+13)+' L'+(x+13)+' '+(y-13));g.setAttribute('aria-label','Pad '+(i+1)+': '+(pads[i]?'backslash':'slash')+'. Turn pad');g.setAttribute('data-turn',pads[i]);};const toggle=()=>{if(running||api.solved)return;pads[i]=1-pads[i];api.setLocal('cannonPads',[...pads]);draw();move(spec.start);};g.addEventListener('click',toggle);g.addEventListener('keydown',ev=>{if(ev.key===' '||ev.key==='Enter'){ev.preventDefault();toggle();}});draw();return g;});
 // Completion refreshes the board; keep the wool at its final basket position, not the launch point.
 const wool=text('🧶',...point(api.solved?spec.goal:spec.start),29),move=pos=>{const [x,y]=point(pos);wool.setAttribute('x',x);wool.setAttribute('y',y);};wool.setAttribute('data-cannon-wool','');
 const start=C.button('🤧 ACHOO!',()=>{if(running||api.solved)return;api.feedback('');running=true;start.disabled=true;padEls.forEach(g=>g.setAttribute('aria-disabled','true'));const result=R.cannonPath(spec,pads),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;move(spec.start);let i=0;const step=()=>{if(!s.isConnected)return;if(i<result.path.length)move(result.path[i++]);if(i<result.path.length){api.schedule(step,reduce?0:220);return;}const unlock=()=>{if(!s.isConnected)return;running=false;start.disabled=api.solved;padEls.forEach(g=>g.removeAttribute('aria-disabled'));};api.check(pads.join(''), 'Oops! The wool missed the basket. Try turning the pads.');if(result.won){unlock();return;}api.schedule(()=>{if(!s.isConnected)return;move(spec.start);unlock();},reduce?0:400);};step();},'primary','cannon-launch');start.disabled=api.solved;box.append(s,start);
}
function xray(p,box,api){
 const st=api.local(),on=!!st.xrayOn,header=node('div',undefined,'playground-glasses');header.append(node('span','🦒','playground-giraffe'),C.button(on?'Take glasses off':'Put glasses on',()=>{st.xrayOn=!on;api.render();},'secondary','xray-glasses'));box.append(header,node('p',on?'X-ray view':'Normal view','playground-view-caption'));
 const row=node('div',undefined,'playground-xray-grid');p.xrayBlocks.cards.forEach((c,i)=>{const name=p.options[i],tile=node('div',undefined,'playground-xray-card'),s=svg('0 0 100 100','playground-xray-art',on?name+' contains '+c.symbol:name+' '+(c.stripe?'striped':'plain')+' '+({'#80addd':'blue','#efbba1':'peach','#b19ad6':'purple'}[c.color]||'colored')+' block');for(const [i,points]of ['50,6 94,28 50,50 6,28','6,28 50,50 50,94 6,72','50,50 94,28 94,72 50,94'].entries())svgEl('polygon',{points,fill:on?['#dce5e9','#e7eef2','#c6d5de'][i]:c.color,stroke:'#5e7783'},s);if(!on&&c.stripe)svgEl('path',{d:'M9 41L48 61 M9 52L48 72 M52 61L91 41 M52 72L91 52',stroke:'#fff','stroke-width':5},s);if(on)svgEl('text',{x:50,y:66,'text-anchor':'middle','font-size':30},s).textContent=c.symbol;tile.append(s,node('strong',name));row.append(tile);});box.append(row,node('p','Which block is it?','evidence-question'));
 const choices=C.choices(p.options,{textual:false,selected:o=>selected(p,api,o),disabled:()=>api.solved,select:o=>select(p,api,o),decorate:(b,o)=>b.dataset.xrayChoice=o});choices.classList.add('playground-choices','playground-three');box.append(choices);
}
// Draw an orthographic cube with all six physical faces; intermediate rotations use the same geometry.
const normals=[[0,1,0],[0,0,1],[1,0,0],[0,-1,0],[0,0,-1],[-1,0,0]];
const corners=[
 [[-.5,.5,-.5],[.5,.5,-.5],[.5,.5,.5],[-.5,.5,.5]],
 [[-.5,.5,.5],[.5,.5,.5],[.5,-.5,.5],[-.5,-.5,.5]],
 [[.5,.5,.5],[.5,.5,-.5],[.5,-.5,-.5],[.5,-.5,.5]],
 [[-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,.5],[-.5,-.5,.5]],
 [[-.5,.5,-.5],[.5,.5,-.5],[.5,-.5,-.5],[-.5,-.5,-.5]],
 [[-.5,.5,-.5],[-.5,.5,.5],[-.5,-.5,.5],[-.5,-.5,-.5]]
];
function cubeDraw(s,q,colors,dir=null,angle=0){
 const c=Math.cos(angle),n=Math.sin(angle),transform=([x,y,z])=>dir==='up'||dir==='down'?[x,y*c-z*n,y*n+z*c]:dir?[x*c+z*n,y,-x*n+z*c]:[x,y,z],project=([x,y,z])=>[65+50*x-50*z,65+28*x+28*z-54*y].join(',');
 s.replaceChildren();for(let i=0;i<6;i++){const [x,y,z]=transform(normals[i]);if(x+y*56/54+z<=.000001)continue;svgEl('polygon',{points:corners[i].map(v=>project(transform(v))).join(' '),fill:colors[q[i]],stroke:'#53616a','stroke-width':1.5,'stroke-linejoin':'round'},s);}s.setAttribute('aria-label','Cube: top '+q[0]+', front '+q[1]+', right '+q[2]);
}
function cube(p,box,api){
 const st=api.local(),spec=p.turnCube;let q=api.solved?[...spec.target]:Array.isArray(st.cubeOrientation)?[...st.cubeOrientation]:[...spec.initial],busy=false;
 const panel=(label)=>{const n=node('div',undefined,'playground-cube-panel'),s=svg('0 0 130 130','playground-cube-art','Cube');n.append(node('p',label,'playground-view-caption'),s);box.append(n);return [n,s];};
 const [,ref]=panel('Original');cubeDraw(ref,spec.target,spec.colors);const [current,art]=panel('Your cube');cubeDraw(art,q,spec.colors);
 const controls=node('div',undefined,'playground-cube-controls'),buttons=[],submit=C.button('Check answer',()=>{if(!busy)api.check(q.join(','));},'primary');
 const draw=dir=>{if(busy||api.solved)return;busy=true;buttons.forEach(b=>b.disabled=true);submit.disabled=true;const old=[...q],next=R.turnCube(q,dir),sign=dir==='down'||dir==='right'?1:-1,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;let i=0;const finish=()=>{q=next;api.setLocal('cubeOrientation',[...q]);cubeDraw(art,q,spec.colors);busy=false;buttons.forEach(b=>b.disabled=api.solved);submit.disabled=api.solved;};const step=()=>{if(!art.isConnected)return;if(reduce||i>=10){finish();return;}cubeDraw(art,old,spec.colors,dir,sign*(++i)*Math.PI/20);api.schedule(step,22);};step();};
 for(const [dir,mark,label]of [['left','←','Turn left'],['up','↑','Tilt up'],['down','↓','Tilt down'],['right','→','Turn right']]){const b=C.button(mark,()=>draw(dir),'secondary','cube-'+dir);b.dataset.cubeTurn=dir;b.setAttribute('aria-label',label);b.disabled=api.solved;buttons.push(b);controls.append(b);}current.append(controls);submit.disabled=api.solved;box.append(C.button('Reset puzzle',()=>{if(!busy&&!api.solved){api.setLocal('cubeOrientation',[...spec.initial]);api.render();}},'secondary'),submit);
}
function stack(p,box,api){
 const spec=p.stackBlocks,st=api.local(),tokens=api.solved?[...p.answer]:Array.isArray(st.stackTokens)?[...st.stackTokens]:[],byId=id=>spec.pieces.find(c=>c.id===id),clues=node('ul',undefined,'clues reasoning-facts');spec.clues.forEach(c=>clues.append(node('li',c)));box.append(clues);
 const tower=node('div',undefined,'playground-stack');tower.append(node('span','Top','playground-view-caption'));for(let i=3;i>=0;i--){const c=byId(tokens[i]),n=node('div',c?c.icon:'·','playground-stack-slot');n.dataset.stackSlot=i;if(c)n.style.background=c.color;n.setAttribute('aria-label',c?c.label:'Empty stack position '+(i+1));tower.append(n);}tower.append(node('div',undefined,'playground-stack-base'),node('span','Bottom','playground-view-caption'));box.append(tower);
 const choices=C.choices(spec.pieces,{label:c=>c.icon,textual:false,disabled:c=>api.solved||tokens.includes(c.id)||tokens.length>=4,select:c=>{if(api.solved||tokens.includes(c.id)||tokens.length>=4)return;api.setLocal('stackTokens',[...tokens,c.id]);api.render();},decorate:(b,c)=>{b.dataset.stackPiece=c.id;b.setAttribute('aria-label',c.label+' block');b.style.background=c.color;}});choices.classList.add('playground-choices','playground-four');
 const undo=C.button('Undo',()=>{api.setLocal('stackTokens',tokens.slice(0,-1));api.render();}),reset=C.button('Reset puzzle',()=>{api.setLocal('stackTokens',[]);api.render();}),check=C.button('Check answer',()=>api.check(tokens.join(' ')),'primary');undo.disabled=reset.disabled=api.solved||!tokens.length;check.disabled=api.solved||tokens.length!==4;box.append(choices,undo,reset,check);
}
// The shared evidence-question style already draws the separator. Never add an extra hr.
function question(box,text){box.append(node('p',text,'evidence-question'));}
function snowAnswer(box,api,key,mode='text',label='Your answer',solvedValue=''){
 const input=C.input({mode,value:api.solved?solvedValue:api.local()[key]||''});input.setAttribute('aria-label',label);input.disabled=api.solved;input.addEventListener('input',()=>api.setLocal(key,input.value));box.append(input);return input;
}
function symbolCipher(p,box,api){
 const refs=node('div',undefined,'snow-cipher'),words=p.symbolCipher.words.map(([word])=>word).sort();box.append(node('p','These codes spell '+words.slice(0,-1).join(', ')+' and '+words.at(-1)+', but we do not know the order.'));
 for(const [,symbols]of p.symbolCipher.words){const row=node('div',undefined,'snow-cipher-row');row.append(node('span',symbols.join('  ')));refs.append(row);}box.append(refs);question(box,p.prompt);box.append(node('p',p.symbolCipher.message.join('  '),'snow-cipher-message'));
 const input=C.input({mode:'text',value:api.solved?p.answer:R.cipherEntry(api.local().cipherEntry||'',p.symbolCipher.message.length),maxLength:p.symbolCipher.message.length});input.setAttribute('aria-label','Decoded word');input.autocapitalize='characters';input.spellcheck=false;input.disabled=api.solved;input.addEventListener('input',()=>{input.value=R.cipherEntry(input.value,p.symbolCipher.message.length);api.setLocal('cipherEntry',input.value);});const check=C.button('Check answer',()=>api.check(input.value),'primary');check.disabled=api.solved;input.addEventListener('keydown',e=>{if(e.key==='Enter')check.click();});box.append(input,check);
}
const snowNames=['Snowflake','Small snowball','Snowball','Snowman body','Snowman'];
function snowArt(stage){
 const s=svg('0 0 80 80','snow-stage-art',snowNames[stage]),circle=(x,y,r)=>svgEl('circle',{cx:x,cy:y,r,fill:'#f3faff',stroke:'#8ebbd7','stroke-width':2},s);
 function flake(x,y,r){for(let i=0;i<6;i++){const a=i*Math.PI/3,dx=Math.cos(a),dy=Math.sin(a),ex=x+r*dx,ey=y+r*dy;svgEl('path',{d:'M'+x+' '+y+' L'+ex+' '+ey+' M'+(x+dx*r*.62-dy*r*.24)+' '+(y+dy*r*.62+dx*r*.24)+' L'+(x+dx*r*.62)+' '+(y+dy*r*.62)+' L'+(x+dx*r*.62+dy*r*.24)+' '+(y+dy*r*.62-dx*r*.24),stroke:'#73b5df','stroke-width':3,fill:'none','stroke-linecap':'round'},s);}}
 if(stage===0)flake(40,40,28);
 if(stage===1){circle(40,47,19);flake(40,35,13);}
 if(stage===2)circle(40,43,27);
 if(stage>=3){circle(40,54,22);circle(40,26,16);}
 if(stage===4){for(const x of [34,46])svgEl('circle',{cx:x,cy:23,r:2.5,fill:'#304559'},s);svgEl('path',{d:'M40 28 L51 31 L40 33 Z',fill:'#f28a3e'},s);for(const y of [49,60])svgEl('circle',{cx:40,cy:y,r:2.5,fill:'#304559'},s);svgEl('path',{d:'M19 51 L6 38 M61 51 L74 38',stroke:'#9b7552','stroke-width':3,'stroke-linecap':'round'},s);}
 return s;
}
function snowMerge(p,box,api){
 const spec=p.snowMerge,slots=api.local().snowSlots||Array(spec.columns*spec.rows).fill(null),stages=node('div',undefined,'snow-stages');for(let i=0;i<spec.stages;i++){const stage=node('div',undefined,'snow-stage');stage.append(snowArt(i));if(i===0)stage.append(node('span','Size 1'));stages.append(stage);}box.append(stages,node('p','Merge two matching shapes to make the next shape.','activity-instruction'));
 const title=node('p',undefined,'evidence-question');title.append(node('strong','Test the Merge (Optional)'));box.append(title);
 const playground=node('div',undefined,'snow-playground'),grid=node('div',undefined,'snow-slots');let active=api.local().snowSelected??-1,drag=null;
 function apply(from,to){api.setLocal('snowSlots',R.snowMergeAct(slots,{kind:'drop',from,to},spec.maxSnowflakes));api.setLocal('snowSelected',-1);api.render();}
 function tap(i){if(api.solved)return;if(active>=0&&active!==i){apply(active,i);return;}api.setLocal('snowSelected',active===i?-1:slots[i]===null?-1:i);api.render();}
 slots.forEach((stage,i)=>{const b=C.button('',()=>{},'secondary snow-slot');b.dataset.snowSlot=i;b.setAttribute('aria-label','Slot '+(i+1)+': '+(stage===null?'empty':snowNames[stage]));b.setAttribute('aria-pressed',String(active===i));b.disabled=api.solved;if(stage!==null)b.append(snowArt(stage));b.addEventListener('click',e=>{if(e.detail===0)tap(i);});b.addEventListener('pointerdown',e=>{if(api.solved||e.button!==0)return;drag={i,x:e.clientX,y:e.clientY};b.setPointerCapture(e.pointerId);});b.addEventListener('pointermove',e=>{if(!drag||drag.i!==i||stage===null)return;const art=b.firstChild;if(art)art.style.transform='translate('+(e.clientX-drag.x)+'px,'+(e.clientY-drag.y)+'px)';});b.addEventListener('pointerup',e=>{if(!drag||drag.i!==i)return;const moved=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>8;drag=null;if(b.firstChild)b.firstChild.style.transform='';if(!moved){tap(i);return;}const target=[...grid.children].findIndex(n=>{const r=n.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;});if(stage!==null&&target>=0&&target!==i)apply(i,target);});b.addEventListener('pointercancel',()=>{drag=null;if(b.firstChild)b.firstChild.style.transform='';});grid.append(b);});
 const add=C.button('+ Snowflake',()=>{api.setLocal('snowSlots',R.snowMergeAct(slots,{kind:'add'},spec.maxSnowflakes));api.setLocal('snowSelected',-1);api.render();}),reset=C.button('Reset playground',()=>{api.setLocal('snowSlots',Array(slots.length).fill(null));api.setLocal('snowSelected',-1);api.render();});add.disabled=api.solved||!R.snowMergeCanAdd(slots,spec.maxSnowflakes);reset.disabled=api.solved||slots.every(x=>x===null);const actions=node('div',undefined,'bonus-actions');actions.append(add,reset);playground.append(actions,grid);box.append(playground);
 const q=spec.questions[0];question(box,q);const input=snowAnswer(box,api,'snowAnswer0','numeric',q,p.answer),check=C.button('Check answer',()=>api.check(/^\d+$/.test(input.value.trim())?String(Number(input.value)):input.value.trim()),'primary');check.disabled=api.solved;input.addEventListener('keydown',e=>{if(e.key==='Enter')check.click();});box.append(check);
}
function gloveIcon(color){const s=svg('0 0 50 50','snow-glove-icon',color+' glove');svgEl('path',{d:'M15 43 L10 27 Q8 19 13 19 Q17 19 20 27 L20 8 Q20 4 24 4 Q28 4 28 9 L28 17 L31 12 Q35 10 37 14 L40 24 Q45 36 35 43 Z',fill:color==='blue'?'#63a8df':'#9b6acb',stroke:color==='blue'?'#3778ab':'#70469c','stroke-width':2},s);svgEl('rect',{x:15,y:40,width:21,height:7,rx:2,fill:'#e5f2fb',stroke:'#7795b4'},s);return s;}
function gloveTransforms(p,box,api){
 const spec=p.gloveTransforms,tokens=api.solved?[...p.answer]:[...(api.local().gloveTokens||[])],table=node('table',undefined,'reasoning-table snow-glove-table'),head=node('thead'),hr=node('tr');['Before','Blue glove','Purple glove'].forEach((title,i)=>{const th=node('th');if(i)th.append(gloveIcon(i===1?'blue':'purple'));th.append(node('span',title));hr.append(th);});head.append(hr);table.append(head);const body=node('tbody');for(const row of spec.rows){const tr=node('tr');row.forEach(v=>tr.append(node('td',v)));body.append(tr);}table.append(body);box.append(table);question(box,p.prompt);
 const path=node('div',undefined,'snow-glove-path'),trace=R.gloveTrace(spec,tokens),label=c=>c==='blue'?'Blue':'Purple';
 for(let i=0;i<=spec.steps;i++){
  if(i)path.append(node('span','→','snow-glove-arrow'));
  const choice=tokens[i-1],caption=i?(choice?label(choice):'Step '+i):'Start',step=node('div',undefined,'snow-glove-step'),slot=node('span',trace[i]||'','snow-glove-slot');
  slot.setAttribute('aria-label',caption+': '+(trace[i]||'empty'));step.append(slot,node('span',caption,'snow-glove-caption'+(choice?' is-'+choice:'')));path.append(step);
 }
 box.append(path);
 // Show every transformation immediately, but submit only at the exact move limit, even if the goal appears earlier.
 const choose=C.choices(p.options,{label,textual:false,selected:()=>false,disabled:()=>api.solved||tokens.length>=spec.steps,select:c=>{const next=[...tokens,c];api.setLocal('gloveTokens',next);api.render();if(next.length===spec.steps)api.check(next.join(' '));},decorate:(b,c)=>{b.replaceChildren(gloveIcon(c),node('span',label(c)));}}),undo=C.button('Undo',()=>{api.setLocal('gloveTokens',tokens.slice(0,-1));api.render();}),reset=C.button('Reset puzzle',()=>{api.setLocal('gloveTokens',[]);api.render();});
 choose.classList.add('snow-glove-choices');undo.disabled=reset.disabled=api.solved||!tokens.length;box.append(choose,undo,reset);
}
function cloakMystery(p,box,api){
 const grid=node('div',undefined,'snow-cloak-grid'),spec=p.cloakMystery;
 spec.cards.forEach((card,i)=>{const panel=node('div',undefined,'snow-cloak-card'),s=svg('0 0 120 100','snow-cloak-art','Cloak '+p.options[i]+(card.crumbs?', carrot crumbs below':''));svgEl('path',{d:'M47 15 Q60 -4 73 15 L78 33 L105 88 Q60 98 15 88 L42 33 Z',fill:card.color,stroke:'#334e70','stroke-width':2.5},s);svgEl('path',{d:'M60 28 L45 79 M60 28 L76 79',stroke:'#273a52','stroke-width':1.3,opacity:.35},s);svgEl('circle',{cx:60,cy:31,r:5,fill:'#f5cc71',stroke:'#967336'},s);if(card.crumbs)for(const [x,y,r]of [[18,94,3],[28,96,2.5],[12,86,2]])svgEl('circle',{cx:x,cy:y,r,fill:'#e78235',stroke:'#a75b23'},s);panel.append(node('strong',p.options[i]),s,node('p',card.quote));grid.append(panel);});box.append(grid,node('p',spec.extraClue));question(box,p.prompt);const value=api.solved?p.answers[0]:api.local().cloakAnswer,choices=C.choices(p.options,{selected:o=>o===value,disabled:()=>api.solved,select:o=>{api.setLocal('cloakAnswer',o);api.render();}}),check=C.button('Check answer',()=>api.check(value),'primary');check.disabled=api.solved||!value;box.append(choices,check);
}
function render(p,box,api){if(p.symbolCipher)symbolCipher(p,box,api);else if(p.snowMerge)snowMerge(p,box,api);else if(p.gloveTransforms)gloveTransforms(p,box,api);else if(p.cloakMystery)cloakMystery(p,box,api);else if(p.blockMatch)blockMatch(p,box,api);else if(p.woolCannon)cannon(p,box,api);else if(p.xrayBlocks)xray(p,box,api);else if(p.turnCube)cube(p,box,api);else if(p.stackBlocks)stack(p,box,api);else return false;return true;}
root.PlaygroundUI={render};
})(window);
