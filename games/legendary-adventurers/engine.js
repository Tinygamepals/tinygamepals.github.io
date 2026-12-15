/**
 * AUTHORITATIVE PUZZLE-FAMILY SPECIFICATIONS
 * General product and UI rules: PRODUCT_GUIDANCE.md, UI_DESIGN_SPEC.md.
 * Update these specifications, implementation and tests together.
 *
 * Rotation connectivity
 * Rotation/connectivity uses complete networks: Explorer 3×3 with 5 active tiles, one input/output, no branches; Adventurer 3×3 with 7 active tiles, one input/two outputs, branching; Expert 4×4 with 12 active tiles, two independent input/output pairs; Legendary 4×4 with all 16 tiles active, two independent input/output pairs. Empty cells share the exact active tile surface and border but have no pipe or interaction. All active tiles covered, no leaks or mixing; accept every valid arrangement unless the minimum-repair objective is enabled. The authoritative validator is `validateRotationDifficulty` in engine.js; each authored base and variant must include a valid answer certificate and start unsolved.
 * Rotation connectivity uses The Day It Rained Maple Syrup — The Pancake Weather Machine as the canonical `renderNetworkPipes` template in `mechanical-ui.js`: same square tap-to-rotate tiles, emoji endpoints aligned to rows, concise legend, Undo/Reset, explicit Check, distinct network colors only after success. Use data-driven dimensions and labels for every tier and theme; no adventure-specific renderer. Adjacent two-port tiles use a smooth curved elbow joining the exact edge midpoints with matching tangents; straight, T and cross tiles retain their connections and stroke weight. Rotation changes the logical ports and corresponding artwork together. Maintain stable board scale and accessible controls.
 * Minimum repair (minimumRepair: true): The School of Forbidden Magic — The Lightning Classroom is the canonical minimum-repair UI and authored example, using the same shared renderNetworkPipes renderer and curved elbows. Preserve the original maze, endpoints and network topology; restore most tiles to their certified final orientation and leave a few damaged in small sections, rather than scrambling the whole board. The Lightning Classroom retains its 4×4 dual circuit with ten restored tiles and six damaged tiles. Keep all active tiles interactive; do not highlight damaged tiles or disclose the minimum in player-facing instructions or hints. Ask the player to repair the circuits by rotating as few tiles as possible.
 * Display a live "Tiles moved: N" counter, initially zero, counting distinct tiles whose physical port orientation differs from initial (not tap count or symmetry-equivalent turns). Returning a tile to its initial physical orientation removes it from the count; Undo and Reset recalculate it. Use pipeTilesMoved as the common UI and validation metric.
 * For minimum repair, certify the true minimum across valid complete networks with minimumPipeRepair; accept every valid arrangement at that minimum, not just the authored answer. If both circuits work but too many tiles changed, acknowledge connectivity and ask the player to repair them using fewer tiles without revealing the target. Ordinary rotation challenges without minimumRepair retain existing validation and difficulty rules. Regression coverage: tests/legendary-adventurers/lightning-minimum-repair.test.cjs.
 * Enforce complete connected-diagram semantics (all reciprocal openings, designated external ports only, full active-tile coverage, no leaks, mixing, or misleading overlaps).
 *
 * Logic and deduction
 * When a logic puzzle presents speaker statements/quotes, render the clues in a compact non-selectable `.logic-clue-list` (`.logic-clue-card` items) above explicit answer buttons (`.choices`) without repeating quotes inside the answer buttons or duplicating the question heading.
 * Speaker names (`.logic-clue-speaker`) must use normal inline paragraph flow (`display: inline`), inherit body font size, line height, and normal letter spacing (bold inline only), wrapping naturally at word boundaries.
 * Keep visual/route/portal/shelter choices as direct selectable cards.
 *
 * Magic number arrangement (triangle and square only; ordinary assignments and subset sums are separate).
 * Triangle givens by tier: 4, 3 mixed corner/midpoint, all 3 midpoints, 2 corners. Square givens: 7, 6, 4 including a corner, all 4 edge midpoints. Explorer and Adventurer permit sequential single-blank line deduction; Expert squares do too. Givens locked, answer certificate required, all valid completions respecting givens accepted. All magic triangles and squares use direct numeric input with clearly differentiated read-only givens; no number-piece palette.
 * Magic square
 * Left-align `.grid-board` with `max-width: 252px` and nine equal square cells (`aspect-ratio: 1 / 1`).
 * Use one standard input border per cell (no nested boxes), centered digits, and direct numeric entry.
 * Clear stale incorrect feedback immediately when edited cells change or editable values reset.
 * Provide `Reset puzzle` (clears editable cells, preserves givens, clears in-memory state) and full-width `Check answer` underneath. Accept every mathematically valid magic square.
 *
 * Physical and charades
 * Show a single clear instruction, pose illustration (`art(p)`), and an inclusive note that seated hand/body gestures count; do not offer drawing.
 * Do not add countdown timers or group height-ordering requirements.
 * Wrap secret targets (such as a secret charades letter) in `.performance-secret` so general Read aloud skips them while preserving accessible labels.
 * `performance` and `letter-charades` ask another person to guess the hidden shape, character, animal or letter. Complete with one `They guessed it` button after a correct guess; no solo-completion alternative or hints that bypass guessing.
 *
 * Code deduction clues
 * Display each guess with aligned tabular digits (`.clue-guess`).
 * Render exact and misplaced counts as separate semantic `.clue-phrase` spans inside `.clue-counts` with no isolated bullet/dot separators, so narrow viewports wrap cleanly between phrases rather than mid-phrase.
 *
 * Object Placement and Sequence Entry (scene.interaction, independent of validation type)
 * Finite single-use shell codes and Lantern Crew use standard object placement; the six approved
 * small assignments keep crown, customer, room, basket, bed and circular-seat geometry. Pure
 * selection/placement/history rules are shared in ReflectionActivities. Code submission remains
 * a raw string (including a leading zero); lineup submission remains an ordered token string.
 * Sequence entry appends to the next position, with read-only answers and configured repeats.
 * Unique entered sources stay disabled in place. Back to the Floor explicitly disallows duplicates;
 * tones, Shoe Direction Lock and Gingerbread rainbow permit repeats. Standard answer slots omit
 * visible numbers; numbered shoe slots remain meaningful. Preserve references, seeded variants,
 * audio previews (never enter answers), memory interactions and mathematical triangle exclusions.
 * No new difficulty tiers; use the approved existing puzzle definitions and validators.
 *
 * Small assignment
 * Grid `small-assignment` uses matching three-column package/destination grids with shared padding and minimum height and no visible empty captions; spatial row/circle/triangle/crown layouts keep their geometry separate, identifying filled slots via destination name, piece icon and full accessible `aria-label`.
 */
