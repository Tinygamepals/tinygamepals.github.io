/**
 * AUTHORITATIVE PUZZLE-FAMILY SPECIFICATIONS
 * General product and UI rules: PRODUCT_GUIDANCE.md, UI_DESIGN_SPEC.md.
 * Update these specifications, implementation and tests together.
 *
 * Exact-total selection (numeric and visual)
 * Exact-total selection difficulty: Explorer uses four numeric items, exactly two selected; Adventurer uses six numeric items, exactly three selected; Expert uses six visual items whose values must be calculated, with an exact total; Legendary uses six visual items, an exact total and multiple explicit selection constraints. Accept every valid combination. 
 * Exact-total selection has two canonical templates: The Lighthouse That Shone Backward — The Three-Crystal Reactor (numeric, shared `board-ui.js` subset_sum); The Day It Rained Maple Syrup — The Super Syrup Sucker 3000 (visual, shared `variety-ui.js` subset-sum). Preserve selection states, common cell scale, explicit Check and no running sum; when any crystal pack exceeds five columns or three rows, use the same compact crystal scale for every pack to keep all crystals inside the unchanged 100×90 canvas; additional constraints are declarative, not a new UI. Difficulty specified above.
 * Exact-total selection never displays automatic running sums, partial correctness or computed deductions.
 *
 * Magic Collection Path (score-path with collectionTheme:'pearls'): canonical The Enchanted Track Map. Explorer/Adventurer/Expert/Legendary use 4×4/4×4/5×5/5×5 with exact small/large/dark counts 4/2/0, 5/3/0, 5/2/3, 6/3/3 (6/8/10/12 total). Values +1/+3/−1 never change. Start and finish are empty. All tiles walkable, right/down only; collect once on entry, signed running total, require exactly one maximum-scoring route and accept only that route. No target or partial correctness hints. Same muted pearl shape, large light pearl bigger, dark pearl same size as small. Show legend only for present types, blank empty/collected cells, green visited cells and moving story character; tap neighbors or use directions, Undo, Reset puzzle, Check answer. Harder boards require a meaningful sacrifice: every optimal route collects a dark pearl and some lower-scoring route collects more positive objects. Keep earned stars; version transient path state when rules change.
 *
 * Numerical maximum path (score-path with collectionTheme:'numbers'): approved Explorer board is 3×3, all intermediate cells positive integers, zero start/finish, no obstacles, one maximum-scoring route. Show moving actor, flag and numbers, running score, shared history and explicit Check. No target or hints that reveal the best route.
 *
 * Exact-budget paths (score-path with integer budget): The Hungry Pumpkin is the canonical UI (`variety-ui.js`, `styles/boards.css`). Explorer 3 columns × 3 rows, Adventurer 4×3, Expert 4×4, Legendary 4×4. Exactly 3/3/3/0 empty intermediate cells respectively; Start and Finish excluded, both zero. Other intermediate cells have positive integer costs. Empty cells cost zero and are walkable, with the same appearance as numbered cells. Only numbers inside cells, no unit captions. Always show running total and target. Visited cells use background highlight only, current cell retains its dot; no lines or checkmarks. Move right/down, Undo, Reset, explicit Check. Require exactly one exact-budget route by exhaustive enumeration; no automatic route deductions. Preserve earned credit. Non-budget score-path maximization remains unchanged.
 */
