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
  if(p.preview||p.countTeeth)throw Error('Inverse gear mode cannot enable preview or tooth inputs');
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

function geometry(p,moduleSize=7){
 definition(p);
 const list=[],gap=0,driverDir=p.questionMode==='inverse'?expected(p).direction:p.driverDirection;
 let x=0;
 for(let i=0;i<p.gears.length;i++){
  const g=p.gears[i],pr=g.teeth*moduleSize/2,or=pr+moduleSize*0.82,rr=pr-moduleSize*0.95;
  if(i===0)x=or+16;
  else x+=list[i-1].pitchRadius+pr+gap;
  const sign=Math.abs(i-p.driverIndex)%2===0?(driverDir==='clockwise'?1:-1):(driverDir==='clockwise'?-1:1);
  // Align tooth/valley phase at contact point between gear i-1 and gear i
  const baseAngle=i===0?0:(i%2===1?Math.PI/g.teeth:0);
  list.push({...g,cx:x,cy:0,pitchRadius:pr,outerRadius:or,rootRadius:rr,ratio:p.gears[p.driverIndex].teeth/g.teeth,sign,baseAngle});
 }
 const maxOr=Math.max(...list.map(g=>g.outerRadius)),cy=maxOr+26,width=list.at(-1).cx+list.at(-1).outerRadius+16,height=cy*2+20;
 for(const g of list)g.cy=cy;
 return{gears:list,width,height,moduleSize};
}

const api={definition,expected,initial,validState,reduce,validate,geometry};
if(typeof module!=='undefined')module.exports=api;else root.GearActivities=api;
})(typeof window!=='undefined'?window:globalThis);
