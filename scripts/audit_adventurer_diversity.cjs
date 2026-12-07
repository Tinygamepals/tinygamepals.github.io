#!/usr/bin/env node
'use strict';
// Inspect shipped runtime definitions, including generator/adaptation output, not a parallel catalog.
const C=require('../games/legendary-adventurers/adventure-catalog.js'),G=require('../games/legendary-adventurers/generator.js');
const pick=(p,keys)=>Object.fromEntries(keys.filter(k=>p[k]!==undefined).map(k=>[k,p[k]]));
function digitPattern(clues){const ids=new Map();return clues.map(c=>({guess:[...c.guess].map(d=>{if(!ids.has(d))ids.set(d,ids.size);return ids.get(d);}),exact:c.exact,...(c.misplaced===undefined?{}:{misplaced:c.misplaced})}));}
function describe(p){const family=p.mechanic==='reflection'?'mirror-reflection':p.type==='reflection'?'creative-choice':p.mechanic||p.type;let variation;
 if(p.mechanic)variation={...p.data};
 else if(family==='jug')variation=pick(p,['capacities','initial','operations','goal']);
 else if(family==='memory')variation={recall:p.recallMode||'forward',count:p.items.length,itemKind:p.items.every(x=>/^\d+$/.test(x))?'numbers':'words',digitLengths:[...new Set(p.items.filter(x=>/^\d+$/.test(x)).map(x=>String(x).length))].sort()};
 else if(family==='logic')variation=pick(p,['factClues','statements','options','answers']);
 else if(family==='number')variation={question:p.prompt.replace(/\d+(?:\.\d+)?/g,'#')};
 else if(family==='tower-view')variation=pick(p,['width','height','direction','heights']);
 else if(family==='layer-lift')variation={kind:p.kind,geometry:p.objects.map(q=>pick(q,['points','line']))};
 else if(family==='balance-pose')variation={pose:p.pose};
 else if(family==='letter-charades')variation={letter:p.letter};
 else if(family==='date-sort')variation={count:p.cards.length,years:new Set(p.cards.map(q=>q.year)).size};
 else if(family==='code'&&p.clues)variation={length:String(p.answer).length,feedback:p.matchMode||'exact-and-misplaced',clues:digitPattern(p.clues)};
 else if(family==='code')variation={length:String(p.answer).length,selection:p.availableDigits?'digit-palette':'typed',singleUse:!!p.singleUse};
 else if(family==='small-assignment')variation={layout:p.spaceLayout||p.layout,slots:p.spaces.length,fixed:Object.keys(p.fixedPlacements||{}).length,clues:p.factClues};
 else if(family==='crossing')variation={weights:p.items.map(q=>q.weight??null),...pick(p,['maxPassengers','maxWeight','allowEmpty']),forbiddenPairs:(p.forbiddenPairs||[]).map(q=>q.items.map(id=>p.items.findIndex(i=>i.id===id)))};
 else if(family==='equal-distribution')variation={weights:p.items.map(q=>q.weight),slotsPerSide:p.slotsPerSide};
 else if(family==='periodic-sync')variation={signals:p.signals.map(q=>pick(q,['first','interval'])),afterBeat:p.afterBeat};
 else if(family==='timetable')variation={columns:p.columns.map(q=>q.key),...pick(p,['readyAt','deadline','requiredPlatform']),rows:p.rows.map(q=>pick(q,['departure','arrival','duration','platform']))};
 else if(family==='reflector-relay')variation=pick(p,['width','height','source','receiver','direction','reflectors']);
 else if(['fragment-assembly','transparent-overlay'].includes(family))variation={...pick(p,['columns','rows','allowedTurns']),pieces:p.pieces.map(q=>({width:q.pixels[0].length,height:q.pixels.length,pixels:q.pixels}))};
 else if(family==='water-sync')variation={paths:p.pipes.map(q=>q.path),releaseRange:p.releaseRange};
 else if(family==='linked-switches')variation={...pick(p,['initial','target']),connections:p.switches.map(q=>q.affects)};
 else if(family==='one-liar')variation={answerMode:p.answerMode||'liar',statements:p.statements.map(q=>q.predicate)};
 else variation=pick(p,['audit','width','height','movement','ports','grid','items','operands','target','max','options','answer','answers','tasks']);
 return{family,variation};
}
function audit(){const families=new Map(),signatures=new Map(),scenes=[];for(const c of C.visibleCampaigns)for(const s of c.scenes){const identity=c.id+':'+s.id,label=c.title+' / '+s.title,seen=new Set();for(const mode of ['explorer','challenge'])for(const seed of ['diversity-a','diversity-b','diversity-c']){let p=G.puzzle(s,{seed,sceneId:identity,mode,adventure:c});if(p.type==='reasoning')p=C.rooms.find(q=>q.id===p.roomID);const {family,variation}=describe(p),signature=JSON.stringify({family,variation});if(seen.has(signature))continue;seen.add(signature);if(!families.has(family))families.set(family,{scenes:new Set(),variations:new Set()});families.get(family).scenes.add(identity);families.get(family).variations.add(signature);if(!signatures.has(signature))signatures.set(signature,{family,variation,scenes:new Map()});signatures.get(signature).scenes.set(identity,{id:identity,label});}scenes.push({id:identity,label});}return{adventures:C.visibleCampaigns.length,stars:scenes.length,samples:'Explorer and Challenge, three deterministic seeds each',families:[...families].map(([family,v])=>({family,sceneCount:v.scenes.size,mechanicalVariations:v.variations.size,scenes:[...v.scenes]})).sort((a,b)=>b.sceneCount-a.sceneCount),structuralDuplicates:[...signatures.values()].filter(v=>v.scenes.size>1).map(v=>({family:v.family,scenes:[...v.scenes.values()],variation:v.variation})),note:'Heuristic equality flags review candidates, not a judgment of story quality. Different generated samples may share a family or variation intentionally.'};}
module.exports={audit,describe,digitPattern};if(require.main===module)console.log(JSON.stringify(audit(),null,2));
