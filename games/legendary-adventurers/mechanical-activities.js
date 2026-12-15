/**
 * AUTHORITATIVE PUZZLE-FAMILY SPECIFICATIONS
 * General product and UI rules: PRODUCT_GUIDANCE.md, UI_DESIGN_SPEC.md.
 * Update these specifications, implementation and tests together.
 *
 * Linked light switches
 * Explorer: 3 lights / 2 switches; Adventurer: 4 / 3; Expert: 5 / 4; Legendary: 6 / 4.
 * Every authored configuration must start unsolved and have exactly one winning switch parity combination. Repeated presses toggle the same lights back. No procedural generation required.
 * Canonical UI: The Great Forward Button. All tiers share numbered ON/OFF lights and one full-width row per switch, with the switch name on the left and aligned dot/dash connection indicators on the right. Show the success status only after completion; omit the redundant unsolved status box. Preserve each scene's completion behavior and earned credit.
 *
 * Water synchronization
 * Water synchronization difficulty follows the authoritative validator in [`mechanical-activities.js`](mechanical-activities.js): Explorer two unequal pipes; Adventurer three with exactly two equal lengths; Expert three distinct lengths; Legendary four distinct lengths, exactly one taking two beats per section, all others one. All pipes have 1–10 equal-sized sections. Release ranges must permit a solution; accept every valid plan. Length alone does not determine difficulty.
 * Water synchronization uses The Naughty Baby Dragons — The Magical Bubble Bath as the canonical shared `mechanical-ui.js` template for every tier: equal marked sections, tank labels and release-beat rows, explicit Run the machine, actual arrivals after simulation, Undo/Reset and unlimited retries. When speeds differ, label each tank's beats per section without showing calculated travel times. No separate tier renderers. Difficulty specified above.
 */
