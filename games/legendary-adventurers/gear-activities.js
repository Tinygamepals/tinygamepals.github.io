/**
 * AUTHORITATIVE PUZZLE-FAMILY SPECIFICATIONS
 * General product and UI rules: PRODUCT_GUIDANCE.md, UI_DESIGN_SPEC.md.
 * Update these specifications, implementation and tests together.
 *
 * Gear rotation
 * Gear rotation difficulty: every gear has 4–9 integer teeth, enforced by `GearActivities.definition` for all tiers and variants. Explorer uses two gears at 1:1; Adventurer two at 1:2 or 2:1; Expert two at more demanding reduced ratios such as 2:3 or 3:4 (or their inverses); Legendary three gears. Require whole-number turns and direction reasoning. The shared gear UI has one canonical template regardless of gear count.
 * Gear rotation uses The City That Ran Backward — The Gear That Goes the Wrong Way as its sole canonical template (`gear-ui.js`). Two and three gears use the same proportional meshed diagram, upright hub labels, turn input, direction controls and explicit Check. Mesh all adjacent gears at their pitch circles using symmetric tapered teeth and a tooth-to-valley phase that accounts for odd/even tooth counts. Maintain visible clearance throughout rotation for all 4–9 tooth combinations; use the shared outline and geometry. Tooth counting is optional configuration; every gear train has the same one-turn preview and reset controls, including inverse questions. Inverse preview always turns the driver clockwise independently of the correct answer. Difficulty specified above.
 * Gear previews rotate continuously with countable teeth, matching pitch, moving reference marks and accumulated angles. Preview reset preserves answer fields; previews never calculate or fill answers and cancel on scene exit.
 */
