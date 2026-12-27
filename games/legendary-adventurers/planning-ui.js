(function(root){'use strict';const P=root.PlanningActivities,NS='http://www.w3.org/2000/svg';
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
const button=(text,fn,cls='secondary')=>root.PuzzleControls.button(text,fn,cls);
function svg(tag,attrs,parent,text){const n=document.createElementNS(NS,tag);for(const [key,value]of Object.entries(attrs))n.setAttribute(key,value);if(text!==undefined)n.textContent=text;parent?.append(n);return n;}
function render(p,box,api){if(!['crossing','equal-distribution','reflector-relay','periodic-sync','timetable'].includes(p.type))return false;const local=api.local();if(!P.validState(p,local.planning))local.planning=P.initial(p);const answerOf=x=>p.type==='crossing'?{banks:x.banks,side:x.side,selected:x.selected,trips:x.trips}:p.type==='equal-distribution'?x.cells:p.type==='reflector-relay'?x.orientations:p.type==='periodic-sync'?x.prediction:Array.isArray(p.legs)?x.choices:x.choice;const s=local.planning,apply=action=>{if(api.solved)return;const before=local.planning;local.planning=P.reduce(p,before,action);if(!['next-beat','reset-preview'].includes(action.kind)&&JSON.stringify(answerOf(before))!==JSON.stringify(answerOf(local.planning)))api.feedback('');api.render();};if(api.solved&&!P.validate(p,s)){box.append(el('p','This chapter was already completed.','activity-instruction'));return true;}
if(p.type==='crossing')crossing(p,box,api,s,apply);else if(p.type==='equal-distribution')distribution(p,box,api,s,apply);else if(p.type==='reflector-relay')relay(p,box,api,s,apply);else if(p.type==='periodic-sync')periodic(p,box,api,s,apply);else timetable(p,box,api,s,apply);return true;
}
function history(box,s,apply){const undo=button('Undo',()=>apply({kind:'undo'}));undo.disabled=!s.history.length;box.append(undo,button('Reset puzzle',()=>apply({kind:'reset'})));}
// Crossing template: The Sticky Rescue Cart (The Day It Rained Maple Syrup).
// Show one objective in the shared prompt, then an optional bold Rules heading and plain separate factClues lines before the banks; no separator or duplicate instructions.
// Match its compact two-bank layout, passenger cards, active-bank highlight and vehicle icon.
// An explicit driver is an ordinary passenger card that must be selected for each crossing.
function crossing(p,box,api,s,apply){
 const bankNames=p.bankLabels||['Left bank','Right bank'],vLabel=p.vehicleLabel||(p.vehicleKind==='cart'?'Rescue cart':p.vehicleKind==='platform'?'Floating platform':'Ferry'),unit=p.weightUnit||'',vehicleIcon=p.vehicleIcon||(p.vehicleKind==='cart'?'🛒':p.vehicleKind==='platform'?'🛸':'⛵');
 const banks=el('div',undefined,'crossing-banks crossing-banks--compact');
 banks.style.setProperty('--crossing-rows',String(p.items.length+(p.operator?.id?1:0)));
 for(let side=0;side<2;side++){
  const bank=el('section',undefined,'crossing-bank'+(side===s.side?' is-active-side':''));
  const head=el('div',undefined,'crossing-bank-head');
  head.append(el('h3',bankNames[side]));
  const vehicleSlot=el('span',side===s.side?vehicleIcon:'','crossing-side-vehicle');
  if(side===s.side){vehicleSlot.setAttribute('role','img');vehicleSlot.setAttribute('aria-label',vLabel+' is here'+(p.operator?' with '+p.operator.label:''));}
  else vehicleSlot.setAttribute('aria-hidden','true');
  head.append(vehicleSlot);
  bank.append(head);
  const list=el('div',undefined,'crossing-bank-list');
  const here=[...(p.operator?.id&&side===s.side?[p.operator]:[]),...p.items.filter((_,i)=>s.banks[i]===side)];
  // Empty banks reserve their grid rows without a visible placeholder.
  list.setAttribute('aria-label',bankNames[side]+(here.length?' passengers':': empty'));
  for(const item of here){
   const b=button('',()=>{if(api.solved)return;const before=api.local().planning,next=P.reduce(p,before,{kind:'select',id:item.id});api.local().planning=next;if(JSON.stringify(before.selected)!==JSON.stringify(next.selected))api.feedback('');for(const passenger of banks.querySelectorAll('[data-passenger]'))passenger.setAttribute('aria-pressed',String(next.selected.includes(passenger.dataset.passenger)));},'secondary crossing-passenger');
   b.disabled=side!==s.side;b.dataset.passenger=item.id;b.setAttribute('aria-pressed',String(s.selected.includes(item.id)));
   const wText=p.maxWeight!==undefined?(unit?`${item.weight} ${unit}`:`${item.weight} points`):'';
   b.setAttribute('aria-label',item.label+(wText?', '+wText:'')+', '+bankNames[side].toLowerCase());
   b.append(el('span',item.icon||'👻','passenger-icon'));
   const meta=el('span',undefined,'passenger-meta');meta.append(el('span',item.label,'passenger-name'),...(wText?[el('span',wText,'passenger-weight')]:[]));b.append(meta);
   list.append(b);
  }
  bank.append(list);
  banks.append(bank);
 }
 box.append(banks);
 if(p.objective==='fewestLoadedOutboundTrips'){const count=el('p','Trips taken: '+(s.trips||0),'planning-facts crossing-trips');count.setAttribute('role','status');box.append(count);}
 const actionText=p.actionLabel||(s.side===0?'Cross to '+bankNames[1].toLowerCase():'Return to '+bankNames[0].toLowerCase());
 const cross=button(actionText,()=>{const current=api.local().planning,result=P.crossingMove(p,current,current.selected);if(!result.valid){api.feedback(result.reason==='operator'?'Select '+p.operator.label+' to drive the '+vLabel.toLowerCase()+' on every trip.':result.reason==='unsupervised'?result.pair.message:result.reason==='empty'?'At least one passenger must ride the platform.':result.reason==='capacity'?'Too many passengers! The '+vLabel.toLowerCase()+' carries at most '+p.maxPassengers+'.':result.reason==='weight'?'That load is too heavy'+(unit?` (max ${p.maxWeight} ${unit})`:'')+'. Try a lighter load.':'Choose passengers from the side where the '+vLabel.toLowerCase()+' is waiting.');return;}const next=P.reduce(p,current,{kind:'cross'});api.local().planning=next;if(P.validate(p,next)){api.check(next);return;}api.feedback('');api.render();if(p.objective==='fewestLoadedOutboundTrips'&&P.crossingGoal(next))api.feedback('Everyone reached the '+bankNames[1].toLowerCase()+', but it can be done in fewer trips. Use Undo or Reset puzzle to try a better plan.');},'primary ui-check');
 box.append(cross);history(box,s,apply);
}
// Canonical equal-distribution template: The Wobbly Sled.
function distribution(p,box,api,s,apply){const slots=P.sideSlots(p),sides=p.sideLabels||['Left side','Right side'],noun=p.itemNoun||'Parcel';box.append(el('p',p.instructionText||'Choose a parcel, then tap a place on either side of the sled.','activity-instruction'));const palette=el('div',undefined,'parcel-palette'),scroll=el('div',undefined,'distribution-scroll'),pans=el('div',undefined,'distribution-pans');
 const isPlaced=id=>p.freestyle?!!s.cells[p.items.findIndex(q=>q.id===id)]:s.cells.includes(id);
 let remove;
 const syncSelection=cur=>{for(const btn of palette.querySelectorAll('[data-parcel]'))btn.setAttribute('aria-pressed',String(!btn.disabled&&btn.dataset.parcel===cur.tool));for(const btn of pans.querySelectorAll('[data-parcel-slot]'))btn.setAttribute('aria-pressed',String(!!btn.dataset.parcelPiece&&btn.dataset.parcelPiece===cur.tool));if(remove)remove.disabled=!cur.tool||!isPlaced(cur.tool)||api.solved;};
 const selectParcel=id=>{if(api.solved)return;const next=P.reduce(p,api.local().planning,{kind:'select',id});api.local().planning=next;syncSelection(next);};
 const decorate=(b,item)=>{b.append(el('span',item?item.icon:'·','parcel-icon'),el('strong',item?String(item.weight):''));};
 for(const item of p.items){const b=button('',()=>selectParcel(item.id),'secondary parcel-piece');b.setAttribute('aria-label',noun+' weighing '+item.weight);b.disabled=isPlaced(item.id)||api.solved;b.setAttribute('aria-pressed',String(!b.disabled&&s.tool===item.id));b.dataset.parcel=item.id;decorate(b,item);palette.append(b);}box.append(palette);
 for(let side=0;side<2;side++){const pan=el('section');pan.setAttribute('aria-label',sides[side]);if(!p.integratedBalance)pan.append(el('h3',sides[side]));const places=el('div',undefined,'parcel-slots'+(p.freestyle?' parcel-slots--free':''));const sideId=side?'R':'L';
 if(p.freestyle){const target=button('Place here',()=>apply({kind:'place-side',side:sideId}));target.dataset.parcelSide=sideId;target.setAttribute('aria-label','Place on '+sides[side]);pan.append(target);for(const [i,item]of p.items.entries()){if(s.cells[i]!==sideId)continue;const b=button('',()=>selectParcel(item.id),'secondary parcel-slot');b.dataset.parcelSlot=String(i);b.dataset.parcelPiece=item.id;b.setAttribute('aria-pressed',String(s.tool===item.id));b.setAttribute('aria-label',sides[side]+': '+item.weight);decorate(b,item);places.append(b);}}
 else{places.style.gridTemplateColumns='repeat('+slots[side]+',minmax(0,1fr))';const offset=side===0?0:slots[0];for(let j=0;j<slots[side];j++){const index=offset+j,item=p.items.find(q=>q.id===s.cells[index]),b=button('',()=>{const cur=api.local().planning;if(item&&!cur.tool)selectParcel(item.id);else apply({kind:'place',index});},'secondary parcel-slot');b.dataset.parcelSlot=String(index);b.dataset.parcelPiece=item?item.id:'';b.setAttribute('aria-pressed',String(!!item&&s.tool===item.id));b.setAttribute('aria-label',sides[side]+' place '+(j+1)+': '+(item?item.weight:'empty'));decorate(b,item);places.append(b);}}
 pan.append(places);pans.append(pan);}scroll.append(pans);
 let integratedBeam;
 if(p.integratedBalance){const integrated=el('div',undefined,'integrated-balance'),support=svg('svg',{viewBox:'0 0 360 55','aria-hidden':'true'});integratedBeam=el('div',undefined,'integrated-balance-beam');integratedBeam.append(scroll);svg('path',{d:'M180 0 L155 55 H205 Z',fill:'#9dbab0',stroke:'#36565c','stroke-width':3},support);support.classList.add('integrated-balance-support');integrated.append(integratedBeam,support);box.append(integrated);}else box.append(scroll);
 remove=button('Remove',()=>apply({kind:'remove-distribution',id:api.local().planning.tool}));box.append(remove);syncSelection(s);
const art=svg('svg',{viewBox:'0 0 360 120',role:'img','aria-label':p.balanceAria||'Sled balance test. Test your complete distribution.'});art.classList.add('sled-art');svg('path',{d:'M180 45 L155 115 H205 Z',fill:'#9dbab0',stroke:'#36565c','stroke-width':3},art);const beam=svg('g',{class:'sled-beam'},art);svg('path',{d:'M25 50 H335 M35 50 V85 H135 V50 M225 50 V85 H325 V50',fill:'none',stroke:'#36565c','stroke-width':5},beam);if(api.solved&&p.solvedRider){svg('text',{x:p.solvedRider.side?265:65,y:40,'font-size':32},beam,p.solvedRider.icon);beam.setAttribute('transform','rotate('+(p.solvedRider.side?7:-7)+' 180 50)');}if(!p.integratedBalance)box.append(art);history(box,s,apply);box.append(button('Check answer',()=>{const state=api.local().planning;if(P.validate(p,state)){api.check(state);return;}const weights=P.panWeights(p,state.cells,true),angle=weights?Math.sign(weights[1]-weights[0])*9:0;const movingBeam=integratedBeam||beam;movingBeam.style.transformOrigin=integratedBeam?'50% 100%':'180px 50px';movingBeam.style.transition=matchMedia('(prefers-reduced-motion: reduce)').matches?'none':'transform 450ms ease';movingBeam.style.transform='rotate('+(integratedBeam?angle/2:angle)+'deg)';api.check(state,P.panWeights(p,state.cells)?'One side is heavier. Try a different distribution.':(p.incompleteMessage||(p.slotsBySide?`Place ${slots[0]} ${noun.toLowerCase()}s on the left and ${slots[1]} on the right before testing balance.`:p.freestyle?'Place all '+p.items.length+' '+noun.toLowerCase()+'s before checking.':`Place ${slots[0]} ${noun.toLowerCase()}s on each side before checking.`)));},'primary'));}

function relay(p,box,api,s,apply){const scroll=el('div',undefined,'relay-scroll'),board=el('div',undefined,'relay-board'),grid=el('div',undefined,'relay-grid');board.style.minWidth=p.width*44+'px';board.style.aspectRatio=p.width+'/'+p.height;grid.style.gridTemplateColumns=`repeat(${p.width},minmax(44px,1fr))`;const same=(a,b)=>a[0]===b[0]&&a[1]===b[1];let receiver;
for(let y=0;y<p.height;y++)for(let x=0;x<p.width;x++){const at=[x,y],index=p.reflectors.findIndex(q=>same(q.position,at));let cell;if(index>=0){cell=button('',()=>apply({kind:'mirror',index}),'secondary relay-cell relay-mirror');cell.dataset.mirror=String(index);cell.setAttribute('aria-label','Reflector '+(index+1)+': '+(s.orientations[index]==='/'?'rising diagonal':'falling diagonal'));const mirror=svg('svg',{viewBox:'0 0 60 60','aria-hidden':'true'});svg('line',{x1:10,y1:s.orientations[index]==='/'?50:10,x2:50,y2:s.orientations[index]==='/'?10:50,stroke:'#49677c','stroke-width':6,'stroke-linecap':'round'},mirror);cell.append(mirror);}else{cell=el('span',same(at,p.source)?(p.sourceIcon||'📡 →'):same(at,p.receiver)?(p.receiverIcon||'🛰️'):'','relay-cell');if(same(at,p.source))cell.setAttribute('aria-label',p.sourceAria||'Transmitter sends a beam to the right.');if(same(at,p.receiver)){receiver=cell;cell.classList.add('relay-receiver');cell.setAttribute('aria-label',p.receiverAria||'Satellite receiver');}}grid.append(cell);}board.append(grid);const ray=svg('svg',{viewBox:`0 0 ${p.width} ${p.height}`,'aria-hidden':'true'});ray.classList.add('relay-ray');board.append(ray);scroll.append(board);box.append(scroll);let testing=false;
function draw(trace){ray.replaceChildren();return svg('polyline',{points:trace.path.map(pt=>(pt[0]+.5)+','+(pt[1]+.5)).join(' '),fill:'none',stroke:'#bd861c','stroke-width':.11,'stroke-linejoin':'round'},ray);}
const test=button('Test beam',()=>{if(testing)return;testing=true;test.disabled=true;const state=api.local().planning,trace=P.traceRay(p,state.orientations),line=draw(trace),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!reduced&&line.animate){const length=line.getTotalLength();line.style.strokeDasharray=String(length);line.animate([{strokeDashoffset:length},{strokeDashoffset:0}],{duration:650,fill:'forwards'});}api.schedule(()=>{if(!api.active()||!ray.isConnected)return;receiver?.classList.toggle('is-lit',trace.hit);if(trace.hit)api.check(state);else{api.feedback(trace.loop?'The beam went round in a loop. Try another reflector arrangement.':(p.missMessage||'The beam left the board before reaching the receiver. Try another arrangement.'));testing=false;test.disabled=false;}},reduced?1:650);},'primary ui-check');box.append(test);history(box,s,apply);if(api.solved){const trace=P.traceRay(p,s.orientations);draw(trace);receiver?.classList.toggle('is-lit',trace.hit);}}
function periodic(p,box,api,s,apply){
 const beat=s.previewBeat||0,limit=P.PERIODIC_PREVIEW_LIMIT,copy=p.signalCopy||{};
 const table=el('table',undefined,'reasoning-table signal-schedule'),head=el('tr');for(const title of [copy.name||'Signal',copy.first||'First flash',copy.every||'Flashes every'])head.append(el('th',title));table.append(head);for(const signal of p.signals){const row=el('tr');row.append(el('td',signal.label),el('td',String(signal.first)),el('td',signal.interval+' beats'));table.append(row);}box.append(table);
 const experiment=el('section',undefined,'signal-experiment');experiment.append(el('h3','Test the first '+limit+' beats'));
 const lamps=el('div',undefined,'signal-lamps'+(p.theme==='bells'?' signal-bells':''));
 for(const signal of p.signals){const on=beat>0&&P.flashes(signal,beat),lamp=el('div',undefined,'signal-lamp'+(on?' is-on':''));lamp.style.setProperty('--signal-color',signal.color||'#6570a0');lamp.append(el('span',signal.icon||'★','signal-symbol'),el('strong',signal.label),el('span',on?(copy.on||(p.theme==='bells'?'Ringing':'Flashing')):'Quiet','signal-state'));lamp.setAttribute('aria-label',signal.label+': '+(on?'on':'quiet')+' at beat '+beat);lamps.append(lamp);}
 const clock=el('p','Beat '+beat+' / '+limit,'pulse-clock planning-facts');clock.setAttribute('role','status');const controls=el('div',undefined,'puzzle-button-group'),next=button('Next beat',()=>apply({kind:'next-beat'}));next.disabled=beat>=limit||api.solved;controls.append(next,button('Reset preview',()=>apply({kind:'reset-preview'})));experiment.append(lamps,clock,controls);box.append(experiment);
 const form=el('form',undefined,'answer-form'),label=el('label',p.answerLabel||'Predicted beat'),input=root.PuzzleControls.input({id:'signalPrediction',mode:'numeric',value:s.prediction,maxLength:4});label.htmlFor=input.id;input.addEventListener('input',()=>{const prev=api.local().planning.prediction;api.local().planning=P.reduce(p,api.local().planning,{kind:'predict',value:input.value});if(prev!==api.local().planning.prediction&&!api.solved)api.feedback('');});form.append(label,input,button('Check answer',()=>api.check(api.local().planning),'primary'));form.addEventListener('submit',e=>{e.preventDefault();api.check(api.local().planning);});box.append(form);
}
function time(minutes){const h=Math.floor(minutes/60)%24;return(h%12||12)+':'+String(minutes%60).padStart(2,'0')+' '+(h<12?'AM':'PM');}
function timetableTable(columns,rows,selectedId,onPick,legIndex){
 const wrap=el('div',undefined,'puzzle-table-scroll'),table=el('table',undefined,'reasoning-table timetable-board'),head=el('thead'),header=el('tr');
 for(const column of columns){const th=el('th',column.label);th.scope='col';header.append(th);}head.append(header);table.append(head);const body=el('tbody');
 for(const row of rows){const tr=el('tr');for(const column of columns){const td=el('td');if(column.key==='label'){const b=button(row.label,()=>onPick(row.id),'secondary timetable-choice');b.dataset.timetableChoice=row.id;if(legIndex!==undefined)b.dataset.timetableLeg=String(legIndex);b.setAttribute('aria-pressed',String(selectedId===row.id));td.append(b);}else{const value=row[column.key];td.textContent=['departure','arrival'].includes(column.key)?time(value):column.key==='duration'?value+(value===1?' min':' mins'):String(value);}tr.append(td);}body.append(tr);}
 table.append(body);table.setAttribute('aria-label',rows.map(row=>columns.map(column=>column.label+': '+(['departure','arrival'].includes(column.key)?time(row[column.key]):column.key==='duration'?row[column.key]+' minutes':row[column.key])).join(', ')).join('. '));wrap.append(table);return wrap;
}
function timetable(p,box,api,s,apply){
 if(Array.isArray(p.legs)){
  p.legs.forEach((leg,i)=>{const sec=el('section',undefined,'timetable-leg');if(leg.label)sec.append(el('h3',leg.label,'timetable-leg-title'));sec.append(timetableTable(leg.columns,leg.rows,s.choices[i],id=>apply({kind:'choose-leg',leg:i,id}),i));box.append(sec);});
  history(box,s,apply);
  // Keep two-leg timetable failure guidance vehicle-neutral so non-train legs do not read 'between trains'.
  box.append(button('Check answer',()=>api.check(api.local().planning,p.transferCheckFeedback||'Check ready time, minimum transfer minutes between legs, and the arrival deadline together.'),'primary'));
  return;
 }
 box.append(timetableTable(p.columns,p.rows,s.choice,id=>apply({kind:'choose',id})));
 history(box,s,apply);
 box.append(button('Check answer',()=>api.check(api.local().planning,'Check all the departure, destination and arrival requirements together.'),'primary'));
}
root.PlanningUI={render};})(window);
