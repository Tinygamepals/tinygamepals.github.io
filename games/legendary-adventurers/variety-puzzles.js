(function(root){
'use strict';
const load=(name,global)=>typeof module!=='undefined'?require('./'+name+'.js'):root[global];
const X=load('escape-puzzles','EscapePuzzles'),R=load('reasoning-puzzles','ReasoningPuzzles');
const T=load('tiling-puzzles','TilingPuzzles'),A=load('arithmetic-puzzles','ArithmeticPuzzles'),L=load('layer-puzzles','LayerPuzzles'),W=load('word-puzzles','WordPuzzles'),B=load('tower-puzzles','TowerPuzzles');
const tileTargets=new Set(['7:piano','38:dragon-trade-followup-2','40:rune-security-followup-2','33:tower-network-followup-2','18:circuit']);
const layerTargets={'23:carpet-clues-followup-1':[5,false],'15:power':[6,true],'32:ghost-swap-followup-2':[6,false],'34:stone-bridge-followup-2':[7,false]};
const viewTargets={'28:color-cauldron-followup-1':'front','39:crystal-reactor-followup-1':'right','37:creature-gates-followup-1':'left','31:frost-fold-followup-2':'back'};
const dateTargets=new Set(['10:bridge','23:carpet-clues-followup-2']);
const liarTargets={'13:keeper':3,'15:keeper':4,'16:signal':4,'17:key':5};
const pathTargets=new Set(['21:lava-crossing-followup-1','7:laser','16:route','31:frost-fold-followup-1','34:stone-bridge-followup-1']);
const letters={3:['M','Y','T'],7:['M','X','K'],10:['T','Y','X']};
const balances={13:'flamingo',15:'airplane',8:'star'};
const tiers={Explorer:0,Adventurer:1,Expert:2,Legendary:3};
function random(seed){let h=2166136261;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function shuffle(list,rng){const out=[...list];for(let i=out.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
function dateKey(card){return card.year*10000+card.month*100+card.day;}
function makeDates(seed,tier){
 const rng=random(seed),year=2020+Math.floor(rng()*6),month=2+Math.floor(rng()*8),days=shuffle([3,7,11,14,19,23,27],rng);
 const values=tier===0?[[year,month,days[0]],[year,month+1,days[1]],[year,month+2,days[2]]]:[[year,month,days[0]],[year,month,days[1]],[year,month+1,days[2]],[year+1,1,days[3]]];
 if(tier>=2)values.push([year+2,2,days[4]]);
 let cards=shuffle(values.map(([year,month,day],i)=>({id:'date-'+i,year,month,day,label:month+'/'+day+'/'+year})),rng);
 if(cards.every((card,i)=>!i||dateKey(cards[i-1])<dateKey(card)))cards.reverse();
 return{type:'date-sort',cards,story:'The adventure calendar has lost its labels. Put the event cards back in time order.',prompt:'Arrange the dates from earliest to latest. Dates use month/day/year (M/D/YYYY). Compare years, then months, then days.'};
}
function predicateTrue(predicate,holder){const [kind,a,b]=predicate;return kind==='is'?holder===a:kind==='not'?holder!==a:kind==='either'?holder===a||holder===b:holder!==a&&holder!==b;}
function liarSolutions(p){const out=[];for(let holder=0;holder<p.people.length;holder++){const falseClaims=p.statements.flatMap((claim,i)=>predicateTrue(claim.predicate,holder)?[]:[i]);if(falseClaims.length===1)out.push({holder,liar:p.statements[falseClaims[0]].speaker});}return out;}
function claimText(predicate,people){const [kind,a,b]=predicate;return kind==='is'?'The key is with '+people[a]+'.':kind==='not'?people[a]+' does not have the key.':kind==='either'?'The key is with '+people[a]+' or '+people[b]+'.':'Neither '+people[a]+' nor '+people[b]+' has the key.';}
function makeLiar(seed,count){
 const rng=random(seed),people=shuffle(['Mia','Leo','Ava','Noah','Zoe'],rng).slice(0,count),pool=[];
 for(let a=0;a<count;a++){pool.push(['is',a],['not',a]);for(let b=a+1;b<count;b++)pool.push(['either',a,b],['neither',a,b]);}
 let predicates;
 for(let attempt=0;attempt<256;attempt++){const candidate=shuffle(pool,rng).slice(0,count),trial={people,statements:candidate.map((predicate,i)=>({speaker:people[i],predicate}))};if(new Set(candidate.map(p=>p[0])).size>=2&&liarSolutions(trial).length===1){predicates=candidate;break;}}
 if(!predicates){predicates=[['is',0],['is',1],['not',0]];for(let i=3;i<count;i++)predicates.push(['not',i-1]);predicates=shuffle(predicates,rng);}
 const statements=people.map((speaker,i)=>({speaker,predicate:predicates[i],text:claimText(predicates[i],people)}));
 return{type:'one-liar',people,statements,story:'One silver key is with exactly one of these friends: '+people.join(', ')+'. They each tell you one thing about it.',prompt:'Exactly one friend is telling a lie. Everyone else is telling the truth. Who is lying? Tap that person.'};
}
function scorePath(p,path){
 if(!Array.isArray(path)||path.length<1||path.length>p.width+p.height-1||path[0]!==0)return{valid:false};let score=0;
 for(let i=0;i<path.length;i++){const cell=path[i];if(!Number.isInteger(cell)||cell<0||cell>=p.grid.length||p.grid[cell].kind==='water')return{valid:false};if(i){const previous=path[i-1],right=cell===previous+1&&Math.floor(cell/p.width)===Math.floor(previous/p.width),down=cell===previous+p.width;if(!right&&!down)return{valid:false};score+=p.grid[cell].value;}}
 return{valid:true,score,finished:path.at(-1)===p.grid.length-1};
}
function pathOptimum(p){
 const scores=Array(p.grid.length).fill(-Infinity),minimum=Array(p.grid.length).fill(Infinity),counts=Array(p.grid.length).fill(0),routes=Array(p.grid.length).fill(null);scores[0]=minimum[0]=0;counts[0]=1;routes[0]=[0];
 for(let i=1;i<p.grid.length;i++){if(p.grid[i].kind==='water')continue;for(const previous of [i%p.width?i-1:-1,i>=p.width?i-p.width:-1]){if(previous<0||!counts[previous])continue;const score=scores[previous]+p.grid[i].value;if(score>scores[i]){scores[i]=score;routes[i]=[...routes[previous],i];}minimum[i]=Math.min(minimum[i],minimum[previous]+p.grid[i].value);counts[i]+=counts[previous];}}
 const end=p.grid.length-1;return{score:scores[end],minimum:minimum[end],count:counts[end],route:routes[end]};
}
function makePath(seed,tier){
 const rng=random(seed),width=tier>=3?6:tier>=2?5:4,height=width;
 for(let attempt=0;attempt<128;attempt++){
  const grid=Array.from({length:width*height},()=>({kind:'grass',value:0})),moves=shuffle([...Array(width-1).fill(1),...Array(height-1).fill(width)],rng),safe=new Set([0]);let at=0;for(const move of moves){at+=move;safe.add(at);}const end=grid.length-1;
  const water=shuffle(Array.from({length:grid.length},(_,i)=>i).filter(i=>!safe.has(i)),rng).slice(0,tier>=3?6:tier>=2?4:2);for(const i of water)grid[i]={kind:'water',value:0};
  const available=shuffle(Array.from({length:grid.length},(_,i)=>i).filter(i=>i!==0&&i!==end&&grid[i].kind!=='water'),rng);
  let cursor=0;for(const [kind,value,count]of [['wall',-6,tier>=3?3:tier>=2?2:1],['apple',1,tier>=3?4:tier>=2?3:2],['pear',3,tier>=3?4:tier>=2?3:2]])for(let n=0;n<count;n++)grid[available[cursor++]]={kind,value};
  const p={type:'score-path',width,height,grid,story:'The path is full of fruit, stone walls and puddles. A thoughtful route brings home the most picnic points.',prompt:'Move only right or down to the finish. Apples add 1 point, pears add 3, and crossing a wall subtracts 6. Water cannot be crossed. Find the route that finishes with the most points.'},best=pathOptimum(p);
  if(best.count>=2&&best.score>=4&&best.score-best.minimum>=3)return p;
 }
 throw Error('No valid scored path generated.');
}
const letterInstructions={T:'Stand tall with feet together and stretch both arms straight out to the sides.',Y:'Stand tall with feet together and reach both arms up and out like a fork.',X:'Stand with feet apart and stretch both arms up and out to make four wide points.',M:'Bend both elbows up and out. Point your hands toward the middle to make the zigzag of an M.',K:'Stand tall. Reach one arm up diagonally and stretch one leg gently out to the same side.'};
const balanceInstructions={flamingo:{name:'Flamingo balance',instruction:'Stand on one foot and bend the other knee gently. Stretch your arms out. Hold for 10 seconds.',seated:'Sit tall on a steady chair, stretch your arms out and gently lift one foot. Hold for 10 seconds.'},airplane:{name:'Airplane balance',instruction:'Lean forward a little, stretch both arms out and lift one leg gently behind you. Hold for 10 seconds.',seated:'Sit tall on a steady chair, stretch both arms like wings and lift one foot slightly. Hold for 10 seconds.'},star:{name:'Star balance',instruction:'Stand on one foot, lift the other foot gently to the side and spread your arms into a star. Hold for 10 seconds.',seated:'Sit tall on a steady chair, spread your arms and stretch one leg gently to the side. Hold for 10 seconds.'}};
function makeBooks(seed){
 const rng=random(String(seed)+'|bookshelf-v1'),digits=shuffle('0123456789'.split(''),rng),map=code=>[...code].map(n=>digits[Number(n)]).join('');
 const clues=shuffle([{guess:'2346',exact:0,misplaced:0},{guess:'8201',exact:0,misplaced:3},{guess:'2465',exact:1,misplaced:0},{guess:'7512',exact:1,misplaced:1},{guess:'4130',exact:0,misplaced:2}],rng).map(c=>({...c,guess:map(c.guess)}));
 return{type:'code',answer:map('0815'),clues,codeVersion:'bookshelf-deduction-v1',story:'Whiskers has found five failed attempts at the bookshelf lock. Each note records exactly what matched.',prompt:'Deduce the four-digit bookshelf code. Digits do not repeat, and zero can come first. Each clue gives the exact number in the right spot and the exact number of other matching digits in a wrong spot. All other digits in that attempt are absent. Use all five clues.'};
}
function adapt(base,c,index,seed){
 const reviewed=R.adapt(base,c,index,seed);if(reviewed!==base)return reviewed;
 const escape=X.adapt(base,c,index,seed);if(escape!==base)return escape;
 const id=c.id+':'+c.scenes[index].id,tier=tiers[c.rating.split(' ')[0]]||0,key=String(seed)+'|'+id+'|variety-v1';let p;
 if(id==='37:creature-gates-followup-2'){const pose=['flamingo','airplane','star'][Math.floor(random(key)()*3)];p={type:'balance-pose',pose,...balanceInstructions[pose],story:'The creatures welcome you with their wonderfully wobbly balancing parade.',prompt:'Join their parade: copy the illustrated pose for 10 seconds. Choose standing or seated, and use a steady chair for support if you like. Wobbling is fine—try again for free.'};}
 else if(id==='7:books')return makeBooks(key);
 else if(tileTargets.has(id))p={...T.make(key,tier===3),story:'Fit the patterned floor plates to unlock the next part of the adventure.'};
 else if(layerTargets[id])p=L.make(key,...layerTargets[id]);
 else if(viewTargets[id])p=B.make(key,viewTargets[id],tier===3);
 else if(id==='5:memory')p=W.make(key);
 else if(id==='5:rainbow'){const a=[...base.answer];return{...base,story:'A recipe card holds the bridge clues.',prompt:'A recipe card says: '+a[0]+' before '+a[1]+', then '+a[2]+'. '+a[3]+' follows '+a[2]+', then '+a[4]+', then '+a[5]+'. Tap the cards to build the recipe.'};}
 else if(dateTargets.has(id))p=makeDates(key,tier);
 else if(liarTargets[id])p=makeLiar(key,liarTargets[id]);
 else if(pathTargets.has(id)){try{p=makePath(key,tier);}catch(_){return base;}}
 else if(base.type==='poses'&&letters[c.id]){const rng=random(key),letter=letters[c.id][Math.floor(rng()*letters[c.id].length)];p={type:'letter-charades',letter,instruction:letterInstructions[letter],story:'Your body is a secret letter for a friend to guess.',prompt:'Make the letter with your body. Ask a friend to guess it without looking at the screen. When your friend guesses correctly, check it off.'};}
 else if(base.type==='poses'&&balances[c.id]){const pose=balances[c.id];p={type:'balance-pose',pose,...balanceInstructions[pose],story:'A steady pose helps the team focus. Choose a standing or seated version and take your time.',prompt:'Copy the illustrated pose for 10 seconds. You may use one hand on a steady chair for support. If you wobble, restart and try again.'};}
 else return A.adapt(base,c,index,seed);
 return{...p,varietyVersion:(p.type==='layer-lift'?'layer-labels-v2|':'variety-v1|')+id};
}
function validate(p,value){
 if(X.types.includes(p.type))return X.validate(p,value);
 if(p.type==='tile-fit')return T.validate(p,value);
 if(p.type==='layer-lift')return L.validate(p,value);
 if(p.type==='tower-view')return B.validate(p,value);
 if(p.type==='word-detective')return W.validate(p,value);
 if(p.type==='date-sort'){if(!Array.isArray(value)||value.length!==p.cards.length||new Set(value).size!==value.length)return false;const cards=value.map(id=>p.cards.find(card=>card.id===id));return cards.every(Boolean)&&cards.every((card,i)=>!i||dateKey(cards[i-1])<dateKey(card));}
 if(p.type==='one-liar'){const solutions=liarSolutions(p);return solutions.length===1&&String(value)===solutions[0].liar;}
 if(p.type==='score-path'){const result=scorePath(p,value);return result.valid&&result.finished&&result.score===pathOptimum(p).score;}
 if(p.type==='letter-charades')return !!value&&value.tried===true;
 if(p.type==='balance-pose')return !!value&&value.tried===true&&Number.isFinite(value.heldSeconds)&&value.heldSeconds>=10;
 return false;
}
const api={adapt,validate,makeBooks,makeDates,dateKey,makeLiar,liarSolutions,predicateTrue,makePath,pathOptimum,scorePath};
if(typeof module!=='undefined')module.exports=api;else root.VarietyPuzzles=api;
})(typeof window!=='undefined'?window:globalThis);
