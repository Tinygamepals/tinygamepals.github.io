(function(root){
'use strict';
const copy=x=>structuredClone(x),equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function validateDefinition(p){
 if(p.type==='water-sync'){
  if(!Array.isArray(p.pipes)||p.pipes.length<2||new Set(p.pipes.map(q=>q.id)).size!==p.pipes.length||!Array.isArray(p.releaseRange)||p.releaseRange.length!==2||!p.releaseRange.every(Number.isSafeInteger)||p.releaseRange[0]<1||p.releaseRange[1]<p.releaseRange[0])throw Error('Invalid flow definition');
  let end,unit;
  for(const pipe of p.pipes){if(!pipe.id||!Array.isArray(pipe.path)||pipe.path.length<2||pipe.path.some(pt=>!Array.isArray(pt)||pt.length!==2||!pt.every(Number.isFinite)))throw Error('Invalid pipe');for(let i=1;i<pipe.path.length;i++){const a=pipe.path[i-1],b=pipe.path[i],length=Math.hypot(a[0]-b[0],a[1]-b[1]);if(!length||unit!==undefined&&Math.abs(length-unit)>1e-8)throw Error('Pipe sections must have equal length');unit=length;}const last=pipe.path.at(-1);if(end&&!equal(last,end))throw Error('Pipes must share one engine');end=last;}
 }else if(p.type==='linked-switches'){
  if(!Array.isArray(p.initial)||!p.initial.length||!p.initial.every(x=>typeof x==='boolean')||!Array.isArray(p.target)||p.target.length!==p.initial.length||!p.target.every(x=>typeof x==='boolean')||!Array.isArray(p.switches)||!p.switches.length||new Set(p.switches.map(s=>s.id)).size!==p.switches.length||p.switches.some(s=>!s.id||!Array.isArray(s.affects)||!s.affects.length||new Set(s.affects).size!==s.affects.length||s.affects.some(i=>!Number.isInteger(i)||i<0||i>=p.initial.length)))throw Error('Invalid switches');
 }else throw Error('Unsupported mechanical activity');return true;
}
const segmentCount=pipe=>pipe.path.length-1;
function validReleases(p,r,complete=false){return !!r&&typeof r==='object'&&!Array.isArray(r)&&Object.entries(r).every(([id,n])=>p.pipes.some(q=>q.id===id)&&Number.isInteger(n)&&n>=p.releaseRange[0]&&n<=p.releaseRange[1])&&(!complete||p.pipes.every(q=>Object.hasOwn(r,q.id)));}
function arrivals(p,r){return validReleases(p,r,true)?Object.fromEntries(p.pipes.map(q=>[q.id,r[q.id]+segmentCount(q)])):null;}
function flowFrame(p,r,beat){const ends=arrivals(p,r);if(!ends||!Number.isFinite(beat))return null;return p.pipes.map(pipe=>{const progress=Math.max(0,Math.min(segmentCount(pipe),beat-r[pipe.id])),i=Math.min(Math.floor(progress),pipe.path.length-2),part=progress-i,a=pipe.path[i],b=pipe.path[i+1];return{id:pipe.id,progress,released:beat>=r[pipe.id],arrived:beat>=ends[pipe.id],point:[a[0]+(b[0]-a[0])*part,a[1]+(b[1]-a[1])*part]};});}
function validLights(p,lights){return Array.isArray(lights)&&lights.length===p.initial.length&&lights.every(x=>typeof x==='boolean');}
function toggle(p,lights,id){const sw=p.switches.find(s=>s.id===id);return validLights(p,lights)&&sw?lights.map((on,i)=>sw.affects.includes(i)?!on:on):[...lights];}
function initial(p){return p.type==='water-sync'?{version:1,releases:{},history:[]}:{version:1,lights:[...p.initial],history:[]};}
function validState(p,s){const valid=v=>p.type==='water-sync'?validReleases(p,v):validLights(p,v);return !!s&&s.version===1&&valid(p.type==='water-sync'?s.releases:s.lights)&&Array.isArray(s.history)&&s.history.length<=100&&s.history.every(valid);}
function reduce(p,s,a){if(!validState(p,s))return initial(p);const next=copy(s),key=p.type==='water-sync'?'releases':'lights';if(a.kind==='reset')return initial(p);if(a.kind==='undo'){if(next.history.length)next[key]=next.history.pop();return next;}let value;if(p.type==='water-sync'&&a.kind==='release'){value={...s.releases,[a.id]:a.beat};if(!validReleases(p,value))return next;}else if(p.type==='linked-switches'&&a.kind==='switch'&&p.switches.some(sw=>sw.id===a.id))value=toggle(p,s.lights,a.id);else return next;if(!equal(value,s[key])){next.history=[...s.history,copy(s[key])].slice(-100);next[key]=value;}return next;}
function validate(p,value){if(p.type==='water-sync'){const at=arrivals(p,value);return !!at&&new Set(Object.values(at)).size===1;}return p.type==='linked-switches'&&validLights(p,value)&&equal(value,p.target);}
const api={validateDefinition,segmentCount,validReleases,arrivals,flowFrame,toggle,initial,validState,reduce,validate};if(typeof module!=='undefined')module.exports=api;else root.MechanicalActivities=api;
})(typeof window!=='undefined'?window:globalThis);