(function(root){
'use strict';
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function fraction(n,d=1){if(!d)throw Error('Cannot divide by zero.');if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d))throw Error('Numbers are too large.');const g=gcd(n,d)||1;return [n/g*Math.sign(d),Math.abs(d)/g];}
// Fraction expression contract: keep the four-card question, fix a vertical fraction and
// outer operation, and allow only two number slots and one operation slot. All cards
// must be used once. The shared answer UI uses the existing combined keypad.
function fractionScaffold(p){
 if(p.type!=='expression'||p.target!==24||p.make24Pool)return null;
 const key=[...p.operands].sort((a,b)=>a-b).join(',');
 return ({'3,3,8,8':{numerator:8,denominator:3,outer:'÷'},'1,3,4,6':{numerator:3,denominator:4,outer:'÷'},'1,5,5,5':{numerator:1,denominator:5,outer:'×'}})[key]||null;
}
function expression(text,operands,target){
 const src=String(text).replaceAll('×','*').replaceAll('÷','/').replaceAll('−','-').replace(/\s/g,'');
 if(src.length>160||!/^[\d+*/().-]+$/.test(src))return false;
 const tokens=src.match(/\d+|[+*/().-]/g);if(!tokens||tokens.includes('.'))return false;
 let i=0,used=[];
 function atom(){let t=tokens[i++];if(t==='('){const x=sum();if(tokens[i++]!==')')throw Error('Close the bracket.');return x;}if(!/^\d+$/.test(t||''))throw Error('Use number cards.');used.push(Number(t));return fraction(Number(t));}
 function product(){let a=atom();while(['*','/'].includes(tokens[i])){const op=tokens[i++],b=atom();a=op==='*'?fraction(a[0]*b[0],a[1]*b[1]):fraction(a[0]*b[1],a[1]*b[0]);}return a;}
 function sum(){let a=product();while(['+','-'].includes(tokens[i])){const op=tokens[i++],b=product();a=fraction(a[0]*b[1]+(op==='+'?1:-1)*b[0]*a[1],a[1]*b[1]);}return a;}
 try{const a=sum();return i===tokens.length&&eq(used.sort((a,b)=>a-b),[...operands].sort((a,b)=>a-b))&&a[0]===target*a[1];}catch(_){return false;}
}
function score(code,guess){let exact=0;const a={},b={};for(let i=0;i<code.length;i++){if(code[i]===guess[i])exact++;else{a[code[i]]=(a[code[i]]||0)+1;b[guess[i]]=(b[guess[i]]||0)+1;}}return{exact,misplaced:Object.keys(a).reduce((n,k)=>n+Math.min(a[k],b[k]||0),0)};}
function codes(clues,mode){const out=[],length=clues[0]?.guess?.length;if(!Number.isInteger(length)||length<1||length>5||clues.some(c=>c.guess.length!==length))return out;for(let i=0;i<10**length;i++){const code=String(i).padStart(length,'0');if(new Set(code).size!==length)continue;if(clues.every(c=>mode==='position-only'?score(code,c.guess).exact===c.exact:eq(score(code,c.guess),{exact:c.exact,misplaced:c.misplaced})))out.push(code);}return out;}
function validateMagicDifficulty(p,rating){const tri=p.type==='small-assignment'&&p.spaceLayout==='triangle'&&p.constraint?.kind==='line-sums';if(!tri&&p.type!=='grid')return true;const tier=String(rating).split(' ')[0],corners=tri?[0,2,4]:[0,2,6,8],mid=tri?[1,3,5]:[1,3,5,7],lines=tri?[[0,1,2],[2,3,4],[4,5,0]]:[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],givens=tri?p.fixedPlacements:p.givens;const fail=()=>{throw Error('Invalid magic number difficulty: '+tier);};if(!givens||(tri?Array.isArray(givens):!Array.isArray(givens)||givens.length!==9))fail();const keys=Object.keys(givens).filter(i=>!!givens[i]).map(Number),count=(tri?{Explorer:4,Adventurer:3,Expert:3,Legendary:2}:{Explorer:7,Adventurer:6,Expert:4,Legendary:4})[tier];if(keys.length!==count||keys.some(i=>!Number.isInteger(i)||i<0||i>=(tri?6:9)||String(givens[i])!==String(p.answer?.[i])))fail();if(tri&&(!Array.isArray(p.spaces)||p.spaces.length!==6||p.pieces?.length!==6||p.constraint.target!==10||JSON.stringify(p.constraint.lines)!==JSON.stringify(lines)||p.pieces.some(q=>String(q.value)!==q.id||!Number.isInteger(q.value)||q.value<1||q.value>6)))fail();if(!validate(p,p.answer))fail();if(tri&&tier==='Adventurer'&&(!keys.some(i=>corners.includes(i))||!keys.some(i=>mid.includes(i))))fail();if((tri&&tier==='Expert'||!tri&&tier==='Legendary')&&!mid.every(i=>keys.includes(i)))fail();if(tri&&tier==='Legendary'&&!keys.every(i=>corners.includes(i)))fail();if(!tri&&tier==='Expert'&&!keys.some(i=>corners.includes(i)))fail();if(tier==='Explorer'||tier==='Adventurer'||!tri&&tier==='Expert'){const known=new Set(keys);let changed=true;while(changed){changed=false;for(const line of lines){const missing=line.filter(i=>!known.has(i));if(missing.length===1){known.add(missing[0]);changed=true;}}}if(known.size!==(tri?6:9))fail();}return true;}
function magic(values){const v=values.map(Number);return v.length===9&&new Set(v).size===9&&v.every(x=>Number.isInteger(x)&&x>=1&&x<=9)&&[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].every(line=>line.reduce((s,i)=>s+v[i],0)===15);}
const J=typeof module!=='undefined'?require('./jug-activities.js'):root.JugActivities;
const jug=(state,action,p)=>J.move(p,state,action),jugActions=J.actions(),shortestJug=p=>J.shortest(p);
function circuitNetworks(puzzle,rotations){
 const w=puzzle.width||3,h=puzzle.height||3,total=w*h,blocked=new Set(puzzle.blocked||[]);
 const ports=puzzle.ports.map((ps,i)=>blocked.has(i)?[]:ps.map(p=>(p+(rotations[i]||0))%4));
 const delta=[-w,1,w,-1],cells=Array(total).fill(''),reached={},leaks={};
 const extAllowed=new Set();
 for(const net of puzzle.networks){extAllowed.add(net.entry.cell+':'+net.entry.dir);for(const e of(net.exits||[net.exit]))extAllowed.add(e.cell+':'+e.dir);}
 let mixed=false,sealed=true;
 for(let i=0;i<total;i++){
  if(blocked.has(i))continue;
  const x=i%w,y=Math.floor(i/w);
  for(const d of ports[i]){
   const out=(d===0&&y===0)||(d===1&&x===w-1)||(d===2&&y===h-1)||(d===3&&x===0);
   if(out){if(!extAllowed.has(i+':'+d))sealed=false;}
   else{const n=i+delta[d];if(blocked.has(n)||!ports[n].includes((d+2)%4))sealed=false;}
  }
 }
 for(const net of puzzle.networks){
  const start=net.entry.cell,seen=new Set(),queue=[],exits=net.exits||[net.exit],hit=new Set();
  reached[net.id]=false;leaks[net.id]=false;
  if(blocked.has(start)||!ports[start].includes(net.entry.dir)){leaks[net.id]=true;continue;}
  seen.add(start);queue.push(start);
  while(queue.length){
   const i=queue.shift();
   if(cells[i]&&cells[i]!==net.id){mixed=true;cells[i]='mixed';}else cells[i]=net.id;
   for(const d of ports[i]){
    if(i===net.entry.cell&&d===net.entry.dir)continue;
    const ei=exits.findIndex(e=>i===e.cell&&d===e.dir);if(ei>=0){hit.add(ei);reached[net.id]=exits.length>0&&hit.size===exits.length;continue;}
    const x=i%w,y=Math.floor(i/w);
    if((d===0&&y===0)||(d===1&&x===w-1)||(d===2&&y===h-1)||(d===3&&x===0)){leaks[net.id]=true;continue;}
    const n=i+delta[d];
    if(blocked.has(n)||!ports[n].includes((d+2)%4)){leaks[net.id]=true;continue;}
    if(!seen.has(n)){seen.add(n);queue.push(n);}
   }
  }
 }
 let allCovered=true;
 for(let i=0;i<total;i++)if(!blocked.has(i)&&!cells[i])allCovered=false;
 const valid=sealed&&!mixed&&allCovered&&puzzle.networks.every(net=>reached[net.id]&&!leaks[net.id]);
 return{valid,cells,mixed,reached,leaks,sealed,allCovered};
}
function circuit(puzzle,rotations){if(puzzle.networks)return circuitNetworks(puzzle,rotations).valid;const ports=puzzle.ports.map((ps,i)=>ps.map(p=>(p+(rotations[i]||0))%4));if(!ports[0].includes(3)||!ports[8].includes(1))return false;const seen=new Set([0]),queue=[0],delta=[-3,1,3,-1];while(queue.length){const i=queue.shift();for(const d of ports[i]){if(d===1&&i%3===2||d===3&&i%3===0)continue;const n=i+delta[d];if(n>=0&&n<9&&ports[n].includes((d+2)%4)&&!seen.has(n)){seen.add(n);queue.push(n);}}}return seen.has(8);}
// Count changed physical orientations, not taps or invisible symmetric turns.
function pipeMask(ports,turn){return ports.reduce((mask,d)=>mask|(1<<((d+turn)%4)),0);}
function pipeTilesMoved(p,rotations){return p.ports.reduce((n,ps,i)=>n+Number(pipeMask(ps,p.initial[i])!==pipeMask(ps,rotations[i])),0);}
const minimumRepairCache=new WeakMap();
// Enumerate only locally sealed orientations, then certify the complete networks.
function minimumPipeRepair(p){
 if(minimumRepairCache.has(p))return minimumRepairCache.get(p);
 const w=p.width,h=p.height,ext=new Set(p.networks.flatMap(n=>[n.entry,...(n.exits||[n.exit])]).map(e=>e.cell+':'+e.dir)),rs=[],masks=[];
 let best=pipeTilesMoved(p,p.answer);
 function visit(i,cost){
  if(cost>=best)return;
  if(i===p.ports.length){if(circuitNetworks(p,rs).valid)best=cost;return;}
  const x=i%w,y=Math.floor(i/w),seen=new Set();
  for(let t=0;t<4;t++){
   const m=pipeMask(p.ports[i],t);if(seen.has(m))continue;seen.add(m);
   if(y===0?!!(m&1)!==ext.has(i+':0'):!!(m&1)!==!!(masks[i-w]&4))continue;
   if(x===0?!!(m&8)!==ext.has(i+':3'):!!(m&8)!==!!(masks[i-1]&2))continue;
   if(x===w-1&&!!(m&2)!==ext.has(i+':1'))continue;
   if(y===h-1&&!!(m&4)!==ext.has(i+':2'))continue;
   rs[i]=t;masks[i]=m;visit(i+1,cost+Number(m!==pipeMask(p.ports[i],p.initial[i])));
  }
 }
 visit(0,0);minimumRepairCache.set(p,best);return best;
}
// The authored answer certifies solvability; gameplay accepts any valid network subject to an optional minimum-repair objective.
function validateRotationDifficulty(p,rating){
 if(p.type!=='rotation')return true;
 const tier=String(rating).split(' ')[0],rule={Explorer:[3,3,1,1,4],Adventurer:[3,3,1,2,2],Expert:[4,4,2,2,4],Legendary:[4,4,2,2,0]}[tier];
 const fail=()=>{throw Error('Invalid rotation difficulty: '+tier);};
 if(!rule||p.width!==rule[0]||p.height!==rule[1]||!Array.isArray(p.networks)||p.networks.length!==rule[2]||!Array.isArray(p.ports)||p.ports.length!==p.width*p.height||!Array.isArray(p.initial)||p.initial.length!==p.ports.length||!Array.isArray(p.answer)||p.answer.length!==p.ports.length)fail();
 const blocked=new Set(p.blocked||[]),ids=new Set(),endpoints=new Set(),rows=[new Set(),new Set()];
 if(!Array.isArray(p.blocked)||blocked.size!==rule[4]||p.blocked.length!==blocked.size||[...blocked].some(i=>!Number.isInteger(i)||i<0||i>=p.ports.length||p.initial[i]!==0||p.answer[i]!==0))fail();
 let outputs=0;
 for(const n of p.networks){
  if(typeof n.id!=='string'||!n.id||ids.has(n.id)||!n.entry||(!n.exit&&!n.exits))fail();ids.add(n.id);
  const exits=n.exits||[n.exit];if(!Array.isArray(exits)||!exits.length||(rule[2]===2&&exits.length!==1))fail();outputs+=exits.length;
  for(const [side,arr]of [[0,[n.entry]],[1,exits]])for(const ep of arr){
   if(!Number.isInteger(ep.cell)||ep.cell<0||ep.cell>=p.ports.length||blocked.has(ep.cell)||ep.dir!==(side?1:3)||ep.cell%p.width!==(side?p.width-1:0))fail();
   const k=ep.cell+':'+ep.dir,row=Math.floor(ep.cell/p.width);if(endpoints.has(k)||rows[side].has(row))fail();endpoints.add(k);rows[side].add(row);
  }
 }
 if(outputs!==rule[3]||p.ports.some((ps,i)=>!Array.isArray(ps)||new Set(ps).size!==ps.length||ps.some(d=>!Number.isInteger(d)||d<0||d>3)||(blocked.has(i)?ps.length!==0:!ps.length)||(tier==='Explorer'&&ps.length>2)))fail();
 if(tier==='Adventurer'&&!p.ports.some(ps=>ps.length>=3))fail();
 if(![p.answer,p.initial].every(rs=>rs.every(n=>Number.isInteger(n)&&n>=0&&n<4))||!circuit(p,p.answer)||circuit(p,p.initial))fail();
 return true;
}
function mazeCurrent(p,position){return p.currents?p.currents[position[0]+','+position[1]]||null:null;}
function mazeMove(position,direction,p){if(p.movement==='slide')return slideMove(position,direction,p);const forced=mazeCurrent(p,position);if(forced&&forced!==direction)return position;const [x,y]=position;const delta={up:[0,-1],right:[1,0],down:[0,1],left:[-1,0]}[direction];if(!delta)return position;const n=[x+delta[0],y+delta[1]];return n[0]>=0&&n[1]>=0&&n[0]<p.width&&n[1]<p.height&&!p.walls.some(w=>eq(w,n))?n:position;}
const mazeDelta={up:[0,-1],right:[1,0],down:[0,1],left:[-1,0]};
function mazeOpen(p,[x,y]){return Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<p.width&&y<p.height&&!p.walls.some(w=>eq(w,[x,y]));}
function slideStateValid(p,s){return !!s&&Array.isArray(s.position)&&s.position.length===2&&mazeOpen(p,s.position)&&(s.moves===undefined||(Array.isArray(s.moves)&&s.moves.length<=100&&s.moves.every(d=>!!mazeDelta[d])));}
function slideMove(s,d,p){if(!slideStateValid(p,s)||!mazeDelta[d])return s;const [dx,dy]=mazeDelta[d];let [x,y]=s.position;while(mazeOpen(p,[x+dx,y+dy])){x+=dx;y+=dy;}if(eq([x,y],s.position))return s;return p.objective==='fewest-slides'||Array.isArray(s.moves)?{position:[x,y],moves:[...(s.moves||[]),d]}:{position:[x,y]};}
function slideFinished(p,s){if(!slideStateValid(p,s)||!eq(s.position,p.end))return false;if(p.objective!=='fewest-slides')return true;if(!Array.isArray(s.moves)||!s.moves.length)return false;let cur={position:[...p.start]};for(const d of s.moves){const next=slideMove(cur,d,p);if(next===cur)return false;cur=next;}if(!eq(cur.position,p.end))return false;const best=shortestMaze(p);return !!best&&s.moves.length===best.length;}
function orderedMazeValid(p,s){const moves=Array.isArray(s)?s:s&&Array.isArray(s.moves)?s.moves:null;if(!moves)return false;let pos=[...p.start];for(const d of moves){const next=mazeMove(pos,d,p);if(eq(next,pos))return false;pos=next;}if(!Array.isArray(s)&&s.position&&!eq(s.position,pos))return false;if(!eq(pos,p.end))return false;return p.expectedMoves?eq(moves,p.expectedMoves):true;}
function shortestMaze(p){const sliding=p.movement==='slide',start=sliding?{position:[...p.start]}:p.start,key=v=>sliding?v.position.join(','):v.join(','),queue=[{v:start,path:[]}],seen=new Set([key(start)]);while(queue.length){const {v,path}=queue.shift();if(sliding?eq(v.position,p.end):eq(v,p.end))return path;for(const d of ['up','right','down','left']){const n=mazeMove(v,d,p),k=key(n);if(!seen.has(k)){seen.add(k);queue.push({v:n,path:[...path,d]});}}}return null;}
const tokens=s=>String(s).trim().toLowerCase().split(/[\s,;]+/).filter(Boolean);
function equalSector(p,value){if(!Array.isArray(value)||value.length!==p.cuts||!Number.isInteger(p.directions)||p.directions<4||p.directions%2!==0)return false;const nums=value.map(Number);if(nums.some(n=>!Number.isInteger(n)||n<0||n>=p.directions||(p.availableDirections&&!p.availableDirections.includes(n+1)))||new Set(nums).size!==p.cuts)return false;const sorted=[...nums].sort((a,b)=>a-b),step=p.directions/p.cuts;return sorted.every((a,i)=>((sorted[(i+1)%p.cuts]-a+p.directions)%p.directions)===step);}
function subsetSum(p,value){if(!Array.isArray(value)||!value.length||new Set(value).size!==value.length)return false;let sum=0;for(const id of value){const it=p.items.find(x=>x.id===id);if(!it)return false;sum+=it.value;}return sum===p.target;}
function exactCover(p,value){if(!Array.isArray(value)||!value.length||new Set(value).size!==value.length)return false;const counts=Array(p.bellCount).fill(0);for(const id of value){const key=p.toggleOptions.find(k=>k.id===id);if(!key)return false;for(const n of key.bells){if(!Number.isInteger(n)||n<1||n>p.bellCount)return false;counts[n-1]++;}}return counts.every(n=>n===1);}
function countRoute(p,path){if(!Array.isArray(path)||path.length<2||path[0]!==p.start[1]*p.width+p.start[0]||path.at(-1)!==p.end[1]*p.width+p.end[0]||new Set(path).size!==path.length)return false;const rows=Array(p.height).fill(0),cols=Array(p.width).fill(0);for(let i=0;i<path.length;i++){const n=path[i];if(!Number.isInteger(n)||n<0||n>=p.width*p.height)return false;const x=n%p.width,y=Math.floor(n/p.width);if(i){const prev=path[i-1];if(Math.abs(x-prev%p.width)+Math.abs(y-Math.floor(prev/p.width))!==1)return false;}rows[y]++;cols[x]++;}return eq(rows,p.rowCounts)&&eq(cols,p.columnCounts);}
function validate(p,value){switch(p.type){case'gear-train':return(typeof module!=='undefined'?require('./gear-activities.js'):root.GearActivities).validate(p,value);case'subset-sum':return subsetSum(p,value);case'grid-select':return p.codeInput?String(value).trim()===`${p.answer[0]+1}${p.answer[1]+1}`:Array.isArray(value)&&value.length===2&&eq(value,p.answer);case'reflector-relay':case'periodic-sync':case'timetable':case'crossing':case'equal-distribution':return(typeof module!=='undefined'?require('./planning-activities.js'):root.PlanningActivities).validate(p,value);case'transparent-overlay':case'fragment-assembly':case'fragment-rotate':return(typeof module!=='undefined'?require('./image-activities.js'):root.ImageActivities).validate(p,value);case'water-sync':case'linked-switches':case'railway-switches':return(typeof module!=='undefined'?require('./mechanical-activities.js'):root.MechanicalActivities).validate(p,value);case'inspection':return(typeof module!=='undefined'?require('./inspection-activities.js'):root.InspectionActivities).validate(p,value);case'small-assignment':case'grouped-choice':return(typeof module!=='undefined'?require('./reflection-activities.js'):root.ReflectionActivities).validate(p,value);case'escape-wheel':case'escape-punch':case'escape-balance':case'escape-digital':case'escape-cipher':case'escape-shoes':case'tile-fit':case'layer-lift':case'tower-view':case'word-detective':case'date-sort':case'one-liar':case'score-path':case'letter-charades':case'balance-pose':return(typeof module!=='undefined'?require('./variety-puzzles.js'):root.VarietyPuzzles).validate(p,value);case'number-memory':case'birthday':case'poses':case'reflection':return (typeof module!=='undefined'?require('./solo-challenges.js'):root.SoloChallenges).validate(p,value);case'number':return /^\d+$/.test(String(value).trim())&&Number(value)===p.answer;case'expression':return expression(value,p.operands,p.target);case'code':return String(value).trim()===p.answer;case'choice':case'logic':if(p.bellCount)return exactCover(p,value);return Array.isArray(p.toggleOptions)&&Array.isArray(p.answerSet)?Array.isArray(value)&&new Set(value).size===value.length&&value.every(v=>p.toggleOptions.some(o=>(o.id||o)===v))&&value.length===p.answerSet.length&&p.answerSet.every(a=>value.includes(a)):p.answers.some(answer=>String(answer).trim().toLowerCase()===String(value).trim().toLowerCase());case'sequence':return eq(tokens(value),p.answer.map(x=>String(x).toLowerCase()));case'memory':return p.recallMode==='missing-object'?(typeof value==='string'&&value.trim().length>0&&value.trim().toLowerCase()===String(Array.isArray(p.answer)?p.answer[0]:p.answer).trim().toLowerCase()):eq(tokens(value),p.answer.map(x=>String(x).toLowerCase()));case'physical':return Array.isArray(value)&&p.tasks.every((_,i)=>value.includes(i));case'performance':return !!value&&value.completed===true;case'equal-sector':return equalSector(p,value);case'grid':return Array.isArray(value)&&magic(value)&&(!p.givens||p.givens.every((n,i)=>!n||Number(value[i])===n));case'jug':return J.validate(p,value);case'rotation':return Array.isArray(value)&&value.length===p.ports.length&&value.every(n=>Number.isInteger(n)&&n>=0&&n<4)&&circuit(p,value)&&(!p.minimumRepair||pipeTilesMoved(p,value)===minimumPipeRepair(p));case'maze':if(p.movement==='count-route')return countRoute(p,value);return (p.orderedPath||p.currents)?orderedMazeValid(p,value):p.movement==='slide'?slideFinished(p,value):eq(value,p.end);default:return false;}}
const api={fractionScaffold,exactCover,countRoute,expression,score,codes,magic,validateMagicDifficulty,jug,jugActions,shortestJug,circuit,circuitNetworks,pipeTilesMoved,minimumPipeRepair,validateRotationDifficulty,equalSector,subsetSum,orderedMazeValid,mazeCurrent,mazeMove,shortestMaze,slideMove,slideStateValid,slideFinished,validate};
if(typeof module!=='undefined')module.exports=api;root.AdventureEngine=api;
})(typeof window!=='undefined'?window:globalThis);
