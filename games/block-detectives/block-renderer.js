(function(root){
'use strict';
// Adapted from the adventure isometric cube renderer. Camera turns never mutate heights.
function rotate(x,y,size,turn){switch(turn){case 1:return[size-1-y,x];case 2:return[size-1-x,size-1-y];case 3:return[y,size-1-x];default:return[x,y];}}
function geometry(heights,turn,selected,locks,project){
 const n=heights.length,stacks=[],grid=Array.from({length:n},()=>Array(n).fill(0));
 const selectedPos=selected?rotate(selected.x,selected.y,n,turn):null;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const [u,v]=rotate(x,y,n,turn);
  grid[v][u]=heights[y][x];
  const isLocked=Boolean(locks&&locks[y]?.[x]!==null&&locks[y]?.[x]!==undefined);
  const isSel=Boolean(selectedPos&&u===selectedPos[0]&&v===selectedPos[1]);
  stacks.push({u,v,height:heights[y][x],selected:isSel,locked:isLocked});
 }
 stacks.sort((a,b)=>a.u+a.v-b.u-b.v||a.u-b.u);
 const floors=stacks.map(({u,v,selected:isSel,locked:isLocked})=>({
  points:[[u,v,0],[u+1,v,0],[u+1,v+1,0],[u,v+1,0]].map(project),
  selected:isSel,
  locked:isLocked
 }));
 const faces=[];
 function face(side,vertices,isSel,isLocked){faces.push({side,points:vertices.map(project),selected:isSel,locked:isLocked});}
 for(const {u,v,height,selected:isSel,locked:isLocked} of stacks)for(let z=0;z<height;z++){
  if((grid[v]?.[u+1]||0)<=z)face('right',[[u+1,v,z],[u+1,v+1,z],[u+1,v+1,z+1],[u+1,v,z+1]],isSel,isLocked);
  if((grid[v+1]?.[u]||0)<=z)face('left',[[u,v+1,z],[u+1,v+1,z],[u+1,v+1,z+1],[u,v+1,z+1]],isSel,isLocked);
  if(z===height-1)face('top',[[u,v,z+1],[u+1,v,z+1],[u+1,v+1,z+1],[u,v+1,z+1]],isSel,isLocked);
 }
 return {floors,faces};
}
const colors={right:'#1851af',left:'#3186ed',top:'#83e4ff'};
const lockedColors={right:'#849ba8',left:'#b0c3ce',top:'#dde7ed'};
const selectedColors={right:'#d99b26',left:'#f0bc4d',top:'#fde28a'};
function shape(art,tag,attrs,text){
 const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
 for(const [key,value] of Object.entries(attrs))node.setAttribute(key,String(value));
 if(text)node.textContent=text;
 art.append(node);
}
function draw(art,heights,turn,options=null){
 // Use the nearest quarter-turn for face visibility, then rotate around the board center.
 const n=heights.length,quarter=Math.round(turn);
 const angle=(turn-quarter)*Math.PI/2,c=Math.cos(angle),s=Math.sin(angle);
 turn=(quarter%4+4)%4;
 function project([x,y,z]){
  const across=x-y,depth=x+y-n;
  return [180+30*(across*c-depth*s),200+16*(n+depth*c+across*s)-28*z];
 }
 const {floors,faces}=geometry(heights,turn,options?.selected,options?.locks,project);
 art.replaceChildren();
 // Only builders pass options. Crop from the top so the floor and cube scale stay fixed.
 const [x,y,width,height]=n===2?[40,90,280,200]:n===3?[0,72,360,248]:[0,56,360,296];
 const trim=options?height/10:0;
 art.setAttribute('viewBox',[x,y+trim,width,height-trim].join(' '));
 const points=ps=>ps.map(p=>p.join(',')).join(' ');
 // Subtle soft ground shadow beneath the board footprint for grounded 3D depth.
 const shadowCorners=[[0,0,0],[n,0,0],[n,n,0],[0,n,0]].map(project).map(([px,py])=>[px,py+8]);
 shape(art,'polygon',{points:points(shadowCorners),fill:'#162650','fill-opacity':0.08});
 for(const floor of floors){
  const fill=floor.selected?'#fde9a8':floor.locked?'#e3ebef':'#f2f5f3';
  const stroke=floor.selected?'#c77700':floor.locked?'#9fb2bc':'#c3d5cf';
  const width=floor.selected?2.2:1;
  shape(art,'polygon',{points:points(floor.points),fill,stroke,'stroke-width':width,'stroke-linejoin':'round'});
 }
 // The same face changes sides at the midpoint. Blend its shading across that boundary.
 const blend=Math.abs(s)*Math.SQRT1_2*100;
 for(const face of faces){
  const palette=face.selected?selectedColors:face.locked?lockedColors:colors;
  const stroke=face.selected?'#7c4a00':face.locked?'#35505c':'#162650';
  let fill=palette[face.side];
  if((s>0&&face.side==='right')||(s<0&&face.side==='left')){
   const other=s>0?palette.left:palette.right;
   fill='color-mix(in srgb, '+fill+', '+other+' '+blend+'%)';
  }
  shape(art,'polygon',{points:points(face.points),fill,stroke,'stroke-width':1.6,'stroke-linejoin':'round'});
 }
 // The original Front and Right edges move (or disappear) exactly as in the adventure renderer.
 const sides=[['Front','Right'],['Right',null],[null,null],[null,'Front']][turn];
 sides.forEach((name,i)=>{
  if(!name)return;
  const side=i?1:-1;
  const [midX,midY]=project(i?[n,n/2,0]:[n/2,n,0]);
  const x=midX+side*3,y=midY+16;
  const facing=c+side*s;
  const angle=-side*Math.atan2(16*(c-side*s),30*facing)*180/Math.PI;
  const opacity=Math.min(1,facing*3);
  shape(art,'text',{x,y,opacity,transform:'rotate('+angle+' '+x+' '+y+')','text-anchor':'middle','font-size':18,'font-weight':700,fill:'#162650'},name);
 });
}
root.BlockRenderer={draw};
})(window);
