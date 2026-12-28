(function(root){'use strict';
const M=root.MirrorActivities;
const {node,svgEl}=root.PuzzleDOM;
const button=(text,fn,cls='secondary',key)=>root.PuzzleControls.button(text,fn,cls,key);
const name=(p,i,width)=>'Row '+(Math.floor(i/width)+1)+', column '+(i%width+1);
function group(label,cls){const n=node('div',undefined,cls);n.setAttribute('role','group');n.setAttribute('aria-label',label);return n;}
function pair(left,right){
 const wrap=node('div',undefined,'mirror-pair'),a=node('section',undefined,'mirror-side mirror-real'),b=node('section',undefined,'mirror-side mirror-reflected');
 a.append(node('strong','Real world','mirror-label'),left);b.append(node('strong','Reflection','mirror-label'),right);wrap.append(a,b);return wrap;
}
function grid(width){const n=node('div',undefined,'mirror-grid');n.style.setProperty('--mirror-cols',width);return n;}
function checkButton(box,api,get,disabled=false){const b=button('Check answer',()=>api.check(get()),'primary','mirror-check');b.disabled=disabled||api.solved;box.append(b);return b;}
function render(p,box,api){
 if(!M.supports(p))return false;const local=api.local(),s=local.mirror??(local.mirror=M.initial(p));
 const answer=()=>p.type==='mirror-path'?s.positions:p.type==='mirror-paint'?s.left:s.selected;
 if(api.solved&&!M.validate(p,answer())){box.append(node('p','This chapter was already completed.','activity-instruction'));return true;}
 const changed=()=>api.feedback('');
 if(p.type==='mirror-mismatch'){
  const left=grid(p.width),right=grid(p.width),buttons=[];
  p.real.forEach((v,i)=>{const n=node('span',v,'mirror-cell');n.setAttribute('aria-label',name(p,i,p.width)+': '+v);left.append(n);});
  let check;
  p.reflection.forEach((v,i)=>{const b=button(v,()=>{if(api.solved||s.selected===i)return;s.selected=i;changed();buttons.forEach((q,j)=>q.setAttribute('aria-pressed',String(j===i)));check.disabled=false;},'secondary mirror-cell','mirror-cell-'+i);b.setAttribute('aria-label',name(p,i,p.width)+': '+v);b.setAttribute('aria-pressed',String(s.selected===i));b.disabled=api.solved;buttons.push(b);right.append(b);});
  box.append(pair(left,right));check=checkButton(box,api,answer,s.selected===null);
 }else if(p.type==='mirror-path'){
  box.append(node('p',p.instructionText,'activity-instruction'));
  const boards=[0,1].map(side=>{const board=grid(p.width);for(let i=0;i<p.width*p.height;i++){const wall=p.walls[side].includes(i),goal=p.goals[side]===i,actor=s.positions[side]===i,cell=node('span',actor?p.actorIcon:wall?p.wallIcon:goal?p.goalIcon:'·','mirror-cell'+(wall?' mirror-wall':''));cell.setAttribute('aria-label',name(p,i,p.width)+': '+(actor?(goal?'Unicorn at castle':'Unicorn'):wall?'Rock':goal?'Castle':'Empty'));board.append(cell);}return board;});
  box.append(pair(...boards));const directions=node('div',undefined,'directions');
  for(const [d,label,col,row] of [['up','Up',2,1],['left','Left',1,2],['down','Down',2,2],['right','Right',3,2]]){const b=button(label,()=>{if(api.solved)return;const next=M.pathMove(p,s.positions,d);if(next===s.positions)return;s.history.push([...s.positions]);s.positions=next;changed();api.render();},'secondary','mirror-move-'+d);b.style.gridColumn=col;b.style.gridRow=row;b.disabled=api.solved;directions.append(b);}box.append(directions);
  const undo=button('Undo',()=>{if(!s.history.length||api.solved)return;s.positions=s.history.pop();changed();api.render();},'secondary','mirror-undo');undo.disabled=api.solved||!s.history.length;
  const reset=button('Reset puzzle',()=>{if(api.solved)return;local.mirror=M.initial(p);changed();api.render();},'secondary','mirror-reset');
  reset.disabled=api.solved;box.append(undo,reset);checkButton(box,api,answer);
 }else if(p.type==='mirror-count'){
  const example=node('div',undefined,'puzzle-facts mirror-example');
  const sampleLeft=node('div',p.personIcon+' '+p.items[0],'mirror-example-icons'),sampleRight=node('div',p.items[0]+' '+p.personIcon,'mirror-example-icons');example.append(pair(sampleLeft,sampleRight),node('p','One real candy + one reflection = two candies.','activity-instruction'));box.append(example);
  box.append(node('p',p.instructionText,'activity-instruction'));
  const diagram=group('Real world: candidate mirror positions','mirror-count-diagram');diagram.append(node('span',p.personIcon,'mirror-count-item'));
  for(const [i,v]of p.items.entries()){diagram.append(node('span',v,'mirror-count-item'));if(p.slots.includes(i+1)){const label=String.fromCharCode(65+p.slots.indexOf(i+1));diagram.append(node('span',label,'mirror-count-marker'));}}box.append(diagram);
  const row=root.PuzzleControls.choices(p.slots,{label:slot=>String.fromCharCode(65+p.slots.indexOf(slot)),selected:slot=>s.selected===slot,disabled:()=>api.solved,select:slot=>{if(api.solved||s.selected===slot)return;s.selected=slot;s.checked=false;changed();api.render();}});box.append(row);
  if(s.checked&&s.selected!==null){const objects=p.items.slice(0,s.selected),l=node('div',[p.personIcon,...objects].join(' '),'mirror-example-icons'),r=node('div',[...objects].reverse().concat(p.personIcon).join(' '),'mirror-example-icons');box.append(pair(l,r));}
  const check=button('Check answer',()=>{if(api.solved||s.selected===null)return;s.checked=true;api.render();api.check(answer());},'primary','mirror-check');check.disabled=api.solved||s.selected===null;box.append(check);
 }else if(p.type==='mirror-corners'){
  const w=p.halfWidth,h=p.height,cols=2*w+1,gap=44,pad=23,W=cols*gap+2,H=(h-1)*gap+48,point=([x,y])=>[pad+x*gap,24+y*gap],points=o=>o.map(pt=>point(pt).join(',')).join(' ');
  const diagram=svgEl('svg',{viewBox:'0 0 '+W+' '+H,class:'mirror-corners-board',role:'group','aria-label':'Complete the reflected outline'});
  svgEl('rect',{x:4,y:4,width:W-8,height:H-8,rx:12,fill:'#f5f8fa',stroke:'#c6d4db'},diagram);
  for(let x=0;x<cols;x++)svgEl('line',{x1:pad+x*gap,y1:24,x2:pad+x*gap,y2:24+(h-1)*gap,stroke:'#dce4e8'},diagram);
  for(let y=0;y<h;y++)svgEl('line',{x1:pad,y1:24+y*gap,x2:pad+(cols-1)*gap,y2:24+y*gap,stroke:'#dce4e8'},diagram);
  const outline=api.solved?[...p.outline,...p.outline.slice(1,-1).reverse().map(([x,y])=>[2*w-x,y])]:p.outline;
  svgEl('polygon',{points:points(outline),fill:'#b6dfbf',stroke:'#32834f','stroke-width':2.5,'stroke-linejoin':'round'},diagram);
  svgEl('line',{x1:pad+w*gap,y1:12,x2:pad+w*gap,y2:H-12,stroke:'#7e9db9','stroke-width':2,'stroke-dasharray':'5 4'},diagram);
  for(const pt of p.outline){const [cx,cy]=point(pt);svgEl('circle',{cx,cy,r:5,fill:'#32834f',stroke:'#fff','stroke-width':1},diagram);}
  for(let y=0;y<h;y++)for(let x=w+1;x<cols;x++){const id=y*cols+x,on=s.selected.includes(id),[cx,cy]=point([x,y]),g=svgEl('g',{role:'button',tabindex:api.solved?-1:0,'aria-pressed':String(on),'aria-label':'Column '+(x-w)+', row '+(y+1),'data-corner':String(id),'data-puzzle-focus':'mirror-corner-'+id},diagram);svgEl('circle',{cx,cy,r:20,fill:'transparent'},g);svgEl('circle',{cx,cy,r:on?7:4.5,fill:on?'#32834f':'#9aaab7',stroke:on?'#fff':'none'},g);
   const toggle=()=>{if(api.solved)return;s.history.push([...s.selected]);s.selected=on?s.selected.filter(n=>n!==id):[...s.selected,id];changed();api.render();};g.addEventListener('click',toggle);g.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();toggle();}});}
  box.append(diagram);
  const undo=button('Undo',()=>{if(!api.solved&&s.history.length){s.selected=s.history.pop();changed();api.render();}},'secondary','mirror-undo');undo.disabled=api.solved||!s.history.length;
  const reset=button('Reset puzzle',()=>{if(!api.solved){local.mirror=M.initial(p);changed();api.render();}},'secondary','mirror-reset');reset.disabled=api.solved;
  box.append(undo,reset);checkButton(box,api,answer,s.selected.length!==M.cornerAnswer(p).length);
 }else if(p.type==='mirror-paint'){
  function tile(v,i,interactive){const color=p.palette[v],n=interactive?button('',()=>{if(api.solved||s.left[i]===s.tool)return;s.left[i]=s.tool;changed();api.render();},'secondary mirror-cell mirror-paint-cell','mirror-paint-'+i):node('span',undefined,'mirror-cell mirror-paint-cell');n.style.setProperty('--paint-color',color.color);n.setAttribute('aria-label',name(p,i,interactive?p.width/2:p.width)+': '+color.label);if(interactive)n.disabled=api.solved;return n;}
  const target=grid(p.width);target.classList.add('mirror-target');target.setAttribute('aria-label','Rainbow to copy');target.setAttribute('role','group');p.target.forEach((v,i)=>target.append(tile(v,i,false)));box.append(target);
  const canvas=grid(p.width);canvas.classList.add('mirror-canvas');canvas.setAttribute('aria-label','Paint the left side; right side reflects automatically');canvas.setAttribute('role','group');
  const painted=M.painting(p,s.left);painted.forEach((v,i)=>{const col=i%p.width,editable=col<p.width/2,n=tile(v,editable?Math.floor(i/p.width)*(p.width/2)+col:i,editable);if(col===p.width/2)n.classList.add('mirror-seam');canvas.append(n);});box.append(canvas);
  const tools=node('div',undefined,'mirror-palette');const buttons=[];
  for(const i of [...p.palette.keys()].filter(i=>i!==0).concat(0)){const color=p.palette[i],b=button(i?color.label:'Eraser',()=>{if(api.solved)return;s.tool=i;buttons.forEach(([j,q])=>q.setAttribute('aria-pressed',String(j===i)));},'secondary mirror-paint-tool','mirror-tool-'+i);b.style.setProperty('--paint-color',color.color);b.setAttribute('aria-pressed',String(s.tool===i));b.disabled=api.solved;buttons.push([i,b]);tools.append(b);}box.append(tools);
  const reset=button('Reset puzzle',()=>{if(api.solved)return;local.mirror=M.initial(p);changed();api.render();},'secondary','mirror-reset');reset.disabled=api.solved;box.append(reset);checkButton(box,api,answer);
 }
 return true;
}
root.MirrorUI={render};})(window);
