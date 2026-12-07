(function(root){
'use strict';
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function fraction(n,d=1){if(!d)throw Error('Cannot divide by zero.');if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d))throw Error('Numbers are too large.');const g=gcd(n,d)||1;return [n/g*Math.sign(d),Math.abs(d)/g];}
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
function codes(clues,mode){const out=[];for(let i=0;i<1000;i++){const code=String(i).padStart(3,'0');if(new Set(code).size!==3)continue;if(clues.every(c=>mode==='position-only'?score(code,c.guess).exact===c.exact:eq(score(code,c.guess),{exact:c.exact,misplaced:c.misplaced})))out.push(code);}return out;}
function magic(values){const v=values.map(Number);return v.length===9&&new Set(v).size===9&&v.every(x=>Number.isInteger(x)&&x>=1&&x<=9)&&[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].every(line=>line.reduce((s,i)=>s+v[i],0)===15);}
const J=typeof module!=='undefined'?require('./jug-activities.js'):root.JugActivities;
const jug=(state,action,p)=>J.move(p,state,action),jugActions=J.actions(),shortestJug=p=>J.shortest(p);
function circuit(puzzle,rotations){const ports=puzzle.ports.map((ps,i)=>ps.map(p=>(p+(rotations[i]||0))%4));if(!ports[0].includes(3)||!ports[8].includes(1))return false;const seen=new Set([0]),queue=[0],delta=[-3,1,3,-1];while(queue.length){const i=queue.shift();for(const d of ports[i]){if(d===1&&i%3===2||d===3&&i%3===0)continue;const n=i+delta[d];if(n>=0&&n<9&&ports[n].includes((d+2)%4)&&!seen.has(n)){seen.add(n);queue.push(n);}}}return seen.has(8);}
function mazeMove(position,direction,p){if(p.movement==='slide')return slideMove(position,direction,p);const [x,y]=position;const delta={up:[0,-1],right:[1,0],down:[0,1],left:[-1,0]}[direction];if(!delta)return position;const n=[x+delta[0],y+delta[1]];return n[0]>=0&&n[1]>=0&&n[0]<p.width&&n[1]<p.height&&!p.walls.some(w=>eq(w,n))?n:position;}
const mazeDelta={up:[0,-1],right:[1,0],down:[0,1],left:[-1,0]};
function mazeOpen(p,[x,y]){return Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<p.width&&y<p.height&&!p.walls.some(w=>eq(w,[x,y]));}
function slideStateValid(p,s){return !!s&&Array.isArray(s.position)&&s.position.length===2&&mazeOpen(p,s.position);}
function slideMove(s,d,p){if(!slideStateValid(p,s)||!mazeDelta[d])return s;const [dx,dy]=mazeDelta[d];let [x,y]=s.position;while(mazeOpen(p,[x+dx,y+dy])){x+=dx;y+=dy;}return eq([x,y],s.position)?s:{position:[x,y]};}
function slideFinished(p,s){return slideStateValid(p,s)&&eq(s.position,p.end);}
function shortestMaze(p){const sliding=p.movement==='slide',start=sliding?{position:[...p.start]}:p.start,key=v=>sliding?v.position.join(','):v.join(','),queue=[{v:start,path:[]}],seen=new Set([key(start)]);while(queue.length){const {v,path}=queue.shift();if(sliding?slideFinished(p,v):eq(v,p.end))return path;for(const d of ['up','right','down','left']){const n=mazeMove(v,d,p),k=key(n);if(!seen.has(k)){seen.add(k);queue.push({v:n,path:[...path,d]});}}}return null;}
const tokens=s=>String(s).trim().toLowerCase().split(/[\s,;]+/).filter(Boolean);
function validate(p,value){switch(p.type){case'water-sync':case'linked-switches':return(typeof module!=='undefined'?require('./mechanical-activities.js'):root.MechanicalActivities).validate(p,value);case'inspection':return(typeof module!=='undefined'?require('./inspection-activities.js'):root.InspectionActivities).validate(p,value);case'small-assignment':case'grouped-choice':return(typeof module!=='undefined'?require('./reflection-activities.js'):root.ReflectionActivities).validate(p,value);case'escape-wheel':case'escape-punch':case'escape-balance':case'escape-digital':case'escape-cipher':case'escape-shoes':case'tile-fit':case'layer-lift':case'tower-view':case'word-detective':case'date-sort':case'one-liar':case'score-path':case'letter-charades':case'balance-pose':return(typeof module!=='undefined'?require('./variety-puzzles.js'):root.VarietyPuzzles).validate(p,value);case'number-memory':case'birthday':case'poses':case'reflection':return (typeof module!=='undefined'?require('./solo-challenges.js'):root.SoloChallenges).validate(p,value);case'number':return /^\d+$/.test(String(value).trim())&&Number(value)===p.answer;case'expression':return expression(value,p.operands,p.target);case'code':return String(value).trim()===p.answer;case'choice':case'logic':return p.answers.some(answer=>String(answer).trim().toLowerCase()===String(value).trim().toLowerCase());case'sequence':case'memory':return eq(tokens(value),p.answer.map(x=>String(x).toLowerCase()));case'physical':return Array.isArray(value)&&p.tasks.every((_,i)=>value.includes(i));case'grid':return Array.isArray(value)&&magic(value)&&(!p.givens||p.givens.every((n,i)=>!n||Number(value[i])===n));case'jug':return J.validate(p,value);case'rotation':return Array.isArray(value)&&value.length===9&&value.every(n=>Number.isInteger(n)&&n>=0&&n<4)&&circuit(p,value);case'maze':return p.movement==='slide'?slideFinished(p,value):eq(value,p.end);default:return false;}}
const api={expression,score,codes,magic,jug,jugActions,shortestJug,circuit,mazeMove,shortestMaze,slideMove,slideStateValid,slideFinished,validate};
if(typeof module!=='undefined')module.exports=api;root.AdventureEngine=api;
})(typeof window!=='undefined'?window:globalThis);
