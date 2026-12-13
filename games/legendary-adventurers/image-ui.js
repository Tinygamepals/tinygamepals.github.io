(function(root){'use strict';
const D=root.PuzzleDOM;const I=root.ImageActivities,NS='http://www.w3.org/2000/svg';
function el(tag,text,cls){const n=D.element(tag);if(text!==undefined)D.text(n,text);if(cls)D.prop(n,'className',cls);return n;}
function shape(parent,tag,attrs){const n=D.element(tag,NS,attrs?.['data-image-slot']!==undefined?'image-slot-'+attrs['data-image-slot']:null);for(const [k,v]of Object.entries(attrs))D.attr(n,k,v);D.append(parent,n);return n;}
function pixels(parent,rows,colors,offsetX=0,offsetY=0){rows.forEach((row,y)=>[...row].forEach((ink,x)=>{if(ink!=='.')shape(parent,'rect',{x:offsetX+x,y:offsetY+y,width:1.01,height:1.01,fill:colors?.[ink]||'#244c66'});}));}
function art(rows,p,label,cls='image-art'){const s=D.element('svg',NS);D.attr(s,'viewBox',`0 0 ${rows[0].length} ${rows.length}`);D.attr(s,'role','img');D.attr(s,'aria-label',label);D.addClass(s,cls);if(cls==='assembly-art'){D.style(s,'maxWidth',Math.min(480,360*rows[0].length/rows.length)+'px');D.style(s,'height','auto');}shape(s,'rect',{x:0,y:0,width:rows[0].length,height:rows.length,fill:p.type==='transparent-overlay'?'#eaf6f7':'#e9e7e1'});pixels(s,rows,p.colors);return s;}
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
  const t=D.element('text',NS);
  D.attr(t,'x','120');D.attr(t,'y',String(textYs[i]));
  D.attr(t,'text-anchor','middle');D.attr(t,'font-size',four?'13':six?'19':'20');D.attr(t,'font-weight','800');
  D.attr(t,'font-family','system-ui, -apple-system, sans-serif');D.attr(t,'fill','#183d48');
  D.text(t,line);D.append(parent,t);
 });
}
let noteClipSeq=0;const noteClips=new WeakMap();
function clipId(node){if(!noteClips.has(node))noteClips.set(node,'note-clip-'+ ++noteClipSeq);return noteClips.get(node);}
function notePieceSvg(piece,turn,note,label){
 const s=D.element('svg',NS);D.attr(s,'viewBox','0 0 120 120');D.attr(s,'preserveAspectRatio','xMidYMid meet');if(label){D.attr(s,'role','img');D.attr(s,'aria-label',label);}else D.attr(s,'aria-hidden','true');D.addClass(s,'image-art');
 const defs=shape(s,'defs',{}),cp=shape(defs,'clipPath',{}),cid=clipId(cp);D.attr(cp,'id',cid);shape(cp,'rect',{x:0,y:0,width:120,height:120});
 const outer=shape(s,'g',{'clip-path':`url(#${cid})`}),rot=shape(outer,'g',{transform:`rotate(${(turn%4+4)%4*90} 60 60)`}),shift=shape(rot,'g',{transform:`translate(${-piece.col*120} ${-piece.row*120})`});
 drawNoteMaster(shift,note);return s;
}
function noteFrameSvg(p,s,api,apply){
 const frame=D.element('svg',NS);D.attr(frame,'viewBox','0 0 240 240');D.attr(frame,'preserveAspectRatio','xMidYMid meet');D.attr(frame,'role','group');D.attr(frame,'aria-label','Assembly frame. Combine the torn note fragments.');D.addClass(frame,'assembly-art','fragment-frame');if(!p.noteAssembly){D.style(frame,'maxWidth','360px');D.style(frame,'height','auto');}
 shape(frame,'rect',{x:0,y:0,width:240,height:240,fill:'#e9e7e1'});
 const defs=shape(frame,'defs',{});
 for(let i=0;i<p.columns*p.rows;i++){
  const x=(i%p.columns)*120,y=Math.floor(i/p.columns)*120,pid=s.cells[i];
  if(pid){
   const piece=p.pieces.find(q=>q.id===pid),cp=shape(defs,'clipPath',{}),cid=clipId(cp);D.attr(cp,'id',cid);shape(cp,'rect',{x,y,width:120,height:120});
   const clipped=shape(frame,'g',{'clip-path':`url(#${cid})`}),atSlot=shape(clipped,'g',{transform:`translate(${x} ${y})`}),rot=shape(atSlot,'g',{transform:`rotate(${(s.turns[pid]%4+4)%4*90} 60 60)`}),shift=shape(rot,'g',{transform:`translate(${-piece.col*120} ${-piece.row*120})`});
   drawNoteMaster(shift,piece.noteArt||p.noteArt);
  }
  const g=shape(frame,'g',{'data-image-slot':i,role:'button',tabindex:api.solved?-1:0,'aria-label':'Frame section '+(i+1)+': '+(p.pieces.find(q=>q.id===pid)?.label||'empty')});
  shape(g,'rect',{x,y,width:120,height:120,fill:'transparent',stroke:'#718989','stroke-width':1.5,'stroke-dasharray':'6 4'});
  const place=()=>{if(p.noteAssembly&&pid&&!s.tool)apply({kind:'select',id:pid});else apply({kind:'place',index:i});};D.on(g,'click',place);
  D.on(g,'keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(p.noteAssembly&&pid&&!s.tool)apply({kind:'select',id:pid});else apply({kind:'place',index:i});}});
 }
 return frame;
}
function render(p,box,api){if(!['transparent-overlay','fragment-assembly','fragment-rotate'].includes(p.type))return false;const local=api.local();if(!I.validState(p,local.image))local.image=I.initial(p);D.toggleClass(box,'note-assembly',!!p.noteAssembly);D.toggleClass(box,'image-assembly',!p.noteAssembly&&p.type!=='fragment-rotate');if(!p.noteArt){const unitWidth=p.type==='transparent-overlay'?p.targetRows[0].length:I.tileWidth(p),unitHeight=p.type==='transparent-overlay'?p.targetRows.length:I.tileHeight(p);D.style(box,'--fragment-pixels-x',unitWidth);D.style(box,'--fragment-pixels-y',unitHeight);D.style(box,'--frame-pixels-x',p.targetRows[0].length);D.style(box,'--frame-pixels-y',p.targetRows.length);}
const s=local.image,button=root.PuzzleControls.button,apply=(a,focusSel)=>{if(api.solved)return;local.image=I.reduce(p,local.image,a);api.save();api.refresh();};
if(p.type==='fragment-rotate'){
 const grid=el('div',undefined,'rotate-fragment-grid');D.attr(grid,'role','group');D.attr(grid,'aria-label','Torn paper scraps. Tap any scrap to rotate it clockwise.');
 p.pieces.forEach((piece,idx)=>{
  const turn=s.turns[piece.id]||0,b=button('',()=>apply({kind:'rotate-piece',id:piece.id},`[data-rotate-piece="${piece.id}"]`),'secondary rotate-fragment-card');
  D.data(b,'rotatePiece',piece.id);D.data(b,'turn',String(turn));
  D.attr(b,'aria-label',`Paper scrap ${idx+1}, turned ${turn*90} degrees. Tap to rotate clockwise.`);
  D.append(b,notePieceSvg(piece,turn,piece.noteArt||p.noteArt,''));
  D.append(grid,b);
 });
 D.append(box,grid);
 if(p.question)D.append(box,el('p',p.question,'inspection-question'));
 const choices=root.PuzzleControls.choices(p.responseOptions,{compact:true,label:q=>q.label,icon:q=>q.icon,select:q=>apply({kind:'answer',value:q.id}),selected:q=>s.text===q.id,decorate:(b,q)=>{D.data(b,'imageAnswer',q.id);}});
 const check=button('Check answer',()=>api.check(local.image),'primary');
 D.append(box,choices,check);
 return true;
}
if(api.solved&&!I.validate(p,s)){if(p.noteArt){const full=D.element('svg',NS);D.attr(full,'viewBox','0 0 240 240');D.addClass(full,'assembly-art');D.style(full,'maxWidth','360px');drawNoteMaster(full,p.noteArt);D.append(box,full,el('p','This chapter was already completed.','activity-instruction'));return true;}D.append(box,art(p.targetRows,p,'Completed picture','assembly-art'),el('p','This chapter was already completed.','activity-instruction'));return true;}
D.append(box,el('p',p.type==='transparent-overlay'?'Choose a lens. Rotate it, then place it in the shared frame.':'Choose a fragment. Rotate it, then tap a section of the frame.','activity-instruction'));
const palette=el('div',undefined,'image-palette');for(const piece of p.pieces){const b=button('',()=>apply({kind:'select',id:piece.id}),'secondary image-piece','image-piece-'+piece.id);D.data(b,'imagePiece',piece.id);D.attr(b,'aria-label',piece.label);D.attr(b,'aria-pressed',String(s.tool===piece.id));D.append(b,p.noteArt?notePieceSvg(piece,s.turns[piece.id],piece.noteArt||p.noteArt,piece.label+' torn note piece'):art(I.rotate(piece.pixels,s.turns[piece.id]),p,piece.label+' partial markings'),el('span',piece.label));if(p.type==='transparent-overlay')D.append(b,el('small',s.placed.includes(piece.id)?'In frame':'','image-layer-status'));if(p.noteAssembly&&s.cells.includes(piece.id)){D.prop(b,'disabled',true);D.addClass(b,'image-piece--placed');D.attr(b,'aria-hidden','true');}D.append(palette,b);}D.append(box,palette);
const actions=el('div',undefined,'puzzle-button-group');const rotate=button('Rotate selected',()=>apply({kind:'rotate'}));D.prop(rotate,'disabled',!s.tool);D.data(rotate,'imageAction','rotate');D.append(actions,rotate);if(p.type==='transparent-overlay'){const place=button('Place selected lens',()=>apply({kind:'place'}));D.data(place,'imageAction','place');D.prop(place,'disabled',!s.tool||s.placed.includes(s.tool));D.append(actions,place);}const remove=button('Remove selected',()=>apply({kind:'remove'}));D.data(remove,'imageAction','remove');D.prop(remove,'disabled',!s.tool);D.append(actions,remove);D.append(box,actions);
const frame=p.noteArt?noteFrameSvg(p,s,api,apply):(()=>{const composite=I.composite(p,s),f=art(composite,p,'Assembly frame. Combine the partial markings.','assembly-art');if(p.type==='fragment-assembly'){D.addClass(f,'fragment-frame');D.attr(f,'role','group');for(let i=0;i<p.columns*p.rows;i++){const x=i%p.columns*I.tileWidth(p),y=Math.floor(i/p.columns)*I.tileHeight(p),g=shape(f,'g',{'data-image-slot':i,role:'button',tabindex:api.solved?-1:0,'aria-label':'Frame section '+(i+1)+': '+(s.cells[i]||'empty')});shape(g,'rect',{x,y,width:I.tileWidth(p),height:I.tileHeight(p),fill:'transparent',stroke:'#718989','stroke-width':.07,'stroke-dasharray':'.2 .15'});D.on(g,'click',()=>apply({kind:'place',index:i}));D.on(g,'keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();apply({kind:'place',index:i});}});}}return f;})();if(p.frameLabel)D.append(box,el('p',p.frameLabel,'image-frame-label'));D.append(box,frame);
const form=el('form',undefined,'answer-form');let undo;if(p.responseOptions){if(p.question)D.append(form,el('p',p.question,'inspection-question'));const choices=root.PuzzleControls.choices(p.responseOptions,{label:q=>q.label,icon:q=>q.icon,textual:true,select:q=>apply({kind:'answer',value:q.id}),selected:q=>s.text===q.id,decorate:(b,q)=>D.data(b,'imageAnswer',q.id)});D.append(form,choices);}else{const label=el('label',p.answerLabel||'What does the image reveal?'),input=root.PuzzleControls.input({id:'imageAnswer',mode:p.answerMode==='numeric'?'numeric':'text',value:s.text,maxLength:Math.max(p.answer.length,1)});D.prop(label,'htmlFor',input.id);D.on(input,'input',()=>{local.image=I.reduce(p,local.image,{kind:'answer',value:input.value});api.save();if(undo)D.prop(undo,'disabled',!local.image.history.length);});D.append(form,label,input);}const check=button('Check answer',()=>api.check(local.image),'primary');D.append(form,check);D.on(form,'submit',event=>{event.preventDefault();api.check(local.image);});D.append(box,form);undo=button('Undo',()=>apply({kind:'undo'}));D.prop(undo,'disabled',!s.history.length);D.append(box,undo,button('Reset puzzle',()=>apply({kind:'reset'})));return true;
}
root.ImageUI={render};})(window);
