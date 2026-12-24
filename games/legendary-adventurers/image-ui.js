(function(root){'use strict';const I=root.ImageActivities,NS='http://www.w3.org/2000/svg';
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function shape(parent,tag,attrs){const n=document.createElementNS(NS,tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,v);parent.append(n);return n;}
function pixels(parent,rows,colors,offsetX=0,offsetY=0){rows.forEach((row,y)=>[...row].forEach((ink,x)=>{if(ink!=='.')shape(parent,'rect',{x:offsetX+x,y:offsetY+y,width:1.01,height:1.01,fill:colors?.[ink]||'#244c66'});}));}
function art(rows,p,label,cls='image-art'){const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox',`0 0 ${rows[0].length} ${rows.length}`);s.setAttribute('role','img');s.setAttribute('aria-label',label);s.setAttribute('shape-rendering','crispEdges');s.classList.add(cls);shape(s,'rect',{x:0,y:0,width:rows[0].length,height:rows.length,fill:p.backgroundColor||(p.type==='transparent-overlay'?'#eaf6f7':'#e9e7e1')});pixels(s,rows,p.colors);return s;}
function drawNoteMaster(parent,note){
 shape(parent,'rect',{x:6,y:6,width:228,height:228,rx:8,fill:'#fffdf4',stroke:'#c49a6c','stroke-width':4});
 shape(parent,'rect',{x:16,y:16,width:208,height:208,rx:4,fill:'none',stroke:'#e3c79b','stroke-width':2,'stroke-dasharray':'6 4'});
 const lines=note.lines||[],four=note.layout==='four-line-riddle',six=!four&&lines.length>=6;
 const ruleYs=four?[60,104,152,196]:Array.from({length:six?6:5},(_,i)=>(six?54:56)+i*32);
 for(const y of ruleYs)shape(parent,'line',{x1:22,y1:y,x2:218,y2:y,stroke:'#e8eef0','stroke-width':1.5});
 if(!note.hidePencil){
  shape(parent,'rect',{x:76,y:186,width:78,height:14,rx:2,fill:'#f2c14e',stroke:'#2c4650','stroke-width':2});
  shape(parent,'polygon',{points:'154,186 172,193 154,200',fill:'#f5dfc0',stroke:'#2c4650','stroke-width':2});
  shape(parent,'polygon',{points:'166,190.5 172,193 166,195.5',fill:'#2c4650'});
  shape(parent,'rect',{x:66,y:186,width:10,height:14,rx:2,fill:'#e38b8b',stroke:'#2c4650','stroke-width':2});
 }
 const textYs=four?[52,96,144,188]:lines.map((_,i)=>(six?46:54)+i*32);
 lines.forEach((line,i)=>{
  const t=document.createElementNS(NS,'text');
  t.setAttribute('x','120');t.setAttribute('y',String(textYs[i]));
  t.setAttribute('text-anchor','middle');t.setAttribute('font-size',four?'13':six?'19':'20');t.setAttribute('font-weight','800');
  t.setAttribute('font-family','system-ui, -apple-system, sans-serif');t.setAttribute('fill','#183d48');
  t.textContent=line;parent.append(t);
 });
}
function drawCropMaster(parent,master){if(Array.isArray(master)){for(const [tag,attrs] of master)shape(parent,tag,attrs);}else drawNoteMaster(parent,master);}
let cropClipSeq=0;
// Picture crops honor their declared coordinate scale; legacy note masters retain 120-unit crops.
const cropSize=p=>p.pictureArt?p.tileSize:120;
function cropPieceSvg(piece,turn,note,label,size=120){
 const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox',`0 0 ${size} ${size}`);s.setAttribute('preserveAspectRatio','xMidYMid meet');if(label){s.setAttribute('role','img');s.setAttribute('aria-label',label);}else s.setAttribute('aria-hidden','true');s.classList.add('image-art');
 const cid='nc-'+ ++cropClipSeq,defs=shape(s,'defs',{}),cp=shape(defs,'clipPath',{id:cid});shape(cp,'rect',{x:0,y:0,width:size,height:size});
 const outer=shape(s,'g',{'clip-path':`url(#${cid})`}),rot=shape(outer,'g',{transform:`rotate(${(turn%4+4)%4*90} ${size/2} ${size/2})`}),shift=shape(rot,'g',{transform:`translate(${-piece.col*size} ${-piece.row*size})`});
 drawCropMaster(shift,note);return s;
}
function cropFrameSvg(p,s,api,apply){
 const size=cropSize(p),scale=size/120;
 const frame=document.createElementNS(NS,'svg');frame.setAttribute('viewBox','0 0 '+p.columns*cropSize(p)+' '+p.rows*cropSize(p));frame.setAttribute('preserveAspectRatio','xMidYMid meet');frame.setAttribute('role','group');frame.setAttribute('aria-label',p.pictureArt?'Assembly frame. Combine the picture fragments.':'Assembly frame. Combine the torn note fragments.');frame.classList.add('assembly-art','fragment-frame');
 shape(frame,'rect',{x:0,y:0,width:p.columns*cropSize(p),height:p.rows*cropSize(p),fill:'#e9e7e1'});
 const defs=shape(frame,'defs',{});
 for(let i=0;i<p.columns*p.rows;i++){
  const x=(i%p.columns)*size,y=Math.floor(i/p.columns)*size,pid=s.cells[i];
  if(pid){
   const piece=p.pieces.find(q=>q.id===pid),cid='nf-'+ ++cropClipSeq,cp=shape(defs,'clipPath',{id:cid});shape(cp,'rect',{x,y,width:size,height:size});
   const clipped=shape(frame,'g',{'clip-path':`url(#${cid})`}),atSlot=shape(clipped,'g',{transform:`translate(${x} ${y})`}),rot=shape(atSlot,'g',{transform:`rotate(${(s.turns[pid]%4+4)%4*90} ${size/2} ${size/2})`}),shift=shape(rot,'g',{transform:`translate(${-piece.col*size} ${-piece.row*size})`});
   drawCropMaster(shift,piece.noteArt||p.noteArt||p.pictureArt);
  }
  const g=shape(frame,'g',{'data-image-slot':i,'data-piece':pid||'',role:'button',tabindex:api.solved?-1:0,'aria-pressed':String(!!pid&&s.tool===pid),'aria-label':'Frame section '+(i+1)+': '+(p.pieces.find(q=>q.id===pid)?.label||'empty')});
  shape(g,'rect',{class:'fragment-slot-hit',x,y,width:size,height:size,fill:'transparent',stroke:'#718989','stroke-width':1.5*scale,'stroke-dasharray':`${6*scale} ${4*scale}`});
  shape(g,'rect',{class:'fragment-slot-selection',x:x+2*scale,y:y+2*scale,width:size-4*scale,height:size-4*scale,fill:'none',stroke:'var(--green, #156b5d)','stroke-width':4*scale,'pointer-events':'none'});
  const place=()=>{const cur=api.local().image;if(pid&&!cur.tool)apply({kind:'select',id:pid});else apply({kind:'place',index:i});};g.addEventListener('click',place);
  g.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();place();}});
 }
 return frame;
}
function render(p,box,api){if(!['transparent-overlay','fragment-assembly','fragment-rotate'].includes(p.type))return false;const local=api.local();if(!I.validState(p,local.image))local.image=I.initial(p);box.classList.toggle('note-assembly',!!p.noteAssembly);box.classList.toggle('image-assembly',!p.noteAssembly&&p.type!=='fragment-rotate');box.classList.toggle('image-overlay',p.type==='transparent-overlay');box.classList.toggle('image-palette-three',p.type==='fragment-assembly'&&!p.noteAssembly&&p.paletteColumns===3);if(!p.noteArt){const unitWidth=p.type==='transparent-overlay'?p.targetRows[0].length:I.tileWidth(p),unitHeight=p.type==='transparent-overlay'?p.targetRows.length:I.tileHeight(p);box.style.setProperty('--fragment-pixels-x',String(unitWidth));box.style.setProperty('--fragment-pixels-y',String(unitHeight));box.style.setProperty('--frame-pixels-x',String(p.pictureArt?p.columns*unitWidth:p.targetRows[0].length));box.style.setProperty('--frame-pixels-y',String(p.pictureArt?p.rows*unitHeight:p.targetRows.length));}
const s=local.image,button=root.PuzzleControls.button;
let rotateBtn=null,placeBtn=null,removeBtn=null,paletteEl=null,frameEl=null;
const answerKey=x=>JSON.stringify({cells:x.cells,placed:x.placed,turns:x.turns,text:x.text});
const syncSelection=cur=>{
 if(paletteEl)for(const btn of paletteEl.querySelectorAll('[data-image-piece]'))btn.setAttribute('aria-pressed',String(!btn.disabled&&cur.tool===btn.dataset.imagePiece));
 if(frameEl)for(const slot of frameEl.querySelectorAll('[data-image-slot]'))slot.setAttribute('aria-pressed',String(!!slot.dataset.piece&&cur.tool===slot.dataset.piece));
 if(rotateBtn)rotateBtn.disabled=!cur.tool;
 if(placeBtn)placeBtn.disabled=!cur.tool||cur.placed.includes(cur.tool);
 if(removeBtn)removeBtn.disabled=!cur.tool||(p.type==='fragment-assembly'&&!cur.cells.includes(cur.tool));
};
const apply=(a,focusSel)=>{
 if(api.solved)return;
 const before=local.image;local.image=I.reduce(p,local.image,a);if(a.kind!=='select'&&answerKey(before)!==answerKey(local.image))api.feedback('');

 if(a.kind==='select'&&paletteEl){
  syncSelection(local.image);
  return;
 }
 api.refresh();
 if(focusSel)box.querySelector(focusSel)?.focus({preventScroll:true});
};
if(p.type==='fragment-rotate'){
 const grid=el('div',undefined,'rotate-fragment-grid');grid.setAttribute('role','group');grid.setAttribute('aria-label','Torn paper scraps. Tap any scrap to rotate it clockwise.');
 p.pieces.forEach((piece,idx)=>{
  const turn=s.turns[piece.id]||0,b=button('',()=>apply({kind:'rotate-piece',id:piece.id},`[data-rotate-piece="${piece.id}"]`),'secondary rotate-fragment-card');
  b.dataset.rotatePiece=piece.id;b.dataset.turn=String(turn);
  b.setAttribute('aria-label',`Paper scrap ${idx+1}, turned ${turn*90} degrees. Tap to rotate clockwise.`);
  b.append(cropPieceSvg(piece,turn,piece.noteArt||p.noteArt,''));
  grid.append(b);
 });
 box.append(grid);
 if(p.question)box.append(el('p',p.question,'inspection-question'));
 const choices=root.PuzzleControls.choices(p.responseOptions,{compact:true,label:q=>q.label,icon:q=>q.icon,select:q=>apply({kind:'answer',value:q.id}),selected:q=>s.text===q.id,decorate:(b,q)=>{b.dataset.imageAnswer=q.id;}});
 const check=button('Check answer',()=>api.check(local.image),'primary');
 box.append(choices,check);
 return true;
}
if(api.solved&&!I.validate(p,s)){if(p.noteArt||p.pictureArt){const full=document.createElementNS(NS,'svg');full.setAttribute('viewBox','0 0 '+p.columns*cropSize(p)+' '+p.rows*cropSize(p));full.classList.add('assembly-art');if(p.noteArt)full.style.maxWidth='360px';drawCropMaster(full,p.pictureArt||p.noteArt);box.append(full,el('p','This chapter was already completed.','activity-instruction'));return true;}box.append(art(p.targetRows,p,'Completed picture','assembly-art'),el('p','This chapter was already completed.','activity-instruction'));return true;}
if(p.type==='transparent-overlay'){
 const grid=el('div',undefined,'overlay-palette');
 for(const piece of p.pieces){
  const card=el('div',undefined,'overlay-piece');card.dataset.imagePiece=piece.id;
  const placed=s.placed.includes(piece.id),picture=art(I.rotate(piece.pixels,s.turns[piece.id]),p,piece.label+' partial markings');
  picture.classList.toggle('is-placed',placed);card.append(el('strong',piece.label),picture);
  const rotate=button('Rotate',()=>apply({kind:'rotate-piece',id:piece.id},'[data-overlay-rotate="'+piece.id+'"]'),'secondary');rotate.dataset.overlayRotate=piece.id;rotate.setAttribute('aria-label','Rotate '+piece.label);rotate.disabled=api.solved||I.turns(p).length===1;
  const toggle=button(placed?'Remove':'Place',()=>apply({kind:'toggle-overlay',id:piece.id},'[data-overlay-toggle="'+piece.id+'"]'),'secondary');toggle.dataset.overlayToggle=piece.id;toggle.setAttribute('aria-label',(placed?'Remove ':'Place ')+piece.label);toggle.disabled=api.solved;
  card.append(rotate,toggle);grid.append(card);
 }
 box.append(grid,el('p',p.frameLabel||'Combined picture','image-frame-label'),art(I.composite(p,s),p,'Combined picture','assembly-art'));
 const form=el('form',undefined,'answer-form');let undo;
 if(p.responseOptions){if(p.question)form.append(el('p',p.question,'inspection-question'));form.append(root.PuzzleControls.choices(p.responseOptions,{compact:true,label:q=>q.label,icon:q=>q.icon||'',select:q=>apply({kind:'answer',value:q.id}),selected:q=>s.text===q.id,decorate:(b,q)=>b.dataset.imageAnswer=q.id}));}
 else{const label=el('label',p.answerLabel||'What does the image reveal?'),input=root.PuzzleControls.input({id:'imageAnswer',mode:p.answerMode==='numeric'?'numeric':'text',value:s.text,maxLength:Math.max(p.answer.length,1)});label.htmlFor=input.id;input.addEventListener('input',()=>{const prev=local.image.text;local.image=I.reduce(p,local.image,{kind:'answer',value:input.value});if(prev!==local.image.text&&!api.solved)api.feedback('');if(undo)undo.disabled=!local.image.history.length;});form.append(label,input);}
 const actions=el('div',undefined,'puzzle-button-group');undo=button('Undo',()=>apply({kind:'undo'}),'secondary');undo.disabled=!s.history.length||api.solved;const reset=button('Reset puzzle',()=>apply({kind:'reset'}),'secondary');reset.disabled=api.solved;actions.append(undo,reset);form.append(actions,button('Check answer',()=>api.check(local.image),'primary'));form.addEventListener('submit',event=>{event.preventDefault();api.check(local.image);});box.append(form);return true;
}
box.append(el('p','Choose a fragment. Rotate it, then tap a section of the frame.','activity-instruction'));
// Canonical template: My Homework Grew Wings! / The Land of Lost Papers (all fragment assemblies).
// Used source slots retain their labels and geometry, but hide artwork; select placed pieces in the frame.
// Use shared aria-pressed selection and keep the existing rotate/remove controls.
const palette=el('div',undefined,'image-palette');paletteEl=palette;for(const piece of p.pieces){const b=button('',()=>apply({kind:'select',id:piece.id}),'secondary image-piece','image-piece-'+piece.id);b.dataset.imagePiece=piece.id;b.setAttribute('aria-label',piece.label);b.setAttribute('aria-pressed',String(!(p.type==='fragment-assembly'&&s.cells.includes(piece.id))&&s.tool===piece.id));b.append(p.noteArt||p.pictureArt?cropPieceSvg(piece,s.turns[piece.id],piece.noteArt||p.noteArt||p.pictureArt,piece.label+(p.pictureArt?' picture fragment':' torn note piece'),cropSize(p)):art(I.rotate(piece.pixels,s.turns[piece.id]),p,piece.label+' partial markings'),el('span',piece.label));if(p.type==='transparent-overlay')b.append(el('small',s.placed.includes(piece.id)?'In frame':'','image-layer-status'));if(p.type==='fragment-assembly'&&s.cells.includes(piece.id)){b.disabled=true;b.classList.add('image-piece--placed');}palette.append(b);}box.append(palette);
const actions=el('div',undefined,'puzzle-button-group');rotateBtn=button('Rotate',()=>apply({kind:'rotate'}));const clockwise=el('span','↻');clockwise.setAttribute('aria-hidden','true');rotateBtn.prepend(clockwise,' ');rotateBtn.disabled=!s.tool;rotateBtn.dataset.imageAction='rotate';actions.append(rotateBtn);if(p.type==='transparent-overlay'){placeBtn=button('Place selected lens',()=>apply({kind:'place'}));placeBtn.dataset.imageAction='place';placeBtn.disabled=!s.tool||s.placed.includes(s.tool);actions.append(placeBtn);}removeBtn=button('Put back',()=>apply({kind:'remove'}));removeBtn.dataset.imageAction='remove';removeBtn.disabled=!s.tool||(p.type==='fragment-assembly'&&!s.cells.includes(s.tool));actions.append(removeBtn);box.append(actions);
const frame=p.noteArt||p.pictureArt?cropFrameSvg(p,s,api,apply):(()=>{const composite=I.composite(p,s),f=art(composite,p,'Assembly frame. Combine the partial markings.','assembly-art');if(p.type==='fragment-assembly'){f.classList.add('fragment-frame');f.setAttribute('role','group');const tw=I.tileWidth(p),th=I.tileHeight(p),sw=+(Math.min(tw,th)*0.04).toFixed(3),inset=+(sw/2).toFixed(3);for(let i=0;i<p.columns*p.rows;i++){const x=i%p.columns*tw,y=Math.floor(i/p.columns)*th,pid=s.cells[i],g=shape(f,'g',{'data-image-slot':i,'data-piece':pid||'',role:'button',tabindex:api.solved?-1:0,'aria-pressed':String(!!pid&&s.tool===pid),'aria-label':'Frame section '+(i+1)+': '+(pid||'empty')});shape(g,'rect',{class:'fragment-slot-hit',x,y,width:tw,height:th,fill:'transparent',stroke:'#718989','stroke-width':.07,'stroke-dasharray':'.2 .15'});shape(g,'rect',{class:'fragment-slot-selection',x:x+inset,y:y+inset,width:tw-sw,height:th-sw,fill:'none',stroke:'var(--green, #156b5d)','stroke-width':sw,'pointer-events':'none'});const place=()=>{const cur=api.local().image;if(pid&&!cur.tool)apply({kind:'select',id:pid});else apply({kind:'place',index:i});};g.addEventListener('click',place);g.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();place();}});}}return f;})();frameEl=frame;syncSelection(s);if(p.frameLabel)box.append(el('p',p.frameLabel,'image-frame-label'));box.append(frame);
const form=el('form',undefined,'answer-form');let undo;if(p.responseOptions){if(p.question)form.append(el('p',p.question,'inspection-question'));const choices=root.PuzzleControls.choices(p.responseOptions,{compact:true,label:q=>q.label,icon:q=>q.icon||'',select:q=>apply({kind:'answer',value:q.id}),selected:q=>s.text===q.id,decorate:(b,q)=>b.dataset.imageAnswer=q.id});form.append(choices);}else{const label=el('label',p.answerLabel||'What does the image reveal?'),input=root.PuzzleControls.input({id:'imageAnswer',mode:p.answerMode==='numeric'?'numeric':'text',value:s.text,maxLength:Math.max(p.answer.length,1)});label.htmlFor=input.id;input.addEventListener('input',()=>{const prev=local.image.text;local.image=I.reduce(p,local.image,{kind:'answer',value:input.value});if(prev!==local.image.text&&!api.solved)api.feedback('');if(undo)undo.disabled=!local.image.history.length;});form.append(label,input);}const check=button('Check answer',()=>api.check(local.image),'primary');form.append(check);form.addEventListener('submit',event=>{event.preventDefault();api.check(local.image);});box.append(form);undo=button('Undo',()=>apply({kind:'undo'}));undo.disabled=!s.history.length;box.append(undo,button('Reset puzzle',()=>apply({kind:'reset'})));return true;
}
root.ImageUI={render};})(window);
