(function(root){'use strict';
// Mirror family contracts (Explorer examples; no other tier contract yet).
// Mismatch: two aligned grids, one incorrect mirrored cell; select then Check.
// The shared prompt owns the objective; instructionText is rendered once as guidance.
// Twin paths: paired grids, horizontal directions reverse, vertical directions agree;
// either blocked move stops both, with Undo/Reset and explicit Check at both goals.
// Multiplication: a labelled real/reflection example, then the shared question with
// its single separator, guidance, and candidate mirror positions;
// count only objects before the chosen mirror and their reflections. Reveal after Check.
// Painting: target above a mirrored canvas; paint left only, right follows immediately;
// palette selection does not change the answer. Reset and explicit whole-picture Check.
// Corner reflection: select the mirrored vertices on the opposite side, then reveal the closed outline only after a correct check.
const types=['mirror-mismatch','mirror-path','mirror-count','mirror-paint','mirror-corners'];
const supports=p=>types.includes(p.type);
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const isIndex=(v,n)=>Number.isInteger(v)&&v>=0&&v<n;
const array=(v,n,test)=>Array.isArray(v)&&v.length===n&&v.every(test);
function reflected(left,width){return left.map((_,i)=>left[Math.floor(i/width)*width+width-1-i%width]);}
function mismatch(p){return reflected(p.real,p.width).flatMap((v,i)=>v===p.reflection[i]?[]:[i]);}
function painting(p,left){return Array.from({length:p.height},(_,y)=>{const row=left.slice(y*p.width/2,(y+1)*p.width/2);return [...row,...[...row].reverse()];}).flat();}
function pathMove(p,positions,direction){
 const delta={up:[0,-1],left:[-1,0],down:[0,1],right:[1,0]}[direction];if(!delta)return positions;
 const next=positions.map((pos,i)=>{const x=pos%p.width+delta[0]*(i?-1:1),y=Math.floor(pos/p.width)+delta[1],n=y*p.width+x;return x<0||x>=p.width||y<0||y>=p.height||p.walls[i].includes(n)?-1:n;});
 return next.includes(-1)?positions:next;
}
function pathSolution(p){const queue=[[p.starts,[]]],seen=new Set([p.starts.join(',')]);for(let i=0;i<queue.length;i++){const [pos,route]=queue[i];if(same(pos,p.goals))return route;for(const d of ['up','left','down','right']){const next=pathMove(p,pos,d),key=next.join(',');if(!seen.has(key)){seen.add(key);queue.push([next,[...route,d]]);}}}return null;}
function countObjects(p,slot){return p.slots.includes(slot)?slot*2:0;}
function cornerAnswer(p){return p.outline.filter(([x])=>x<p.halfWidth).map(([x,y])=>y*(p.halfWidth*2+1)+p.halfWidth*2-x).sort((a,b)=>a-b);}
function definition(p){
 const fail=()=>{throw Error('Invalid '+p.type+' definition');};
 if(p.type==='mirror-mismatch'){if(!Number.isInteger(p.width)||p.width<2||!Number.isInteger(p.height)||p.height<1||!array(p.real,p.width*p.height,x=>typeof x==='string'&&!!x)||!array(p.reflection,p.width*p.height,x=>typeof x==='string'&&!!x)||mismatch(p).length!==1)fail();}
 else if(p.type==='mirror-path'){const n=p.width*p.height;if(!Number.isInteger(p.width)||p.width<2||!Number.isInteger(p.height)||p.height<2||!array(p.starts,2,v=>isIndex(v,n))||!array(p.goals,2,v=>isIndex(v,n))||!array(p.walls,2,w=>Array.isArray(w)&&w.every(v=>isIndex(v,n))&&new Set(w).size===w.length)||p.walls.some((w,i)=>w.includes(p.starts[i])||w.includes(p.goals[i]))||same(p.starts,p.goals)||!pathSolution(p)?.length)fail();}
 else if(p.type==='mirror-count'){if(!Array.isArray(p.items)||!p.items.length||!p.items.every(x=>typeof x==='string'&&!!x)||!Array.isArray(p.slots)||p.slots.length<2||new Set(p.slots).size!==p.slots.length||p.slots.some(v=>!Number.isInteger(v)||v<1||v>p.items.length)||p.slots.filter(v=>countObjects(p,v)===p.target).length!==1)fail();}
 else if(p.type==='mirror-paint'){if(!Number.isInteger(p.width)||p.width<2||p.width%2||!Number.isInteger(p.height)||p.height<1||!Array.isArray(p.palette)||p.palette.length<2||p.palette.some(v=>!v.label||!/^#[0-9a-f]{6}$/i.test(v.color))||!array(p.target,p.width*p.height,v=>isIndex(v,p.palette.length))||p.target.every(v=>v===0)||!same(p.target,reflected(p.target,p.width)))fail();}
 else if(p.type==='mirror-corners'){const w=p.halfWidth,h=p.height,o=p.outline;if(!Number.isInteger(w)||w<1||w>4||!Number.isInteger(h)||h<2||h>6||!Array.isArray(o)||o.length<3||o.length>12||!o.every(pt=>array(pt,2,(v,i)=>Number.isInteger(v)&&v>=0&&v<(i?h:w+1)))||o[0][0]!==w||o.at(-1)[0]!==w||o.slice(1,-1).some(([x])=>x===w)||new Set(o.map(pt=>pt.join(','))).size!==o.length||!cornerAnswer(p).length)fail();}
 else fail();return true;
}
function initial(p){if(p.type==='mirror-corners')return {selected:[],history:[]};if(p.type==='mirror-path')return {positions:[...p.starts],history:[]};if(p.type==='mirror-paint')return {left:Array(p.width*p.height/2).fill(0),tool:1};return {selected:null,checked:false};}
function validate(p,value){if(p.type==='mirror-corners')return Array.isArray(value)&&value.every(Number.isInteger)&&same([...value].sort((a,b)=>a-b),cornerAnswer(p));if(p.type==='mirror-mismatch')return isIndex(value,p.real.length)&&mismatch(p)[0]===value;if(p.type==='mirror-path')return same(value,p.goals);if(p.type==='mirror-count')return p.slots.includes(value)&&countObjects(p,value)===p.target;if(p.type==='mirror-paint')return array(value,p.width*p.height/2,v=>isIndex(v,p.palette.length))&&same(painting(p,value),p.target);return false;}
const api={supports,definition,initial,validate,mismatch,pathMove,pathSolution,painting,countObjects,cornerAnswer};if(typeof module!=='undefined')module.exports=api;else root.MirrorActivities=api;
})(typeof window!=='undefined'?window:globalThis);
