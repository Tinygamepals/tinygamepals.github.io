#!/usr/bin/env node
'use strict';
// Inspect shipped runtime definitions, including generator/adaptation output, all fixed bases, and all authored variants.
const C=require('../games/legendary-adventurers/adventure-catalog.js'),G=require('../games/legendary-adventurers/generator.js');
const SEEDS=['diversity-a','diversity-b','diversity-c',...Array.from({length:10},(_,i)=>'audit-s'+(i+1))];
const pick=(p,keys)=>Object.fromEntries(keys.filter(k=>p[k]!==undefined).map(k=>[k,p[k]]));
function digitPattern(clues){const ids=new Map();return clues.map(c=>({guess:[...c.guess].map(d=>{if(!ids.has(d))ids.set(d,ids.size);return ids.get(d);}),exact:c.exact,...(c.misplaced===undefined?{}:{misplaced:c.misplaced})}));}
function resolveRuntime(p){return p.type==='reasoning'?C.rooms.find(q=>q.id===p.roomID):p;}
function orderGraph(p){
 const items=[...(p.pieces?p.pieces.map(x=>x.id):p.answer||[])];
 const clues=(p.factClues||[]).map(line=>{
  let s=String(line).toLowerCase();
  items.forEach((id,i)=>{const re=new RegExp('\\b'+String(id).toLowerCase()+'\\b','g');s=s.replace(re,'@'+i);});
  return s.replace(/\b(star|heart|moon|cloud|leaf|sun|bat|owl|frog|fox|rabbit|cat|orange|blue|green|red|yellow|purple)\b/g,'@item');
 });
 return{len:items.length,clues};
}
function rawFingerprint(orig){
 const p=resolveRuntime(orig),family=p.mechanic==='reflection'?'mirror-reflection':p.type==='reflection'?'creative-choice':p.mechanic||p.type;
 if(p.mechanic)return{family,room:p.id,data:p.data};
 return{family,raw:pick(p,['width','height','movement','objective','start','end','walls','currents','orderedPath','ports','blocked','networks','capacities','initial','operations','goal','grid','budget','operands','target','solution','answer','answers','options','items','recallMode','clues','matchMode','lever','toggleOptions','answerSet','startColors','rules','allowRepeat','starGrid','switches','trains','letter','pose','factClues','factClueLabels','spaces','pieces','constraint','fixedPlacements','illustration','portals','visualGroups','visualCards','scoopRecipe','illustratedBooks','mirrorRow','question','tasks','audioClues','codeOrder','clueTable','direction','heights','signals','afterBeat','rowCounts','columnCounts','bellCount','availableDirections','objects','mirrorStart','order','kind','people','statements','fields','groups','displayMode','twoStepMath','dynamicMath','exchange','review','gears','driverIndex','targetIndex','driverTurns','driverDirection','targetTurns','targetDirection','questionMode','legs','minTransfer','deadlineInclusive','slotsBySide','pictureKey','numberKey','cards','shoes','shoeRule','arrowRows','targetRows','pictureArt','prompt','boxes','heavy','maxWeighings','pipes','releaseRange','real','reflection','starts','goals','slots','palette','reflectors','source','receiver','symbolChoices','mirrorScene','sharingTowers','orientation','wordCipher','cubeNet','collectionTheme'])};
}
function describe(orig){
 const p=resolveRuntime(orig),family=p.mechanic==='reflection'?'mirror-reflection':p.type==='reflection'?'creative-choice':p.mechanic||p.type;let variation;
 if(p.mechanic)variation={...p.data};
 else if(family==='jug')variation=pick(p,['capacities','initial','operations','goal']);
 else if(family==='memory')variation={recall:p.recallMode||'forward',count:p.items.length,itemKind:p.items.every(x=>/^\d+$/.test(x))?'numbers':'words',digitLengths:[...new Set(p.items.filter(x=>/^\d+$/.test(x)).map(x=>String(x).length))].sort()};
 else if(family==='logic'){
  if(p.bellCount)variation={deduction:'exact-cover',bells:p.bellCount,keys:p.toggleOptions.map(k=>k.bells)};else if(Array.isArray(p.toggleOptions))variation={deduction:'toggle-set',switches:p.toggleOptions.length,facts:p.factClues};
  else variation={deduction:'speaker-quotes',facts:p.factClues,statements:p.statements,choiceCount:(p.choiceCards||p.options||[]).length,choiceIcons:(p.choiceCards||[]).map(c=>c.icon)};
 }
 else if(family==='choice'){
  if(p.cubeNet)variation={deduction:'cube-net-opposite',net:'cross',reference:p.cubeNet.faces.findIndex(f=>f.label===p.cubeNet.oppositeOf),options:p.options.length};
  else if(p.lever)variation={deduction:'lever-balance',lever:p.lever,options:p.options};
  else if(p.starGrid)variation={deduction:'star-rotation',grid:p.starGrid.stars,options:p.options.length};
  else if(p.arrowRows)variation={deduction:'arrow-row-pattern',rows:p.arrowRows,options:p.options.length};
  else if(p.mirrorRow)variation={deduction:'mirror-reflection',row:p.mirrorRow,options:p.options.length};
  else if(p.mirrorScene)variation={deduction:'mirror-scene-transformation',objects:p.mirrorScene,options:p.options.length};
  else if(p.sharingTowers)variation={deduction:'equal-sharing',total:p.sharingTowers.total,groups:p.sharingTowers.guests.length,options:p.options.length};
  else if(p.illustration==='portals')variation={deduction:'portals',portals:p.portals};
  else if(p.illustration==='chests')variation={deduction:'chests',choiceCards:p.choiceCards,factClues:p.factClues};
  else if(p.audioClues)variation={deduction:'audio-choice',clips:p.audioClues.length,options:p.options.length,facts:p.factClues?.length||0};
  else if(p.choiceCards&&p.choiceCards[0]?.quote)variation={deduction:'swap-outcome',options:p.options.length,facts:p.factClues||p.prompt};
  else variation={deduction:p.factClues?'fact-elimination':'open-or-story-choice',options:p.options.length,facts:p.factClues||p.prompt.replace(/\d+/g,'#')};
 }
 else if(family==='number'){
  const mode=p.twoStepMath?('twoStep:'+p.twoStepMath.kind):p.dynamicMath?('dyn:'+p.dynamicMath.kind):p.exchange?('exchange:'+JSON.stringify(p.exchange.kind||'ex')):p.review?('review:'+p.review.kind):p.visualGroups?('visual-groups:'+p.visualGroups.length):p.visualCards?('visual-cards:'+p.prompt.replace(/\d+/g,'#')):p.scoopRecipe?'scoop-recipe':p.factClues?('fact-algebra:'+p.factClues.length):/comes next|next number/i.test(p.prompt)?'pattern-fixed':'word-fixed';
  variation={mode,question:p.prompt.replace(/\d+(?:\.\d+)?/g,'#')};
 }
 else if(family==='sequence')variation={pres:p.presentation||'cards',length:p.answer.length,repeat:!!p.allowRepeat,transform:p.startColors?{startLen:p.startColors.length,rules:p.rules}:null,audio:!!p.audioClues,graph:p.factClues?orderGraph(p):null};
 else if(family==='rotation'){
  const mode=p.networks?(p.networks.some(n=>Array.isArray(n.exits))?'branching-network':'dual-network'):'single-path';
  variation={mode,w:p.width||3,h:p.height||3,blocked:(p.blocked||[]).length,source:p.generated?'generated':'fixed',style:p.trackStyle||'circuit',portsHash:p.generated?'pool':JSON.stringify(p.ports)};
 }
 else if(family==='maze')variation={w:p.width,h:p.height,movement:p.movement||'step',objective:p.objective||null,orderedPath:!!p.orderedPath,currents:!!p.currents,source:p.generated?'generated':'fixed'};
 else if(family==='score-path')variation={mode:p.collectionTheme==='pearls'?'magic-collection':p.collectionTheme==='numbers'?'numeric-max-score':Number.isInteger(p.budget)?'exact-budget':'max-score',w:p.width,h:p.height,budget:p.budget??null,pool:p.generated?'generated':'fixed'};
 else if(family==='tower-view')variation=pick(p,['width','height','direction','heights']);
 else if(family==='layer-lift')variation={kind:p.kind,geometry:p.objects.map(q=>pick(q,['points','line']))};
 else if(family==='balance-pose')variation={pose:p.pose};
 else if(family==='letter-charades')variation={letter:p.letter};
 else if(family==='date-sort')variation={count:p.cards.length,years:new Set(p.cards.map(q=>q.year)).size};
 else if(family==='code'&&p.clues)variation={length:String(p.answer).length,feedback:p.matchMode||'exact-and-misplaced',clues:digitPattern(p.clues)};
 else if(family==='code'){
  const mode=p.availableDigits?'digit-palette':p.illustratedBooks?'book-height-order':p.codeOrder?'symbol-order-map':p.audioClues?'audio-radio':p.clueTable?'clue-table':p.facts?'lantern-algebra':'linear-word-clues';
  variation={mode,length:String(p.answer).length,facts:p.factClues?.length||0,question:p.prompt.replace(/\d+/g,'#')};
 }
 else if(family==='small-assignment')variation={layout:p.spaceLayout||p.layout,slots:p.spaces.length,fixed:Object.keys(p.fixedPlacements||{}).length,constraint:p.constraint?.kind||null,target:p.constraint?.target??null,clues:p.factClues||null};
 else if(family==='inspection')variation={display:p.displayMode||'single',grouped:!!p.groups,audio:!!p.audioClues,fields:p.fields.map(f=>({id:f.id,label:f.label,opts:f.options?.length||0})),clues:p.objects.map(o=>o.clue||o.text).sort()};
 else if(family==='expression')variation={count:p.operands.length,fixed:!!p.fixed,pool:p.generated?'generated':JSON.stringify([p.operands,p.target])};
 else if(family==='crossing')variation={weights:p.items.map(q=>q.weight??null),...pick(p,['maxPassengers','maxWeight','allowEmpty']),forbiddenPairs:(p.forbiddenPairs||[]).map(q=>q.items.map(id=>p.items.findIndex(i=>i.id===id)))};
 else if(family==='equal-distribution')variation={weights:p.items.map(q=>q.weight),slots:p.slotsBySide||[p.slotsPerSide,p.slotsPerSide]};
 else if(family==='periodic-sync')variation={signals:p.signals.map(q=>pick(q,['first','interval'])),afterBeat:p.afterBeat};
 else if(family==='timetable')variation=Array.isArray(p.legs)?{...pick(p,['readyAt','deadline','minTransfer','deadlineInclusive']),legs:p.legs.map(leg=>({columns:leg.columns.map(q=>q.key),rows:leg.rows.map(q=>pick(q,['departure','arrival','duration','platform']))}))}:{columns:p.columns.map(q=>q.key),...pick(p,['readyAt','deadline','requiredPlatform']),rows:p.rows.map(q=>pick(q,['departure','arrival','duration','platform']))};
 else if(family.startsWith('mirror-'))variation=pick(p,['width','height','real','reflection','starts','goals','walls','items','slots','target','palette']);
 else if(family==='reflector-relay')variation=pick(p,['width','height','source','receiver','direction','reflectors']);
 else if(['fragment-assembly','transparent-overlay'].includes(family))variation={...pick(p,['columns','rows','allowedTurns']),pictureArt:p.pictureArt,pieces:p.pieces.map(q=>({width:q.pixels?.[0]?.length??(p.pictureArt?p.tileSize:120),height:q.pixels?.length??(p.pictureArt?p.tileSize:120),pixels:q.pixels,note:q.noteArt||p.noteArt,crop:[q.col,q.row]}))};
 else if(family==='water-sync')variation={paths:p.pipes.map(q=>q.path),releaseRange:p.releaseRange};
 else if(family==='linked-switches')variation={...pick(p,['initial','target']),connections:p.switches.map(q=>q.affects)};
 else if(family==='railway-switches')variation=pick(p,['switches','trains','initial']);
 else if(family==='one-liar')variation={answerMode:p.answerMode||'liar',statements:p.statements.map(q=>q.predicate)};
 else if(family==='grid-select')variation={w:p.width,h:p.height,codeInput:!!p.codeInput,answer:p.answer,steps:p.steps?.length||p.trail?.length||p.prompt.replace(/\d+/g,'#')};
 else if(family==='gear-train')variation={questionMode:p.questionMode||'forward',gears:p.gears.map(g=>g.teeth),driverIndex:p.driverIndex,targetIndex:p.targetIndex,driverTurns:p.driverTurns??null,driverDirection:p.driverDirection??null,targetTurns:p.targetTurns??null,targetDirection:p.targetDirection??null};
 // Word ciphers use one picture-to-letter lookup; numeric ciphers require a second key. Preserve both structural signatures.
 else if(family==='escape-cipher')variation=p.wordCipher?{mode:'picture-to-word',cards:p.cards.map(c=>[c.position,c.id]),pictureKey:p.pictureKey.map(k=>[k.id,k.glyph])}:{cards:p.cards.map(c=>[c.position,c.id]),pictureKey:p.pictureKey.map(k=>[k.id,k.glyph]),numberKey:p.numberKey.map(k=>[k.glyph,k.digit])};
 // Unordered symbol discovery and ordered numeric code discovery are distinct mechanics; only the latter has an order list.
 else if(family==='escape-hidden-reveal')variation=p.symbolChoices?{mode:'symbol-selection',objects:p.objects.length,hiddenSymbols:p.objects.filter(o=>o.symbol!==undefined).length,options:p.symbolChoices.length}:{objects:p.objects.length,hiddenDigits:p.order.length,order:p.order.map(r=>r.objectId)};
 // Reading numbered directions into a code and finding the exception to a hidden rule have different reasoning objectives.
 else if(family==='escape-shoes')variation={mode:p.shoeRule?'odd-one-out:'+p.shoeRule:'ordered-directions'};
 else if(family==='escape-balance')variation={boxes:p.boxes,maxWeighings:p.maxWeighings||3};
 else if(family==='word-detective')variation={length:String(p.answer).length,clues:digitPattern(p.clues)};
 else variation=pick(p,['audit','width','height','movement','ports','grid','items','operands','target','max','options','answer','answers','tasks']);
 return{family,variation};
}
function generatorPool(c,s){
 const g=s.generator||{};
 if(s.puzzle.type==='reasoning'){const r=C.rooms.find(q=>q.id===s.puzzle.roomID);return{kind:'room',mechanic:r.mechanic,id:r.id};}
 if(g.fixed)return null;
 const p=G.puzzle(s,{seed:'pool-probe',sceneId:c.id+':'+s.id,mode:'explorer',adventure:c});
 const base=s.puzzle,v=g.variation,hasSolo=g.solo&&g.solo.kind;
 if(v&&(!v.onlyPoses||(hasSolo&&g.solo.kind==='poses')||base.type==='poses')){
  const args=(v.args||[]).filter(x=>typeof x!=='object'||x===null);
  return{kind:'variation',family:v.family,rule:v.kind||null,tier:v.tier||null,level:v.level??null,speakers:v.speakers??null,letters:v.letters||null,target:v.target||null,args};
 }
 if(hasSolo)return{kind:'solo',rule:g.solo.kind,level:g.solo.level||null,pool:g.solo.pool||null,recallMode:p.recallMode||null,len:p.items?.length||null};
 if(base.fixed&&p.type===base.type)return null;
 if(g.arithmetic&&p.type==='number')return{kind:'arithmetic',rule:g.arithmetic.kind||null,tier:g.arithmetic.tier||null,candy:!!g.arithmetic.candy,dyn:base.dynamicMath?.kind||null,twoStep:base.twoStepMath?.kind||null,ops:base.twoStepMath?.steps?.map(st=>st.op)||null};
 return{kind:'base-make',baseType:base.type,baseKind:g.base?.kind||null,varies:JSON.stringify(p)!==JSON.stringify(G.puzzle(s,{seed:'pool-probe-2',sceneId:c.id+':'+s.id,mode:'explorer',adventure:c}))};
}
const approvedCloseRelatives=[
 {group:['42:kingdom-split-followup-2','48:locked-room-key'],distinction:'Owner-approved Legendary 5×4 tile fitting with different tetromino sets and exact-cover layouts.'},
 {group:['10:seeds','12:trail'],distinction:'Owner-approved goal-only Adventurer sliding mazes: shared 5×5 contract, distinct obstacle layouts, stopping routes and characters.'},
 {group:['3:silver','7:memory'],distinction:'Owner-approved word-recall family: distinct authored lists and story contexts; item counts follow their adventure tiers.'},
 {group:['8:jug','43:goblin-market-followup-1','38:dragon-bath-jugs','45:syrup-barrels'],distinction:'Approved multi-jug capacity/goal variants: 5/3->4, 4/3->2, 7/5/3->[4,4,0], and pour-only [5,4,2]->[2,2,2].'},
 {group:['6:coaster','8:circuit','22:robot-rescue-followup-1'],distinction:'Classic Carnival coaster + Magic School 3x3 single-path circuits plus generated Beta single-path circuits (Lantern branching network and Maple Syrup dual-liquid pipes remain distinct network modes).'},
 {group:['5:rainbow','43:rainbow'],distinction:'Candy Kingdom uses six-color clue ordering; Gingerbread uses a rule-based reverse-and-recolor transformation allowing repeated Yellow.'},
 {group:['1:shelter','44:spy-final'],distinction:'Both are 4-option choice cards, but Shadow Cave matches three static visual-card facts while Spy compares two played audio clues.'},
 {group:['1:chest','8:phoenix','18:code','44:spy-radio'],distinction:'Three-digit codes with distinct deduction mechanics: linear word clues, full-feedback Mastermind, position-only Mastermind, and spoken audio radio clues.'},
 {group:['16:route','34:stone-bridge-followup-1'],distinction:'Coral Express generates a 5x5 fruit-score optimization path; Bridge That Walked Away uses a fixed 4x4 exact-12-unit stone budget path.'},
 {group:['8:thirteenth','38:dragon-trade-followup-2'],distinction:'Linked-switch patterns have distinct switch-to-light wiring graphs and targets.'},
 {group:['3:escape-bridge','10:path','45:syrup-cart'],distinction:'Crossing puzzles enforce distinct boat capacities, weights, and forbidden pairs.'},
 {group:['9:launch','18:signal','46:homework-bells'],distinction:'Periodic-sync puzzles test distinct signal intervals, phase offsets, and post-zero coincidence targets.'}
];
function audit(){
 const families=new Map(),rawMap=new Map(),signatures=new Map(),poolMap=new Map(),scenes=[];
 for(const c of C.campaigns)for(const s of c.scenes){
  const identity=c.id+':'+s.id,label=c.title+' / '+s.title,samples=[];
  if(s.generator?.fixed){samples.push(s.puzzle);for(const v of(s.generator.variants||[]))samples.push(v);}
  for(const mode of['explorer','challenge'])for(const seed of SEEDS)samples.push(G.puzzle(s,{seed,sceneId:identity,mode,adventure:c}));
  const rSeen=new Set(),sSeen=new Set();
  for(const sample of samples){
   const rf=rawFingerprint(sample),rk=JSON.stringify(rf);
   if(!rSeen.has(rk)){rSeen.add(rk);if(!rawMap.has(rk))rawMap.set(rk,{...rf,scenes:new Map()});rawMap.get(rk).scenes.set(identity,label);}
   const {family,variation}=describe(sample),signature=JSON.stringify({family,variation});
   if(!sSeen.has(signature)){
    sSeen.add(signature);
    if(!families.has(family))families.set(family,{scenes:new Set(),variations:new Set()});
    families.get(family).scenes.add(identity);families.get(family).variations.add(signature);
    if(!signatures.has(signature))signatures.set(signature,{family,variation,scenes:new Map()});
    signatures.get(signature).scenes.set(identity,{id:identity,label});
   }
  }
  const pool=generatorPool(c,s);
  if(pool){const pk=JSON.stringify(pool);if(!poolMap.has(pk))poolMap.set(pk,{pool,scenes:new Map()});poolMap.get(pk).scenes.set(identity,{id:identity,label});}
  scenes.push({id:identity,label});
 }
 const listDups=map=>[...map.values()].filter(v=>v.scenes.size>1);
 return{
  adventures:C.campaigns.length,
  stars:scenes.length,
  samples:`All fixed base+variants plus Explorer and Challenge (${SEEDS.length} deterministic seeds each)`,
  families:[...families].map(([family,v])=>({family,sceneCount:v.scenes.size,mechanicalVariations:v.variations.size,scenes:[...v.scenes]})).sort((a,b)=>b.sceneCount-a.sceneCount),
  rawDuplicates:listDups(rawMap).map(v=>({family:v.family,scenes:[...v.scenes.keys()]})),
  structuralDuplicates:listDups(signatures).map(v=>({family:v.family,scenes:[...v.scenes.values()],variation:v.variation})),
  generatorPoolDuplicates:listDups(poolMap).map(v=>({pool:v.pool,scenes:[...v.scenes.values()]})),
  approvedCloseRelatives,
  note:'Reports raw exact duplicates, normalized structural deduction duplicates, and non-fixed generator-pool collisions across all published chapters (including personal adventures). The two Adventurer number-recall scenes intentionally share the same tier composition and independently seeded lists.'
 };
}
function unapprovedStructural(auditResult){return auditResult.structuralDuplicates.filter(d=>!approvedCloseRelatives.some(g=>d.scenes.every(s=>g.group.includes(s.id))));}
module.exports={unapprovedStructural,audit,describe,digitPattern,rawFingerprint,generatorPool,SEEDS};if(require.main===module)console.log(JSON.stringify(audit(),null,2));