(function(root){
'use strict';
const clone=x=>structuredClone(x),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const opposite=d=>d==='clockwise'?'counterclockwise':'clockwise';

// Difficulty is authored according to PRODUCT_GUIDANCE.md; both gear counts share this engine.
// Integer full turns are mandatory even when the tooth ratio is not an integer.
function definition(p){
 if(!p||p.type!=='gear-train'||!Array.isArray(p.gears)||p.gears.length<2||p.gears.length>5)throw Error('Invalid gear train');
 // Keep tooth counting manageable at every difficulty; ratios and gear count drive difficulty.
 if(p.gears.some(g=>!g.id||!g.label||!Number.isInteger(g.teeth)||g.teeth<4||g.teeth>9))throw Error('Invalid gear teeth');
 if(!Number.isInteger(p.driverIndex)||p.driverIndex<0||p.driverIndex>=p.gears.length)throw Error('Invalid driver gear');
 if(!Number.isInteger(p.targetIndex)||p.targetIndex<0||p.targetIndex>=p.gears.length||p.targetIndex===p.driverIndex)throw Error('Invalid target gear');
 if(p.questionMode==='inverse'){
  if(p.countTeeth)throw Error('Inverse gear mode cannot enable tooth inputs');
  if(!Number.isInteger(p.targetTurns)||p.targetTurns<1||!['clockwise','counterclockwise'].includes(p.targetDirection))throw Error('Invalid target motion');
  const teethMoved=p.targetTurns*p.gears[p.targetIndex].teeth;
  if(teethMoved%p.gears[p.driverIndex].teeth!==0)throw Error('Gear ratio must yield an integer driver turn count');
  return true;
 }
 if(!Number.isInteger(p.driverTurns)||p.driverTurns<1||!['clockwise','counterclockwise'].includes(p.driverDirection))throw Error('Invalid driver motion');
 const teethMoved=p.driverTurns*p.gears[p.driverIndex].teeth;
 if(teethMoved%p.gears[p.targetIndex].teeth!==0)throw Error('Gear ratio must yield an integer turn count');
 return true;
}

function expected(p){
 definition(p);
 const sameParity=Math.abs(p.targetIndex-p.driverIndex)%2===0;
 if(p.questionMode==='inverse'){
  const turns=(p.targetTurns*p.gears[p.targetIndex].teeth)/p.gears[p.driverIndex].teeth;
  const direction=sameParity?p.targetDirection:opposite(p.targetDirection);
  return{turns,direction};
 }
 const turns=(p.driverTurns*p.gears[p.driverIndex].teeth)/p.gears[p.targetIndex].teeth;
 const direction=sameParity?p.driverDirection:opposite(p.driverDirection);
 return{turns,direction};
}

function initial(){return{version:1,turns:'',direction:'',counts:{},history:[]};}
function validSnapshot(s){return !!s&&s.version===1&&typeof s.turns==='string'&&s.turns.length<=4&&['','clockwise','counterclockwise'].includes(s.direction)&&(s.counts===undefined||s.counts&&typeof s.counts==='object'&&!Array.isArray(s.counts)&&Object.values(s.counts).every(v=>typeof v==='string'&&v.length<=3));}
function validState(p,s){return validSnapshot(s)&&Array.isArray(s.history)&&s.history.length<=100&&s.history.every(validSnapshot);}
const snapshot=s=>{const {history,...rest}=s;return clone(rest);};

function reduce(p,s,a){
 if(!validState(p,s))return initial();
 if(a.kind==='reset')return initial();
 const next=clone(s);
 if(a.kind==='undo'){if(next.history.length){const old=next.history.pop();return{...old,history:next.history};}return next;}
 if(a.kind==='teeth'){if(!p.gears.some(g=>g.id===a.id)||typeof a.value!=='string'||a.value.length>3)return next;next.counts={...s.counts,[a.id]:a.value};}
 else if(a.kind==='turns'){if(typeof a.value!=='string'||a.value.length>4)return next;next.turns=a.value;}
 else if(a.kind==='direction'){if(!['clockwise','counterclockwise'].includes(a.value))return next;next.direction=a.value;}
 else return next;
 if(!same(snapshot(s),snapshot(next)))next.history=[...s.history,snapshot(s)].slice(-100);
 return next;
}

function validate(p,s){
 if(!validState(p,s)||!/^\d{1,4}$/.test(s.turns.trim()))return false;
 const exp=expected(p);
 return Number(s.turns.trim())===exp.turns&&s.direction===exp.direction&&(!p.countTeeth||p.gears.every(g=>/^\d+$/.test(s.counts?.[g.id]||'')&&Number(s.counts[g.id])===g.teeth));
}

// Symmetric, shallow tapered teeth leave clearance through the entire mesh cycle.
// The tooth center is angle zero, and the valley center is half a pitch away.
function toothOutline(teeth,root,outer){
 const pts=[],step=2*Math.PI/teeth;
 for(let i=0;i<teeth;i++)for(const [fraction,radius] of [[-.5,root],[-.30,root],[-.13,outer],[.13,outer],[.30,root]]){
  const angle=(i+fraction)*step;
  pts.push([radius*Math.cos(angle),radius*Math.sin(angle)]);
 }
 return pts;
}

function geometry(p,moduleSize=7,previewDirection){
 definition(p);
 const list=[],gap=0,driverDir=previewDirection||(p.questionMode==='inverse'?expected(p).direction:p.driverDirection);
 let x=0;
 for(let i=0;i<p.gears.length;i++){
  const g=p.gears[i],pr=g.teeth*moduleSize/2,or=pr+moduleSize*0.55,rr=pr-moduleSize*0.65;
  if(i===0)x=or+16;
  else x+=list[i-1].pitchRadius+pr+gap;
  const sign=Math.abs(i-p.driverIndex)%2===0?(driverDir==='clockwise'?1:-1):(driverDir==='clockwise'?-1:1);
  // At each contact the two normalized tooth phases sum to half a pitch.
  // Account for the left-facing contact and odd/even tooth counts, not gear index parity.
  const step=2*Math.PI/g.teeth,prev=list[i-1];
  const phase=prev?Math.PI-step*(.5+prev.baseAngle*prev.teeth/(2*Math.PI)):0;
  const baseAngle=((phase%step)+step)%step;
  list.push({...g,cx:x,cy:0,pitchRadius:pr,outerRadius:or,rootRadius:rr,ratio:p.gears[p.driverIndex].teeth/g.teeth,sign,baseAngle});
 }
 const maxOr=Math.max(...list.map(g=>g.outerRadius)),cy=maxOr+26,width=list.at(-1).cx+list.at(-1).outerRadius+16,height=cy*2+20;
 for(const g of list)g.cy=cy;
 return{gears:list,width,height,moduleSize};
}

const api={definition,expected,initial,validState,reduce,validate,geometry,toothOutline};
if(typeof module!=='undefined')module.exports=api;else root.GearActivities=api;
})(typeof window!=='undefined'?window:globalThis);
