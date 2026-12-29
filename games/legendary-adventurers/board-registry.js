/**
 * AUTHORITATIVE PUZZLE-FAMILY SPECIFICATIONS
 * General product and UI rules: PRODUCT_GUIDANCE.md, UI_DESIGN_SPEC.md.
 * Update these specifications, implementation and tests together.
 *
 * Crystal pack selection: fixed-count pack puzzles show only selected / required pack count; the prompt states the target. Never display the running sum. Preserve physical crystal counts and authored pack order.
 *
 * Graph coloring (`graph_coloring`): use colored palette pills with the same fills as painted nodes; retain symbols in the palette, keep node identifiers and remove redundant visible color text from painted nodes. Selection uses an outline without changing the fill. Preserve accessible names, graph geometry, objective, Undo, Reset and earned credit.
 *
 * Mirror reflection
 * Mirror reflection difficulty (authoritative `board-registry.js`): Explorer 3-arrow multiple choice (3 options); Adventurer 4-arrow multiple choice (4 options); Expert 3×3 grid with a complete original; Legendary two incomplete 3×3 grids, 3–5 missing cells each, every reflected pair has at least one fixed clue, matching fixed clues, unique solution, fixed cells immutable. Preserve all earned stars, scene IDs and adventure versions when changing formats.
 * Arrow-row reflection choices use The Ghost Who Crashed the Party — Oliver’s Mirror Mail as the canonical template (`choice-ui.js`, `styles/activities.css`). Keep the reference row and vertical mirror, and render each labeled answer on its own full-width row at every viewport size. Preserve arrow order, readable symbols, accessible labels and existing answer checking. Never apply the generic two-column illustrated-choice layout to arrow sequences.
 * Mirror rows: Oliver’s Mirror Mail (`board-ui.js`) is canonical. Label and arrows left-aligned, one option per row. Grid reflection: The Reflected Signal is canonical; Expert has one editable 3×3 image; Legendary has two editable 3×3 cards, fixed clues shaded and missing cells dashed with question marks distinct from empty dots. Share one palette and explicit Check, Undo and Reset.
 * Arrow-reflection options keep their letter and first arrow together at the left edge, with a fixed label column and 12px gap. Extra width remains empty on the right.
 *
 * Analog clock setting (clock)
 * Canonical UI: The Town Where Time Went Crazy — Set the Clock (clock-portal, board-ui.js).
 * Explorer: normal clock, read the time; Adventurer: normal clock, calculate before/after a duration; Expert: fully mirrored clock, read actual time; Legendary: fully mirrored clock, calculate before/after a duration.
 * Starting time and signed duration use 5-minute increments. Read-only tiers use zero duration; arithmetic tiers use nonzero signed duration under 12 hours. Wrap modulo 12 hours. The whole face, numerals and hands reflect together. Enter H:MM directly; accept leading hour zero, no AM/PM requirement. Never reveal the time in labels or automatically advance hands to the answer.
 * Only before/after questions (Adventurer and Legendary, nonzero duration) show a Test the clock (±1 hr) section directly below the analog clock, with −30 min, +30 min and always-available Reset in that order. Limit testing to one hour either side of the original time in 30-minute steps; disable movement beyond each limit. Reset restores only the clock, Clear clears only the answer, and Undo reverses the last action. Animate both hands along their shared geometry for 500 ms, including Reset and Undo; use immediate motion when reduced motion is requested. Read-only Explorer/Expert clocks are static and retain Reset puzzle. No digital time or elapsed total. The typed answer is always checked against the immutable starting time plus signed duration, independent of exploration. Save and restore the optional display offset without affecting earned credit.
 * Face, numerals, hands and visible hub share one SVG coordinate system. Use a single center for both absolute path origins and the hub. Hour hand shorter/thicker, minute hand longer/thinner. Hour angle advances continuously with minutes; both hands wrap at 12. No independent CSS transforms or line endpoint positioning.
 * Preserve Undo, explicit Check and all earned credit. Test rendered geometry, not just authored attributes, in both browser engines and multiple viewport sizes.
 *
 * Cycle prediction
 * Cycle prediction (`cycle_prediction`) difficulty follows `board-registry.js`: Explorer 3 positions and 5–9 moves, Adventurer 5 and 10–19, Expert 5 and 25–39, Legendary 7 and 35–59. The count is the stated initial move count; no separate complete-cycle requirement. Explorer and Adventurer predict directly, Expert uses one signed offset, Legendary combines forward and backward offsets. Repeated station labels are allowed; show the smallest complete repeating sequence and start at move zero. Preserve a single correct station and shared UI.
 * Cycle prediction uses Beta and the Delivery Disaster — Catch That Robot! as the canonical shared `board-ui.js` template: one complete directed loop, Start label, identical appearance for repeated station labels, one choice per distinct station, with the station identifier alone on each answer button at every difficulty (station names remain on the reference diagram), standard selection and explicit Check. No calculated remainder, automatic counting or answer leakage. Difficulty specified above.
 *
 * Fold/unfold
 * Fold/unfold uses a single fold at Explorer/Adventurer and two perpendicular folds at Expert/Legendary. The folded sheet is always 2×2; validate exact reflected hole sets.
 * Fold/unfold uses Oops! Too Much Snow! — Snowflakes for Breakfast as its canonical shared `board-ui.js` template: folded 2×2 sheet above the full sheet, equal square scale, visible fold guides, tap-to-toggle holes, Undo/Reset and explicit Check. The difficulty contract lives in `board-registry.js`.
 *
 * Domino chain (domino_chain)
 * Canonical UI: The Town Where Time Went Crazy — The Broken Clock Chain (board-ui.js).
 * Explorer 4 pieces, Adventurer 5, Expert 6, Legendary 8. Only Legendary allows rotation; derive this from the owning adventure rating, not a puzzle override. The longest legal chain must leave at least one piece unused. No fixed solution length or uniqueness requirement; accept all equally long legal routes.
 * Display start and goal, the placed chain, and a stable palette with used pieces disabled. Tap a matching piece to connect immediately in fixed-orientation tiers; hide both Turn selected link and Connect link. Legendary selects, optionally turns, then explicitly connects. Match adjoining numbers, never reuse a piece, and keep the goal fixed. Undo/Reset and explicit Check remain available. Preserve existing earned credit and stable IDs.
 *
 * 3D block puzzles (top_view / voxel_reconstruction)
 * Explorer photographs from above; Adventurer photographs from front, left or right.
 * Canonical photo UI: Coral's Sky Camera, green cubes, numeric floor plan, tap photo squares.
 * Photo puzzles reuse the repair model renderer, original 360×320 SVG viewport, label styles and Turn left/right controls; single model max 400px, without repair markers. The numeric plan and required photo stay fixed when the model rotates. Photo grids remain compact (140px each; 44px cells, 4px gaps). Expert and Legendary retain the pre-212 responsive layout: full-width stacked models on narrow puzzle containers, two equal columns above 584px.
 * All tiers use a 3 × 3 footprint and at most four cubes per stack.
 * Every 3D model shows only the original Front and Right edge labels when visible; labels move or disappear as the model turns. Never label Back, Left or flat 2D photos.
 * Expert repairs exactly one purple ★ stack against a rotatable 3D reference and counts all cubes; canonical UI: pre-183 Coral Cubes.
 * Legendary repairs exactly two purple A/B stacks against one fixed front, left or right photo; the editable 3D model can turn left/right while the reference photo stays fixed; count all cubes. Each damaged stack must uniquely determine a different silhouette column, above every intact stack on that sightline. Canonical UI: original two-point bridge repair.
 * Legendary dual-view reconstruction: four empty lettered stacks, fixed Front and Right silhouettes, no count question. Prove exactly one reconstruction from both views. Use the same model edits and board controls.
 * Use the shared board renderer, Undo/Reset/Check and stable chapter IDs. Preserve earned credit.
 *
 * Latin square (latin_grid)
 * Canonical UI: The Window That Went Bananas — The Dancing Flowerpots (board-ui.js).
 * Explorer: 3×3, 3 empty; Adventurer: 3×3, 5 empty; Expert: 4×4, 7 empty; Legendary: 4×4, 10 empty.
 * Exactly n distinct symbols, each once per row and column, immutable givens, one unique solution.
 * Require a complete deduction path using naked or hidden singles; no guessing.
 * Shared equal-width symbol palette above a square board; fixed clues use Magic Triangle read-only colors (background #e2eee8, border #86a99b, normal ink and full opacity), row/column labels derive from n.
 * Tap a symbol then a pane; tap same symbol again to erase, Undo/Reset and explicit Check. Preserve earned credit and IDs.
 *
 * Partition
 * Partition shares The Gardening Machine's illustrated grid-piece editor (`VarietyUI.renderFitGrid`), with matching shape cards, counters, Rotate/Erase, visible markers, Undo/Reset and explicit Check. Rotation and reflection are allowed in validation; every section must contain one marker. A full card stays white and dimmed, disabled by square count alone. Erasing, Undo and Reset restore capacity. See the tier contract below; do not change geometry or marker rules.
 */
