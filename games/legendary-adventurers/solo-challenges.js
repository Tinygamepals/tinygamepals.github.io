(function(root){
'use strict';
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
const reflections={
 '5:party':['Choose or write a birthday message for the lonely Chocolate King.',['Happy birthday! You are welcome at our party.','Let’s share a pretend chocolate cake.','I made a birthday picture for you.']],
 '6:friendship':['Help Oliver plan a happy new day. What kind thing could you do tomorrow?',['Help put the books away.','Invite someone to play.','Make a thank-you picture.']],
 '8:together':['What is one thing you did well in this adventure? Choose an idea or write your own.',['I kept trying.','I used a clue.','I practiced something new.']],
 '9:launch':['Choose or write a friendly message for the homesick robot’s space letter.',['You have a friend here.','Come deliver moon letters with me.','Let’s make a space picture together.']],
 '11:welcome':['Choose or write a cozy welcome for the seal family.',['Welcome to our cozy café!','There is room for you here.','Let’s share some pretend cocoa.']],
 '12:crew':['Choose or write a kind offer for an imaginary island friend.',['You can borrow my storybook.','Let’s draw a treasure map.','I can share my crayons.']],
 '14:invite':['Choose or write an invitation for the shy rain cloud.',['Please join our cloud picnic.','There is a special seat for you.','We would love to hear your story.']],
 '16:welcome':['Choose or write a friendly station announcement for the arriving passengers.',['Welcome home, everyone!','The Coral Express has arrived safely.','Please help the smallest passenger find a seat.']],
 '17:ending':['Choose or write a hopeful ending for a lost dream character.',['A friendly dragon helps them find home.','They discover a cozy library full of friends.','They follow a lantern trail to a happy picnic.']],
 '18:signal':['Choose or write a message to welcome the lost star.',['You belong in our sky.','Follow our friendly constellation home.','We saved a bright place for you.']]
};
const numberRecallScenes={
 '9:cargo':'Nia’s cargo scanner flashes the crate numbers. Memorize their order before hiding the scanner display.',
 '22:robot-rescue-followup-2':'Beta’s delivery scanner shows the package numbers. Remember their order so every package reaches the right stop.',
 '13:nests':'The dinosaur nests have numbered tags. Remember their order to guide the hatchlings back to their nests.',
 '32:ghost-swap-followup-1':'The puppet-show props have numbered tickets. Remember their order before the ghost mixes up the ticket tray.',
 '16:luggage':'Pearl’s suitcases carry number tags. Remember their order so the luggage reaches the right carriage.',
 '17:pages':'The dream pages flash their page numbers before floating away. Remember their order to rebuild the story.',
 '42:kingdom-split-followup-1':'The welcome lanterns flash a line of numbers. Remember their order to light the path for every guest.'
};
const numberRecallLevels={Explorer:{count:3,min:1,max:9},Adventurer:{count:6,min:1,max:49,mixed:true},Expert:{count:6,min:10,max:49},Legendary:{count:8,min:10,max:99}};
function adapt(base,c,index,seed){
 const recallID=c.id+':'+c.scenes[index].id;
 if(numberRecallScenes[recallID]&&['memory','sequence'].includes(base.type)){
  const level=numberRecallLevels[c.rating.split(' ')[0]],version=level.mixed?'number-recall-v2':'number-recall-v1',recallSeed=String(seed)+'|'+recallID+'|'+version;
  const values=level.mixed?shuffled([...shuffled(Array.from({length:9},(_,i)=>i+1),recallSeed+'|single').slice(0,2),...shuffled(Array.from({length:40},(_,i)=>i+10),recallSeed+'|double').slice(0,4)],recallSeed):shuffled(Array.from({length:level.max-level.min+1},(_,i)=>i+level.min),recallSeed).slice(0,level.count);
  const items=values.map(String),{audit,memoryBank,...p}=base;
  return{...p,type:'memory',recallKind:'numbers',recallVersion:version+'|'+recallID,story:numberRecallScenes[recallID],items,answer:[...items],options:[...items],solution:items.join(', '),prompt:`Remember these ${level.count} numbers in order. Hide them, then tap the number cards in the same order. Showing the numbers again restarts your answer.`};
 }

 if(c.id===6&&c.scenes[index].id==='diary'&&base.type==='sequence'){const events=['wake up','eat breakfast','visit the carnival','go to sleep'];const pages=base.answer.map((label,i)=>({label,event:events[i]})).sort((a,b)=>a.label.localeCompare(b.label));return{...base,story:pages.map(page=>page.label+': '+page.event+'.').join(' '),prompt:'Put the diary pages in the order of a normal day. Tap the letter cards in that order.'};}
 if(c.id===5&&c.scenes[index].id==='memory'&&base.type==='memory'){const items=base.items.slice(0,6);return{...base,items,answer:[...items],solution:items.join(', '),prompt:'Remember these 6 pantry labels in order. Hide them, then tap the words in the same order. You can show the words again to restart your answer.'};}
 if(base.type!=='physical')return base.type==='sequence'&&!base.answer.every(x=>/^\d+$/.test(String(x)))?{...base,prompt:base.prompt.replace(/type or tap/gi,'Tap').replace(/\btype\b/gi,'Tap cards for')}:base;
 const p={...base},tag=c.id+':'+c.scenes[index].id;delete p.tasks;
 if(tag==='1:birthday')return{...p,type:'birthday',prompt:'Choose your birthday month and enter its month number. Then arrange your month and two pretend teammates’ months in calendar order.',friends:[{id:'mia',name:'Mia',month:2},{id:'leo',name:'Leo',month:3}]};
 if(tag==='2:count'){const memorySeed=String(seed)+'|count-memory-v1';const max=4+Math.floor(random(memorySeed)()*7);return{...p,type:'number-memory',max,memorySeed,prompt:`Take turns with Bella choosing numbers from 1 to ${max}, in any order. Remember every number you both choose. Only the latest number stays on screen. Repeat a number and you lose this attempt; use every number once to win.`};}
 if(reflections[tag])return{...p,type:'reflection',prompt:reflections[tag][0].replace(/Choose or write/g,'Choose').replace('Choose an idea or write your own.','Choose an idea.'),options:[...reflections[tag][1]]};
 const pool=c.id===7?['cat','owl','crab','butterfly']:c.id===13?['rex','tail','hatchling','dino-wings']:c.id===15?['robot','robot-wave','robot-freeze','robot-button']:['star','heart','mountain','butterfly','magician','robot'];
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
const api={months,poses,adapt,validate,monthNumber,memoryRound,bellaNumber};if(typeof module!=='undefined')module.exports=api;else root.SoloChallenges=api;
})(typeof window!=='undefined'?window:globalThis);
