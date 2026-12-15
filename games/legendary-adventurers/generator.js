(function(root){
'use strict';
const E=typeof module!=='undefined'?require('./engine.js'):root.AdventureEngine,S=typeof module!=='undefined'?require('./solo-challenges.js'):root.SoloChallenges,V=typeof module!=='undefined'?require('./variety-puzzles.js'):root.VarietyPuzzles;
let nonce=0;
function newSeed(){const bytes=new Uint32Array(4);if(root.crypto?.getRandomValues)root.crypto.getRandomValues(bytes);else for(let i=0;i<4;i++)bytes[i]=Math.floor(Math.random()*4294967296);return `${Date.now().toString(36)}-${++nonce}-${Array.from(bytes,n=>n.toString(36)).join('-')}`;}
function random(seed){let h=2166136261;for(const c of seed)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296;};}
function make(base,config,seed){
 if(base.fixed)return {...structuredClone(base),generated:false};
 const p=structuredClone(base),rng=random(`${seed}|${config.namespace}|${base.type}|v1`),int=(a,b)=>a+Math.floor(rng()*(b-a+1)),pick=a=>a[int(0,a.length-1)],shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=int(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
 const kind=config.kind;
 const number=(prompt,answer,hints)=>Object.assign(p,{prompt,answer,hints,solution:String(answer)});
 const order=(prompt,answer,hints)=>Object.assign(p,{prompt,answer,hints,solution:answer.join(', ')});
 if(p.type==='number'){
  const a=int(2,9),b=int(2,9),extra=int(1,6);
  if(p.dynamicMath){const {kind,noun,container}=p.dynamicMath;if(kind==='multiply')number(`There are ${a} ${container} with ${b} ${noun} each. How many ${noun} altogether?`,a*b,[`Find ${a} × ${b}.`,`Add ${b}, ${a} times.`]);else if(kind==='divide')number(`Share ${a*b} ${noun} equally among ${a} ${container}. How many ${noun} per group?`,b,[`Find ${a*b} ÷ ${a}.`,`${a} × ${b} = ${a*b}.`]);else if(kind==='mix')number(`There are ${a} ${container} with ${b} ${noun} each, plus ${extra} extra ${noun}. How many altogether?`,a*b+extra,[`First find ${a} × ${b}.`,`Then add ${extra} to ${a*b}.`]);else if(kind==='pattern'){const start=int(1,9),step=int(2,9),terms=Array.from({length:5},(_,i)=>start+i*step);number(`What comes next? ${terms.join(', ')}, __`,start+5*step,[`Add ${step} each time.`,`Add ${step} to ${terms[4]}.`]);}}
  else if(kind==='pattern'){const start=int(1,9),step=int(2,9),terms=Array.from({length:5},(_,i)=>start+i*step);number(`What comes next? ${terms.join(', ')}, __`,start+5*step,[`The pattern adds ${step} each time.`,`Add ${step} to ${terms[4]}.`]);}
  else if(kind==='fruit')number(`Mango packs ${a} baskets with ${b} mangoes each, plus ${extra} extra mangoes. How many mangoes?`,a*b+extra,[`First find ${a} × ${b}.`,`Then add ${extra} to ${a*b}.`]);
  else if(kind==='wisdom')number(`${a} owls each carry ${b} letters. How many letters altogether?`,a*b,[`Find ${a} × ${b}.`,`Add ${b}, ${a} times.`]);
  else if(kind==='candies')number(`Share ${6*b} candies equally among 6 lanterns. How many per lantern?`,b,[`Find ${6*b} ÷ 6.`,`6 × ${b} = ${6*b}.`]);
  else if(kind==='marbles'){p.story=`Mr Hops has ${a*b+extra} marbles. He gives ${extra} away, then makes groups of ${a}.`;number(`How many groups of ${a} can he make from the marbles left?`,b,[`${a*b+extra} − ${extra} = ${a*b}.`,`Now find ${a*b} ÷ ${a}.`]);}
  else if(kind==='lanterns')number(`Each of the 6 lanterns needs ${b} light crystals. How many crystals do they need altogether?`,6*b,[`Multiply 6 by ${b}.`,`Three lanterns need ${3*b}; double that for six.`]);
 }
 else if(p.type==='expression'&&p.make24Pool){const deck=pick([{cards:[1,2,3,9],solution:'3*9-1-2'},{cards:[2,4,5,6],solution:'5*6-4-2'},{cards:[2,3,7,7],solution:'7*2+7+3'},{cards:[2,3,4,8],solution:'(2+4-3)*8'}]);p.operands=shuffle(deck.cards);p.solution=deck.solution;p.prompt=`Use ${p.operands.join(', ')} once each to make 24. Use +, −, ×, ÷ and brackets.`;}
 else if(p.type==='expression'){p.operands=[int(2,5),int(2,5),int(2,5)];p.target=p.operands.reduce((a,b)=>a*b,1);p.prompt=`Use ${p.operands.join(', ')} once each to make ${p.target}. Use +, −, ×, ÷, and brackets.`;p.solution=p.operands.join('*');p.hints=['Try multiplying the number cards.',`${p.operands[0]} × ${p.operands[1]} = ${p.operands[0]*p.operands[1]}; then use ${p.operands[2]}.`];}
 else if(p.type==='memory'){p.items=shuffle(p.memoryBank||['key','moon','book','bell','leaf','cup','star','hat','shell','apple','frog','cake','bird','fish','boat','kite','sock','drum','ring','pear','lamp','coin','rose','wand']).slice(0,p.items.length);p.answer=[...p.items];p.solution=p.items.join(', ');p.hints=['Group the objects into pairs.',`The first two are ${p.items.slice(0,2).join(' and ')}.`];}
 else if(p.type==='code'){
  if(p.clues){const digits=shuffle('0123456789'.split('')),map=s=>s.split('').map(n=>digits[Number(n)]).join('');p.answer=map(base.answer);p.clues=base.clues.map(clue=>({...clue,guess:map(clue.guess)}));p.hints=[`${map('738').split('').join(', ')} are absent. The first digit is ${p.answer[0]}.`,`The last digit is ${p.answer[2]}: ${p.answer[0]} _ ${p.answer[2]}.`,`The middle digit is ${p.answer[1]}: ${p.answer.split('').join(' ')}.`];p.solution=p.answer;}
  else {p.answer=Array.from({length:4},(_,i)=>kind==='zero-code'&&i===0?'0':String(int(0,9))).join('');p.prompt=`Read the digits in order: ${p.answer.split('').map((n,i)=>`${n} ${['stars','bats','candles','moons'][i]}`).join(', ')}. Type all four digits, including any zeros.`;p.hints=['Use one digit for each group, in the same order.',`Start with ${p.answer.slice(0,2)}, then ${p.answer.slice(2)}.`];p.solution=p.answer;}
 }
 else if(p.type==='sequence'){
  if(kind==='rainbow'){const colors=shuffle(p.answer);order(`The bridge recipe says: ${colors.join(', then ')}. Type the colors in that order.`,colors,[`Start ${colors.slice(0,3).join(', ')}.`,`Finish ${colors.slice(3).join(', ')}.`]);}
  else if(kind==='melody'){const first=shuffle(['Red','Green','Blue','Purple','Yellow']),notes=[...first,...[...first].reverse()];order(`The melody goes forward and back: ${notes.join(', ')}. Type or tap that melody.`,notes,['The second half mirrors the first.',`Start ${first.join(', ')}.`]);}
  else if(kind==='wheel'){const a=int(2,8),b=int(2,8),d=int(2,8);order(`Basket A: ${a} × 2. Basket B: ${b*3} ÷ 3. Basket C: ${d*2} ÷ 2. Type A, B, C.`,[String(a*2),String(b),String(d)],['Solve one basket at a time.',`The first two are ${a*2} and ${b}.`]);}
  else if(kind==='diary'){const labels=shuffle(['A','B','C','D']);p.story=`${labels[0]}: wake up. ${labels[1]}: eat breakfast. ${labels[2]}: visit the carnival. ${labels[3]}: go to sleep.`;order('Put the diary pages in the order of a normal day. Type the letters.',labels,[`Start with waking up: ${labels[0]}.`,'Breakfast comes before the carnival; sleep comes last.']);}
  else if(config.instructionSequence){const orderList=shuffle(p.answer);p.story=`${config.guide} finds a fresh instruction card. Read the card together to open the next gate.`;order(`The card says: ${orderList.join(', ')}. Type or tap the words in that order.`,orderList,[`Start ${orderList.slice(0,2).join(', ')}.`,`The full order is ${orderList.join(', ')}.`]);}
 }
 else if(p.type==='logic'){
  const names=shuffle(['Amber','Bramble','Clover','Dewdrop','Echo','Fern']).slice(0,3),[a,b,d]=names;
  p.story=`${a} says: “${b} has the key.” ${b} says: “I do not have the key.” ${d} says: “${a} does not have the key.” Exactly one tells the truth.`;
  p.prompt=`Who has the key? Only ${names.join(', ')} can have it.`;p.options=shuffle(names);p.answers=[a];p.solution=a;p.logicNames=names;p.hints=[`${a} and ${b} say opposite things, so one must be truthful.`,`${d} must be lying. That means ${a} has the key.`];
 }
 else if(kind==='cupcakes'){const n=int(1,8);p.prompt=`Boxes ${Array.from({length:8},(_,i)=>i+1).filter(i=>i!==n).join(', ')} weigh 10 g each. Box ${n} weighs 12 g. Which box is heavier?`;p.options=shuffle(Array.from({length:8},(_,i)=>String(i+1)));p.answers=[String(n)];p.solution=String(n);p.hints=['Compare each weight to 10.',`Box ${n} weighs 12 g, which is greater than 10 g.`];p.after='A tiny silver star becomes your next clue.';}
 else if(p.type==='grid'){
  let board=[8,1,6,3,5,7,4,9,2];for(let i=0,n=int(0,3);i<n;i++)board=[board[6],board[3],board[0],board[7],board[4],board[1],board[8],board[5],board[2]];if(rng()<.5)board=[board[2],board[1],board[0],board[5],board[4],board[3],board[8],board[7],board[6]];
  p.answer=board;p.givens=Array(9).fill(0);for(const i of shuffle([0,1,2,3,4,5,6,7,8]).slice(0,3))p.givens[i]=board[i];p.solution=[0,3,6].map(i=>board.slice(i,i+3).join(' ')).join(' / ');p.prompt+=' Three starter numbers are fixed for this puzzle.';p.hints=['Put 5 in the center. Opposite numbers add to 10.',`One working first row is ${board.slice(0,3).join(', ')}.`];
 }
 else if(p.type==='rotation'&&!p.networks){
  const moves=shuffle([1,1,3,3]),path=[0];for(const move of moves)path.push(path.at(-1)+move);p.ports=Array.from({length:9},()=>pick([[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]));
  const direction=(a,b)=>b-a===1?1:b-a===-1?3:b-a===3?2:0;
  path.forEach((tile,i)=>p.ports[tile]=[i===0?3:direction(tile,path[i-1]),i===path.length-1?1:direction(tile,path[i+1])]);p.answer=Array(9).fill(0);do{p.initial=Array.from({length:9},()=>int(0,3));}while(E.circuit(p,p.initial));p.hints=[`Try a path through tiles ${path.map(n=>n+1).join(', ')}.`,`Tile 1 needs a path left and ${path[1]===1?'right':'down'}. Tile 9 needs a path ${path.at(-2)===7?'left':'up'} and right.`];p.solution=`Connect tiles ${path.map(n=>n+1).join(', ')}. Show a solution arranges a working path.`;
 }
 else if(p.type==='maze'&&!p.orderedPath){
  const moves=shuffle(['right','right','right','right','down','down','down','down']),path=[[0,0]];for(const move of moves){const [x,y]=path.at(-1);path.push(move==='right'?[x+1,y]:[x,y+1]);}const candidates=[];for(let y=0;y<5;y++)for(let x=0;x<5;x++)if(!path.some(v=>v[0]===x&&v[1]===y))candidates.push([x,y]);p.walls=shuffle(candidates).slice(0,int(6,10));const route=E.shortestMaze(p);p.solution=route.join(', ');p.hints=[`Try ${route.slice(0,3).join(', ')} first.`,`A working route is ${route.join(', ')}.`];
 }
 // Vary presentation for fixed, evidence-based decisions without changing their meaning.
 if(p.type==='choice'&&p.options)p.options=shuffle(p.options);
 p.generated=JSON.stringify(p)!==JSON.stringify(base);return p;
}

// Password families describe reasoning, not difficulty tiers. Keep existing authored
// variants and use opt-in generation only where the scene supplies the rules.
function decodingFamily(p){if(p.type==='escape-cipher'||p.cipherFamily)return 'secret-cipher';if(p.type==='reasoning'&&['star-chart','frozen-postal-map','lighthouse-storage-chart'].includes(p.roomID))return 'coordinate-decoding';if(p.type==='code'&&p.clues)return 'digit-position';if(p.type==='code'&&(p.availableDigits||p.listening||p.numberFamily))return 'number-relationship';return null;}
function randomPositionCode(p,seed){const rng=random(seed+'|position-clues-v1'),pool=[];for(let i=0;i<1000;i++){const s=String(i).padStart(3,'0');if(new Set(s).size===3)pool.push(s);}const answer=pool[Math.floor(rng()*pool.length)],mode=p.matchMode;let remaining=pool.slice(),clues=[];for(let step=0;remaining.length>1&&step<12;step++){let best=null;for(let j=0;j<80;j++){const guess=pool[Math.floor(rng()*pool.length)];if(guess===answer||clues.some(c=>c.guess===guess))continue;const score=E.score(answer,guess);if(score.exact===3)continue;const matches=remaining.filter(code=>{const q=E.score(code,guess);return q.exact===score.exact&&(mode==='position-only'||q.misplaced===score.misplaced);});if(matches.length<remaining.length&&(!best||matches.length<best.matches.length))best={guess,score,matches};}if(!best)break;clues.push({guess:best.guess,exact:best.score.exact,...(mode==='position-only'?{}:{misplaced:best.score.misplaced})});remaining=best.matches;}if(remaining.length!==1||remaining[0]!==answer||clues.length<2||E.codes(clues,mode).length!==1)return p;if(mode==='position-only'){if(clues.length>3)return p;while(clues.length<3){const guess=pool.find(q=>q!==answer&&!clues.some(c=>c.guess===q));clues.push({guess,exact:E.score(answer,guess).exact});}}return {...p,answer,clues,activityHints:['Compare the attempts that have digits in common.','Check a possible code against every clue.'],solution:answer};}

function puzzle(scene,{seed,sceneId,mode='explorer',adventure}){
 const config=scene.generator||{},base=mode==='challenge'&&scene.challenge?scene.challenge:scene.puzzle,key=seed+'|'+sceneId+'|'+mode;
 const variants=config.fixed&&Array.isArray(config.variants)&&config.variants.length?[base,...config.variants]:null;
 const chosen=variants?variants[Math.floor(random(`${seed}|${sceneId}|authored-variants-v1`)()*variants.length)]:base;
 let p=config.fixed?structuredClone(chosen):make(base,config.base||{},key);
 if(!config.fixed){p=S.generate(p,{...config.solo,tier:adventure?.rating?.split(' ')[0]},key);const v=config.variation;
 if(v&&(!v.onlyPoses||p.type==='poses')){if(v.family==='reasoning')p=load('reasoning-puzzles','ReasoningPuzzles').generate(p,v,key);else if(v.family==='escape')p=load('escape-puzzles','EscapePuzzles').generate(v,key);else p=V.generate(p,v,key);}
 else p=load('arithmetic-puzzles','ArithmeticPuzzles').generate(p,{...config.arithmetic,tier:adventure?.rating?.split(' ')[0]},key);}
 if(config.randomPositionCode&&p.type==='code'&&p.clues)p=randomPositionCode(p,seed+'|'+sceneId);
 const family=decodingFamily(p);if(family)p.decodingFamily=family;
 // Presentation order is stable across modes, puzzle resets and reloads; state uses object IDs.
 if(p.type==='inspection'){const rng=random(seed+'|'+sceneId+'|inspection-order-v1');for(let i=p.objects.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[p.objects[i],p.objects[j]]=[p.objects[j],p.objects[i]];}}
 if(adventure.storySequence){p=structuredClone(p);p.story=scene.story;p.chapterTitle=scene.title;p.after=scene.after;p.ending=adventure.ending;for(const [from,to]of scene.presentationReplacements||[])for(const field of ['prompt','story'])if(typeof p[field]==='string')p[field]=p[field].split(from).join(to);}
 if(adventure?.rating){load('memory-rules','MemoryRules').validate(p,adventure.rating);if(p.type==='reasoning'&&p.roomID){const records=load('board-puzzles','BoardPuzzles'),record=records.find(r=>r.id===p.roomID);if(record?.mechanic==='coordinate_decode')load('board-engine','BoardEngine').validateCoordinateDifficulty(record,adventure.rating);}}
 return p;
}
const load=(name,global)=>typeof module!=='undefined'?require('./'+name+'.js'):root[global];
const api={newSeed,random,make,puzzle,decodingFamily,randomPositionCode};if(typeof module!=='undefined')module.exports=api;root.AdventureGenerator=api;
})(typeof window!=='undefined'?window:globalThis);