(function(root){
'use strict';
const E=typeof module!=='undefined'?require('./board-engine.js'):root.BoardEngine;
const TIERS=new Set(['Explorer','Adventurer','Expert','Legendary']);
const UNIQUE_MECHANICS=new Set(['reflection','arrow_reflection','ordering','reverse_swaps','constraint_assignment','latin_grid','set_deduction','coordinate_decode','fold_unfold','cycle_prediction']);
function bounded(p,tier){
 const d=p.data,m=p.mechanic;
 if(!d||JSON.stringify(d).length>12000)return false;
 const grid=d.grid||d.board||d.heights||d.footprint;
 if(m==='domino_chain'){
  const count=({Explorer:4,Adventurer:5,Expert:6,Legendary:8})[tier];
  if(!Array.isArray(d.stones)||d.stones.length!==count||!Number.isSafeInteger(d.start)||!Number.isSafeInteger(d.end)||d.start===d.end||!d.stones.every(s=>Array.isArray(s)&&s.length===2&&s.every(Number.isSafeInteger)))return false;
 }
 if(m==='clock'){
  const parts=typeof d.start==='string'&&d.start.match(/^(0?[1-9]|1[0-2]):([0-5][0-9])$/);
  if(!parts||Number(parts[2])%5||!Number.isInteger(d.minutes)||d.minutes%5||Math.abs(d.minutes)>=720||typeof d.mirrored!=='boolean')return false;
  if(tier&&(d.mirrored!==['Expert','Legendary'].includes(tier)||(d.minutes!==0)!==['Adventurer','Legendary'].includes(tier)))return false;
 }
 if(m==='subset_sum'){
  if(!Array.isArray(d.values)||!d.values.every(v=>Number.isInteger(v)&&v>0)||!Number.isInteger(d.target)||d.target<=0)return false;
  if(d.packs&&(!Array.isArray(d.packs)||d.packs.length!==d.values.length||!d.packs.every((pair,i)=>Array.isArray(pair)&&pair.length===2&&pair.every(v=>Number.isInteger(v)&&v>=1&&v<=6)&&pair[0]*pair[1]===d.values[i])))return false;
  if(d.count!==undefined&&(!Number.isInteger(d.count)||d.count<1||d.count>d.values.length))return false;
  if(tier==='Explorer'&&(d.packs||d.values.length!==4||d.count!==2))return false;
  if(tier==='Adventurer'&&(d.packs||d.values.length!==6||d.count!==3))return false;
  if(tier==='Expert'&&(!d.packs||d.values.length!==6||d.count!==undefined))return false;
  if(tier==='Legendary'&&(!d.packs||d.values.length!==6||!Number.isInteger(d.count)))return false;
 }
 // Mirror contract: Explorer 3 arrows; Adventurer 4 arrows; Expert complete 3×3 original;
 // Legendary two incomplete 3×3 cards, each missing 3–5 cells, every pair has a clue.
 if(m==='arrow_reflection'){
  const n=({Explorer:3,Adventurer:4})[tier],valid=a=>Array.isArray(a)&&a.length===n&&a.every(x=>'←→↑↓↖↗↘↙'.includes(x)&&typeof x==='string'&&x.length===1);
  if(!n||!valid(d.row)||!Array.isArray(d.options)||d.options.length!==(n===3?3:4)||!d.options.every(valid)||new Set(d.options.map(a=>a.join(''))).size!==d.options.length)return false;
  if(d.options.filter(a=>a.join('')===E.mirrorArrows(d.row).join('')).length!==1)return false;
 }
 if(m==='reflection'){
  const valid=(g,partial)=>Array.isArray(g)&&g.length===3&&g.every(r=>typeof r==='string'&&r.length===3&&(partial?/^[ABCD.?]+$/:/^[ABCD.]+$/).test(r));
  if(!['Expert','Legendary'].includes(tier)||!valid(d.grid,tier==='Legendary'))return false;
  if(tier==='Expert'){if(d.mirrored!==undefined||d.grid.join('')==='.........')return false;}
  else{
   if(!valid(d.mirrored,true))return false;
   const a=d.grid.join(''),b=E.mirrorCells(d.mirrored.join('').split(''));
   const missing=s=>[...s].filter(x=>x==='?').length;
   if([missing(a),missing(b)].some(n=>n<3||n>5)||[...a].some((x,i)=>x==='?'?b[i]==='?':b[i]!=='?'&&b[i]!==x))return false;
  }
 }
 // Cycle prediction difficulty uses the fundamental period and stated initial move count, not completed loops.
 // UI template: Beta and the Delivery Disaster / Catch That Robot! (board-ui.js).
 if(m==='cycle_prediction'){
  const [length,min,max]=({Explorer:[3,5,9],Adventurer:[5,10,19],Expert:[5,25,39],Legendary:[7,35,59]})[tier]||[];
  if(!Array.isArray(d.cycle)||d.cycle.length!==length||d.cycle[0]!=='A'||!d.cycle.every(s=>typeof s==='string'&&s.trim())||new Set(d.cycle).size<2||!Number.isInteger(d.moves)||d.moves<min||d.moves>max)return false;
  for(let period=1;period<length;period++)if(length%period===0&&d.cycle.every((s,i)=>s===d.cycle[i%period]))return false;
  if(d.stationNames&&[...new Set(d.cycle)].some(s=>typeof d.stationNames[s]!=='string'||!d.stationNames[s].trim()))return false;
  const validOffset=n=>Number.isSafeInteger(n)&&n!==0&&Math.abs(n)<=max;
  if(tier==='Explorer'||tier==='Adventurer'){if(d.offset!==undefined||d.offsets!==undefined)return false;}
  if(tier==='Expert'){if(!validOffset(d.offset)||d.offsets!==undefined||d.moves+d.offset<0)return false;}
  if(tier==='Legendary'){
   if(d.offset!==undefined||!Array.isArray(d.offsets)||d.offsets.length<2||!d.offsets.every(validOffset)||!d.offsets.some(n=>n>0)||!d.offsets.some(n=>n<0))return false;
   let position=d.moves;for(const offset of d.offsets){position+=offset;if(position<0)return false;}
  }
 }
 if(m==='top_view'){
  if(!['Explorer','Adventurer'].includes(tier)||!Array.isArray(d.heights)||d.heights.length!==3||!d.heights.every(row=>Array.isArray(row)&&row.length===3&&row.every(n=>Number.isInteger(n)&&n>=0&&n<=4))||!d.heights.flat().some(Boolean))return false;
  if(tier==='Explorer'?(d.direction||'top')!=='top':!['front','left','right'].includes(d.direction))return false;
 }
 if(m==='voxel_reconstruction'){
  if(d.footprint||!['Expert','Legendary'].includes(tier)||!Array.isArray(d.heights)||d.heights.length!==3||!d.heights.every(r=>Array.isArray(r)&&r.length===3&&r.every(n=>Number.isInteger(n)&&n>=0&&n<=4))||d.maxHeight!==4||d.countMode==='added')return false;
  const cols=E.damagedList(d),legendary=tier==='Legendary';
  if(d.directions){
   if(!legendary||d.direction||JSON.stringify(d.directions)!=='["front","right"]'||cols.length!==4||new Set(cols.map(c=>c.pos.join())).size!==4||cols.some(c=>!Array.isArray(c.pos)||c.pos.length!==2||!c.pos.every(n=>Number.isInteger(n)&&n>=0&&n<3)||c.remaining!==0||!d.heights[c.pos[1]][c.pos[0]]))return false;
   const target=d.directions.map(direction=>JSON.stringify(E.blockPhoto({...d,direction}))),h=d.heights.map(row=>[...row]);let matches=0;
   function visit(i){if(i===cols.length){if(d.directions.every((direction,j)=>JSON.stringify(E.blockPhoto({...d,heights:h,direction}))===target[j]))matches++;return;}const [x,y]=cols[i].pos;for(let n=0;n<=d.maxHeight;n++){h[y][x]=n;visit(i+1);}}
   visit(0);return matches===1;
  }
  if(cols.length!==(legendary?2:1)||legendary!==Array.isArray(d.damagedColumns)||cols.some(c=>!Array.isArray(c.pos)||c.pos.length!==2||!c.pos.every(n=>Number.isInteger(n)&&n>=0&&n<3)||!Number.isInteger(c.remaining)||c.remaining<0||c.remaining>=d.heights[c.pos[1]][c.pos[0]]))return false;
  if(legendary){
   if(!['front','left','right'].includes(d.direction))return false;
   const axis=d.direction==='front'?0:1;
   if(cols[0].pos[axis]===cols[1].pos[axis])return false;
   for(const c of cols){const [x,y]=c.pos,peak=d.heights[y][x];for(let k=0;k<3;k++)if(k!==(axis===0?y:x)&&(axis===0?d.heights[k][x]:d.heights[y][k])>=peak)return false;}
  }else if(d.direction)return false;
 }
 if(m==='latin_grid'){
  const [n,empty]=({Explorer:[3,3],Adventurer:[3,5],Expert:[4,7],Legendary:[4,10]})[tier]||[];
  if(!Array.isArray(d.symbols)||d.symbols.length!==n||new Set(d.symbols).size!==n||!d.symbols.every(s=>typeof s==='string'&&['sun','moon','leaf','star'].includes(s))||!Array.isArray(d.grid)||d.grid.length!==n||!d.grid.every(r=>Array.isArray(r)&&r.length===n&&r.every(v=>v===null||d.symbols.includes(v)))||d.grid.flat().filter(v=>v===null).length!==empty)return false;
  if(!E.latinDeduction(p))return false;
 }
 if(m==='coordinate_decode'&&(!E.decodeTaps(p)||!E.decodeTaps(p).length))return false;
 if(grid&&(!Array.isArray(grid)||grid.length>6||grid.length<1||grid.some(r=>!r||r.length>6||r.length<1)))return false;
 // Universal partition difficulty: Explorer 3×2 / 2×3; Adventurer 4×3 / 4×3;
 // Expert 4×4 / 4×4; Legendary 5×4 / 5×4 (sections × squares).
 // Every section is congruent, may rotate/flip, and must contain exactly one marker.
 // UI template: The Window That Went Bananas / The Great Garden Mix-Up (board-ui.js).
 if(m==='partition'){
  const [w,h,count,size]=({Explorer:[3,2,2,3],Adventurer:[4,3,4,3],Expert:[4,4,4,4],Legendary:[5,4,5,4]})[tier]||[];
  if(d.width!==w||d.height!==h||!Array.isArray(d.shape)||d.shape.length!==size||!Array.isArray(d.lanterns)||d.lanterns.length!==count)return false;
  const coords=(a,x,y)=>Array.isArray(a)&&a.length===2&&a.every(Number.isInteger)&&a[0]>=0&&a[0]<x&&a[1]>=0&&a[1]<y;
  if(!d.lanterns.every(a=>coords(a,w,h))||new Set(d.lanterns.map(a=>a.join(','))).size!==count||!d.shape.every(a=>coords(a,size,size))||new Set(d.shape.map(a=>a.join(','))).size!==size)return false;
  const connected=new Set([d.shape[0].join(',')]);for(let i=0;i<size;i++)for(const [x,y] of d.shape)if([[x-1,y],[x+1,y],[x,y-1],[x,y+1]].some(a=>connected.has(a.join(','))))connected.add([x,y].join(','));
  if(connected.size!==size)return false;
 }
 if(m==='tile_placement'){
  const w=d.board[0].length,h=d.board.length,pieces=Object.values(d.pieces);
  if(w>4||h>4||w<1||h<1||pieces.length>4||pieces.some(c=>c.length<1||c.length>4)||pieces.reduce((n,c)=>n+c.length,0)!==w*h)return false;
 }
 if(m==='resource_exchange'&&(!d.rules||d.rules.length!==2||d.rules[0][1]!=='emerald'||d.rules[0][3]!=='silver'||d.rules[1][1]!=='silver'||d.rules[1][3]!=='key'||Object.values(d.inventory).some(n=>!Number.isInteger(n)||n<0||n>30)||d.rules.some(r=>!Number.isInteger(r[0])||r[0]<1||r[0]>10||!Number.isInteger(r[2])||r[2]<1||r[2]>10)))return false;
 if(m==='resource_optimization'&&(!Number.isInteger(d.sparks)||d.sparks<1||d.sparks>24||d.trades.length>3||d.trades.some(r=>r.some(n=>!Number.isInteger(n)||n<1||n>10))||d.moonsPerEgg<1))return false;
 // Fold/unfold: folded sheet always 2×2. Explorer/Adventurer fold once, right onto left.
 // Expert/Legendary fold twice, right onto left then bottom onto top.
 // Unfolded width × height / punches: Explorer 4×2 / 1; Adventurer 4×2 / 2;
 // Expert 4×4 / 1; Legendary 4×4 / 2. Each punch reflects through 2 or 4 layers respectively.
 // Equal square cell scale, only actual crease guides, exact hole set in any order.
 // UI template: Oops! Too Much Snow! / Snowflakes for Breakfast (board-ui.js).
 if(m==='fold_unfold'){
  const [height,count]=({Explorer:[2,1],Adventurer:[2,2],Expert:[4,1],Legendary:[4,2]})[tier]||[];
  if(d.width!==4||d.height!==height||!Array.isArray(d.holes)||d.holes.length!==count||!d.holes.every(c=>Array.isArray(c)&&c.length===2&&c.every(n=>Number.isInteger(n)&&n>=0&&n<2))||new Set(d.holes.map(c=>c.join(','))).size!==count)return false;
 }
 if(m==='ordering'&&d.characters.length!==4||m==='reverse_swaps'&&d.final.length!==4||m==='constraint_assignment'&&(d.creatures.length!==4||d.gates.length!==4)||m==='graph_coloring'&&(d.nodes.length>6||d.colors.length>4)||m==='subset_sum'&&d.values.length>12)return false;
 return true;
}
function create(records,owners=new Map()){
 const rating=id=>owners instanceof Map?owners.get(id):owners;

 const seen=new Set();
 return records.map(raw=>{
  if(!raw||typeof raw.id!=='string'||!raw.id)throw Error('Missing puzzle ID.');
  if(seen.has(raw.id))throw Error('Duplicate puzzle ID: '+raw.id);
  seen.add(raw.id);
  const p=structuredClone(raw),tier=rating(raw.id);
  delete p.tier;
  try{
   if(!p.title||(tier!==undefined&&!TIERS.has(tier))||!p.icon||!p.mechanic||!p.instruction)throw Error('Missing required puzzle metadata.');
   if(!(tier===undefined?[...TIERS].some(t=>bounded(p,t)):bounded(p,tier)))throw Error('Instance exceeds validated bounds or has an invalid schema.');
   // Solvers use the derived tier, including directional domino matching.
   if(tier!==undefined)Object.defineProperty(p,'tier',{value:tier,enumerable:true,writable:false});
   const proof=E.solve(p);
   if(p.mechanic==='domino_chain'&&(proof.optimum<1||proof.optimum>=p.data.stones.length))throw Error('Domino optimum must leave at least one unused piece.');
   if(!proof.examples.length||!proof.examples.every(s=>E.validate(p,s)))throw Error('No validated solution.');
   if(UNIQUE_MECHANICS.has(p.mechanic)&&proof.examples.length!==1)throw Error('Deduction instance is ambiguous.');
   p.enabled=true;
   p.validation={status:'validated',solutions:proof.examples.length,optimum:proof.optimum};
  }catch(error){
   p.enabled=false;
   p.validation={status:'disabled',reason:error.message};
  }
  return p;
 });
}
function ownership(campaigns){
 const result=new Map();
 for(const a of campaigns){const tier=String(a.rating||'').split(' ')[0];if(!TIERS.has(tier))throw Error('Invalid adventure difficulty: '+a.id);
  for(const s of a.scenes)for(const p of [s.puzzle,s.challenge,...(s.generator?.variants||[])])if(p?.type==='reasoning'){
   const old=result.get(p.roomID);if(old&&old!==tier)throw Error('Room used at conflicting adventure difficulties: '+p.roomID);
   result.set(p.roomID,tier);
  }
 }
 return result;
}
const api={create,ownership};
if(typeof module!=='undefined')module.exports=api;
root.BoardRegistry=api;
})(typeof window!=='undefined'?window:globalThis);
