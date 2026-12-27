/**
 * AUTHORITATIVE PUZZLE-FAMILY SPECIFICATIONS
 * General product and UI rules: PRODUCT_GUIDANCE.md, UI_DESIGN_SPEC.md.
 * Update these specifications, implementation and tests together.
 *
 * Tile fitting
 * Tile-fitting board sizes, piece counts and rotational shape diversity follow the authoritative difficulty contract in [`tiling-puzzles.js`](tiling-puzzles.js); partition is separate and follows the board/section difficulty contract in [`board-registry.js`](board-registry.js).
 * An authored placementInstruction appears before the palette; keep any move-error notice separate and near the board.
 * Tile fitting uses The Garden That Grew Overnight — The Gardening Machine as its canonical UI template, implemented by the shared `tile-fit` renderer in `variety-ui.js` and `styles/boards.css`. Every tier uses three equal-width, equal-height palette cards per row on phones and larger screens; additional pieces occupy subsequent rows without horizontal scrolling. All palette SVGs use the same centered, rotation-invariant canvas sized for the largest piece's allowed rotations, with artwork capped at 84 CSS px across. Miniature squares retain matching relative proportions across pieces but intentionally use a separate scale from the 44–56 CSS px playable board cells to keep three cards visible and preserve touch targets. Center the compact board, maintain 1/12-square gaps at each scale, and preserve selection and counters during rotation. Rotate and Erase use one equal-width button row with those exact short labels. A fully used piece stays in its original palette slot, visually dimmed and disabled; erasing a square, Undo or Reset re-enables it when its count falls below capacity. Do not rotate a fully used piece. Board-local scrolling is only a fallback when minimum touch size cannot fit. The tier/shape contract is defined in [`tiling-puzzles.js`](tiling-puzzles.js); partition shares the same visual editor but retains independent marker and reflection rules.
 */
