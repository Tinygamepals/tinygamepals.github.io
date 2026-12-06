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
function codes(clues){const out=[];for(let i=0;i<1000;i++){const code=String(i).padStart(3,'0');if(new Set(code).size!==3)continue;if(clues.every(c=>eq(score(code,c.guess),{exact:c.exact,misplaced:c.misplaced})))out.push(code);}return out;}
function magic(values){const v=values.map(Number);return v.length===9&&new Set(v).size===9&&v.every(x=>Number.isInteger(x)&&x>=1&&x<=9)&&[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].every(line=>line.reduce((s,i)=>s+v[i],0)===15);}
function jug(state,action){let [a,b]=state;const cap=[5,3];if(action==='fill A')a=5;else if(action==='fill B')b=3;else if(action==='empty A')a=0;else if(action==='empty B')b=0;else if(action==='pour A to B'){const n=Math.min(a,3-b);a-=n;b+=n;}else if(action==='pour B to A'){const n=Math.min(b,5-a);b-=n;a+=n;}else throw Error('Unknown jug action');if(a<0||b<0||a>cap[0]||b>cap[1])throw Error('Invalid jug state');return[a,b];}
const jugActions=['fill A','fill B','empty A','empty B','pour A to B','pour B to A'];
function shortestJug(){const queue=[{v:[0,0],path:[]}],seen=new Set(['0,0']);while(queue.length){const {v,path}=queue.shift();if(v[0]===4)return path;for(const action of jugActions){const n=jug(v,action),k=n.join(',');if(!seen.has(k)){seen.add(k);queue.push({v:n,path:[...path,action]});}}}return null;}
function circuit(puzzle,rotations){const ports=puzzle.ports.map((ps,i)=>ps.map(p=>(p+(rotations[i]||0))%4));if(!ports[0].includes(3)||!ports[8].includes(1))return false;const seen=new Set([0]),queue=[0],delta=[-3,1,3,-1];while(queue.length){const i=queue.shift();for(const d of ports[i]){if(d===1&&i%3===2||d===3&&i%3===0)continue;const n=i+delta[d];if(n>=0&&n<9&&ports[n].includes((d+2)%4)&&!seen.has(n)){seen.add(n);queue.push(n);}}}return seen.has(8);}
function mazeMove(position,direction,p){const [x,y]=position;const delta={up:[0,-1],right:[1,0],down:[0,1],left:[-1,0]}[direction];if(!delta)return position;const n=[x+delta[0],y+delta[1]];return n[0]>=0&&n[1]>=0&&n[0]<p.width&&n[1]<p.height&&!p.walls.some(w=>eq(w,n))?n:position;}
function shortestMaze(p){const queue=[{v:p.start,path:[]}],seen=new Set([p.start.join(',')]);while(queue.length){const {v,path}=queue.shift();if(eq(v,p.end))return path;for(const d of ['up','right','down','left']){const n=mazeMove(v,d,p),k=n.join(',');if(!seen.has(k)){seen.add(k);queue.push({v:n,path:[...path,d]});}}}return null;}
const tokens=s=>String(s).trim().toLowerCase().split(/[\s,;]+/).filter(Boolean);
function validate(p,value){switch(p.type){case'small-assignment':case'grouped-choice':return(typeof module!=='undefined'?require('./reflection-activities.js'):root.ReflectionActivities).validate(p,value);case'escape-wheel':case'escape-punch':case'escape-balance':case'escape-digital':case'escape-cipher':case'escape-shoes':case'tile-fit':case'layer-lift':case'tower-view':case'word-detective':case'date-sort':case'one-liar':case'score-path':case'letter-charades':case'balance-pose':return(typeof module!=='undefined'?require('./variety-puzzles.js'):root.VarietyPuzzles).validate(p,value);case'number-memory':case'birthday':case'poses':case'reflection':return (typeof module!=='undefined'?require('./solo-challenges.js'):root.SoloChallenges).validate(p,value);case'number':return /^\d+$/.test(String(value).trim())&&Number(value)===p.answer;case'expression':return expression(value,p.operands,p.target);case'code':return String(value).trim()===p.answer;case'choice':case'logic':return p.answers.some(answer=>String(answer).trim().toLowerCase()===String(value).trim().toLowerCase());case'sequence':case'memory':return eq(tokens(value),p.answer.map(x=>String(x).toLowerCase()));case'physical':return Array.isArray(value)&&p.tasks.every((_,i)=>value.includes(i));case'grid':return Array.isArray(value)&&magic(value)&&(!p.givens||p.givens.every((n,i)=>!n||Number(value[i])===n));case'jug':return Array.isArray(value)&&value.length===2&&value.every(Number.isInteger)&&value[0]===4&&value[1]>=0&&value[1]<=3;case'rotation':return Array.isArray(value)&&value.length===9&&value.every(n=>Number.isInteger(n)&&n>=0&&n<4)&&circuit(p,value);case'maze':return eq(value,p.end);default:return false;}}
function fresh(){return{version:1,expandedProgressVersion:1,underwaterProgressVersion:1,active:1,difficulty:'explorer',ledger:{},completed:[],positions:{},runs:{},locals:{},hints:{},attempts:{},defects:[],imported:false};}
const sceneKey=(c,i)=>`${c}:${i}`;
function ledgerTotal(s,c){return Object.entries(s.ledger).filter(([k])=>!c||k.startsWith(c+':')).reduce((n,[,v])=>n+v,0);}
// Keep old weighted checkpoints intact; every solved challenge is one visible star.
function stars(s,c,definitions){
 const campaigns=definitions||(typeof module!=='undefined'?require('./campaigns.js').campaigns:root.AdventureContent.campaigns);
 return Object.keys(s.ledger).filter(k=>!c||k.startsWith(c+':')).reduce((n,k)=>n+(k.endsWith(':history')?(campaigns.find(a=>a.id===Number(k.split(':')[0]))?.scenes.length||0):1),0);
}
function complete(state,c,index,reward,bypass=false){const s=structuredClone(state),k=sceneKey(c,index);if(!(k in s.ledger)){s.ledger[k]=reward;if(bypass)s.defects.push(k);}return s;}
function importHistory(){const s=fresh();s.active=8;s.imported=true;[5,6,7,10,10,15,20].forEach((n,i)=>{s.ledger[`${i+1}:history`]=n;s.completed.push(i+1);});[1,2,3,3,3,3].forEach((n,i)=>s.ledger[`8:${i}`]=n);s.positions[8]=6;s.hints['8:6']=2;return s;}
function migrateUnderwater(s,campaigns){
 const host=campaigns.find(c=>c.id===24&&c.consolidationVersion===1);if(!host)return s;
 if(s.underwaterProgressVersion!==undefined&&s.underwaterProgressVersion!==1)throw Error('Unsupported underwater save');
 if(s.underwaterProgressVersion===1){if([29,36].some(id=>s.completed.includes(id)||Object.keys(s.ledger).some(k=>k.startsWith(id+':'))))throw Error('Mixed migration versions');return s;}
 const sources=host.sourceScenes;
 if(Object.keys(s.ledger).some(k=>[24,29,36].some(id=>k.startsWith(id+':'))&&!sources.some(source=>k===sceneKey(source.adventure,source.index))))throw Error('Unknown source checkpoint');
 // Reject invalid source rewards instead of repairing corrupt data into credit.
 for(const source of sources){const key=sceneKey(source.adventure,source.index);if(key in s.ledger&&s.ledger[key]!==3)throw Error('Invalid source reward');if(s.completed.includes(source.adventure)&&!(key in s.ledger))throw Error('Missing source credit');const pos=s.positions[source.adventure]??0;if(!Number.isInteger(pos)||pos<0||pos>1||pos===1&&!(key in s.ledger))throw Error('Invalid source position');}
 for(const source of sources){const old=sceneKey(source.adventure,source.index),to=sceneKey(24,source.to);if(old===to)continue;
  for(const name of ['ledger','locals','hints','attempts','manualCompletions']){const obj=s[name];if(obj&&old in obj){if(to in obj)throw Error('Conflicting source checkpoint');obj[to]=obj[old];delete obj[old];}}
  s.defects=s.defects.map(k=>k===old?to:k);
 }
 const involved=[24,29,36],hadProgress=involved.some(id=>s.completed.includes(id)||s.positions[id]>0)||Object.keys(s.ledger).some(k=>k.startsWith('24:'));
 s.completed=s.completed.filter(id=>!involved.includes(id));
 delete s.positions[29];delete s.positions[36];
 if(hadProgress||involved.includes(s.active)){const first=host.scenes.findIndex((_,i)=>!(sceneKey(24,i)in s.ledger));s.positions[24]=first<0?host.scenes.length:first;if(first<0)s.completed.push(24);}
 if([29,36].includes(s.active))s.active=24;
 s.underwaterProgressVersion=1;return s;
}
function restore(raw,campaigns){try{const s=JSON.parse(raw);if(!s||['ledger','positions','locals','hints','attempts'].some(k=>!s[k]||typeof s[k]!=='object'||Array.isArray(s[k])))return null;if(s.version!==1||!['explorer','challenge'].includes(s.difficulty)||!campaigns.some(c=>c.id===s.active)||!s.ledger||!s.positions||!s.locals||!s.hints||!s.attempts||!Array.isArray(s.completed)||!Array.isArray(s.defects)||typeof s.imported!=='boolean')return null;
 if(s.runs!==undefined&&(!s.runs||typeof s.runs!=='object'||Array.isArray(s.runs)||Object.entries(s.runs).some(([id,r])=>!campaigns.some(c=>String(c.id)===id)||(r!=='classic'&&(!r||r.version!==1||typeof r.seed!=='string'||r.seed.length<1||r.seed.length>200)))))return null;
 migrateUnderwater(s,campaigns);
 const allowed={};for(const c of campaigns){allowed[`${c.id}:history`]=c.max;c.scenes.forEach((scene,i)=>allowed[sceneKey(c.id,i)]=scene.reward);const pos=s.positions[c.id]??0;if(!Number.isInteger(pos)||pos<0||pos>c.scenes.length)return null;const historical=`${c.id}:history` in s.ledger;if(historical&&(!s.imported||c.id===8||Object.keys(s.ledger).some(k=>k.startsWith(c.id+':')&&k!==`${c.id}:history`)))return null;for(let i=0;i<pos;i++)if(!historical&&!(sceneKey(c.id,i) in s.ledger))return null;}
 if(Object.entries(s.ledger).some(([k,v])=>allowed[k]!==v)||s.completed.some(id=>!campaigns.some(c=>c.id===id)||ledgerTotal(s,id)!==campaigns.find(c=>c.id===id).max)||Object.values(s.hints).some(n=>!Number.isInteger(n)||n<0||n>20))return null;if(s.expandedProgressVersion!==undefined&&s.expandedProgressVersion!==1)return null;
 if(s.manualCompletions!==undefined&&(!s.manualCompletions||typeof s.manualCompletions!=='object'||Array.isArray(s.manualCompletions)||Object.entries(s.manualCompletions).some(([k,v])=>!(k in allowed)||v!==true)))return null;
 const oldExpansion=s.expandedProgressVersion!==1;
 for(const c of campaigns){if(c.legacySceneCount!==1)continue;let removed=false;
  if(oldExpansion&&sceneKey(c.id,0)in s.ledger)c.scenes.slice(1).forEach((_,i)=>{const k=sceneKey(c.id,i+1);if(k in s.ledger&&!(Number(s.attempts[k])>0)&&s.manualCompletions?.[k]!==true){delete s.ledger[k];removed=true;}});
  const first=c.scenes.findIndex((_,i)=>!(sceneKey(c.id,i)in s.ledger));
  if(first!==-1&&(s.completed.includes(c.id)||removed)){s.completed=s.completed.filter(id=>id!==c.id);s.positions[c.id]=first;}
 }
 s.expandedProgressVersion=1;
 return s;}catch(_){return null;}}
const api={expression,score,codes,magic,jug,jugActions,shortestJug,circuit,mazeMove,shortestMaze,validate,fresh,complete,importHistory,restore,stars,ledgerTotal,sceneKey};
if(typeof module!=='undefined')module.exports=api;root.AdventureEngine=api;
})(typeof window!=='undefined'?window:globalThis);
