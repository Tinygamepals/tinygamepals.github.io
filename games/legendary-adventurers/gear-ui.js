(function(root){
'use strict';
const G=root.GearActivities,NS='http://www.w3.org/2000/svg';
let activeRaf=0;
function cancel(){if(activeRaf){cancelAnimationFrame(activeRaf);activeRaf=0;}}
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
 cancel();
 const local=api.local();
 if(!G.validState(p,local.gears))local.gears=G.initial();
 const s=local.gears,btn=root.PuzzleControls.button,inverse=p.questionMode==='inverse';
 if(p.factClues&&root.PuzzleFactsUI)root.PuzzleFactsUI.render({factClues:p.factClues},box);
 const answerKey=x=>JSON.stringify({turns:x.turns,direction:x.direction,counts:x.counts});
 const apply=a=>{if(api.solved)return;const before=local.gears;local.gears=G.reduce(p,before,a);if(answerKey(before)!==answerKey(local.gears))api.feedback('');if(a.kind==='undo'&&p.preview&&!inverse){turnsInput.value=local.gears.turns;for(const n of form.querySelectorAll('[data-gear-teeth]'))n.value=local.gears.counts?.[n.dataset.gearTeeth]||'';for(const n of dirGroup.querySelectorAll('[data-gear-direction]'))n.setAttribute('aria-pressed',String(n.dataset.gearDirection===local.gears.direction));undo.disabled=!local.gears.history.length;}else api.render();};

 const minTeeth=Math.min(...p.gears.map(g=>g.teeth));
 const geom=G.geometry(p,minTeeth<=5?7.5:6.5);
 const colors=['#4a8b8c','#d68a3e','#6a65a6','#3b8d69','#b85c5c'];
 const wrap=el('div',undefined,'gear-stage');
 const art=svg('svg',{viewBox:`0 0 ${geom.width.toFixed(0)} ${(geom.height-14).toFixed(0)}`,role:'img','aria-label':p.countTeeth&&!inverse?'Count the teeth on each meshed gear.':p.gears.map(g=>`${g.label} has ${g.teeth} teeth`).join(', ')},wrap);
 art.classList.add('gear-svg');
 const minHub=Math.max(Math.min(...geom.gears.map(g=>g.rootRadius))*0.56,7.4);
 const labelSize=Math.max(9.5,Math.min(13,minHub*1.15));
 const groups=[];
 geom.gears.forEach((g,i)=>{
  const host=svg('g',{transform:`translate(${g.cx.toFixed(2)} ${g.cy.toFixed(2)})`},art);
  const rotor=svg('g',{transform:`rotate(${(g.baseAngle*180/Math.PI).toFixed(2)})`},host);
  const hubR=Math.max(g.rootRadius*0.44,minHub);
  svg('path',{d:gearPath(g.teeth,g.rootRadius,g.outerRadius),fill:colors[i%colors.length],stroke:'#153541','stroke-width':2,'stroke-linejoin':'round'},rotor);
  svg('circle',{cx:0,cy:0,r:hubR.toFixed(1),fill:'#f6faf7',stroke:'#153541','stroke-width':1.8},host);
  svg('text',{x:'0',y:'0','text-anchor':'middle','dominant-baseline':'central','font-size':labelSize.toFixed(1),'font-weight':'800',fill:'#153541',class:'gear-hub-label'},host,g.shortLabel||g.id);
  svg('circle',{cx:g.pitchRadius,cy:0,r:3.3,fill:'#fff0a9',stroke:'#153541','stroke-width':1},rotor);groups.push({g,rotor});
 });
 box.append(wrap);

 let running=false,undo=null;
 function setDriverAngle(deg){
  for(const {g,rotor}of groups){
   const a=g.baseAngle*180/Math.PI+deg*g.sign*g.ratio;
   rotor.setAttribute('transform',`rotate(${a.toFixed(2)})`);
  }
 }
 let driverAngle=p.preview&&!inverse&&Number.isFinite(local.gearPreviewAngle)?local.gearPreviewAngle:0;setDriverAngle(driverAngle);
 function animateDelta(totalDeg,ms,done){
  cancel();
  const from=p.preview&&!inverse?driverAngle:0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced){setDriverAngle(from+totalDeg);driverAngle=from+totalDeg;done?.();return;}
  const start=performance.now();
  running=true;
  function frame(now){
   if(!api.active()||!art.isConnected){running=false;activeRaf=0;return;}
   const t=Math.min(1,(now-start)/ms),ease=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
   setDriverAngle(from+totalDeg*ease);
   if(t<1)activeRaf=requestAnimationFrame(frame);
   else{activeRaf=0;running=false;driverAngle=from+totalDeg;done?.();}
  }
  activeRaf=requestAnimationFrame(frame);
 }

 if(p.preview&&!inverse){const preview=el('div',undefined,'puzzle-button-group gear-preview'),turn=btn('Turn A once',()=>{if(running)return;turn.disabled=true;animateDelta(360,2400,()=>{local.gearPreviewAngle=driverAngle;turn.disabled=api.solved;});}),reset=btn('Reset preview',()=>{cancel();running=false;driverAngle=0;local.gearPreviewAngle=0;setDriverAngle(0);turn.disabled=api.solved;});turn.dataset.gearPreview='turn';reset.dataset.gearPreview='reset';preview.append(turn,reset);box.append(preview);}
 const form=el('form',undefined,'answer-form gear-form');
 if(p.countTeeth&&!inverse)for(const gear of p.gears){const label=el('label','How many teeth on '+gear.label+'?'),input=root.PuzzleControls.input({id:'gearTeeth-'+gear.id,mode:'numeric',value:s.counts?.[gear.id]||'',maxLength:3});label.htmlFor=input.id;input.dataset.gearTeeth=gear.id;input.addEventListener('input',()=>{const prev=local.gears.counts?.[gear.id]||'';local.gears=G.reduce(p,local.gears,{kind:'teeth',id:gear.id,value:input.value});if(prev!==(local.gears.counts?.[gear.id]||'')&&!api.solved)api.feedback('');if(undo)undo.disabled=!local.gears.history.length;});form.append(label,input);}

 const askGear=p.gears[inverse?p.driverIndex:p.targetIndex].label;
 const turnsLabel=el('label',inverse?`How many full turns must you give ${askGear}?`:`How many full turns does ${askGear} make?`);
 const turnsInput=root.PuzzleControls.input({id:'gearTurns',mode:'numeric',value:s.turns,maxLength:4});
 turnsLabel.htmlFor=turnsInput.id;turnsInput.dataset.gearInput='turns';
 turnsInput.addEventListener('input',()=>{if(running&&(!p.preview||inverse))return;const prev=local.gears.turns;local.gears=G.reduce(p,local.gears,{kind:'turns',value:turnsInput.value});if(prev!==local.gears.turns&&!api.solved)api.feedback('');if(undo)undo.disabled=!local.gears.history.length;});

 const dirLabel=el('p',inverse?`Which direction must ${askGear} turn?`:`Which direction does ${askGear} turn?`,'gear-dir-label');
 const dirGroup=el('div',undefined,'gear-directions');dirGroup.setAttribute('role','group');dirGroup.setAttribute('aria-label',askGear+' direction');
 for(const [val,txt]of [['clockwise','↻ Clockwise'],['counterclockwise','↺ Counterclockwise']]){
  const b=btn(txt,()=>{
   if(api.solved||(running&&(!p.preview||inverse)))return;
   const prev=local.gears.direction;
   local.gears=G.reduce(p,local.gears,{kind:'direction',value:val});if(prev!==local.gears.direction)api.feedback('');
   for(const btnEl of dirGroup.querySelectorAll('.gear-dir-btn'))btnEl.setAttribute('aria-pressed',String(btnEl.dataset.gearDirection===local.gears.direction));
   if(undo)undo.disabled=!local.gears.history.length;
  },'secondary gear-dir-btn');
  b.dataset.gearDirection=val;b.setAttribute('aria-pressed',String(s.direction===val));
  dirGroup.append(b);
 }

 const checkBtn=btn('Check answer',()=>{
  if(running)return;
  const state=api.local().gears;
  if(!G.validate(p,state)){api.check(state,p.countTeeth&&!inverse?'Check your tooth counts, full turns and turning direction.':'Check both the number of full turns and the turning direction.');return;}
  if(p.preview&&!inverse){api.check(state);return;}
  for(const ctrl of form.querySelectorAll('input,button'))ctrl.disabled=true;
  const motionTurns=inverse?G.expected(p).turns:p.driverTurns;
  animateDelta(360*motionTurns,1100,()=>api.check(state));
 },'primary');
 form.append(turnsLabel,turnsInput,dirLabel,dirGroup,checkBtn);
 form.addEventListener('submit',e=>{e.preventDefault();checkBtn.click();});
 box.append(form);

 undo=btn('Undo',()=>apply({kind:'undo'}));undo.disabled=!s.history.length;
 box.append(undo,btn('Reset puzzle',()=>apply({kind:'reset'})));
 return true;
}

root.GearUI={render,cancel};
})(window);
