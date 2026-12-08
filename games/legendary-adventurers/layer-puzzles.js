(function(root){
'use strict';
const lines=[[45,65,300,210],[55,235,260,45],[35,140,315,140],[120,25,185,280],[30,260,320,220],[230,30,295,290],[50,30,335,85]];
function polygon(line,width=22){const [x,y,u,v]=line,dx=u-x,dy=v-y,l=Math.hypot(dx,dy),nx=-dy/l*width/2,ny=dx/l*width/2;return[[x+nx,y+ny],[u+nx-dx/l*14,v+ny-dy/l*14],[u,v],[u-nx-dx/l*14,v-ny-dy/l*14],[x-nx,y-ny]];}
function overlaps(a,b){for(const poly of [a,b])for(let i=0;i<poly.length;i++){const u=poly[i],v=poly[(i+1)%poly.length],axis=[u[1]-v[1],v[0]-u[0]],project=p=>p.map(q=>q[0]*axis[0]+q[1]*axis[1]),aa=project(a),bb=project(b);if(Math.min(Math.max(...aa),Math.max(...bb))<=Math.max(Math.min(...aa),Math.min(...bb)))return false;}return true;}
function inside(q,poly){let sign=0;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],cross=(b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0]);if(Math.abs(cross)<0.01)continue;if(sign&&Math.sign(cross)!==sign)return false;sign=Math.sign(cross);}return true;}
function random(seed){let h=2166136261;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function shuffled(items,rng){const out=[...items];for(let i=out.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
function make(seed,count=5,rugs=false,theme=null){
 let h=0;for(const c of String(seed))h=(Math.imul(h,31)+c.charCodeAt(0))>>>0;
 const letters=Array.from({length:count},(_,i)=>String.fromCharCode(65+i)),objects=Array.from({length:count},(_,i)=>{const line=lines[i],points=polygon(line,rugs?54:22);return{id:'',points,line};});
 // Reverse the stack for some seeds. Geometry, not color, defines every dependency.
 if(h%2)objects.reverse();
 // Shuffle labels independently of depth. Reject simple alphabetic cycles in either direction.
 const rng=random(String(seed)+'|layer-labels-v2'),cycles=[];for(const row of [letters,[...letters].reverse()])for(let i=0;i<count;i++)cycles.push([...row.slice(i),...row.slice(0,i)]);
 let accepted=false;for(let attempt=0;attempt<64;attempt++){const ids=shuffled(letters,rng);objects.forEach((o,i)=>{o.id=ids[i];});if(!cycles.some(order=>validate({objects},order))){accepted=true;break;}}
 if(!accepted)throw Error('No non-alphabetic layer labels generated.');
 for(let i=0;i<objects.length;i++){const o=objects[i],a=o.line;let best=null;for(const t of [.06,.94,.16,.84,.27,.73,.4,.6,.5]){const q=[a[0]+(a[2]-a[0])*t,a[1]+(a[3]-a[1])*t];if(!objects.slice(i+1).some(v=>inside(q,v.points))){best=q;break;}}o.label=best||[a[0],a[1]];}
 return{type:'layer-lift',objects,kind:rugs?'rugs':'pencils',story:theme?.story||(rugs?'Overlapping patterned coverings hide a small panel. Lift them without tugging anything underneath.':'Lettered pencils have fallen across one another. The lost keepsake is underneath.'),prompt:'Tap the letters in the order you would lift the '+(theme?.noun||(rugs?'coverings':'pencils'))+', starting at the top. Each must be uncovered before it can lift. The picture stays in place while you plan. Check your complete order to reach the keepsake.'};
}
function canLift(p,removed,id){const i=p.objects.findIndex(o=>o.id===id);return i>=0&&!removed.includes(id)&&!p.objects.slice(i+1).some(o=>!removed.includes(o.id)&&overlaps(p.objects[i].points,o.points));}
function validate(p,value){if(!Array.isArray(value)||value.length!==p.objects.length)return false;const removed=[];for(const id of value){if(!canLift(p,removed,id))return false;removed.push(id);}return true;}
function solve(p){return [...p.objects].reverse().map(o=>o.id);}
const api={make,overlaps,inside,canLift,validate,solve};if(typeof module!=='undefined')module.exports=api;else root.LayerPuzzles=api;
})(typeof window!=='undefined'?window:globalThis);