(function(root){
'use strict';
const copy=x=>structuredClone(x),equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function validateDefinition(p){
 if(p.type==='water-sync'){
  if(!Array.isArray(p.pipes)||p.pipes.length<2||p.pipes.length>4||new Set(p.pipes.map(q=>q.id)).size!==p.pipes.length||!Array.isArray(p.releaseRange)||p.releaseRange.length!==2||!p.releaseRange.every(Number.isSafeInteger)||p.releaseRange[0]<1||p.releaseRange[1]<p.releaseRange[0])throw Error('Invalid flow definition');
  let end,unit;
  for(const pipe of p.pipes){if(!pipe.id||!Array.isArray(pipe.path)||pipe.path.length<2||pipe.path.length>11||![1,2].includes(pipe.beatsPerSection??1)||pipe.path.some(pt=>!Array.isArray(pt)||pt.length!==2||!pt.every(Number.isFinite)))throw Error('Invalid pipe');for(let i=1;i<pipe.path.length;i++){const a=pipe.path[i-1],b=pipe.path[i],length=Math.hypot(a[0]-b[0],a[1]-b[1]);if(!length||unit!==undefined&&Math.abs(length-unit)>1e-8)throw Error('Pipe sections must have equal length');unit=length;}const last=pipe.path.at(-1);if(end&&!equal(last,end))throw Error('Pipes must share one engine');end=last;}
  // Release windows must overlap after accounting for travel times.
  const times=p.pipes.map(travelBeats);
  if(Math.max(...times)-Math.min(...times)>p.releaseRange[1]-p.releaseRange[0])throw Error('Water synchronization has no solution');
 }else if(p.type==='linked-switches'){
  if(!Array.isArray(p.initial)||!p.initial.length||!p.initial.every(x=>typeof x==='boolean')||!Array.isArray(p.target)||p.target.length!==p.initial.length||!p.target.every(x=>typeof x==='boolean')||!Array.isArray(p.switches)||!p.switches.length||new Set(p.switches.map(s=>s.id)).size!==p.switches.length||p.switches.some(s=>!s.id||!Array.isArray(s.affects)||!s.affects.length||new Set(s.affects).size!==s.affects.length||s.affects.some(i=>!Number.isInteger(i)||i<0||i>=p.initial.length)))throw Error('Invalid switches');
 }else if(p.type==='railway-switches'){
  if(!Array.isArray(p.switches)||p.switches.length<2||new Set(p.switches.map(s=>s.id)).size!==p.switches.length||!Array.isArray(p.trains)||p.trains.length<2||new Set(p.trains.map(t=>t.id)).size!==p.trains.length||!p.initial||typeof p.initial!=='object')throw Error('Invalid railway');
  for(const s of p.switches){if(!s.id||!Array.isArray(s.states)||s.states.length!==2||s.states[0]===s.states[1]||!s.routes||!s.states.every(st=>Object.hasOwn(s.routes,st)))throw Error('Invalid railway switch');if(!s.states.includes(p.initial[s.id]))throw Error('Invalid railway initial state');}
  for(const t of p.trains)if(!t.id||!t.station||!p.switches.some(s=>s.id===t.start))throw Error('Invalid railway train');
  const solutions=railwaySolutions(p);if(solutions.length<1)throw Error('Railway puzzle has no solution');if(solutions.some(s=>equal(s,p.initial)))throw Error('Railway starts solved');
 }else throw Error('Unsupported mechanical activity');return true;
}
function railwayTrace(p,pos,train){let at=train.start,port=null;const steps=[train.start];for(let guard=0;guard<12;guard++){const sw=p.switches.find(s=>s.id===at);if(!sw)return{steps,destination:String(at)};const rule=sw.routes[pos[at]],dest=typeof rule==='string'?rule:rule[port];if(typeof dest!=='string')return{steps:[...steps,'blocked'],destination:'blocked'};steps.push(dest);const dot=dest.indexOf('.');if(dot>0&&p.switches.some(s=>s.id===dest.slice(0,dot))){at=dest.slice(0,dot);port=dest.slice(dot+1);}else return{steps,destination:dest};}return{steps:[...steps,'blocked'],destination:'blocked'};}
function railwayRoute(p,pos,train){return railwayTrace(p,pos,train).destination;}
function railwayValid(p,pos){return !!pos&&typeof pos==='object'&&!Array.isArray(pos)&&p.switches.every(s=>s.states.includes(pos[s.id]));}
function railwaySolved(p,pos){return railwayValid(p,pos)&&p.trains.every(t=>railwayRoute(p,pos,t)===t.station);}
function railwaySolutions(p){let all=[{}];for(const s of p.switches)all=all.flatMap(a=>s.states.map(st=>({...a,[s.id]:st})));return all.filter(a=>railwaySolved(p,a));}
const segmentCount=pipe=>pipe.path.length-1;
const beatsPerSection=pipe=>pipe.beatsPerSection??1;
const travelBeats=pipe=>segmentCount(pipe)*beatsPerSection(pipe);
// Difficulty is determined by distinct lengths and speeds, not length alone.
function validateWaterDifficulty(p,rating){
 validateDefinition(p);
 const tier=String(rating).split(' ')[0], lengths=p.pipes.map(segmentCount), distinct=new Set(lengths).size, slow=p.pipes.filter(q=>beatsPerSection(q)===2).length;
 const expected={Explorer:[2,2,0],Adventurer:[3,2,0],Expert:[3,3,0],Legendary:[4,4,1]}[tier];
 if(!expected||!equal([lengths.length,distinct,slow],expected))throw Error('Invalid water-sync difficulty: '+tier);
 return true;
}
function validateLinkedSwitchDifficulty(p,rating){
 validateDefinition(p);
 const tier=String(rating).split(' ')[0],expected={Explorer:[3,2],Adventurer:[4,3],Expert:[5,4],Legendary:[6,4]}[tier];
 if(!expected||!equal([p.initial.length,p.switches.length],expected)||equal(p.initial,p.target))throw Error('Invalid linked-switch difficulty: '+tier);
 let wins=0;for(let mask=0;mask<2**p.switches.length;mask++){let lights=[...p.initial];p.switches.forEach((sw,i)=>{if(mask&(1<<i))lights=toggle(p,lights,sw.id);});if(equal(lights,p.target))wins++;}if(wins!==1)throw Error('Linked-switch puzzle must have exactly one winning parity');return true;
}
function validReleases(p,r,complete=false){return !!r&&typeof r==='object'&&!Array.isArray(r)&&Object.entries(r).every(([id,n])=>p.pipes.some(q=>q.id===id)&&Number.isInteger(n)&&n>=p.releaseRange[0]&&n<=p.releaseRange[1])&&(!complete||p.pipes.every(q=>Object.hasOwn(r,q.id)));}
function arrivals(p,r){return validReleases(p,r,true)?Object.fromEntries(p.pipes.map(q=>[q.id,r[q.id]+travelBeats(q)])):null;}
function flowFrame(p,r,beat){const ends=arrivals(p,r);if(!ends||!Number.isFinite(beat))return null;return p.pipes.map(pipe=>{const progress=Math.max(0,Math.min(segmentCount(pipe),(beat-r[pipe.id])/beatsPerSection(pipe))),i=Math.min(Math.floor(progress),pipe.path.length-2),part=progress-i,a=pipe.path[i],b=pipe.path[i+1];return{id:pipe.id,progress,released:beat>=r[pipe.id],arrived:beat>=ends[pipe.id],point:[a[0]+(b[0]-a[0])*part,a[1]+(b[1]-a[1])*part]};});}
function validLights(p,lights){return Array.isArray(lights)&&lights.length===p.initial.length&&lights.every(x=>typeof x==='boolean');}
function toggle(p,lights,id){const sw=p.switches.find(s=>s.id===id);return validLights(p,lights)&&sw?lights.map((on,i)=>sw.affects.includes(i)?!on:on):[...lights];}
function initial(p){if(p.type==='railway-switches')return{version:1,positions:{...p.initial},history:[]};return p.type==='water-sync'?{version:1,releases:{},history:[]}:{version:1,lights:[...p.initial],history:[]};}
function validState(p,s){if(p.type==='railway-switches')return !!s&&s.version===1&&railwayValid(p,s.positions)&&Array.isArray(s.history)&&s.history.length<=100&&s.history.every(h=>railwayValid(p,h));const valid=v=>p.type==='water-sync'?validReleases(p,v):validLights(p,v);return !!s&&s.version===1&&valid(p.type==='water-sync'?s.releases:s.lights)&&Array.isArray(s.history)&&s.history.length<=100&&s.history.every(valid);}
function reduce(p,s,a){if(!validState(p,s))return initial(p);if(p.type==='railway-switches'){if(a.kind==='reset')return initial(p);const next=copy(s);if(a.kind==='undo'){if(next.history.length)next.positions=next.history.pop();return next;}const sw=p.switches.find(x=>x.id===a.id);if(a.kind!=='switch'||!sw)return next;next.history=[...s.history,copy(s.positions)].slice(-100);next.positions={...s.positions,[sw.id]:sw.states.find(st=>st!==s.positions[sw.id])};return next;}const next=copy(s),key=p.type==='water-sync'?'releases':'lights';if(a.kind==='reset')return initial(p);if(a.kind==='undo'){if(next.history.length)next[key]=next.history.pop();return next;}let value;if(p.type==='water-sync'&&a.kind==='release'){value={...s.releases,[a.id]:a.beat};if(!validReleases(p,value))return next;}else if(p.type==='linked-switches'&&a.kind==='switch'&&p.switches.some(sw=>sw.id===a.id))value=toggle(p,s.lights,a.id);else return next;if(!equal(value,s[key])){next.history=[...s.history,copy(s[key])].slice(-100);next[key]=value;}return next;}
function validate(p,value){if(p.type==='railway-switches')return railwaySolved(p,value);if(p.type==='water-sync'){const at=arrivals(p,value);return !!at&&new Set(Object.values(at)).size===1;}return p.type==='linked-switches'&&validLights(p,value)&&equal(value,p.target);}
const api={railwayTrace,railwayRoute,railwaySolutions,validateDefinition,validateWaterDifficulty,validateLinkedSwitchDifficulty,segmentCount,beatsPerSection,travelBeats,validReleases,arrivals,flowFrame,toggle,initial,validState,reduce,validate};if(typeof module!=='undefined')module.exports=api;else root.MechanicalActivities=api;
})(typeof window!=='undefined'?window:globalThis);
