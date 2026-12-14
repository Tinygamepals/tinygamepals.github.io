const test=require('node:test'),assert=require('node:assert/strict');
const G=require('../../games/legendary-adventurers/gear-activities.js');
const make=counts=>({type:'gear-train',gears:counts.map((teeth,i)=>({id:String(i),label:String(i),teeth})),driverIndex:0,targetIndex:counts.length-1,driverTurns:counts.at(-1),driverDirection:'clockwise'});
const mod=x=>((x%1)+1)%1;
function polygon(g,angle){const c=Math.cos(angle),s=Math.sin(angle);return G.toothOutline(g.teeth,g.rootRadius,g.outerRadius).map(([x,y])=>[g.cx+x*c-y*s,g.cy+x*s+y*c]);}
function pointSegmentDistance(p,a,b){
 const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy)));
 return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy);
}
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function clearance(a,b){
 let min=Infinity;
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++){
  const p=a[i],q=a[(i+1)%a.length],r=b[j],s=b[(j+1)%b.length];
  if(cross(p,q,r)*cross(p,q,s)<0&&cross(r,s,p)*cross(r,s,q)<0)return 0;
  min=Math.min(min,pointSegmentDistance(p,r,s),pointSegmentDistance(r,p,q));
 }
 return min;
}
test('all 4–9 tooth pairs have tooth-to-valley phase and visible outline clearance throughout a mesh cycle',()=>{
 for(let a=4;a<=9;a++)for(let b=4;b<=9;b++){
  const [left,right]=G.geometry(make([a,b]),6.5).gears;
  assert.equal(G.toothOutline(a,left.rootRadius,left.outerRadius).length,a*5);
  for(let i=0;i<=120;i++){
   const delta=i/120*2*Math.PI/a,la=left.baseAngle+delta,ra=right.baseAngle-delta*a/b;
   assert(Math.abs(mod(-la*a/(2*Math.PI)+(Math.PI-ra)*b/(2*Math.PI))-.5)<1e-9);
   assert(clearance(polygon(left,la),polygon(right,ra))>.6,`mesh clearance ${a}:${b} at ${i}`);
  }
 }
});
test('three-gear trains phase each adjacent pair independently',()=>{
 for(let a=4;a<=9;a++)for(let b=4;b<=9;b++)for(let c=4;c<=9;c++){
  const gears=G.geometry(make([a,b,c])).gears;
  for(let i=1;i<gears.length;i++){
   const l=gears[i-1],r=gears[i];
   assert(Math.abs(mod(-l.baseAngle*l.teeth/(2*Math.PI)+(Math.PI-r.baseAngle)*r.teeth/(2*Math.PI))-.5)<1e-9);
  }
 }
});