(function(root){
'use strict';
const load=(name,global)=>typeof module!=='undefined'?require('./'+name+'.js'):root[global];
const X=load('escape-puzzles','EscapePuzzles');
const T=load('tiling-puzzles','TilingPuzzles'),L=load('layer-puzzles','LayerPuzzles'),W=load('word-puzzles','WordPuzzles'),B=load('tower-puzzles','TowerPuzzles');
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
const magicRules={Explorer:[4,4,2,0],Adventurer:[4,5,3,0],Expert:[5,5,2,3],Legendary:[5,6,3,3]};
const magicFallback={
 Explorer:[0,3,0,1,3,0,0,0,1,0,0,0,1,0,1,0],
 Adventurer:[0,1,1,3,1,1,0,0,1,0,0,3,0,0,3,0],
 Expert:[0,-1,0,0,1,0,0,3,0,3,1,0,0,0,-1,1,-1,0,1,1,0,0,0,0,0],
 Legendary:[0,0,0,0,3,0,0,1,0,3,0,-1,1,3,1,-1,1,0,0,-1,0,1,1,0,0]
};
const pearlKind=v=>v===1?'pearl-small':v===3?'pearl-large':v===-1?'pearl-dark':'grass';
function magicPathStats(p){
 const outcomes=[];
 function visit(i,score,positive,dark){
  if(i===p.grid.length-1){outcomes.push({score,positive,dark});return;}
  for(const next of [i%p.width<p.width-1?i+1:-1,i<p.grid.length-p.width?i+p.width:-1]){
   if(next<0)continue;const value=p.grid[next].value;visit(next,score+value,positive+Number(value>0),dark+Number(value<0));
  }
 }
 visit(0,0,0,0);
 const best=Math.max(...outcomes.map(q=>q.score)),minimum=Math.min(...outcomes.map(q=>q.score)),optimal=outcomes.filter(q=>q.score===best);
 return{best,minimum,optimalCount:optimal.length,forcedDark:optimal.every(q=>q.dark>0),tradeoff:outcomes.some(q=>q.score<best&&q.positive>Math.max(...optimal.map(x=>x.positive)))};
}
function validateNumberPathDifficulty(p,rating){
 if(p.collectionTheme!=='numbers')return true;
 if(String(rating).split(' ')[0]!=='Explorer'||p.type!=='score-path'||p.budget!==undefined||p.width!==3||p.height!==3||p.grid?.length!==9||!p.grid.every((c,i)=>c.kind==='stone'&&Number.isSafeInteger(c.value)&&(i===0||i===8?c.value===0:c.value>0)))throw Error('Invalid numerical maximum path');
 const stats=magicPathStats(p);if(stats.optimalCount!==1)throw Error('Numerical maximum path must have one best route');return true;
}
// The approved cross net has top, left, center, right, bottom and tail faces. The three opposite pairs follow the 90-degree folds.
function cubeNetAnswer(p){
 const faces=p.cubeNet?.faces,pairs=[4,3,5,1,0,2];
 if(!Array.isArray(faces)||faces.length!==6||new Set(faces.map(f=>f.label)).size!==6||faces.some(f=>!f.label||!f.icon||!/^#[0-9a-f]{6}$/i.test(f.color)))throw Error('Invalid cube net');
 const target=faces.findIndex(f=>f.label===p.cubeNet.oppositeOf);if(target<0)throw Error('Unknown cube face');return faces[pairs[target]].label;
}
// A shell game tracks its hidden object through position swaps, not through visible markings. Show the initial hat position and ordered swaps with fixed A/B/C labels; optional animation reuses the clue board, then restores the starting clue after a brief pause. Answers stay separate and always available.
function shellGameAnswer(p){let slot=p.shellGame.startIndex;for(const [a,b] of p.shellGame.swaps)if(slot===a)slot=b;else if(slot===b)slot=a;return p.options[slot];}
function validateShellGame(p){if(!p.shellGame)return true;const {startIndex,swaps}=p.shellGame;if(p.type!=='choice'||p.options?.length!==3||new Set(p.options).size!==3||!Number.isInteger(startIndex)||startIndex<0||startIndex>2||!Array.isArray(swaps)||swaps.length!==3||swaps.some(pair=>!Array.isArray(pair)||pair.length!==2||pair[0]===pair[1]||pair.some(x=>!Number.isInteger(x)||x<0||x>2))||p.answers?.length!==1||p.answers[0]!==shellGameAnswer(p))throw Error('Invalid shell game definition');return true;}
// Swipe mirrors expose only the active finger path; separate unmarked gifts are the answer choices.
function validateSwipeGiftMirrors(p){if(!p.swipeGiftMirrors)return true;const gifts=p.giftChoices;if(p.type!=='choice'||!Array.isArray(gifts)||gifts.length!==3||!gifts.every(c=>c.mirror===true&&/^#[0-9a-f]{6}$/i.test(c.color)&&typeof c.value==='string')||new Set(gifts.map(c=>c.value)).size!==3||p.options?.length!==3||!gifts.every(c=>p.options.includes(c.value))||gifts.filter(c=>c.feet).length!==1||p.answers?.length!==1||p.answers[0]!==gifts.find(c=>c.feet).value)throw Error('Invalid swipe gift mirrors');return true;}
function validateCubeNet(p){if(!p.cubeNet)return true;const answer=cubeNetAnswer(p);if(p.type!=='choice'||p.answers?.length!==1||p.answers[0]!==answer||p.options?.length!==3||new Set(p.options).size!==3||!p.options.includes(answer)||p.options.some(o=>o===p.cubeNet.oppositeOf||!p.cubeNet.faces.some(f=>f.label===o)))throw Error('Invalid cube net choices');return true;}
function validateMagicPathDifficulty(p,rating){
 if(p.collectionTheme!=='pearls')return true;
 const rule=magicRules[String(rating).split(' ')[0]];
 if(!rule||p.type!=='score-path'||p.budget!==undefined||p.width!==rule[0]||p.height!==rule[0]||!Array.isArray(p.grid)||p.grid.length!==p.width*p.height||!p.grid.every(c=>c&&[0,1,3,-1].includes(c.value)&&c.kind===pearlKind(c.value))||p.grid[0].value!==0||p.grid.at(-1).value!==0||[1,3,-1].some((v,i)=>p.grid.filter(c=>c.value===v).length!==rule[i+1]))throw Error('Invalid magic collection path difficulty');
 const stats=magicPathStats(p);
 if(stats.optimalCount!==1||stats.best<4||stats.best-stats.minimum<3||rule[3]&&(!stats.forcedDark||!stats.tradeoff))throw Error('Magic collection path lacks meaningful route choices');
 return true;
}
function makeMagicPath(seed,rating){
 const tier=String(rating).split(' ')[0],rule=magicRules[tier];
 if(!rule)throw Error('Unknown magic collection tier');
 const [width,small,large,dark]=rule,rng=random(String(seed)+'|magic-pearls-v2');
 const build=values=>({type:'score-path',collectionTheme:'pearls',width,height:width,grid:values.map(value=>({kind:pearlKind(value),value})),prompt:'Move right or down. Reach the treasure chest with the most magic.',activityHints:['Compare routes before moving. A large pearl is worth three small pearls.',...(dark?['Sometimes losing one magic lets you collect more magic later.']:[])]});
 const values=[...Array(small).fill(1),...Array(large).fill(3),...Array(dark).fill(-1),...Array(width*width-2-small-large-dark).fill(0)];
 for(let attempt=0;attempt<256;attempt++){
  const p=build([0,...shuffle(values,rng),0]),stats=magicPathStats(p);
  if(stats.optimalCount===1&&stats.best>=4&&stats.best-stats.minimum>=3&&(!dark||stats.forcedDark&&stats.tradeoff))return p;
 }
 const p=build(magicFallback[tier]);validateMagicPathDifficulty(p,tier);return p;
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
const letterInstructions={T:'Stand tall with feet together and stretch both arms straight out to the sides.',Y:'Stand tall with feet together and reach both arms up and out like a fork.',X:'Stand with feet apart and stretch both arms up and out to make four wide points.',M:'Bend both elbows up and out. Point your hands toward the middle to make the zigzag of an M.',K:'Stand tall. Reach one arm up diagonally and stretch one leg gently out to the same side.',I:'Stand tall with feet together and stretch both arms straight up, close together.',L:'Stand tall with one arm straight up and the other arm pointing straight out to the side.',V:'Stand with feet apart and stretch both arms up and out to make a V.'};
const balanceInstructions={flamingo:{name:'Flamingo balance',instruction:'Stand on one foot and bend the other knee gently. Stretch your arms out. Hold for 10 seconds.',seated:'Sit tall on a steady chair, stretch your arms out and gently lift one foot. Hold for 10 seconds.'},airplane:{name:'Airplane balance',instruction:'Lean forward a little, stretch both arms out and lift one leg gently behind you. Hold for 10 seconds.',seated:'Sit tall on a steady chair, stretch both arms like wings and lift one foot slightly. Hold for 10 seconds.'},star:{name:'Star balance',instruction:'Stand on one foot, lift the other foot gently to the side and spread your arms into a star. Hold for 10 seconds.',seated:'Sit tall on a steady chair, spread your arms and stretch one leg gently to the side. Hold for 10 seconds.'}};
function makeBooks(seed){
 const rng=random(String(seed)+'|bookshelf-v1'),digits=shuffle('0123456789'.split(''),rng),map=code=>[...code].map(n=>digits[Number(n)]).join('');
 const clues=shuffle([{guess:'2346',exact:0,misplaced:0},{guess:'8201',exact:0,misplaced:3},{guess:'2465',exact:1,misplaced:0},{guess:'7512',exact:1,misplaced:1},{guess:'4130',exact:0,misplaced:2}],rng).map(c=>({...c,guess:map(c.guess)}));
 return{type:'code',answer:map('0815'),clues,codeVersion:'bookshelf-deduction-v1',story:'Whiskers has found five failed attempts at the bookshelf lock. Each note records exactly what matched.',prompt:'Deduce the four-digit bookshelf code. Digits do not repeat, and zero can come first. Each clue gives the exact number in the right spot and the exact number of other matching digits in a wrong spot. All other digits in that attempt are absent. Use all five clues.'};
}
function generate(base,config,seed){const id=config.namespace,tier=config.level,key=String(seed)+'|'+id+'|variety-v1',kind=config.kind;let p;
 if(kind==='random-balance'){const pose=['flamingo','airplane','star'][Math.floor(random(key)()*3)];p={type:'balance-pose',pose,...balanceInstructions[pose],story:'The creatures welcome you with their wonderfully wobbly balancing parade.',prompt:'Join their parade: copy the illustrated pose for 10 seconds. Choose standing or seated, and use a steady chair for support if you like. Wobbling is fine—try again for free.'};}
 else if(kind==='books')return makeBooks(key);
 else if(kind==='tiles')p={...T.make(key,tier),story:'Fit the patterned floor plates to unlock the next part of the adventure.'};
 else if(kind==='layers')p=L.make(key,...config.args);
 else if(kind==='view')p=B.make(key,config.side,tier===3);
 else if(kind==='word')p=W.make(key);
 else if(kind==='rainbow'){const a=[...base.answer];return{...base,story:'A recipe card holds the bridge clues.',prompt:'A recipe card says: '+a[0]+' before '+a[1]+', then '+a[2]+'. '+a[3]+' follows '+a[2]+', then '+a[4]+', then '+a[5]+'. Tap the cards to build the recipe.'};}
 else if(kind==='dates')p=makeDates(key,tier);
 else if(kind==='liar')p=makeLiar(key,config.speakers);
 else if(kind==='path'){try{p=makePath(key,tier);}catch(_){return base;}}
 else if(kind==='letter'){const rng=random(key),letter=config.letters[Math.floor(rng()*config.letters.length)];p={type:'letter-charades',letter,instruction:letterInstructions[letter],story:'Your body is a secret letter for a friend to guess.',prompt:'Make the letter with your body. Ask a friend to guess it without looking at the screen. When your friend guesses correctly, check it off.'};}
 else if(kind==='balance'){const pose=config.pose;p={type:'balance-pose',pose,...balanceInstructions[pose],story:'A steady pose helps the team focus. Choose a standing or seated version and take your time.',prompt:'Copy the illustrated pose for 10 seconds. You may use one hand on a steady chair for support. If you wobble, restart and try again.'};}
 else return base;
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
 if(p.type==='score-path'){const result=scorePath(p,value);return result.valid&&result.finished&&result.score===(Number.isInteger(p.budget)?p.budget:pathOptimum(p).score);}
 if(p.type==='letter-charades')return !!value&&value.tried===true;
 if(p.type==='balance-pose')return !!value&&value.tried===true&&Number.isFinite(value.heldSeconds)&&value.heldSeconds>=10;
 return false;
}
function exactBudgetRoutes(p){
 const found=[];function visit(at,path,sum){if(at===p.grid.length-1){if(sum===p.budget)found.push(path);return;}if(at%p.width<p.width-1)visit(at+1,[...path,at+1],sum+p.grid[at+1].value);if(at<p.grid.length-p.width)visit(at+p.width,[...path,at+p.width],sum+p.grid[at+p.width].value);}
 visit(0,[0],0);return found;
}
function validateBudgetDifficulty(p,rating){
 if(p.type!=='score-path'||p.budget===undefined)return true;
 const rule=({Explorer:[3,3,3],Adventurer:[4,3,3],Expert:[4,4,3],Legendary:[4,4,0]})[String(rating).split(' ')[0]];
 if(!rule||p.width!==rule[0]||p.height!==rule[1]||!Number.isSafeInteger(p.budget)||p.budget<1||!Array.isArray(p.grid)||p.grid.length!==p.width*p.height||!p.grid.every(c=>c?.kind==='stone'&&Number.isSafeInteger(c.value)&&c.value>=0)||p.grid[0].value!==0||p.grid.at(-1).value!==0||p.grid.slice(1,-1).filter(c=>c.value===0).length!==rule[2]||p.hideRunningSum===true)throw Error('Invalid exact-budget path difficulty');
 if(exactBudgetRoutes(p).length!==1)throw Error('Exact-budget path must have one solution');return true;
}
function budgetRoute(p){
 const target=Number.isInteger(p.budget)?p.budget:pathOptimum(p).score;
 let found=null;
 const visit=(at,route)=>{
  if(found)return;
  if(at===p.grid.length-1){if(scorePath(p,route).score===target)found=route;return;}
  const x=at%p.width,y=Math.floor(at/p.width);
  for(const next of [x+1<p.width?at+1:-1,y+1<p.height?at+p.width:-1])if(next>=0&&p.grid[next].kind!=='water')visit(next,[...route,next]);
 };
 visit(0,[0]);return found;
}
const api={generate,validate,validateNumberPathDifficulty,shellGameAnswer,validateShellGame,validateSwipeGiftMirrors,cubeNetAnswer,validateCubeNet,makeMagicPath,validateMagicPathDifficulty,magicPathStats,makeBooks,makeDates,dateKey,makeLiar,liarSolutions,predicateTrue,makePath,pathOptimum,scorePath,budgetRoute,exactBudgetRoutes,validateBudgetDifficulty};
if(typeof module!=='undefined')module.exports=api;else root.VarietyPuzzles=api;
})(typeof window!=='undefined'?window:globalThis);