(function(root){
'use strict';
const normalize=shape=>{const minX=Math.min(...shape.map(c=>c[0])),minY=Math.min(...shape.map(c=>c[1]));return shape.map(([x,y])=>[x-minX,y-minY]).sort((a,b)=>a[1]-b[1]||a[0]-b[0]);};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function turn(shape,times=1){let out=shape.map(c=>[...c]);for(let i=0;i<((times%4)+4)%4;i++)out=out.map(([x,y])=>[-y,x]);return normalize(out);}
function variants(shape){const out=[];for(let i=0;i<4;i++){const next=turn(shape,i);if(!out.some(s=>same(s,next)))out.push(next);}return out;}
function random(seed){let h=2166136261;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function shuffle(list,rng){const out=[...list];for(let i=out.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
function connected(shape){const cells=new Set(shape.map(([x,y])=>x+','+y)),seen=new Set(),queue=[shape[0]];while(queue.length){const [x,y]=queue.pop(),key=x+','+y;if(seen.has(key))continue;seen.add(key);for(const [a,b]of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]])if(cells.has(a+','+b)&&!seen.has(a+','+b))queue.push([a,b]);}return seen.size===shape.length;}
function validDefinition(p){return Number.isInteger(p.width)&&Number.isInteger(p.height)&&p.width>=1&&p.height>=1&&p.width*p.height<=30&&Array.isArray(p.pieces)&&p.pieces.length>=1&&p.pieces.length<=8&&new Set(p.pieces.map(s=>s.id)).size===p.pieces.length&&p.pieces.every(piece=>typeof piece.id==='string'&&/^[A-H]$/.test(piece.id)&&Array.isArray(piece.shape)&&piece.shape.length>=1&&piece.shape.length<=5&&piece.shape.every(c=>Array.isArray(c)&&c.length===2&&c.every(Number.isInteger))&&new Set(piece.shape.map(c=>c.join(','))).size===piece.shape.length&&connected(piece.shape))&&p.pieces.reduce((n,piece)=>n+piece.shape.length,0)===p.width*p.height;}
function validate(p,cells){
 if(!validDefinition(p)||!Array.isArray(cells)||cells.length!==p.width*p.height||cells.some(id=>!p.pieces.some(piece=>piece.id===id)))return false;
 return p.pieces.every(piece=>{const placed=cells.flatMap((id,i)=>id===piece.id?[[i%p.width,Math.floor(i/p.width)]]:[]);return placed.length===piece.shape.length&&variants(piece.shape).some(shape=>same(shape,normalize(placed)));});
}
// Universal tile-fitting difficulty contract (width × height; piece sizes):
// Explorer 3×2: [1,2,3], with one square, domino and L triomino.
// Adventurer 4×3: four triominoes, including both straight and L shapes.
// Expert 4×4: four tetrominoes, at least three rotationally distinct shapes.
// Legendary 5×4: five tetrominoes, at least four rotationally distinct shapes.
// All pieces must fit exactly; rotation is allowed, flipping is not. Accept every valid cover.
// Shared tile-fit UI sizing and canonical example: UI_DESIGN_SPEC.md.
// Partition is a separate mechanic and is not governed by this contract.
const levels=[
 {width:3,height:2,sizes:[1,2,3],minShapes:3,fallback:[2,5,4,1,0,3]},
 {width:4,height:3,sizes:[3,3,3,3],minShapes:2,fallback:[8,4,0,1,2,3,7,11,10,6,5,9]},
 {width:4,height:4,sizes:[4,4,4,4],minShapes:3,fallback:[10,11,15,14,13,12,8,4,0,1,2,3,7,6,5,9]},
 {width:5,height:4,sizes:[4,4,4,4,4],minShapes:4,fallback:[4,9,14,19,18,13,8,3,2,1,0,5,10,15,16,17,12,11,6,7]}
];
function make(seed,level=2){
 const spec=levels[level];if(!spec)throw Error('Unknown tile-fitting difficulty');
 const rng=random(seed),{width,height,sizes,minShapes,fallback}=spec,count=sizes.length;
 for(let attempt=0;attempt<=64;attempt++){
  let path=[];for(let y=0;y<height;y++)for(let k=0;k<width;k++)path.push(y*width+(y%2?width-1-k:k));
  for(let step=0;step<160;step++){
   const first=rng()<.5,end=first?path[0]:path.at(-1),near=path.flatMap((cell,i)=>Math.abs(cell%width-end%width)+Math.abs(Math.floor(cell/width)-Math.floor(end/width))===1&&i!==(first?1:path.length-2)?[i]:[]);
   if(!near.length)continue;const j=near[Math.floor(rng()*near.length)];path=first?[...path.slice(0,j).reverse(),...path.slice(j)]:[...path.slice(0,j+1),...path.slice(j+1).reverse()];
  }
  // A prevalidated path guarantees a legal fallback if random shape diversity is not reached.
  if(attempt===64)path=[...fallback];
  const ids=shuffle('ABCDEFGH'.slice(0,count).split(''),rng),witness=Array(width*height).fill(''),pieces=[];
  let offset=0;
  for(let i=0;i<count;i++){const cells=path.slice(offset,offset+sizes[i]),shape=normalize(cells.map(n=>[n%width,Math.floor(n/width)]));offset+=sizes[i];for(const cell of cells)witness[cell]=ids[i];pieces.push({id:ids[i],shape:turn(shape,Math.floor(rng()*4))});}
  const families=new Set(pieces.map(piece=>variants(piece.shape).map(s=>JSON.stringify(s)).sort()[0]));if(families.size<minShapes)continue;
  if(level===0){const tri=pieces.find(piece=>piece.shape.length===3).shape;if(new Set(tri.map(q=>q[0])).size===1||new Set(tri.map(q=>q[1])).size===1)continue;}
  const p={type:'tile-fit',width,height,pieces:pieces.sort((a,b)=>a.id.localeCompare(b.id)),prompt:'Choose a piece, then tap the floor squares it should cover. Fit all '+count+' pieces with no gaps or overlaps. You may turn pieces, but not flip them over.'};
  if(validate(p,witness))return p;
 }
 throw Error('No validated tier-appropriate tiling was generated.');
}
// Bounded exact-cover search for verification. Gameplay checks shapes directly.
function solve(p,{limit=2,maxNodes=50000}={}){
 if(!validDefinition(p))return{solutions:[],nodes:0,exhausted:false};const area=p.width*p.height,full=2**area-1,placements=Array.from({length:area},()=>[]);
 p.pieces.forEach((piece,k)=>{for(const shape of variants(piece.shape))for(let y=0;y<p.height;y++)for(let x=0;x<p.width;x++){const cells=shape.map(([dx,dy])=>[x+dx,y+dy]);if(cells.some(([a,b])=>a>=p.width||b>=p.height))continue;const indices=cells.map(([a,b])=>b*p.width+a),placement={piece:k,cells:indices,mask:indices.reduce((n,i)=>n+2**i,0)};for(const i of indices)placements[i].push(placement);}});
 const solutions=[],dead=new Set();let nodes=0,exhausted=false;
 function visit(mask,used,cells){if(solutions.length>=limit||exhausted)return;if(++nodes>maxNodes){exhausted=true;return;}if(mask===full){if(validate(p,cells))solutions.push([...cells]);return;}const key=mask+':'+used;if(dead.has(key))return;let options=null;for(let i=0;i<area;i++)if(!(mask&2**i)){const candidates=placements[i].filter(pl=>!(used&2**pl.piece)&&!(mask&pl.mask));if(!candidates.length){dead.add(key);return;}if(!options||candidates.length<options.length)options=candidates;}const found=solutions.length;for(const pl of options){const next=[...cells];for(const i of pl.cells)next[i]=p.pieces[pl.piece].id;visit(mask|pl.mask,used|2**pl.piece,next);if(solutions.length>=limit||exhausted)return;}if(solutions.length===found)dead.add(key);}
 visit(0,0,Array(area).fill(''));return{solutions,nodes,exhausted};
}
function initial(p){return{cells:Array(p.width*p.height).fill(''),tool:p.pieces[0].id,turns:{},undo:[],note:''};}
function restore(p,state){
 const allowed=['',...p.pieces.map(piece=>piece.id)],validCells=cells=>Array.isArray(cells)&&cells.length===p.width*p.height&&cells.every(id=>allowed.includes(id))&&p.pieces.every(piece=>cells.filter(id=>id===piece.id).length<=piece.shape.length);
 if(!state||!validCells(state.cells)||!Array.isArray(state.undo)||state.undo.length>100||!state.undo.every(validCells))return initial(p);
 return{cells:[...state.cells],tool:allowed.includes(state.tool)&&state.tool?state.tool:state.tool==='erase'?'erase':p.pieces[0].id,turns:Object.fromEntries(p.pieces.map(piece=>[piece.id,Number.isInteger(state.turns?.[piece.id])?((state.turns[piece.id]%4)+4)%4:0])),undo:state.undo.map(cells=>[...cells]),note:typeof state.note==='string'?state.note:''};
}
function act(p,raw,action){const s=restore(p,raw);s.note='';if(action.kind==='tool'){if(action.id==='erase'||p.pieces.some(piece=>piece.id===action.id&&s.cells.filter(id=>id===piece.id).length<piece.shape.length))s.tool=action.id;return s;}if(action.kind==='turn'){if(s.tool!=='erase'&&p.pieces.some(piece=>piece.id===s.tool&&s.cells.filter(id=>id===piece.id).length<piece.shape.length))s.turns[s.tool]=((s.turns[s.tool]||0)+1)%4;return s;}if(action.kind==='reset')return initial(p);if(action.kind==='undo'){if(s.undo.length)s.cells=s.undo.pop();return s;}
 if(action.kind!=='paint'||!Number.isInteger(action.index)||action.index<0||action.index>=s.cells.length)return s;
 const at=action.index,old=s.cells[at];let value=s.tool==='erase'?'':s.tool;if(old===value)value='';if(old&&value&&old!==value){s.note='That square belongs to piece '+old+'. Erase it first.';return s;}const piece=p.pieces.find(piece=>piece.id===value);if(piece&&s.cells.filter(id=>id===value).length>=piece.shape.length){s.note='Piece '+value+' already has all '+piece.shape.length+' squares. Erase one before adding another.';return s;}if(old!==value){s.undo.push([...s.cells]);s.undo=s.undo.slice(-100);s.cells[at]=value;}return s;
}
const api={make,validate,solve,initial,restore,act,turn,variants,normalize};if(typeof module!=='undefined')module.exports=api;else root.TilingPuzzles=api;
})(typeof window!=='undefined'?window:globalThis);
