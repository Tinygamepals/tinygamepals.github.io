(function(root){
'use strict';
const G=root.GearActivities,NS='http://www.w3.org/2000/svg';
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function svg(tag,attrs,parent,text){const n=document.createElementNS(NS,tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,String(v));if(text!==undefined)n.textContent=text;parent?.append(n);return n;}

function gearPath(teeth,rRoot,rOuter){
 const pts=[];
 for(let i=0;i<teeth;i++){
  const step=2*Math.PI/teeth,a0=i*step,a1=a0+step*0.18,a2=a0+step*0.32,a3=a0+step*0.62,a4=a0+step*0.76;
  pts.push([rRoot*Math.cos(a0),rRoot*Math.sin(a0)],[rRoot*Math.cos(a1),rRoot*Math.sin(a1)],[rOuter*Math.cos(a2),rOuter*Math.sin(a2)],[rOuter*Math.cos(a3),rOuter*Math.sin(a3)],[rRoot*Math.cos(a4),rRoot*Math.sin(a4)]);
 }
 return'M '+pts.map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join(' L ')+' Z';
}

function render(p,box,api){
 if(p.type!=='gear-train')return false;
 const local=api.local();
 if(!G.validState(p,local.gears))local.gears=G.initial();
 const s=local.gears,btn=root.PuzzleControls.button;
 const apply=a=>{if(api.solved)return;local.gears=G.reduce(p,local.gears,a);api.save();api.render();};

 const geom=G.geometry(p,6.5);
 const colors=['#4a8b8c','#d68a3e','#6a65a6','#3b8d69','#b85c5c'];
 const wrap=el('div',undefined,'gear-stage');
 const art=svg('svg',{viewBox:`0 0 ${geom.width.toFixed(0)} ${geom.height.toFixed(0)}`,role:'img','aria-label':p.gears.map(g=>`${g.label} has ${g.teeth} teeth`).join(', ')},wrap);
 art.classList.add('gear-svg');
 const groups=[];
 geom.gears.forEach((g,i)=>{
  const host=svg('g',{transform:`translate(${g.cx.toFixed(2)} ${g.cy.toFixed(2)})`},art);
  const rotor=svg('g',{transform:`rotate(${(g.baseAngle*180/Math.PI).toFixed(2)})`},host);
  svg('path',{d:gearPath(g.teeth,g.rootRadius,g.outerRadius),fill:colors[i%colors.length],stroke:'#153541','stroke-width':2,'stroke-linejoin':'round'},rotor);
  svg('circle',{cx:0,cy:0,r:(g.rootRadius*0.38).toFixed(1),fill:'#f6faf7',stroke:'#153541','stroke-width':2},rotor);
  // Visible reference marker on each gear
  svg('circle',{cx:(g.rootRadius*0.68).toFixed(1),cy:0,r:5,fill:'#ffe066',stroke:'#153541','stroke-width':1.6},rotor);
  svg('text',{x:g.cx.toFixed(1),y:(g.cy+g.outerRadius+18).toFixed(1),'text-anchor':'middle','font-size':13,'font-weight':'700',fill:'#153541'},art,`${g.label} (${g.teeth})`);
  groups.push({g,rotor});
 });
 box.append(wrap);

 let raf=0,running=false;
 function setDriverAngle(deg){
  for(const {g,rotor}of groups){
   const a=g.baseAngle*180/Math.PI+deg*g.sign*g.ratio;
   rotor.setAttribute('transform',`rotate(${a.toFixed(2)})`);
  }
 }
 function animateDelta(totalDeg,ms,done){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced){setDriverAngle(totalDeg);done?.();return;}
  const start=performance.now();
  running=true;
  function frame(now){
   if(!api.active()){running=false;return;}
   const t=Math.min(1,(now-start)/ms),ease=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
   setDriverAngle(totalDeg*ease);
   if(t<1)raf=requestAnimationFrame(frame);
   else{running=false;done?.();}
  }
  raf=requestAnimationFrame(frame);
 }

 const demoNote=el('p','Tap "Preview mesh" to see how touching gears turn in opposite directions.','gear-note');
 demoNote.setAttribute('role','status');
 const previewBtn=btn('Preview mesh',()=>{
  if(running)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced){
   demoNote.textContent=p.gears.map((g,i)=>`${g.label}: ${geom.gears[i].sign>0?'clockwise':'counterclockwise'}`).join(' · ');
   return;
  }
  demoNote.textContent='Watching the teeth mesh…';
  animateDelta(26,500,()=>{animateDelta(0,400,()=>{demoNote.textContent='Adjacent gears always turn in opposite directions.';});});
 },'secondary');
 previewBtn.dataset.gearAction='preview';
 box.append(previewBtn,demoNote);

 const form=el('form',undefined,'answer-form gear-form');
 const turnsLabel=el('label',`How many full turns does ${p.gears[p.targetIndex].label} make?`);
 const turnsInput=root.PuzzleControls.input({id:'gearTurns',mode:'numeric',value:s.turns,maxLength:4});
 turnsLabel.htmlFor=turnsInput.id;turnsInput.dataset.gearInput='turns';
 turnsInput.addEventListener('input',()=>{local.gears=G.reduce(p,local.gears,{kind:'turns',value:turnsInput.value});api.save();});

 const dirLabel=el('p',`Which direction does ${p.gears[p.targetIndex].label} turn?`,'gear-dir-label');
 const dirGroup=el('div',undefined,'gear-directions');dirGroup.setAttribute('role','group');dirGroup.setAttribute('aria-label','Target gear direction');
 for(const [val,txt]of [['clockwise','↻ Clockwise'],['counterclockwise','↺ Counterclockwise']]){
  const b=btn(txt,()=>apply({kind:'direction',value:val}),'secondary gear-dir-btn');
  b.dataset.gearDirection=val;b.setAttribute('aria-pressed',String(s.direction===val));
  dirGroup.append(b);
 }

 const checkBtn=btn('Check answer',()=>{
  const state=api.local().gears;
  if(!G.validate(p,state)){api.check(state,'Check both the number of full turns and the turning direction.');return;}
  animateDelta(360,900,()=>api.check(state));
 },'primary');
 form.append(turnsLabel,turnsInput,dirLabel,dirGroup,checkBtn);
 form.addEventListener('submit',e=>{e.preventDefault();checkBtn.click();});
 box.append(form);

 const undo=btn('Undo',()=>apply({kind:'undo'}));undo.disabled=!s.history.length;
 box.append(undo,btn('Reset puzzle',()=>apply({kind:'reset'})));
 return true;
}

root.GearUI={render};
})(window);
