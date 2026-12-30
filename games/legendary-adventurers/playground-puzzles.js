(function(root){'use strict';
// Shared miniature playground puzzles use deterministic, untimed spatial reasoning.
// The authored reference and the answer must agree with the same pure rules used by the UI.
function shapeKey(h){
 const cells=[];h.forEach((row,y)=>row.forEach((n,x)=>{for(let z=0;z<n;z++)cells.push([x,y,z]);}));
 const keys=[];let c=cells;for(let i=0;i<4;i++){const x0=Math.min(...c.map(v=>v[0])),y0=Math.min(...c.map(v=>v[1]));keys.push(c.map(([x,y,z])=>[x-x0,y-y0,z].join(',')).sort().join(';'));c=c.map(([x,y,z])=>[-y,x,z]);}return keys.sort()[0];
}
// Bouncing-path family: failed launches return to the start after showing the route; successful launches keep the object at the goal. Pad settings survive either result.
function cannonPath(spec,pads){
 let [x,y]=spec.start,dx=1,dy=0;const path=[[x,y]],seen=new Set();
 while(true){if(x===spec.goal[0]&&y===spec.goal[1])return {path,won:true};const k=[x,y,dx,dy].join(',');if(seen.has(k)||path.length>spec.width*spec.height*4)return {path,won:false};seen.add(k);
  const i=spec.pads.findIndex(([a,b])=>a===x&&b===y);if(i>=0)[dx,dy]=pads[i]?[dy,dx]:[-dy,-dx];
  x+=dx;y+=dy;if(x<0||y<0||x>=spec.width||y>=spec.height)return {path,won:false};path.push([x,y]);}
}
// Up brings the front face to the top; down brings the top face forward. Animation uses the same directions.
function turnCube(q,d){const [t,f,r,b,a,l]=q;switch(d){case'up':return[f,b,r,a,t,l];case'down':return[a,t,r,f,b,l];case'left':return[t,r,a,b,l,f];case'right':return[t,l,f,b,r,a];default:return [...q];}}
function cubeOrientations(initial){const out=[[...initial]],seen=new Set([initial.join(',')]);for(let i=0;i<out.length;i++)for(const d of ['up','down','left','right']){const next=turnCube(out[i],d),key=next.join(',');if(!seen.has(key)){seen.add(key);out.push(next);}}return out;}
// A merge conserves the number of original snowflakes; freed slots do not restore the allowance.
const snowMergeCanAdd=(slots,limit=slots.length)=>slots.includes(null)&&slots.reduce((sum,stage)=>sum+(stage===null?0:2**stage),0)<limit;
function snowMergeAct(slots,action,limit=slots.length){const next=[...slots];if(action.kind==='add'){if(snowMergeCanAdd(next,limit))next[next.indexOf(null)]=0;}else if(action.kind==='drop'){const {from,to}=action;if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||to<0||from>=next.length||to>=next.length||from===to||next[from]===null)return next;if(next[to]===null){next[to]=next[from];next[from]=null;}else if(next[to]===next[from]&&next[to]<4){next[to]++;next[from]=null;}}return next;}
// Glove choices reveal the actual intermediate creatures immediately; the unique completed path must reach the goal after exactly four transformations.
function gloveTrace(spec,tokens){const out=[spec.start];for(const t of tokens){const row=spec.rows.find(r=>r[0]===out.at(-1));if(!row||!['blue','purple'].includes(t))return [];out.push(row[t==='blue'?1:2]);}return out;}
// Word-bank ciphers expose unlabeled symbol rows. Check every possible word order, not just the authored pairing.
function cipherSolutions(spec){
 const words=spec.words.map(([word])=>word),codes=spec.words.map(([,row])=>row),answers=new Set();
 function visit(i,left,map,reverse){
  if(i===codes.length){if(spec.message.every(c=>map.has(c)))answers.add(spec.message.map(c=>map.get(c)).join(''));return;}
  for(const word of left){if(word.length!==codes[i].length)continue;const m=new Map(map),r=new Map(reverse);let valid=true;for(let j=0;j<word.length;j++){const c=codes[i][j],letter=word[j];if((m.has(c)&&m.get(c)!==letter)||(r.has(letter)&&r.get(letter)!==c)){valid=false;break;}m.set(c,letter);r.set(letter,c);}if(valid)visit(i+1,left.filter(w=>w!==word),m,r);}
 }
 visit(0,words,new Map(),new Map());return [...answers];
}
const cipherEntry=(value,length)=>String(value).toUpperCase().replace(/[^A-Z]/g,'').slice(0,length);
function definition(p){
 const fail=()=>{throw Error('Invalid playground puzzle: '+p.prompt);};let correct;
 if(p.blockMatch){const m=p.blockMatch,valid=h=>Array.isArray(h)&&h.length>0&&h.length<=3&&h.every(row=>Array.isArray(row)&&row.length>0&&row.length<=3&&row.every(n=>Number.isInteger(n)&&n>=0&&n<=3))&&h.flat().some(Boolean);if(!valid(m.target)||!Array.isArray(m.models)||m.models.length!==3||!m.models.every(valid)||p.options.length!==3)fail();correct=m.models.flatMap((h,i)=>shapeKey(h)===shapeKey(m.target)?[p.options[i]]:[]);}
 if(p.woolCannon){const s=p.woolCannon,valid=pt=>Array.isArray(pt)&&pt.length===2&&pt.every(Number.isInteger)&&pt[0]>=0&&pt[0]<s.width&&pt[1]>=0&&pt[1]<s.height;if(s.width!==4||s.height!==4||!valid(s.start)||!valid(s.goal)||s.pads.length!==2||!s.pads.every(valid)||s.initial.length!==2||!s.initial.every(n=>n===0||n===1)||new Set([s.start,s.goal,...s.pads].map(x=>x.join())).size!==4)fail();correct=['00','01','10','11'].filter(k=>cannonPath(s,k.split('').map(Number)).won);if(cannonPath(s,s.initial).won)fail();}
 if(p.xrayBlocks){const {cards,target}=p.xrayBlocks;if(cards.length!==6||p.options.length!==6||!cards.every(c=>/^#[0-9a-f]{6}$/i.test(c.color)&&typeof c.stripe==='boolean'&&typeof c.symbol==='string'))fail();correct=cards.flatMap((c,i)=>c.color===target.color&&c.stripe===target.stripe&&c.symbol===target.symbol?[p.options[i]]:[]);}
 if(p.turnCube){const {initial,target,colors}=p.turnCube;if(initial.length!==6||new Set(initial).size!==6||!initial.every(c=>/^#[0-9a-f]{6}$/i.test(colors[c]))||target.length!==6)fail();const keys=cubeOrientations(initial).map(q=>q.join(','));if(keys.length!==24||keys.some(k=>!p.options.includes(k))||!keys.includes(target.join(','))||target.join(',')===initial.join(','))fail();correct=[target.join(',')];}
 if(correct&&(correct.length!==1||p.answers?.length!==1||p.answers[0]!==correct[0]||!p.options.includes(correct[0])))fail();
 if(p.stackBlocks){const {pieces,clues}=p.stackBlocks;if(p.type!=='sequence'||pieces.length!==4||new Set(pieces.map(c=>c.id)).size!==4||!pieces.every(c=>c.icon&&c.label&&/^#[0-9a-f]{6}$/i.test(c.color))||!Array.isArray(clues)||!clues.length||p.answer.length!==4||new Set(p.answer).size!==4||!p.answer.every(id=>pieces.some(c=>c.id===id)))fail();}
 if(p.symbolCipher){const spec=p.symbolCipher;if(!Array.isArray(spec.words)||spec.words.length!==3||new Set(spec.words.map(([w])=>w)).size!==3||spec.words.some(([word,codes])=>!/^[A-Z]+$/.test(word)||word.length!==codes.length)||!Array.isArray(spec.message)||!spec.message.length)fail();const answers=cipherSolutions(spec);if(answers.length!==1||answers[0]!==p.answer)fail();}
 if(p.snowMerge){const {columns,rows,stages,maxSnowflakes,questions}=p.snowMerge;if(columns!==4||rows!==2||stages!==5||maxSnowflakes!==8||questions.length!==1||p.answer!==String(2**(stages-1)))fail();}
 if(p.gloveTransforms){const g=p.gloveTransforms;if(g.rows.length!==5||g.steps!==4||new Set(g.rows.map(r=>r[0])).size!==5||g.rows.some(r=>r.length!==3||r.some(v=>!g.rows.some(t=>t[0]===v))))fail();const paths=Array.from({length:2**g.steps},(_,i)=>Array.from({length:g.steps},(_,j)=>(i>>(g.steps-j-1))&1?'purple':'blue')).filter(t=>gloveTrace(g,t).at(-1)===g.end);if(paths.length!==1||paths[0].join()!==p.answer.join())fail();}
 if(p.cloakMystery){const cards=p.cloakMystery.cards;if(cards.length!==4||p.options.length!==4)fail();const matches=cards.flatMap((card,i)=>card.crumbs&&cards.filter(c=>c.not!==undefined?i!==c.not:i===c.is).length===1?[p.options[i]]:[]);if(matches.length!==1||matches[0]!==p.answers[0])fail();}
 return true;
}
const api={shapeKey,cannonPath,turnCube,cubeOrientations,snowMergeAct,snowMergeCanAdd,gloveTrace,cipherSolutions,cipherEntry,definition};if(typeof module!=='undefined')module.exports=api;root.PlaygroundPuzzles=api;
})(typeof window!=='undefined'?window:globalThis);
