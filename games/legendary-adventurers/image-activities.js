/**
 * AUTHORITATIVE PUZZLE-FAMILY SPECIFICATIONS
 * General product and UI rules: PRODUCT_GUIDANCE.md, UI_DESIGN_SPEC.md.
 * Update these specifications, implementation and tests together.
 *
 * Fragment assembly and rotation
 * Fragment assembly has a source pool independent of destination capacity. Note scraps retain their own art/crop, including decoys. Construction and riddle answers are independent; neither alone awards credit. Rotation, placement, relocation, removal, Undo and Reset use scene-local state.
 * Note assembly uses one `--fragment-unit`: each 120-unit source crop matches a 120-unit destination square. Scale the entire frame proportionally. Placed sources stay visible and disabled in their original slots, and placed SVG frame selection rings use an inset stroke so borders never resize or shift artwork. Crop art, rotations, decoys and validation remain unchanged.
 * Use direct tap-to-rotate true cropped fragments with minimal legible text (no assembly frame or multi-step placement controls when rotation alone is the reading aid).
 * Canonical UI: My Homework Grew Wings! — The Land of Lost Papers. Shared image-ui.js, no artwork-specific interaction forks.
 * Difficulty: Explorer 2×2 / 4 pieces / 0 decoys / no rotation; Adventurer 2×2 / 4 / 0 / quarter turns; Expert 2×2 / 6 / 2 or 2×3 (or 3×2) / 6 / 0 / quarter turns; Legendary 2×3 (or 3×2) / 8 / 2 / quarter turns. Enforced by validateFragmentDifficulty for every authored base, Challenge and variant.
 * Placed sources stay visible, disabled, dimmed and unselected in stable slots; select placed fragments directly on the frame. Placement clears selection; remove or replace restores availability. Undo/reset/reload derive state from current placement. Artwork and answer validation may differ; all complete image and note assemblies accept every whole-image rotation that fits the frame, including transparent overlays.
 * Transparent overlay canonical UI: The Broken Cancellation Stamp. Exactly two sheets at every tier. Explorer: two digits; Adventurer: one digit; Expert: two uppercase letters; Legendary: one uppercase letter. All sheets allow quarter turns. Only one code artwork up to whole-image rotation may be accepted; retain certified glyph artwork and reject unrelated readable alternatives. Compact equal-size source and combined artwork, two columns on phones and tablets. Each source has direct Rotate and Place/Remove controls; placed layers stay adjustable and update the composite immediately. No selection prerequisite. Undo/Reset before Check answer; preserve raw code and earned credit.
 * Image fragments and overlays use the same SVG coordinate scale as their frame.
 * Picture artwork must have distinct, legible connections across every internal seam. Avoid interchangeable pieces, large empty regions and apparent alternate assemblies other than valid whole-picture rotations. Review the rendered artwork and check seam uniqueness when authoring new pictures.
 */
