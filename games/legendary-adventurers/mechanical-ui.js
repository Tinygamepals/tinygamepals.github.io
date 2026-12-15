(function(root){
'use strict';
const M=root.MechanicalActivities,NS='http://www.w3.org/2000/svg',colors=['#1684ab','#8054b0','#157d60','#b66b19'];
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
const button=(text,fn,cls='secondary')=>root.PuzzleControls.button(text,fn,cls);
function shape(parent,tag,attrs,text){const n=document.createElementNS(NS,tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,v);if(text!==undefined)n.textContent=text;parent.append(n);return n;}
function render(p,box,api){
 if(!['water-sync','linked-switches','railway-switches'].includes(p.type))return false;
 const local=api.local();if(!M.validState(p,local.mechanical))local.mechanical=M.initial(p);const state=local.mechanical;
 const answerOf=x=>x.positions??x.releases??x.lights;
 const refresh=action=>{const before=local.mechanical;local.mechanical=M.reduce(p,before,action);if(!api.solved&&JSON.stringify(answerOf(before))!==JSON.stringify(answerOf(local.mechanical)))api.feedback('');api.render();};
 if(p.type==='railway-switches')railway(p,box,api,state,refresh);else if(p.type==='water-sync')water(p,box,api,state,refresh);else switches(p,box,api,state,refresh);
 return true;
}
function railway(p,box,api,state,refresh){
 // Derive track geometry, station vertical slots, labels and vehicle noun from declarative switch/train specs
 // so distinct railway layouts never rely on adventure-ID overrides or drift from the visual diagram.
 const sw1=p.switches.find(s=>s.id==='S1'),sw2=p.switches.find(s=>s.id==='S2'),sw3=p.switches.find(s=>s.id==='S3');
 const s1Main=sw1.states.find(st=>sw1.routes[st]==='S3.upper'),s1Side=sw1.states.find(st=>sw1.routes[st]==='siding');
 const s2Main=sw2.states.find(st=>sw2.routes[st]==='S3.lower'),s2Side=sw2.states.find(st=>sw2.routes[st]==='siding');
 const upperStation=sw3.routes.straight.upper,lowerStation=sw3.routes.straight.lower,vehicle=p.vehicleLabel||'train';
 const pos=state.positions,art=document.createElementNS(NS,'svg');art.classList.add('railway-diagram');art.setAttribute('viewBox','0 0 380 216');art.setAttribute('role','img');
 art.setAttribute('aria-label',`Railway map. Red ${vehicle} (square marker) starts at switch S1 and Blue ${vehicle} (circle marker) starts at switch S2. S1 ${s1Main} leads to the upper input of S3; S1 ${s1Side} leads to a siding. S2 ${s2Side} leads to a siding; S2 ${s2Main} leads to the lower input of S3. S3 straight sends the upper input to ${upperStation} and the lower input to ${lowerStation}; S3 crossed swaps them.`);
 const track=(d,on)=>shape(art,'path',{d,fill:'none',stroke:on?'#157d60':'#a4bab2','stroke-width':on?5.5:3.5,'stroke-linecap':'round','stroke-dasharray':on?'':'6 5'});
 const t1=pos.S1,t2=pos.S2,t3=pos.S3;
 const s1Upper=s1Main==='left',s2Lower=s2Main==='right';
 const s1Y=s1Upper?52:62,s2Y=s2Lower?164:154;
 shape(art,'rect',{x:222,y:62,width:66,height:92,rx:10,fill:'#eaf4ef',stroke:'#b7d0c7','stroke-width':1.5});
 track(`M28 ${s1Y} H92`,true);track(`M28 ${s2Y} H92`,true);
 if(s1Upper){
  track('M92 52 H166 L228 76',t1==='left');track('M92 52 L134 90 H176',t1==='right');
  shape(art,'path',{d:'M176 82 V98',fill:'none',stroke:'#627c75','stroke-width':3,'stroke-linecap':'round'});
 }else{
  track('M92 62 L134 26 H176',t1==='left');track('M92 62 L144 76 H228',t1==='right');
  shape(art,'path',{d:'M176 18 V34',fill:'none',stroke:'#627c75','stroke-width':3,'stroke-linecap':'round'});
 }
 if(s2Lower){
  track('M92 164 L134 126 H176',t2==='left');track('M92 164 H166 L228 140',t2==='right');
  shape(art,'path',{d:'M176 118 V134',fill:'none',stroke:'#627c75','stroke-width':3,'stroke-linecap':'round'});
 }else{
  track('M92 154 L144 140 H228',t2==='left');track('M92 154 L134 190 H176',t2==='right');
  shape(art,'path',{d:'M176 182 V198',fill:'none',stroke:'#627c75','stroke-width':3,'stroke-linecap':'round'});
 }
 track('M228 76 H312',t3==='straight');track('M228 140 H312',t3==='straight');
 track('M228 76 L282 140 H312',t3==='crossed');track('M228 140 L282 76 H312',t3==='crossed');
 const label=(x,y,text,anchor,color,size=11)=>shape(art,'text',{x,y,'text-anchor':anchor||'middle','font-size':size,'font-weight':800,fill:color||'#26443c'},text);
 for(const [id,x,y] of [['S1',92,s1Y],['S2',92,s2Y],['S3',255,108]]){shape(art,'circle',{cx:x,cy:y,r:13,fill:'#fff',stroke:'#26443c','stroke-width':2});label(x,y+4,id,'middle','#26443c',11);}
 if(s1Upper){label(134,42,'L','middle','#34544c',10);label(158,79,'R · Siding','middle','#49675f',10);}
 else{label(156,17,'L · Siding','middle','#49675f',10);label(134,88,'R','middle','#34544c',10);}
 if(s2Lower){label(158,141,'L · Siding','middle','#49675f',10);label(134,180,'R','middle','#34544c',10);}
 else{label(134,132,'L','middle','#34544c',10);label(156,211,'R · Siding','middle','#49675f',10);}
 label(255,55,t3==='straight'?'Straight':'Crossed','middle','#15584b',10.5);
 const drawStation=(stationName,topY)=>{
  const isRed=stationName.startsWith('Red');
  shape(art,'rect',{x:312,y:topY,width:62,height:32,rx:7,fill:isRed?'#fdf2f4':'#eff7fc',stroke:isRed?'#b3394a':'#1684ab','stroke-width':2});
  if(isRed)shape(art,'rect',{x:319,y:topY+10,width:10,height:10,rx:2,fill:'#b3394a'});
  else shape(art,'circle',{cx:324,cy:topY+15,r:5.5,fill:'#1684ab'});
  const name=stationName.replace(/\s*Station$/,'');
  label(348,topY+14,name,'middle',isRed?'#962b3b':'#116686',10);
  label(346,topY+26,'Station','middle',isRed?'#962b3b':'#116686',9.5);
 };
 drawStation(upperStation,60);drawStation(lowerStation,124);
 const redBadgeY=s1Upper?20:28,blueBadgeY=s2Lower?176:168;
 shape(art,'rect',{x:8,y:redBadgeY,width:44,height:20,rx:6,fill:'#fdf2f4',stroke:'#b3394a','stroke-width':1.5});
 shape(art,'rect',{x:13,y:redBadgeY+6,width:8,height:8,rx:1.5,fill:'#b3394a'});
 label(36,redBadgeY+14,'Red','middle','#962b3b',10);
 shape(art,'rect',{x:8,y:blueBadgeY,width:44,height:20,rx:6,fill:'#eff7fc',stroke:'#1684ab','stroke-width':1.5});
 shape(art,'circle',{cx:17,cy:blueBadgeY+10,r:4.5,fill:'#1684ab'});
 label(36,blueBadgeY+14,'Blue','middle','#116686',10);
 const stationY=dest=>dest===upperStation?76:140;
 const redDest=M.railwayRoute(p,pos,p.trains.find(t=>t.id==='Red')),blueDest=M.railwayRoute(p,pos,p.trains.find(t=>t.id==='Blue'));
 const redMarker=shape(art,'rect',{x:api.solved?290:20,y:api.solved?stationY(redDest)-8:s1Y-8,width:16,height:16,rx:3,fill:'#b3394a',stroke:'#fff','stroke-width':2});
 redMarker.dataset.trainMarker='Red';
 const blueMarker=shape(art,'circle',{cx:api.solved?298:28,cy:api.solved?stationY(blueDest):s2Y,r:8,fill:'#1684ab',stroke:'#fff','stroke-width':2});
 blueMarker.dataset.trainMarker='Blue';
 box.append(art);
 const tracePts=train=>{const tr=M.railwayTrace(p,pos,train);if(train.id==='Red'){return tr.destination==='siding'?(s1Upper?[[28,52],[92,52],[134,90],[176,90]]:[[28,62],[92,62],[134,26],[176,26]]):(s1Upper?[[28,52],[92,52],[166,52],[228,76],[282,stationY(tr.destination)],[298,stationY(tr.destination)]]:[[28,62],[92,62],[144,76],[228,76],[282,stationY(tr.destination)],[298,stationY(tr.destination)]]);}return tr.destination==='siding'?(s2Lower?[[28,164],[92,164],[134,126],[176,126]]:[[28,154],[92,154],[134,190],[176,190]]):(s2Lower?[[28,164],[92,164],[166,164],[228,140],[282,stationY(tr.destination)],[298,stationY(tr.destination)]]:[[28,154],[92,154],[144,140],[228,140],[282,stationY(tr.destination)],[298,stationY(tr.destination)]]);};
 const pointAlong=(pts,u)=>{const segs=[];let total=0;for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);segs.push([pts[i-1],pts[i],d]);total+=d;}let target=Math.max(0,Math.min(1,u))*total;for(const [a,b,d]of segs){if(target<=d||d===0){const k=d?target/d:1;return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];}target-=d;}return pts.at(-1);};
 const setMarker=(trainId,[x,y])=>{if(trainId==='Red'){redMarker.setAttribute('x',String(x-8));redMarker.setAttribute('y',String(y-8));}else{blueMarker.setAttribute('cx',String(x));blueMarker.setAttribute('cy',String(y));}};
 const status=el('div',undefined,'flow-arrivals railway-status');status.setAttribute('role','status');
 if(api.solved){for(const t of p.trains)status.append(el('p',`${t.id} ${vehicle} → ${M.railwayRoute(p,pos,t)}.`));}
 const controls=el('div',undefined,'railway-controls');controls.setAttribute('role','group');controls.setAttribute('aria-label','Railway switches');
 const swButtons=[];
 for(const sw of p.switches){const b=button('',()=>refresh({kind:'switch',id:sw.id}),'secondary railway-switch');b.dataset.switch=sw.id;b.setAttribute('aria-label',`Switch ${sw.id}: ${pos[sw.id]}. Tap to change.`);b.append(el('strong',sw.id,'switch-label'),el('span',pos[sw.id][0].toUpperCase()+pos[sw.id].slice(1),'railway-state'));controls.append(b);swButtons.push(b);}
 box.append(controls,status);history(box,state,refresh);
 let running=false;
 const check=button('Check answer',()=>{
  if(running)return;running=true;
  const btns=[...box.querySelectorAll('button'),...(box.closest('#puzzleControls')?.querySelectorAll('button')||[])];
  for(const b of btns)b.disabled=true;
  const traces=p.trains.map(t=>({train:t,dest:M.railwayTrace(p,pos,t).destination,pts:tracePts(t)}));
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,perTrainMs=reduced?0:240;
  status.replaceChildren(el('p',`Simulating ${traces[0].train.id} ${vehicle}, then ${traces[1].train.id} ${vehicle}…`));
  setMarker('Red',traces[0].pts[0]);setMarker('Blue',traces[1].pts[0]);
  const started=performance.now();let step=0;
  function finish(){
   status.replaceChildren();for(const r of traces)status.append(el('p',`${r.train.id} ${vehicle} → ${r.dest}.`));
   if(M.validate(p,pos)){api.check(pos);return;}
   for(const b of btns)b.disabled=false;
   const undoBtn=box.closest('#puzzleControls')?.querySelector('[data-ui-action="undo"]');if(undoBtn&&!state.history.length)undoBtn.disabled=true;
   running=false;
   api.feedback(`Red ${vehicle} reached ${traces[0].dest} and Blue ${vehicle} reached ${traces[1].dest}. Adjust the switches so each ${vehicle} reaches its own station.`);
  }
  function tick(){
   if(!api.active()||!art.isConnected)return;
   if(reduced){traces.forEach(r=>setMarker(r.train.id,r.pts.at(-1)));finish();return;}
   const elapsed=performance.now()-started;
   if(elapsed<perTrainMs){setMarker(traces[0].train.id,pointAlong(traces[0].pts,elapsed/perTrainMs));api.schedule(tick,30);return;}
   if(step===0){step=1;setMarker(traces[0].train.id,traces[0].pts.at(-1));status.replaceChildren(el('p',`${traces[0].train.id} ${vehicle} → ${traces[0].dest}.`));}
   if(elapsed<perTrainMs*2){setMarker(traces[1].train.id,pointAlong(traces[1].pts,(elapsed-perTrainMs)/perTrainMs));api.schedule(tick,30);return;}
   setMarker(traces[1].train.id,traces[1].pts.at(-1));finish();
  }
  api.schedule(tick,reduced?1:30);
 },'primary');
 box.append(check);
}
function history(box,state,refresh){const undo=button('Undo',()=>refresh({kind:'undo'}));undo.disabled=!state.history.length;box.append(undo,button('Reset puzzle',()=>refresh({kind:'reset'})));}
function water(p,box,api,state,refresh){
 const points=p.pipes.flatMap(q=>q.path),minX=Math.min(...points.map(pt=>pt[0])),minY=Math.min(...points.map(pt=>pt[1])),maxX=Math.max(...points.map(pt=>pt[0])),maxY=Math.max(...points.map(pt=>pt[1])),unit=40,xy=pt=>[30+(pt[0]-minX)*unit,45+(pt[1]-minY)*unit],art=document.createElementNS(NS,'svg');art.classList.add('water-diagram');art.setAttribute('viewBox',`0 0 ${(maxX-minX)*unit+60} ${(maxY-minY)*unit+105}`);art.setAttribute('role','img');art.setAttribute('aria-label','Tanks '+p.pipes.map(q=>q.id).join(', ')+'. Follow the marked pipe sections to the shared '+(p.engineLabel||'machine').toLowerCase()+'.');
 const description=shape(art,'desc',{id:'water-routes'},p.pipes.map(pipe=>'Pipe '+pipe.id+': '+pipe.path.slice(1).map((pt,i)=>{const before=pipe.path[i];return pt[0]>before[0]?'right':pt[0]<before[0]?'left':pt[1]>before[1]?'down':'up';}).join(', ')+'.').join(' '));art.setAttribute('aria-describedby',description.id);const paths=new Map(),markers=new Map();
 p.pipes.forEach((pipe,index)=>{const color=colors[index%colors.length],coords=pipe.path.map(xy);for(let i=1;i<coords.length;i++)shape(art,'line',{x1:coords[i-1][0],y1:coords[i-1][1],x2:coords[i][0],y2:coords[i][1],stroke:'#47616a','stroke-width':12,'stroke-linecap':'round'});const trace=shape(art,'polyline',{fill:'none',stroke:color,'stroke-width':7,'stroke-linejoin':'round'});paths.set(pipe.id,trace);for(const [x,y]of coords)shape(art,'circle',{cx:x,cy:y,r:3.5,fill:'#fff',stroke:'#314c56','stroke-width':1.5});const [x,y]=coords[0];shape(art,'rect',{x:x-16,y:y-29,width:32,height:29,rx:4,fill:'#dff2fa',stroke:color,'stroke-width':2});shape(art,'text',{x,y:y-10,'text-anchor':'middle',fill:'#153b49','font-size':17,'font-weight':800},pipe.id);markers.set(pipe.id,shape(art,'circle',{cx:x,cy:y,r:6,fill:color,stroke:'#fff','stroke-width':2,visibility:'hidden'}));});
 const [ex,ey]=xy(p.pipes[0].path.at(-1));shape(art,'rect',{x:ex-25,y:ey,width:50,height:38,rx:8,fill:api.solved?'#b5e1d5':'#e8e2f4',stroke:'#36545b','stroke-width':2});shape(art,'text',{x:ex,y:ey+26,'text-anchor':'middle','font-size':23},p.engineIcon||'⚙️');for(const pt of points){const [x,y]=xy(pt);shape(art,'circle',{cx:x,cy:y,r:3.5,fill:'#fff',stroke:'#314c56','stroke-width':1.5});}for(const marker of markers.values())art.append(marker);shape(art,'text',{x:ex,y:ey+57,'text-anchor':'middle',fill:'#153b49','font-size':13},p.engineLabel||'Machine');box.append(art);
 const clock=el('p',api.solved?'The machine is ready.':'Choose when to open each tank.','water-clock');clock.setAttribute('role','status');box.append(clock);if(api.solved&&!M.validReleases(p,state.releases,true)){box.append(el('p','This chapter was already completed.','mechanical-note'));return;}
 const controls=el('div',undefined,'release-controls'),selects=[];for(const pipe of p.pipes){const group=el('div',undefined,'release-control'),label=el('strong','Tank '+pipe.id+(p.pipes.some(q=>M.beatsPerSection(q)!==1)?' · '+M.beatsPerSection(pipe)+(M.beatsPerSection(pipe)===1?' beat':' beats')+' per section':'')),beats=el('div',undefined,'release-beats');group.setAttribute('aria-label','Tank '+pipe.id+(state.releases[pipe.id]?' opens at beat '+state.releases[pipe.id]:': choose a release beat'));beats.setAttribute('role','group');beats.setAttribute('aria-label','Release beat for tank '+pipe.id);for(let beat=p.releaseRange[0];beat<=p.releaseRange[1];beat++){const b=button(String(beat),()=>refresh({kind:'release',id:pipe.id,beat}));b.dataset.release=pipe.id;b.dataset.beat=String(beat);b.setAttribute('aria-label','Tank '+pipe.id+', beat '+beat);b.setAttribute('aria-pressed',String(state.releases[pipe.id]===beat));selects.push(b);beats.append(b);}group.append(label,beats);controls.append(group);}box.append(controls);
 const result=el('div',undefined,'flow-arrivals');result.setAttribute('role','status');box.append(result);let running=false;
 function frame(beat,announce=true){for(const stream of M.flowFrame(p,state.releases,beat)){const pipe=p.pipes.find(q=>q.id===stream.id),[x,y]=xy(stream.point),dot=markers.get(stream.id);dot.setAttribute('cx',x);dot.setAttribute('cy',y);dot.setAttribute('visibility',stream.released?'visible':'hidden');const traversed=pipe.path.slice(0,Math.floor(stream.progress)+1).map(xy);traversed.push([x,y]);paths.get(stream.id).setAttribute('points',stream.released?traversed.map(pt=>pt.join(',')).join(' '):'');}if(announce){const text='Simulation beat '+Math.floor(beat);if(clock.textContent!==text)clock.textContent=text;}}
 const run=button('Run the machine',()=>{
  const arrivals=M.arrivals(p,state.releases);if(!arrivals||running)return;running=true;run.disabled=true;for(const select of selects)select.disabled=true;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,finish=Math.max(...Object.values(arrivals)),started=performance.now(),beatMs=500;

  function tick(){if(!api.active()||!clock.isConnected)return;const beat=reduced?finish:Math.min(finish,(performance.now()-started)/beatMs);if(!reduced)frame(beat);if(beat<finish){api.schedule(tick,40);return;}clock.textContent='Simulation finished.';for(const pipe of p.pipes)result.append(el('p','Tank '+pipe.id+' arrived at beat '+arrivals[pipe.id]+'.'));if(M.validate(p,state.releases)){api.check(state.releases);return;}api.feedback('The streams arrived at different times. Compare their arrivals, adjust your plan and try again.');running=false;run.disabled=false;for(const select of selects)select.disabled=false;}
  result.replaceChildren();clock.textContent=reduced?'Running the planned releases…':'Simulation beat 0';api.schedule(tick,reduced?1:40);
 },'primary ui-check');run.disabled=!M.validReleases(p,state.releases,true);box.append(run);history(box,state,refresh);if(api.solved&&M.arrivals(p,state.releases)){frame(Math.max(...Object.values(M.arrivals(p,state.releases))),false);clock.textContent='The streams arrived together.';for(const [id,beat]of Object.entries(M.arrivals(p,state.releases)))result.append(el('p','Tank '+id+' arrived at beat '+beat+'.'));}
}
function switches(p,box,api,state,refresh){
 const lights=el('div',undefined,'linked-lights');lights.style.setProperty('--light-count',String(p.initial.length));lights.setAttribute('role','group');lights.setAttribute('aria-label',p.lightsLabel||'Cupboard lights');(api.solved?p.target:state.lights).forEach((on,i)=>{const bulb=el('div',undefined,'linked-light'+(on?' is-on':''));bulb.dataset.light=String(i);bulb.setAttribute('aria-label','Light '+(i+1)+': '+(on?'on':'off'));const theme=p.lightsLabel==='Magical lanterns'||api.scene?.id==='thirteenth'?['🌿','❄️','⚡','🌙','💎','🔥'][i]:null;const symbol=el('span',theme||'💡','bulb-symbol');if(theme){bulb.classList.add('magic-lantern');bulb.style.setProperty('--lantern-color',['#44845d','#397fa9','#99721c','#7560a9','#a34d85','#b94c2d'][i]);}symbol.setAttribute('aria-hidden','true');bulb.append(el('strong',String(i+1)),symbol,el('span',on?'ON':'OFF','light-label'));lights.append(bulb);});box.append(lights);

 const controls=el('div',undefined,'linked-controls');for(const sw of p.switches){const b=button('',()=>{const next=M.reduce(p,localState(),{kind:'switch',id:sw.id});api.local().mechanical=next;if(!api.solved)api.feedback('');if(!p.requireCheck&&M.validate(p,next.lights))api.check(next.lights);else api.render();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)for(const i of sw.affects)document.querySelector('[data-light="'+i+'"]')?.animate([{transform:'scale(.92)'},{transform:'scale(1.05)'},{transform:'scale(1)'}],{duration:280});},'secondary linked-switch');b.dataset.switch=sw.id;b.setAttribute('aria-label','Switch '+sw.id+'. Changes lights '+sw.affects.map(i=>i+1).join(', '));b.append(el('strong','Switch '+sw.id,'switch-label'));const wiring=el('span',undefined,'switch-connections');wiring.setAttribute('aria-hidden','true');wiring.style.setProperty('--connection-count',String(p.initial.length));for(let i=0;i<p.initial.length;i++){const connected=sw.affects.includes(i),mark=el('span',undefined,'switch-connection');mark.dataset.connected=String(connected);mark.append(el('span',String(i+1)),el('span',connected?'●':'—','connection-mark'));wiring.append(mark);}b.append(wiring);controls.append(b);}box.append(el('p','Tap a switch to flip the lights marked with a dot (●).','story-text'),controls);history(box,state,refresh);if(p.requireCheck)box.append(button('Check answer',()=>api.check(localState().lights),'primary ui-check'));
 function localState(){return api.local().mechanical;}
}
function createCircuits(api){
const {node,button,svgEl}=root.PuzzleDOM;
 // Adjacent two-port tiles use a smooth elbow with tangents at the exact edge
 // midpoints; keep logical ports unchanged and share artwork across themes.
 function drawPipe(svg,ports,stroke,width){
  const point=d=>[ [40,0],[80,40],[40,80],[0,40] ][d].join(' ');
  const corner=ports.length===2&&(ports[0]+2)%4!==ports[1];
  if(corner){
   svgEl('path',{d:`M${point(ports[0])} Q40 40 ${point(ports[1])}`,stroke,fill:'none','stroke-width':width,'stroke-linecap':'round'},svg);
   return;
  }
  for(const d of ports)svgEl('path',{d:`M40 40 L${point(d)}`,stroke,fill:'none','stroke-width':width,'stroke-linecap':'round'},svg);
 }

const {$,local,setLocal,arrayValue,check,current,isSolved}=api;
const renderPlay=api.render,say=api.feedback,E=root.AdventureEngine;
function render(p,box){
if(p.networks)return renderNetworkPipes(p,box);
{const rotations=arrayValue('rotations',p.initial).map(n=>(n%4+4)%4),ep=p.endpoints||(current().widgetCopy?.showCircuitEndpoints?{startIcon:'🔋',startAria:'Battery entrance, left of tile 1',endIcon:'💡',endAria:'Lamp exit, right of tile 9',endOnAria:'Lamp on, right of tile 9'}:null),caption=node('div',undefined,'board-caption');caption.append(node('span',ep?.captionIn||current().widgetCopy?.circuitIn||'IN · tile 1'),node('span',isSolved()?(ep?.captionOutOn||ep?.captionOut||current().widgetCopy?.circuitOutOn||current().widgetCopy?.circuitOut||'OUT · tile 9'):(ep?.captionOut||current().widgetCopy?.circuitOut||'OUT · tile 9')));if(!ep?.hideCaption)box.append(caption);const grid=node('div',undefined,'circuit-board'+(p.trackStyle==='coaster'?' coaster-board':'')),directions=['up','right','down','left'],stroke=p.trackStyle==='coaster'?'#b55d3c':'#267e6e';rotations.forEach((r,i)=>{const ports=p.ports[i].map(n=>(n+r)%4),b=button('',()=>{rotations[i]=(r+1)%4;setLocal('rotations',rotations);renderPlay();$('puzzleControls').querySelectorAll('.tile')[i].focus({preventScroll:true});},'tile');b.setAttribute('aria-label',`Tile ${i+1}: ${ports.map(n=>directions[n]).join(' and ')}. Rotate clockwise.`);const svg=svgEl('svg',{viewBox:'0 0 80 80','aria-hidden':'true'});drawPipe(svg,ports,stroke,10);b.append(svg,node('small',String(i+1)));grid.append(b);});if(ep){const frame=node('div',undefined,'circuit-frame'+(ep.startLabel?' circuit-frame--labeled':'')),start=node('span',ep.startLabel||ep.startIcon,'circuit-source'+(ep.startLabel?' circuit-badge':'')),end=node('span',ep.endLabel||(isSolved()&&ep.endOnIcon?ep.endOnIcon:ep.endIcon),'circuit-lamp'+(ep.endLabel?' circuit-badge':'')+(isSolved()?' is-lit':''));start.setAttribute('aria-label',ep.startAria||'Entrance, left of tile 1');end.setAttribute('aria-label',isSolved()?(ep.endOnAria||ep.endAria||'Exit, right of tile 9'):(ep.endAria||'Exit, right of tile 9'));frame.append(start,grid,end);box.append(frame);}else box.append(grid);box.append(button('Check the connection',()=>check(rotations),'primary'));return;}
}
function renderNetworkPipes(p,box){
 const w=p.width||4,h=p.height||4,blocked=new Set(p.blocked||[]),rotations=arrayValue('rotations',p.initial).map(n=>(n%4+4)%4),history=Array.isArray(local().pipeUndo)?local().pipeUndo:[];
 const trace=isSolved()?E.circuitNetworks(p,rotations):null;
 const frame=node('div',undefined,'pipe-network-frame');
 const leftCol=node('div',undefined,'pipe-endpoints');leftCol.style.gridTemplateRows=`repeat(${h},1fr)`;
 const rightCol=node('div',undefined,'pipe-endpoints');rightCol.style.gridTemplateRows=`repeat(${h},1fr)`;
 const splitLabel=txt=>{const parts=String(txt||'').trim().split(/\s+/);return{icon:parts[0]||'',name:parts.slice(1).join(' ')||txt};};
 for(let row=0;row<h;row++){
  const en=p.networks.find(n=>Math.floor(n.entry.cell/w)===row);
  if(en){const info=splitLabel(en.entryLabel),ep=node('span',info.icon,'pipe-endpoint-icon');ep.setAttribute('role','img');ep.setAttribute('aria-label',`${info.name} inlet, row ${row+1}`);ep.dataset.pipeEndpoint=`entry-${en.id}`;ep.dataset.row=String(row+1);leftCol.append(ep);}
  else leftCol.append(node('span','','pipe-endpoint-spacer'));
  const exMatch=p.networks.flatMap(n=>(n.exits||[n.exit]).map((e,k)=>({n,e,k}))).find(m=>Math.floor(m.e.cell/w)===row),ex=exMatch&&exMatch.n;
  if(ex){const info=splitLabel(exMatch.e.label||ex.exitLabel),ep=node('span',info.icon,'pipe-endpoint-icon');ep.setAttribute('role','img');ep.setAttribute('aria-label',`${info.name} outlet, row ${row+1}`);ep.dataset.pipeEndpoint=`exit-${ex.id}`+(ex.exits?`-${exMatch.k+1}`:'');ep.dataset.row=String(row+1);rightCol.append(ep);}
  else rightCol.append(node('span','','pipe-endpoint-spacer'));
 }
 const grid=node('div',undefined,'circuit-board pipe-grid');grid.style.gridTemplateColumns=`repeat(${w},minmax(0,1fr))`;
 const directions=['up','right','down','left'];
 rotations.forEach((r,i)=>{
  if(blocked.has(i)){const blk=node('div',undefined,'tile pipe-empty');blk.dataset.pipeEmpty=String(i);blk.setAttribute('role','img');blk.setAttribute('aria-label',`Row ${Math.floor(i/w)+1}, column ${i%w+1}: empty`);grid.append(blk);return;}
  const ports=p.ports[i].map(n=>(n+r)%4),netId=trace?trace.cells[i]:'';
  const stroke=netId==='water'?'#2c86c9':netId==='syrup'?'#c97b22':netId==='mixed'?'#9b4da8':netId?['#157d60','#8052a3'][Math.max(0,p.networks.findIndex(n=>n.id===netId))%2]:'#3d5a63';
  const b=button('',()=>{if(p.ports[i].length===4)return;local().pipeUndo=[...history,[...rotations]].slice(-100);rotations[i]=(r+1)%4;local().rotations=rotations;if(!isSolved())say('');renderPlay();$('puzzleControls').querySelector(`button[data-pipe-tile="${i}"]`)?.focus({preventScroll:true});},'tile'+(netId?' pipe-'+netId:''));
  b.dataset.pipeTile=String(i);b.setAttribute('aria-label',`Row ${Math.floor(i/w)+1}, column ${i%w+1}: ${ports.map(n=>directions[n]).join(' and ')}. Rotate clockwise.`);
  const svg=svgEl('svg',{viewBox:'0 0 80 80','aria-hidden':'true'});
  drawPipe(svg,ports,stroke,11);
  b.append(svg);grid.append(b);
 });
 frame.append(leftCol,grid,rightCol);
 const legend=node('p',undefined,'pipe-legend');
 for(const net of p.networks)legend.append(node('span',net.legend||(net.exits?`${net.entryLabel} → ${net.exits.map(e=>e.label||net.exitLabel).join(' & ')}`:`${net.entryLabel} → ${net.exitLabel}`),'pipe-legend-item'));
 box.append(frame,legend);
 if(p.minimumRepair){const count=node('p','Tiles moved: '+E.pipeTilesMoved(p,rotations),'pipe-legend');count.dataset.pipeMoved='true';count.setAttribute('aria-live','polite');box.append(count);}
 const undo=button('Undo',()=>{if(!history.length)return;local().rotations=history.at(-1);local().pipeUndo=history.slice(0,-1);if(!isSolved())say('');renderPlay();});undo.disabled=!history.length;
 const reset=button('Reset puzzle',()=>{local().rotations=[...p.initial];local().pipeUndo=[];if(!isSolved())say('');renderPlay();});reset.disabled=!history.length;
 box.append(undo,reset,button(p.checkLabel||'Check the pipes',()=>{const res=E.circuitNetworks(p,rotations);if(res.valid){if(p.minimumRepair&&E.pipeTilesMoved(p,rotations)!==E.minimumPipeRepair(p)){say('Both circuits work! Can you repair them by moving fewer tiles?');return;}check(rotations);return;}const msg=p.networkMessages||{};say(res.mixed?(msg.mixed||'The two networks mixed together! Keep the paths separate.'):!res.sealed?(msg.leak||'Some pipe openings are leaking. Make sure every opening connects cleanly.'):!res.allCovered?(msg.uncovered||'Connect every tile to its network with no unused loops.'):(p.networkHint||'Check that each input reaches its intended output with no leaks.'));},'primary'));
}
return {render};
}
root.MechanicalUI={createCircuits,render};
})(window);
