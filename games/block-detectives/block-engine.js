(function(root){
'use strict';
const sizes={2:[4,6],3:[9,18],4:[16,40]};
const views=['top','front','left','right'];
const m2Pairs={'front+top':['front','top'],'front+right':['front','right'],'top+right':['top','right']};
const m3Views=['front','top','right'];
const maxFilled={2:3,3:6,4:12};
const countFilled=grid=>grid.reduce((sum,on)=>sum+(on?1:0),0);
const fitsMaxFilled=(size,viewsMap)=>Object.values(viewsMap).every(grid=>countFilled(grid)<=maxFilled[size]);
const pick=(items,random)=>items[Math.floor(random()*items.length)];
const cloneGrid=grid=>grid.map(row=>row.slice());
function shuffle(items,random){
 const copy=items.slice();
 for(let i=copy.length-1;i>0;i--){
  const j=Math.floor(random()*(i+1));
  [copy[i],copy[j]]=[copy[j],copy[i]];
 }
 return copy;
}
function isValidMatrix(grid,size){
 return Array.isArray(grid)&&grid.length===size&&grid.every(row=>Array.isArray(row)&&row.length===size&&row.every(h=>Number.isInteger(h)&&h>=0&&h<=size));
}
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
function decodeSide(grid,size){
 if(!Array.isArray(grid)||grid.length!==size*size)return null;
 const peaks=[];
 for(let c=0;c<size;c++){
  let m=0;
  for(let r=0;r<size;r++)if(grid[r*size+c])m++;
  for(let r=0;r<size;r++)if(Boolean(grid[r*size+c])!==(r>=size-m))return null;
  peaks.push(m);
 }
 return peaks;
}
// Exact lightweight uniqueness check for top/front/right projections with optional locks.
function checkUniqueness(size,viewsMap,locks=null){
 if(!Number.isInteger(size)||size<1||!viewsMap||typeof viewsMap!=='object')return {status:'infeasible'};
 const L=Array.from({length:size},()=>Array(size).fill(0));
 const U=Array.from({length:size},()=>Array(size).fill(size));
 if(viewsMap.top!==undefined){
  if(!Array.isArray(viewsMap.top)||viewsMap.top.length!==size*size)return {status:'infeasible'};
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   if(viewsMap.top[y*size+x])L[y][x]=Math.max(L[y][x],1);
   else U[y][x]=0;
  }
 }
 let frontMax=null;
 if(viewsMap.front!==undefined){
  frontMax=decodeSide(viewsMap.front,size);
  if(!frontMax)return {status:'infeasible'};
  for(let y=0;y<size;y++)for(let x=0;x<size;x++)U[y][x]=Math.min(U[y][x],frontMax[x]);
 }
 let rightMax=null;
 if(viewsMap.right!==undefined){
  const reversed=decodeSide(viewsMap.right,size);
  if(!reversed)return {status:'infeasible'};
  rightMax=reversed.slice().reverse();
  for(let y=0;y<size;y++)for(let x=0;x<size;x++)U[y][x]=Math.min(U[y][x],rightMax[y]);
 }
 if(locks!==null&&locks!==undefined){
  if(!Array.isArray(locks)||locks.length!==size||locks.some(row=>!Array.isArray(row)||row.length!==size))return {status:'infeasible'};
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const lock=locks[y][x];
   if(lock===null||lock===undefined)continue;
   if(!Number.isInteger(lock)||lock<0||lock>size)return {status:'infeasible'};
   L[y][x]=Math.max(L[y][x],lock);
   U[y][x]=Math.min(U[y][x],lock);
  }
 }
 for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(L[y][x]>U[y][x])return {status:'infeasible'};
 if(frontMax){
  for(let x=0;x<size;x++){
   const m=frontMax[x];
   if(m<=0)continue;
   const witnesses=[];
   for(let y=0;y<size;y++)if(U[y][x]===m)witnesses.push(y);
   if(!witnesses.length)return {status:'infeasible'};
   if(witnesses.length===1)L[witnesses[0]][x]=Math.max(L[witnesses[0]][x],m);
  }
 }
 if(rightMax){
  for(let y=0;y<size;y++){
   const m=rightMax[y];
   if(m<=0)continue;
   const witnesses=[];
   for(let x=0;x<size;x++)if(U[y][x]===m)witnesses.push(x);
   if(!witnesses.length)return {status:'infeasible'};
   if(witnesses.length===1)L[y][witnesses[0]]=Math.max(L[y][witnesses[0]],m);
  }
 }
 for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(L[y][x]>U[y][x])return {status:'infeasible'};
 for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(L[y][x]!==U[y][x])return {status:'ambiguous'};
 return {status:'unique',solution:U};
}
function projectViews(building,viewNames){
 const viewsMap={};
 for(const name of viewNames)viewsMap[name]=projection(building,name);
 return viewsMap;
}
function visibleSignature(viewNames,viewsMap,locks){
 return JSON.stringify({viewNames,views:viewsMap,locks});
}
function hasEnoughBlocksToAdd(building,locks){
 // Every unlocked stack starts empty, so its full height counts toward the minimum.
 let blocksToAdd=0;
 for(let y=0;y<building.length;y++)for(let x=0;x<building.length;x++){
  if(locks[y][x]===null)blocksToAdd+=building[y][x];
 }
 return blocksToAdd>=building.length;
}
function unlockMaximal(building,viewsMap,random){
 const size=building.length;
 const coords=[];
 for(let y=0;y<size;y++)for(let x=0;x<size;x++)coords.push([x,y]);
 let best=null,bestUnlocked=-1;
 for(let pass=0;pass<3;pass++){
  const locks=cloneGrid(building);
  let lockedCount=size*size;
  for(const [x,y] of shuffle(coords,random)){
   if(lockedCount<=1)break;
   locks[y][x]=null;
   if(checkUniqueness(size,viewsMap,locks).status==='unique')lockedCount--;
   else locks[y][x]=building[y][x];
  }
  const unlocked=size*size-lockedCount;
  if(unlocked>bestUnlocked&&hasEnoughBlocksToAdd(building,locks)){
   best=locks;
   bestUnlocked=unlocked;
  }
 }
 return best;
}
function permuteMatrix(matrix,random){
 const n=matrix.length;
 const rows=shuffle(Array.from({length:n},(_,i)=>i),random);
 const cols=shuffle(Array.from({length:n},(_,i)=>i),random);
 return rows.map(y=>cols.map(x=>matrix[y][x]));
}
function m2FallbackBuilding(size,random){
 const base=Array.from({length:size},(_,y)=>Array.from({length:size},(_,x)=>Math.max(0,size-x-y)));
 return permuteMatrix(base,random);
}
function m3ConstructiveBuilding(size,random){
 const [min,max]=sizes[size];
 const isRow=random()<0.5;
 const mainIndex=Math.floor(random()*size);
 const mainLine=Array.from({length:size},()=>1+Math.floor(random()*size));
 mainLine[Math.floor(random()*size)]=size;
 const grid=Array.from({length:size},()=>Array(size).fill(0));
 let total=0;
 for(let i=0;i<size;i++){
  if(isRow)grid[mainIndex][i]=mainLine[i];
  else grid[i][mainIndex]=mainLine[i];
  total+=mainLine[i];
 }
 const others=[];
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  if((isRow&&y!==mainIndex)||(!isRow&&x!==mainIndex))others.push([x,y]);
 }
 const targetMin=Math.max(0,min-total);
 const targetMax=Math.min(others.length,max-total);
 if(targetMin>targetMax)return null;
 const extras=targetMin+Math.floor(random()*(targetMax-targetMin+1));
 for(const [x,y] of shuffle(others,random).slice(0,extras))grid[y][x]=1;
 return grid;
}
function m3FallbackBuilding(size,random){
 const bases={
  2:[[2,1],[1,0]],
  3:[[3,2,1],[1,1,1],[0,0,0]],
  4:[[4,3,2,1],[1,1,1,1],[1,1,0,0],[0,0,0,0]]
 };
 let grid=permuteMatrix(bases[size],random);
 if(random()<0.5)grid=grid[0].map((_,x)=>grid.map(row=>row[x]));
 return grid;
}
function buildState(mode,size,preference,building,viewNames,viewsMap,locks,score){
 const initial=locks?locks.map(row=>row.map(h=>h===null?0:h)):Array.from({length:size},()=>Array(size).fill(0));
 const finalLocks=locks||Array.from({length:size},()=>Array(size).fill(null));
 return {mode,size,preference,building,viewNames,views:viewsMap,locks:finalLocks,initial,answer:cloneGrid(initial),turn:0,score,status:'playing',signature:visibleSignature(viewNames,viewsMap,finalLocks)};
}
function generateM2(size,preference,previous,random){
 const pairKeys=Object.keys(m2Pairs);
 for(let attempt=0;attempt<48;attempt++){
  const pairKey=preference==='random'?pick(pairKeys,random):preference;
  const viewNames=m2Pairs[pairKey];
  if(!viewNames)throw Error('Unknown view pair: '+preference);
  const building=generate(size,random);
  const viewsMap=projectViews(building,viewNames);
  if(!fitsMaxFilled(size,viewsMap))continue;
  const locks=unlockMaximal(building,viewsMap,random);
  if(!locks||checkUniqueness(size,viewsMap,locks).status!=='unique')continue;
  const sig=visibleSignature(viewNames,viewsMap,locks);
  if(previous&&sig===previous.signature)continue;
  return {building,viewNames,viewsMap,locks};
 }
 for(let attempt=0;attempt<8;attempt++){
  const pairKey=preference==='random'?pick(pairKeys,random):preference;
  const viewNames=m2Pairs[pairKey];
  const building=m2FallbackBuilding(size,random);
  const viewsMap=projectViews(building,viewNames);
  if(!fitsMaxFilled(size,viewsMap))continue;
  const locks=unlockMaximal(building,viewsMap,random);
  if(!locks||checkUniqueness(size,viewsMap,locks).status!=='unique')continue;
  const sig=visibleSignature(viewNames,viewsMap,locks);
  if(previous&&sig===previous.signature&&attempt<7)continue;
  return {building,viewNames,viewsMap,locks};
 }
 throw Error('Failed to generate unique M2 puzzle');
}
function generateM3(size,previous,random){
 const viewNames=m3Views.slice();
 const emptyLocks=Array.from({length:size},()=>Array(size).fill(null));
 for(let attempt=0;attempt<60;attempt++){
  const building=generate(size,random);
  const viewsMap=projectViews(building,viewNames);
  if(!fitsMaxFilled(size,viewsMap))continue;
  if(checkUniqueness(size,viewsMap).status!=='unique')continue;
  const sig=visibleSignature(viewNames,viewsMap,emptyLocks);
  if(previous&&sig===previous.signature)continue;
  return {building,viewNames,viewsMap,locks:null};
 }
 for(let attempt=0;attempt<32;attempt++){
  const building=m3ConstructiveBuilding(size,random);
  if(!building)continue;
  const viewsMap=projectViews(building,viewNames);
  if(!fitsMaxFilled(size,viewsMap))continue;
  if(checkUniqueness(size,viewsMap).status!=='unique')continue;
  const sig=visibleSignature(viewNames,viewsMap,emptyLocks);
  if(previous&&sig===previous.signature)continue;
  return {building,viewNames,viewsMap,locks:null};
 }
 for(let attempt=0;attempt<12;attempt++){
  const building=m3FallbackBuilding(size,random);
  const viewsMap=projectViews(building,viewNames);
  if(!fitsMaxFilled(size,viewsMap))continue;
  if(checkUniqueness(size,viewsMap).status!=='unique')continue;
  const sig=visibleSignature(viewNames,viewsMap,emptyLocks);
  if(previous&&sig===previous.signature&&attempt<11)continue;
  return {building,viewNames,viewsMap,locks:null};
 }
 throw Error('Failed to generate unique M3 puzzle');
}
function nextPuzzle(size,preference,score=0,previous=null,random=Math.random){
 // Choose once per question so building retries cannot bias the requested view.
 const targetView=preference==='random'
  ?pick(views.filter(view=>view!==previous?.targetView),random)
  :preference;
 let building;
 for(let attempt=0;attempt<64;attempt++){
  const candidate=generate(size,random);
  if(countFilled(projection(candidate,targetView))>maxFilled[size])continue;
  if(previous&&targetView===previous.targetView&&JSON.stringify(candidate)===JSON.stringify(previous.building))continue;
  building=candidate;break;
 }
 if(!building){
  building=m2FallbackBuilding(size,random);
 }
 return {size,preference,building,targetView,answer:Array(size*size).fill(false),turn:0,score,status:'playing'};
}
function nextBuildPuzzle(mode,size,preference='random',score=0,previous=null,random=Math.random){
 const result=mode==='m2'?generateM2(size,preference,previous,random):mode==='m3'?generateM3(size,previous,random):null;
 if(!result)throw Error('Unknown mode: '+mode);
 return buildState(mode,size,mode==='m2'?preference:'all',result.building,result.viewNames,result.viewsMap,result.locks,score);
}
// A submission is counted once until the drawing/model is edited. Rotation and selection are inspection only.
function submit(state){
 if(state.status!=='playing')return state;
 let correct;
 if(state.mode==='m2'||state.mode==='m3'){
  correct=isValidMatrix(state.answer,state.size)
   &&state.locks.every((row,y)=>row.every((lock,x)=>lock===null||state.answer[y][x]===lock))
   &&state.viewNames.every(view=>{
    const actual=projection(state.answer,view),expected=state.views[view];
    return actual.length===expected.length&&actual.every((on,i)=>on===expected[i]);
   });
 }else{
  const expected=projection(state.building,state.targetView);
  correct=expected.length===state.answer.length&&expected.every((on,i)=>on===state.answer[i]);
 }
 return {...state,score:Math.max(0,state.score+(correct?1:-1)),status:correct?'solved':'wrong'};
}
const fallbacks={m2:m2FallbackBuilding,m3:m3FallbackBuilding,m3Constructive:m3ConstructiveBuilding};
const api={maxFilled,generate,projection,checkUniqueness,nextPuzzle,nextBuildPuzzle,submit,fallbacks};
if(typeof module!=='undefined')module.exports=api;else root.BlockEngine=api;
})(typeof window!=='undefined'?window:globalThis);