(function(root){'use strict';
const clone=x=>structuredClone(x),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),ids=p=>p.pieces.map(q=>q.id),blank=(w,h)=>Array.from({length:h},()=>Array(w).fill('.'));
function rotate(rows,turn=1){let m=rows.map(row=>[...row]);for(let n=0;n<(turn%4+4)%4;n++)m=m[0].map((_,x)=>m.map(row=>row[x]).reverse());return m.map(row=>row.join(''));}
const tileWidth=p=>p.tileWidth||p.tileSize,tileHeight=p=>p.tileHeight||p.tileSize,turns=p=>p.allowedTurns||[0,1,2,3];
function definition(p){if(p.noteAssembly){if(p.type!=='fragment-assembly'||!p.noteArt?.lines?.length||!p.pieces?.length||new Set(ids(p)).size!==p.pieces.length||!Number.isInteger(p.columns)||!Number.isInteger(p.rows)||!Array.isArray(p.solutionPieces)||p.solutionPieces.length!==p.columns*p.rows||new Set(p.solutionPieces).size!==p.solutionPieces.length||!p.solutionPieces.every(id=>ids(p).includes(id))||p.pieces.some(q=>!Number.isInteger(q.col)||!Number.isInteger(q.row)||!turns(p).includes(p.initialTurns?.[q.id]||0)))throw Error('Invalid note assembly');return true;}if(p.type==='fragment-rotate'){if(!p.pieces?.length||new Set(ids(p)).size!==p.pieces.length||!p.noteArt?.lines?.length||!Array.isArray(p.responseOptions)||!p.responseOptions.length||typeof p.answer!=='string'||!p.answer.trim())throw Error('Invalid rotate fragment puzzle');if(!turns(p).length||new Set(turns(p)).size!==turns(p).length||!turns(p).every(t=>Number.isInteger(t)&&t>=0&&t<4)||p.pieces.some(q=>!q.id||!Number.isInteger(q.col)||!Number.isInteger(q.row)||!turns(p).includes(p.initialTurns?.[q.id]||0)))throw Error('Invalid rotate fragment pieces');return true;}if(!['transparent-overlay','fragment-assembly'].includes(p.type)||!p.pieces?.length||new Set(ids(p)).size!==p.pieces.length||!Array.isArray(p.targetRows)||!p.targetRows.length||!p.targetRows[0].length||p.targetRows.some(row=>row.length!==p.targetRows[0].length)||typeof p.answer!=='string')throw Error('Invalid image puzzle');const w=p.type==='transparent-overlay'?p.targetRows.length:tileWidth(p),h=p.type==='transparent-overlay'?p.targetRows.length:tileHeight(p);if(!Number.isInteger(w)||!Number.isInteger(h)||w<1||h<1||!turns(p).length||new Set(turns(p)).size!==turns(p).length||!turns(p).every(t=>Number.isInteger(t)&&t>=0&&t<4&&(w===h||t%2===0))||p.pieces.some(q=>!q.id||!Array.isArray(q.pixels)||q.pixels.length!==h||q.pixels.some(row=>row.length!==w))||p.pieces.some(q=>!turns(p).includes(p.initialTurns?.[q.id]||0)))throw Error('Invalid image pieces');if(p.type==='transparent-overlay'&&p.targetRows[0].length!==w)throw Error('Overlay frame must be square');if(p.type==='fragment-assembly'&&(!Number.isInteger(p.columns)||!Number.isInteger(p.rows)||p.columns*p.rows>p.pieces.length||p.columns*w!==p.targetRows[0].length||p.rows*h!==p.targetRows.length))throw Error('Invalid fragment frame');return true;}
// Fragment-assembly difficulty is independent of artwork: frame capacity, decoys and quarter turns.
function validateFragmentDifficulty(p,rating){
 if(p.type!=='fragment-assembly')return true;
 const tier=String(rating||'').trim().split(/\s+/)[0],capacity=p.columns*p.rows,count=p.pieces.length;
 const square=p.columns===2&&p.rows===2,rect=(p.columns===2&&p.rows===3)||(p.columns===3&&p.rows===2);
 const rotation=turns(p).slice().sort((a,b)=>a-b);
 const valid=tier==='Explorer'?square&&count===4&&same(rotation,[0]):same(rotation,[0,1,2,3])&&(tier==='Adventurer'?square&&count===4:tier==='Expert'?(square||rect)&&count===6:tier==='Legendary'?rect&&count===8:false);
 if(!valid)throw Error('Invalid fragment-assembly difficulty: '+tier+' ('+p.columns+'×'+p.rows+', '+count+' pieces, '+(count-capacity)+' decoys)');
 return true;
}
// Conservative visual certificate: crop whitespace, compare every legal stack to the
// intended glyphs and to a bank of recognizable block characters in either case style.
// Any alternative readable code is rejected even if the game would mark it incorrect.
const overlayGlyphs=[
 ['0',['###','#.#','#.#','#.#','###']],['1',['.#.','##.','.#.','.#.','###']],['1',['#','#','#','#','#']],['2',['###','..#','###','#..','###']],['3',['###','..#','###','..#','###']],['4',['#.#','#.#','###','..#','..#']],['5',['###','#..','###','..#','###']],['6',['###','#..','###','#.#','###']],['7',['###','..#','..#','..#','..#']],['8',['###','#.#','###','#.#','###']],['9',['###','#.#','###','..#','###']],
 ['0',['.###.','#...#','#...#','#...#','#...#','#...#','.###.']],['2',['.###.','....#','....#','.###.','#....','#....','.###.']],
 ...Object.entries({A:['.###.','#...#','#...#','#####','#...#','#...#','#...#'],B:['####.','#...#','#...#','####.','#...#','#...#','####.'],C:['.####','#....','#....','#....','#....','#....','.####'],D:['####.','#...#','#...#','#...#','#...#','#...#','####.'],E:['#####','#....','#....','####.','#....','#....','#####'],F:['#####','#....','#....','####.','#....','#....','#....'],G:['.###.','#....','#....','#.###','#...#','#...#','.###.'],H:['#...#','#...#','#...#','#####','#...#','#...#','#...#'],I:['#####','..#..','..#..','..#..','..#..','..#..','#####'],J:['..###','...#.','...#.','...#.','...#.','#..#.','.##..'],K:['#...#','#..#.','#.#..','##...','#.#..','#..#.','#...#'],L:['#....','#....','#....','#....','#....','#....','#####'],M:['#...#','##.##','#.#.#','#...#','#...#','#...#','#...#'],N:['#...#','##..#','##..#','#.#.#','#..##','#..##','#...#'],O:['.###.','#...#','#...#','#...#','#...#','#...#','.###.'],P:['####.','#...#','#...#','####.','#....','#....','#....'],Q:['.###.','#...#','#...#','#...#','#.#.#','#..#.','.##.#'],R:['####.','#...#','#...#','####.','#.#..','#..#.','#...#'],S:['.####','#....','#....','.###.','....#','....#','####.'],T:['#####','..#..','..#..','..#..','..#..','..#..','..#..'],U:['#...#','#...#','#...#','#...#','#...#','#...#','.###.'],V:['#...#','#...#','#...#','#...#','#...#','.#.#.','..#..'],W:['#...#','#...#','#...#','#...#','#.#.#','##.##','#...#'],X:['#...#','#...#','.#.#.','..#..','.#.#.','#...#','#...#'],Y:['#...#','#...#','.#.#.','..#..','..#..','..#..','..#..'],Z:['#####','....#','...#.','..#..','.#...','#....','#####']})
];
function overlaySymbols(rows){
 const ink=rows.map(r=>[...r].map(c=>c==='.'?'.':'#').join('')),w=ink[0].length,out=[];
 for(let x=0;x<w;){if(!ink.some(r=>r[x]==='#')){x++;continue;}let end=x+1;while(end<w&&ink.some(r=>r[end]==='#'))end++;
 const block=ink.map(r=>r.slice(x,end));while(block.length&&!block[0].includes('#'))block.shift();while(block.length&&!block.at(-1).includes('#'))block.pop();out.push(block.join('/'));x=end;
 }return out;
}
function validateOverlayArtwork(p){
 const intended=overlaySymbols(p.targetRows),bank=new Map();
 const add=(key,c)=>{if(!bank.has(key))bank.set(key,new Set());bank.get(key).add(c);};
 for(const [c,rows] of overlayGlyphs){const glyph=overlaySymbols(rows);if(glyph.length===1)add(glyph[0],c);}
 if(intended.length!==p.answer.length)throw Error('Overlay code artwork must contain one separated glyph per character');
 intended.forEach((g,i)=>{if(!bank.get(g)?.has(p.answer[i]))throw Error('Overlay artwork must use a certified glyph: '+p.answer[i]);});
 const allowed=p.answerMode==='numeric'?/^[0-9]$/:/^[A-Z]$/;
 const known=g=>[...(bank.get(g)||[])].some(c=>allowed.test(c));
 let exact=0;
 for(const a of turns(p))for(const b of turns(p))for(let mask=1;mask<=3;mask++){
  const s=initial(p);s.turns={[p.pieces[0].id]:a,[p.pieces[1].id]:b};s.placed=ids(p).filter((_,i)=>mask&(1<<i));
  const picture=composite(p,s),glyphs=overlaySymbols(picture),correct=rotationMatch(picture,p.targetRows);
  if(correct){exact++;if(mask!==3)throw Error('Overlay solution must require both sheets');continue;}
  if(glyphs.length===p.answer.length&&glyphs.every(known))throw Error('Ambiguous readable overlay orientation: '+p.answer);
 }
 if(!exact)throw Error('Overlay artwork must have a complete solution');
 return true;
}
function validateOverlayDifficulty(p,rating){
 if(p.type!=='transparent-overlay')return true;
 const tier=String(rating||'').trim().split(/\s+/)[0],pattern={Explorer:/^[0-9]{2}$/,Adventurer:/^[0-9]$/,Expert:/^[A-Z]{2}$/,Legendary:/^[A-Z]$/}[tier];
 if(!pattern||p.pieces.length!==2||!pattern.test(p.answer)||p.answerMode!==(tier==='Explorer'||tier==='Adventurer'?'numeric':'text')||!same(turns(p).slice().sort((a,b)=>a-b),[0,1,2,3]))throw Error('Invalid transparent-overlay difficulty: '+tier);
 return validateOverlayArtwork(p);
}
function initial(p){return{version:1,turns:Object.fromEntries(ids(p).map(id=>[id,p.initialTurns?.[id]||0])),placed:[],cells:p.type==='fragment-assembly'?Array(p.columns*p.rows).fill(''):[],tool:'',text:'',history:[]};}
function validSnapshot(p,s){const known=ids(p);return !!s&&s.version===1&&s.turns&&known.every(id=>Number.isInteger(s.turns[id])&&turns(p).includes(s.turns[id]))&&Array.isArray(s.placed)&&new Set(s.placed).size===s.placed.length&&s.placed.every(id=>known.includes(id))&&Array.isArray(s.cells)&&s.cells.length===(p.type==='fragment-assembly'?p.columns*p.rows:0)&&s.cells.every(id=>id===''||known.includes(id))&&new Set(s.cells.filter(Boolean)).size===s.cells.filter(Boolean).length&&typeof s.text==='string'&&s.text.length<=32&&(s.tool===''||known.includes(s.tool));}
function validState(p,s){return validSnapshot(p,s)&&Array.isArray(s.history)&&s.history.length<=100&&s.history.every(h=>validSnapshot(p,h));}
const snapshot=s=>{const {history,...rest}=s;return clone(rest);};
function reduce(p,s,a){if(!validState(p,s))return initial(p);if(a.kind==='reset')return initial(p);const next=clone(s);if(a.kind==='undo'){if(next.history.length){const past=next.history.pop();return{...past,history:next.history};}return next;}if(a.kind==='toggle-overlay'){if(p.type!=='transparent-overlay'||!ids(p).includes(a.id))return next;next.placed=next.placed.includes(a.id)?next.placed.filter(id=>id!==a.id):[...next.placed,a.id];next.history=[...s.history,snapshot(s)].slice(-100);return next;}if(a.kind==='rotate-piece'){if(!ids(p).includes(a.id))return next;next.turns[a.id]=turns(p)[(turns(p).indexOf(s.turns[a.id])+1)%turns(p).length];if(!same(snapshot(s),snapshot(next)))next.history=[...s.history,snapshot(s)].slice(-100);return next;}if(a.kind==='select'){if(ids(p).includes(a.id))next.tool=a.id;return next;}const id=s.tool;if(a.kind==='answer'){if(typeof a.value!=='string'||a.value.length>32)return next;next.text=a.value;}else if(!ids(p).includes(id))return next;else if(a.kind==='rotate')next.turns[id]=turns(p)[(turns(p).indexOf(s.turns[id])+1)%turns(p).length];else if(a.kind==='remove'){next.placed=s.placed.filter(x=>x!==id);next.cells=s.cells.map(x=>x===id?'':x);}else if(a.kind==='place'&&p.type==='transparent-overlay'){if(!next.placed.includes(id))next.placed.push(id);}else if(a.kind==='place'&&Number.isInteger(a.index)&&a.index>=0&&a.index<s.cells.length){next.cells=s.cells.map((x,i)=>i===a.index?id:x===id?'':x);// All fragment assemblies clear selection after placing; reselect a used piece on the frame.
if(p.type==='fragment-assembly')next.tool='';}else return next;if(!same(snapshot(s),snapshot(next)))next.history=[...s.history,snapshot(s)].slice(-100);return next;}
function composite(p,s){const out=blank(p.targetRows[0].length,p.targetRows.length);if(p.type==='transparent-overlay'){for(const id of s.placed){const rows=rotate(p.pieces.find(q=>q.id===id).pixels,s.turns[id]);rows.forEach((row,y)=>[...row].forEach((ink,x)=>{if(ink!=='.')out[y][x]=ink;}));}}else s.cells.forEach((id,index)=>{if(!id)return;const rows=rotate(p.pieces.find(q=>q.id===id).pixels,s.turns[id]),x0=index%p.columns*tileWidth(p),y0=Math.floor(index/p.columns)*tileHeight(p);rows.forEach((row,y)=>[...row].forEach((ink,x)=>out[y0+y][x0+x]=ink));});return out.map(row=>row.join(''));}
function rotationMatch(picture,target){return [0,1,2,3].some(t=>same(picture,rotate(target,t)));}
function noteRotationMatch(p,s){return [0,1,2,3].some(t=>{let grid=Array.from({length:p.rows},(_,y)=>p.solutionPieces.slice(y*p.columns,(y+1)*p.columns));for(let i=0;i<t;i++)grid=grid[0].map((_,x)=>grid.map(row=>row[x]).reverse());return grid.length===p.rows&&grid[0].length===p.columns&&same(s.cells,grid.flat())&&s.cells.every(id=>s.turns[id]===t);});}
function validate(p,s){if(!validState(p,s))return false;if(p.noteAssembly)return noteRotationMatch(p,s)&&s.text.trim().toLowerCase()===p.answer.toLowerCase();if(p.type==='fragment-rotate')return s.text.trim().toLowerCase()===p.answer.toLowerCase();return (p.type==='transparent-overlay'?s.placed.length===p.pieces.length:s.cells.every(Boolean))&&rotationMatch(composite(p,s),p.targetRows)&&s.text.trim().toLowerCase()===p.answer.toLowerCase();}
const api={tileWidth,tileHeight,turns,rotate,definition,validateFragmentDifficulty,validateOverlayDifficulty,validateOverlayArtwork,initial,validState,reduce,composite,validate};if(typeof module!=='undefined')module.exports=api;else root.ImageActivities=api;
})(typeof window!=='undefined'?window:globalThis);
