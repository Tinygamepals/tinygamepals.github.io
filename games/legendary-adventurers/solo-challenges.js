(function(root){
'use strict';
const M=typeof module!=='undefined'?require('./memory-rules'):root.MemoryRules;
const months=['January','February','March','April','May','June','July','August','September','October','November','December'];
function random(seed){let h=2166136261;for(const c of seed)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function shuffled(values,seed){const a=[...values],rng=random(seed);for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const poses=[
 ['star','⭐','Star stretch','Stretch your arms out wide like a star. Hold for three slow counts.'],
 ['heart','💚','Heart hands','Make a heart with your fingers. Hold it in front of you for three slow counts.'],
 ['mountain','⛰️','Mountain hands','Touch your fingertips above your head, or in front of you, to make a mountain. Hold for three slow counts.'],
 ['butterfly','🦋','Butterfly wings','Link your thumbs and gently wiggle your fingers like butterfly wings.'],
 ['cat','🐱','Cat paws','Curl your hands into little paws and hold them near your shoulders. Make one quiet pretend meow.'],
 ['owl','🦉','Owl eyes','Make two circles with your fingers and hold them in front of your face like owl glasses.'],
 ['crab','🦀','Crab claws','Make two gentle pinching claws with your fingers. Open and close them three times.'],
 ['magician','🪄','Magician M','Trace a large letter M in the air with one finger. Then freeze for three slow counts.'],
 ['robot','🤖','Robot arms','Bend both elbows into square corners. Move one arm, then the other, like a slow robot.'],
 ['robot-wave','👋','Robot wave','Keep one elbow bent and give three small, stiff robot waves.'],
 ['robot-freeze','🦾','Robot statue','Point one hand forward and one hand sideways. Freeze for three slow counts.'],
 ['robot-button','🔘','Robot buttons','Pretend to press three buttons in the air, then fold your arms like a resting robot.'],
 ['rex','🦖','Tiny T-rex arms','Tuck your elbows close to your sides and make two tiny dinosaur claws. Give one quiet pretend roar.'],
 ['tail','🦕','Dinosaur tail','Use one arm as a long dinosaur tail and slowly sweep it from side to side three times.'],
 ['hatchling','🥚','Hatching dinosaur','Cup your hands like an egg. Slowly open them and peek out like a baby dinosaur.'],
 ['dino-wings','🪽','Dinosaur wings','Keep your elbows near your sides and gently flap your hands like tiny wings.']
].map(([id,emoji,title,instruction])=>({id,emoji,title,instruction}));
function generate(base,config,seed){
 const recallID=config.namespace;
 if(config.kind==='number-recall'&&['memory','sequence'].includes(base.type)){
  const level=config.level,composition=config.tier?M.rule(config.tier):{single:level.single??(level.mixed?2:level.min<10?level.count:0),double:level.double??(level.mixed?level.count-2:level.min>=10?level.count:0)},version=level.mixed?'number-recall-v2':'number-recall-v1',recallSeed=String(seed)+'|'+recallID+'|'+version+(config.recallRevision?'|'+config.recallRevision:'');
  const values=composition.double===0?shuffled(Array.from({length:9},(_,i)=>i+1),recallSeed).slice(0,composition.single):shuffled([...shuffled(Array.from({length:9},(_,i)=>i+1),recallSeed+'|single').slice(0,composition.single),...shuffled(Array.from({length:40},(_,i)=>i+10),recallSeed+'|double').slice(0,composition.double)],recallSeed);
  const items=values.map(String),{audit,memoryBank,...p}=base;
  const mode=config.recallMode||'forward',count=items.length,missing=mode==='missing-object'?shuffled(items,recallSeed+'|missing')[0]:null;
  const answer=mode==='missing-object'?[missing]:mode==='backward'?[...items].reverse():[...items];
  const remainingItems=mode==='missing-object'?shuffled(items.filter(x=>x!==missing),recallSeed+'|remaining'):undefined;
  const prompt=mode==='missing-object'?(config.prompt||`Remember the ${count} numbers. Can you find which one is missing?`):mode==='backward'?`Remember these ${count} numbers. Hide them, then tap them from last to first.`:`Remember these ${count} numbers in order. Hide them, then tap them in the same order.`;
  return{...p,type:'memory',recallKind:'numbers',recallMode:mode,recallVersion:'composition-v4|'+recallID+'|'+mode,story:config.story,items,answer,options:[...items],...(remainingItems?{remainingItems}:{}),solution:answer.join(', '),prompt,...(config.activityHints?{activityHints:config.activityHints,hints:config.activityHints}:{})};
 }

 if(config.kind==='diary'&&base.type==='sequence'){const events=['wake up','eat breakfast','visit the carnival','go to sleep'];const pages=base.answer.map((label,i)=>({label,event:events[i]})).sort((a,b)=>a.label.localeCompare(b.label));return{...base,story:pages.map(page=>page.label+': '+page.event+'.').join(' '),prompt:'Put the diary pages in the order of a normal day. Tap the letter cards in that order.'};}
 if(base.type!=='physical')return base.type==='sequence'&&!base.answer.every(x=>/^\d+$/.test(String(x)))?{...base,prompt:base.prompt.replace(/type or tap/gi,'Tap').replace(/\btype\b/gi,'Tap cards for')}:base;
 const p={...base},tag=config.namespace;delete p.tasks;
 if(config.kind==='birthday')return{...p,type:'birthday',prompt:'Choose your birthday month and enter its month number. Then arrange your month and two pretend teammates’ months in calendar order.',friends:[{id:'mia',name:'Mia',month:2},{id:'leo',name:'Leo',month:3}]};
 if(config.kind==='number-memory'){const memorySeed=String(seed)+'|count-memory-v1';const [min,maxCount]=config.tier==='Expert'||config.tier==='Legendary'?[8,10]:config.tier==='Adventurer'?[6,10]:[4,6];const max=min+Math.floor(random(memorySeed)()*(maxCount-min+1));return{...p,type:'number-memory',max,memorySeed,prompt:`Take turns with Bella choosing numbers from 1 to ${max}, in any order. Remember every number you both choose. Only the latest number stays on screen. Repeat a number and you lose this attempt; use every number once to win.`};}
 if(config.kind==='reflection')return{...p,type:'reflection',prompt:config.reflection[0].replace(/Choose or write/g,'Choose').replace('Choose an idea or write your own.','Choose an idea.'),options:[...config.reflection[1]]};
 const pool=config.pool||[];
 return{...p,type:'poses',prompt:'Choose one pose card. Try its movement, then tap “I tried this pose.” You can do every pose while seated. Playing with friends? Each person can choose a card.',poseChoices:shuffled(poses.filter(p=>pool.includes(p.id)),String(seed)+'|'+tag+'|poses-v1').slice(0,3)};
}
function memoryRound(p,values=[]){
 const numbers=Array.isArray(values)&&values.length<=p.max+1&&values.every(n=>Number.isInteger(n)&&n>=1&&n<=p.max)?[...values]:[];
 const failed=new Set(numbers).size!==numbers.length,won=!failed&&numbers.length===p.max;
 return{numbers,failed,won,last:numbers.at(-1),turn:numbers.length%2?'bella':'you'};
}
function bellaNumber(p,values){const round=memoryRound(p,values);if(round.failed||round.won||round.turn!=='bella')return null;const available=Array.from({length:p.max},(_,i)=>i+1).filter(n=>!round.numbers.includes(n));return available[Math.floor(random(p.memorySeed+'|'+round.numbers.join(','))()*available.length)];}
function monthNumber(value){const s=String(value).trim().toLowerCase();if(/^\d{1,2}$/.test(s)){const n=Number(s);return n>=1&&n<=12?n:NaN;}const i=s.length>=3?months.findIndex(m=>m.toLowerCase().startsWith(s)):-1;return i<0?NaN:i+1;}
function validate(p,value){
 if(p.type==='number-memory')return Array.isArray(value)&&value.length===p.max&&memoryRound(p,value).won;
 if(p.type==='birthday'){
  if(!value||!Number.isInteger(value.month)||value.month<1||value.month>12||!/^\d{1,2}$/.test(String(value.number).trim())||Number(value.number)!==value.month)return false;
  const order=Array.isArray(value.order)?value.order.map(monthNumber):String(value.order||'').trim().split(/[\s,]+/).map(monthNumber),expected=[value.month,...p.friends.map(f=>f.month)].sort((a,b)=>a-b);
  return order.length===expected.length&&order.every((n,i)=>n===expected[i]);
 }
 if(p.type==='poses')return !!value&&value.tried===true&&p.poseChoices.some(pose=>pose.id===value.pose);
 if(p.type==='reflection')return typeof value==='string'&&value.trim().length<=240&&/[\p{L}\p{N}]/u.test(value);
 return false;
}
const api={months,poses,generate,validate,monthNumber,memoryRound,bellaNumber};if(typeof module!=='undefined')module.exports=api;else root.SoloChallenges=api;
})(typeof window!=='undefined'?window:globalThis);
