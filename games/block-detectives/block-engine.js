(function(root){
'use strict';
const sizes={2:[4,6],3:[9,18],4:[16,40]};
const views=['top','front','left','right'];
const pick=(items,random)=>items[Math.floor(random()*items.length)];
function generate(size,random=Math.random){
 const [min,max]=sizes[size];
 const total=min+Math.floor(random()*(max-min+1));
 const stacks=Array(size*size).fill(0);
 stacks[Math.floor(random()*stacks.length)]=size;
 for(let remaining=total-size;remaining>0;remaining--){
  const available=stacks.flatMap((h,i)=>h<size?[i]:[]);
  stacks[pick(available,random)]++;
 }
 return Array.from({length:size},(_,y)=>stacks.slice(y*size,(y+1)*size));
}
// Match the adventure camera convention: row zero is the far edge;
// side photos start at the ground, and right reverses the row maxima.
function projection(heights,view){
 const n=heights.length;
 if(view==='top')return heights.flat().map(h=>h>0);
 if(!views.includes(view))throw Error('Unknown view: '+view);
 const peaks=view==='front'?Array.from({length:n},(_,x)=>Math.max(...heights.map(row=>row[x]))):heights.map(row=>Math.max(...row));
 if(view==='right')peaks.reverse();
 return Array.from({length:n*n},(_,i)=>peaks[i%n]>=n-Math.floor(i/n));
}
function nextPuzzle(size,preference,score=0,previous=null,random=Math.random){
 let building,targetView;
 for(let attempt=0;attempt<8;attempt++){
  building=generate(size,random);
  targetView=preference==='random'?pick(views,random):preference;
  if(!previous||targetView!==previous.targetView||JSON.stringify(building)!==JSON.stringify(previous.building))break;
 }
 return {size,preference,building,targetView,answer:Array(size*size).fill(false),turn:0,score,status:'playing'};
}
// A submission is counted once until the drawing is edited. Rotation is inspection only.
function submit(state){
 if(state.status!=='playing')return state;
 const expected=projection(state.building,state.targetView);
 const correct=expected.length===state.answer.length&&expected.every((on,i)=>on===state.answer[i]);
 return {...state,score:Math.max(0,state.score+(correct?1:-1)),status:correct?'solved':'wrong'};
}
const api={generate,projection,nextPuzzle,submit};
if(typeof module!=='undefined')module.exports=api;else root.BlockEngine=api;
})(typeof window!=='undefined'?window:globalThis);
