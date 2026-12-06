(function(root){
'use strict';
const key=(id,index)=>`${id}:${index}`;
const historical=[{
 id:'underwater',version:1,host:24,retired:[29,36],marker:'underwaterProgressVersion',backupPrefix:'legendary-adventurers-underwater-backup-v1',
 sources:[{adventure:24,scenes:[{id:'sky-castle',reward:3,puzzle:{type:'reasoning',roomID:'sky-castle'}}]},{adventure:29,scenes:[{id:'star-chart',reward:3,puzzle:{type:'reasoning',roomID:'star-chart'}}]},{adventure:36,scenes:[{id:'temple-blocks',reward:3,puzzle:{type:'reasoning',roomID:'temple-blocks'}}]}],
 mappings:[['sky-castle',24],['star-chart',29],['temple-blocks',36]].map(([scene,adventure])=>({from:{adventure,scene},to:{adventure:24,scene},statePolicy:'same-definition',boardPolicy:{policy:'preserve-room',source:scene,destination:scene}}))
}];
function freeze(value){if(value&&typeof value==='object'){Object.values(value).forEach(freeze);Object.freeze(value);}return value;}
freeze(historical);
let configured=[];
const definitions=()=>[...historical,...configured];
function applicable(campaigns){return (campaigns.consolidationDefinitions||historical).filter(d=>campaigns.some(c=>[d.host,...d.retired].includes(c.id)));}
function validate(campaigns,authored=applicable(campaigns)){
 const ids=new Set(),markers=new Set(),backups=new Set(),destinations=new Set(),origins=new Set(),owners=new Set();
 const catalog=new Map(campaigns.map(c=>[c.id,c]));
 if(catalog.size!==campaigns.length||campaigns.some(c=>!Number.isSafeInteger(c.id)||c.id<1||!Array.isArray(c.scenes)||new Set(c.scenes.map(s=>s.id)).size!==c.scenes.length))throw Error('Invalid or duplicate adventure/scene IDs');
 return [...authored].sort((a,b)=>String(a?.id).localeCompare(String(b?.id),'en')).map(d=>{
  if(!d||!(/^[a-z][a-z0-9-]*$/).test(d.id)||ids.has(d.id)||d.version!==1||!(/^[A-Za-z][A-Za-z0-9]*$/).test(d.marker)||markers.has(d.marker)||!(/^legendary-adventurers-[a-z0-9-]+-backup-v1$/).test(d.backupPrefix)||backups.has(d.backupPrefix))throw Error('Unsupported or duplicate consolidation definition');
  ids.add(d.id);markers.add(d.marker);backups.add(d.backupPrefix);
  const host=catalog.get(d.host);
  if(!host||(!Number.isSafeInteger(d.host)||d.host<1)||!Array.isArray(d.retired)||!d.retired.length||new Set(d.retired).size!==d.retired.length||d.retired.some(id=>(!Number.isSafeInteger(id)||id<1)||id===d.host||!catalog.has(id))||!Array.isArray(d.sources)||!Array.isArray(d.mappings))throw Error('Invalid consolidation adventures');
  const involved=[d.host,...d.retired];for(const id of involved){if(owners.has(id))throw Error('Overlapping consolidation adventures');owners.add(id);}
  if(d.sources.length!==involved.length||new Set(d.sources.map(s=>s.adventure)).size!==involved.length||d.sources.some(s=>!involved.includes(s.adventure)||!Array.isArray(s.scenes)||!s.scenes.length||new Set(s.scenes.map(x=>x.id)).size!==s.scenes.length))throw Error('Missing source scenes');
  const sources=d.sources.flatMap(s=>s.scenes.map((scene,index)=>{
   const actual=(d.sourceSnapshot?.find(c=>c.id===s.adventure)||catalog.get(s.adventure)).scenes.find(x=>x.id===scene.id);
   if(!actual||!scene.puzzle||JSON.stringify(actual.puzzle)!==JSON.stringify(scene.puzzle)||!Number.isSafeInteger(scene.reward)||scene.reward<0||actual.reward!==scene.reward)throw Error('Missing scene or incompatible historical reward');
   return{...scene,adventure:s.adventure,index};
  }));
  const mappings=d.mappings.map(m=>{
   const source=sources.find(s=>s.adventure===m.from?.adventure&&s.id===m.from.scene),to=host.scenes.findIndex(s=>s.id===m.to?.scene);
   if(!source||m.to.adventure!==d.host||to<0||!['same-definition','preserve-source-generation'].includes(m.statePolicy))throw Error('Missing scene or unsupported saved-state policy');
   const destination=host.scenes[to];
   // Reusing an unchanged definition/room identity is the only supported state transfer.
   if(source.reward!==destination.reward||JSON.stringify(source.puzzle)!==JSON.stringify(destination.puzzle))throw Error('Incompatible puzzle definition or reward');
   if(source.puzzle.type==='reasoning'){
    if(m.boardPolicy?.policy!=='preserve-room'||m.boardPolicy.source!==source.puzzle.roomID||m.boardPolicy.destination!==destination.puzzle.roomID)throw Error('Unsupported reasoning-board compatibility policy');
   }else if(m.boardPolicy?.policy!=='none'||(m.statePolicy==='same-definition'&&source.puzzle.fixed!==true))throw Error('Unsupported generated puzzle state compatibility');
   if(m.statePolicy==='preserve-source-generation'&&(!d.sourceSnapshot||JSON.stringify(source.challenge)!==JSON.stringify(destination.challenge)))throw Error('Missing generation compatibility context');
   const fromKey=key(source.adventure,source.index),toKey=key(d.host,to);
   if(origins.has(fromKey)||destinations.has(toKey))throw Error('Duplicate checkpoint mapping');origins.add(fromKey);destinations.add(toKey);
   return{...m,fromKey,toKey,reward:source.reward};
  });
  if(mappings.length!==sources.length||sources.some(s=>!mappings.some(m=>m.fromKey===key(s.adventure,s.index))))throw Error('Unmapped historical checkpoint');
  return{...d,hostScenes:host.scenes.length,involved,sourceGroups:d.sources,sources,mappings};
 });
}
function pending(before,after,authored=definitions()){return authored.filter(d=>before[d.marker]!==after[d.marker]).map(d=>d.id);}
function backupKey(d,profile){if(!['p1','p2','p3'].includes(profile))throw Error('Invalid profile');return d.backupPrefix+':profile:'+profile;}
function signature(source,index){const scene=source.scenes[index],text=JSON.stringify([source.id,scene.id,index,scene.puzzle,scene.challenge||null]);let hash=2166136261;for(const c of text)hash=Math.imul(hash^c.charCodeAt(0),16777619);return text.length+':'+(hash>>>0).toString(16);}
function buildDefinitions(snapshot,plans){return plans.map(p=>{
 const sourceSnapshot=snapshot.filter(c=>[p.host,...p.retired].includes(c.id)).map(c=>structuredClone(c));
 if(sourceSnapshot.length!==p.retired.length+1)throw Error('Missing source adventure');
 const sources=sourceSnapshot.map(c=>({adventure:c.id,max:c.max,legacySceneCount:c.legacySceneCount,allowHistory:c.id!==8,scenes:c.scenes.map(s=>({id:s.id,reward:s.reward,puzzle:s.puzzle,...(s.challenge?{challenge:s.challenge}:{})}))}));
 const mappings=p.chapters.filter(s=>s.from).map(s=>{const source=sourceSnapshot.find(c=>c.id===s.from.adventure),index=source.scenes.findIndex(x=>x.id===s.from.scene);if(index<0)throw Error('Missing authored source checkpoint');const scene=source.scenes[index],room=scene.puzzle.roomID;return{from:s.from,to:{adventure:p.host,scene:s.scene},statePolicy:room?'same-definition':'preserve-source-generation',boardPolicy:room?{policy:'preserve-room',source:room,destination:room}:{policy:'none'}};});
 return{...p,sourceSnapshot,sources,mappings,generationVersion:1};
});}
function configure(snapshot,plans,campaigns){const next=buildDefinitions(snapshot,plans);validate(campaigns,[...historical,...next]);configured=freeze(next);Object.defineProperty(campaigns,'consolidationDefinitions',{value:definitions(),configurable:true});return definitions();}
function validRun(run){return run==='classic'||!!run&&run.version===1&&typeof run.seed==='string'&&run.seed.length>0&&run.seed.length<=200;}
function validateContexts(s,resolved){
 for(const name of ['sourceContexts','sourceHistories'])if(s[name]!==undefined&&(!s[name]||typeof s[name]!=='object'||Array.isArray(s[name])))throw Error('Invalid source compatibility records');
 for(const [key,c]of Object.entries(s.sourceContexts||{})){const d=resolved.find(d=>d.id===c?.consolidation),m=d?.mappings.find(m=>m.toKey===key),source=d?.sourceSnapshot?.find(a=>a.id===c.adventure);if(!m||!source||c.version!==1||m.from.adventure!==c.adventure||m.from.scene!==c.scene||source.scenes[c.index]?.id!==c.scene||c.definition!==signature(source,c.index)||!validRun(c.run))throw Error('Incompatible saved generation context');}
 for(const [id,h]of Object.entries(s.sourceHistories||{})){const d=resolved.find(d=>d.id===h?.consolidation),source=d?.sourceGroups.find(c=>String(c.adventure)===id);if(!s.imported||!source?.allowHistory||h.version!==1||h.reward!==source.max||h.checkpoints!==source.scenes.length)throw Error('Invalid historical source provenance');}
}
function prepareSources(s,d){
 for(const source of d.sourceGroups){
  const prefix=source.adventure+':',history=prefix+'history',keys=source.scenes.map((_,i)=>prefix+i);
  if(history in s.ledger){
   if(!source.allowHistory||!s.imported||s.ledger[history]!==source.max||keys.some(k=>k in s.ledger)||source.scenes.reduce((n,x)=>n+x.reward,0)!==source.max)throw Error('Invalid or mixed historical source credit');
   delete s.ledger[history];source.scenes.forEach((scene,i)=>s.ledger[prefix+i]=scene.reward);s.sourceHistories||={};s.sourceHistories[source.adventure]={consolidation:d.id,version:1,reward:source.max,checkpoints:source.scenes.length};
  }
  for(const [i,scene]of source.scenes.entries())if(prefix+i in s.ledger&&s.ledger[prefix+i]!==scene.reward)throw Error('Invalid source reward');
  const pos=s.positions[source.adventure]??0;
  if(!Number.isInteger(pos)||pos<0||pos>source.scenes.length||keys.slice(0,pos).some(k=>!(k in s.ledger)))throw Error('Invalid source position');
  if(s.completed.includes(source.adventure)&&keys.reduce((n,k)=>n+(s.ledger[k]||0),0)!==source.max)throw Error('Missing source completion credit');
  let removed=false;
  if(source.legacySceneCount===1){
   if(s.expandedProgressVersion!==1&&prefix+'0'in s.ledger)for(const k of keys.slice(1))if(k in s.ledger&&!(Number(s.attempts[k])>0)&&s.manualCompletions?.[k]!==true){delete s.ledger[k];removed=true;}
   const first=keys.findIndex(k=>!(k in s.ledger));if(first>=0&&(removed||s.completed.includes(source.adventure))){s.completed=s.completed.filter(id=>id!==source.adventure);s.positions[source.adventure]=first;}
  }
 }
}
function apply(input,campaigns,authored){
 const resolved=validate(campaigns,authored),s=structuredClone(input);
 for(const d of resolved){
  if(s[d.marker]!==undefined&&s[d.marker]!==d.version)throw Error('Unsupported consolidation save version');
  if(s[d.marker]===d.version){if(d.retired.some(id=>s.completed.includes(id)||Object.keys(s.ledger).some(k=>k.startsWith(id+':'))||d.generationVersion&&(id in s.positions||['locals','hints','attempts','manualCompletions'].some(name=>Object.keys(s[name]||{}).some(k=>k.startsWith(id+':')))||s.defects.some(k=>String(k).startsWith(id+':')))))throw Error('Mixed migration versions');continue;}
  if(d.generationVersion)prepareSources(s,d);
  const belongs=k=>d.involved.some(id=>k.startsWith(id+':'));
  const storedKeys=[...['ledger','locals','hints','attempts','manualCompletions'].flatMap(name=>Object.keys(s[name]||{})),...s.defects];
  if(storedKeys.some(k=>belongs(k)&&!d.mappings.some(m=>m.fromKey===k)))throw Error('Unknown source checkpoint or puzzle state');
  for(const source of d.sources){const k=key(source.adventure,source.index);if(k in s.ledger&&s.ledger[k]!==source.reward)throw Error('Invalid source reward');}
  for(const source of d.sources.filter((s,i,a)=>a.findIndex(x=>x.adventure===s.adventure)===i)){
   const chapters=d.sources.filter(x=>x.adventure===source.adventure),pos=s.positions[source.adventure]??0;
   if(!Number.isInteger(pos)||pos<0||pos>chapters.length||chapters.some(x=>(x.index<pos||s.completed.includes(source.adventure))&&!(key(x.adventure,x.index)in s.ledger)))throw Error('Invalid source position or completion');
  }
  if(d.generationVersion){
   if(Object.values(s.sourceContexts||{}).some(c=>c?.consolidation===d.id))throw Error('Mixed generation migration versions');
   for(const m of d.mappings){const source=d.sourceSnapshot.find(c=>c.id===m.from.adventure),index=source.scenes.findIndex(x=>x.id===m.from.scene),hasState=s.runs?.[source.id]!==undefined||s.positions[source.id]>0||['ledger','locals','hints','attempts','manualCompletions'].some(name=>Object.keys(s[name]||{}).some(k=>k.startsWith(source.id+':')));if(hasState){s.sourceContexts||={};s.sourceContexts[m.toKey]={consolidation:d.id,version:1,adventure:source.id,scene:m.from.scene,index,run:structuredClone(s.runs?.[source.id]||'classic'),definition:signature(source,index)};}}
  }
  // Stage from the original keys so permutations cannot overwrite another source.
  for(const name of ['ledger','locals','hints','attempts','manualCompletions']){
   const obj=s[name];if(!obj)continue;
   const values=d.mappings.filter(m=>m.fromKey in obj).map(m=>[m,obj[m.fromKey]]);
   for(const m of d.mappings)if(m.toKey!==m.fromKey&&m.toKey in obj&&!d.mappings.some(x=>x.fromKey===m.toKey))throw Error('Conflicting source checkpoint');
   for(const m of d.mappings)delete obj[m.fromKey];for(const [m,value]of values)obj[m.toKey]=value;
  }
  s.defects=s.defects.map(k=>d.mappings.find(m=>m.fromKey===k)?.toKey||k);
  const hadProgress=d.involved.some(id=>s.completed.includes(id)||s.positions[id]>0)||Object.keys(s.ledger).some(k=>k.startsWith(d.host+':'));
  s.completed=s.completed.filter(id=>!d.involved.includes(id));for(const id of d.retired)delete s.positions[id];
  if(hadProgress||d.involved.includes(s.active)){let first=0;while(first<d.hostScenes&&key(d.host,first)in s.ledger)first++;s.positions[d.host]=first;if(first===d.hostScenes)s.completed.push(d.host);}
  if(d.retired.includes(s.active))s.active=d.host;
  s[d.marker]=d.version;
 }
 validateContexts(s,resolved);
 return s;
}
const api={get definitions(){return definitions();},historical,applicable,validate,apply,pending,backupKey,buildDefinitions,configure,signature,validateContexts};if(typeof module!=='undefined')module.exports=api;else root.AdventureConsolidations=api;
})(typeof window!=='undefined'?window:globalThis);
