(function(root){'use strict';
const M=root.MirrorActivities;
const {node}=root.PuzzleDOM;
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
