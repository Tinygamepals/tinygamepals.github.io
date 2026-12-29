(function(root){
'use strict';
// Orthographic SVG geometry only: no game state, counts, camera persistence or dependencies.
const project=([x,y,z])=>[180+(x-y)*30,200+(x+y)*16-z*28];
function rotate(x,y,size,turn){switch(((turn%4)+4)%4){case 1:return[size-1-y,x];case 2:return[size-1-x,size-1-y];case 3:return[y,size-1-x];default:return[x,y];}}
function geometry(heights,adjustable,turn=0){
 const n=heights.length,stacks=[],grid=Array.from({length:n},()=>Array(n).fill(0));
 const marks=adjustable==null?[]:Array.isArray(adjustable?.[0])?adjustable:[adjustable];
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const [u,v]=rotate(x,y,n,turn);grid[v][u]=heights[y][x];stacks.push({x,y,u,v,height:heights[y][x],markIndex:marks.findIndex(m=>x===m[0]&&y===m[1]),marked:marks.some(m=>x===m[0]&&y===m[1])});}
 stacks.sort((a,b)=>a.u+a.v-b.u-b.v||a.u-b.u);
 const faces=[],floors=stacks.map(s=>({marked:s.marked,points:[[s.u,s.v,0],[s.u+1,s.v,0],[s.u+1,s.v+1,0],[s.u,s.v+1,0]].map(project)}));
 function face(s,z,side,vertices){faces.push({source:[s.x,s.y],z,side,marked:s.marked,vertices,points:vertices.map(project)});}
 for(const s of stacks){const {u,v,height}=s;for(let z=0;z<height;z++){
  // Cull faces shared with an adjacent cube, then paint rear stacks before front stacks.
  if((grid[v]?.[u+1]||0)<=z)face(s,z,'right',[[u+1,v,z],[u+1,v+1,z],[u+1,v+1,z+1],[u+1,v,z+1]]);
  if((grid[v+1]?.[u]||0)<=z)face(s,z,'left',[[u,v+1,z],[u+1,v+1,z],[u+1,v+1,z+1],[u,v+1,z+1]]);
  if(z===height-1)face(s,z,'top',[[u,v,z+1],[u+1,v,z+1],[u+1,v+1,z+1],[u,v+1,z+1]]);
 }}
 const markers=marks.map((m,index)=>{const st=stacks.find(s=>s.x===m[0]&&s.y===m[1]),anchor=project([st.u+.5,st.v+.5,st.height]);return{index,anchor,flag:[anchor[0],34]};});
 if(markers.length>2){[...markers].sort((a,b)=>a.anchor[0]-b.anchor[0]).forEach((m,i)=>{m.flag=[45+i*90,34];});}
 else if(markers.length>1&&Math.abs(markers[0].flag[0]-markers[1].flag[0])<36)markers[1].flag[1]=62;
 // A floating flag stays identifiable even when the editable stack is empty or occluded.
 return{floors,faces,marker:markers[0],markers,turn:((turn%4)+4)%4};
}
const api={project,rotate,geometry};if(typeof module!=='undefined')module.exports=api;root.IsometricCubes=api;
})(typeof window!=='undefined'?window:globalThis);
