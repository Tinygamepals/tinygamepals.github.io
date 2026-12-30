(function(root){
'use strict';
// Adapted from the adventure isometric cube renderer. Camera turns never mutate heights.
const project=([x,y,z])=>[180+(x-y)*30,200+(x+y)*16-z*28];
function rotate(x,y,size,turn){switch(turn){case 1:return[size-1-y,x];case 2:return[size-1-x,size-1-y];case 3:return[y,size-1-x];default:return[x,y];}}
function geometry(heights,turn,selected){
 const n=heights.length,stacks=[],grid=Array.from({length:n},()=>Array(n).fill(0));
 const selectedPos=selected?rotate(selected.x,selected.y,n,turn):null;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const [u,v]=rotate(x,y,n,turn);grid[v][u]=heights[y][x];
  stacks.push({u,v,height:heights[y][x],selected:Boolean(selectedPos&&u===selectedPos[0]&&v===selectedPos[1])});
 }
 stacks.sort((a,b)=>a.u+a.v-b.u-b.v||a.u-b.u);
 const floors=stacks.map(({u,v,selected:isSel})=>({points:[[u,v,0],[u+1,v,0],[u+1,v+1,0],[u,v+1,0]].map(project),selected:isSel})),faces=[];
 function face(side,vertices,isSel){faces.push({side,points:vertices.map(project),selected:isSel});}
 for(const {u,v,height,selected:isSel} of stacks)for(let z=0;z<height;z++){
  if((grid[v]?.[u+1]||0)<=z)face('right',[[u+1,v,z],[u+1,v+1,z],[u+1,v+1,z+1],[u+1,v,z+1]],isSel);
  if((grid[v+1]?.[u]||0)<=z)face('left',[[u,v+1,z],[u+1,v+1,z],[u+1,v+1,z+1],[u,v+1,z+1]],isSel);
  if(z===height-1)face('top',[[u,v,z+1],[u+1,v,z+1],[u+1,v+1,z+1],[u,v+1,z+1]],isSel);
 }
 return {floors,faces};
}
const colors={right:'#6faea7',left:'#a4d1c8',top:'#d9eee7'};
const selectedColors={right:'#d99b26',left:'#f0bc4d',top:'#fde28a'};
function shape(art,tag,attrs,text){
 const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
 for(const [key,value] of Object.entries(attrs))node.setAttribute(key,String(value));
 if(text)node.textContent=text;
 art.append(node);
}
function draw(art,heights,turn,options=null){
 const n=heights.length,{floors,faces}=geometry(heights,turn,options?.selected||null);
 art.replaceChildren();
 // Keep the original camera angle and cube scale; derive viewport and label locations from the footprint.
 art.setAttribute('viewBox',n===2?'40 90 280 200':n===3?'0 72 360 248':'0 56 360 296');
 const points=ps=>ps.map(p=>p.join(',')).join(' ');
 for(const floor of floors)shape(art,'polygon',{points:points(floor.points),fill:floor.selected?'#fde9a8':'#f2f5f3',stroke:floor.selected?'#c77700':'#c3d5cf','stroke-width':floor.selected?2:1});
 for(const face of faces){
  const palette=face.selected?selectedColors:colors;
  shape(art,'polygon',{points:points(face.points),fill:palette[face.side],stroke:face.selected?'#7c4a00':'#2d5960','stroke-width':1.6,'stroke-linejoin':'round'});
 }
 // The original Front and Right edges move (or disappear) exactly as in the adventure renderer.
 const sides=[['Front','Right'],['Right',null],[null,null],[null,'Front']][turn];
 sides.forEach((name,i)=>{
  if(!name)return;
  const x=180+(i?1:-1)*(15*n+3),y=200+24*n+16,angle=i?-28:28;
  shape(art,'text',{x,y,transform:'rotate('+angle+' '+x+' '+y+')','text-anchor':'middle','font-size':18,'font-weight':700,fill:'#2d5960'},name);
 });
}
root.BlockRenderer={draw};
})(window);
