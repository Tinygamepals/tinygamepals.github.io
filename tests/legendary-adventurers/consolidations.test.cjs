const test=require('node:test'),assert=require('node:assert/strict');
const root='../../games/legendary-adventurers/';
const M=require(root+'consolidations.js'),E=require(root+'engine.js'),C=require(root+'adventure-catalog.js'),P=require(root+'profiles.js'),B=require(root+'bonus-engine.js'),T=require(root+'progress-tools.js');
const future=require('./fixtures/consolidation-future.cjs');
const MAIN='legendary-adventurers-v1',BOARD='legendary-adventurers-bonus-v1',rev=id=>'legendary-adventurers-import-revision-v1:profile:'+id;
function underwater(mask=7){const s=E.fresh();delete s.underwaterProgressVersion;s.active=29;[24,29,36].forEach((id,i)=>{s.locals[id+':0']={answer:'partial',undo:[{a:1}]};s.hints[id+':0']=i;s.attempts[id+':0']=i+2;s.runs[id]={version:1,seed:'same-'+id};if(mask&(1<<i)){s.ledger[id+':0']=3;s.positions[id]=1;s.completed.push(id);}});s.ledger['1:0']=2;s.unrelated={preserved:true};return s;}
function storage(main,boards=null,id='p1'){
 const data=new Map([[P.META,JSON.stringify({version:1,active:id,profiles:['p1','p2','p3'].map((id,i)=>({id,name:'Child '+i}))})],[P.keyFor(MAIN,id),main]]);if(boards!==null)data.set(P.keyFor(BOARD,id),boards);
 let hook=()=>{};const raw={getItem:k=>data.get(k)??null,setItem(k,v){hook(k,v,'set');data.set(k,v);},removeItem(k){hook(k,null,'remove');data.delete(k);}};
 return{data,raw,fail(fn){hook=fn;}};
}
function sourceFuture(f,mask=15){const s=E.fresh();s.active=f.donor;for(const [i,[id,index,reward]]of [[f.host,0,2],[f.host,1,4],[f.donor,0,1],[f.donor,1,5]].entries()){const k=id+':'+index;s.locals[k]={text:'from-'+k,undo:[['first'],['second']]};s.hints[k]=i;s.attempts[k]=i+1;s.runs[id]={version:1,seed:'original-'+id};if(mask&(1<<i)){s.ledger[k]=reward;s.manualCompletions={...s.manualCompletions,[k]:true};s.defects.push(k);}}s.ledger['1:0']=2;return s;}
test('registry is immutable, stable-scene authored, and resolves the exact historical indexed keys',()=>{
 assert(Object.isFrozen(M.definitions[0].mappings));const d=M.validate(C.campaigns).find(d=>d.id==='underwater');
 assert.deepEqual(d.mappings.map(m=>[m.fromKey,m.toKey,m.to.scene]),[['24:0','24:0','sky-castle'],['29:0','24:2','star-chart'],['36:0','24:3','temple-blocks']]);
 assert.equal(d.marker,'underwaterProgressVersion');assert.equal(M.backupKey(d,'p2'),'legendary-adventurers-underwater-backup-v1:profile:p2');assert.throws(()=>M.backupKey(d,'p4'));
 assert.deepEqual(C.visibleCampaigns.map(c=>c.id).filter(id=>[22,35].includes(id)),[22]);
});
test('invalid definitions fail before mutating any input, including ambiguous rewards, scenes, state and version policies',()=>{
 const f=future(),campaigns=[...C.campaigns,...f.campaigns],original=sourceFuture(f),before=JSON.stringify(original);
 for(const change of [
  d=>d.version=2,d=>d.host=999,d=>d.retired=[999],d=>d.retired=[f.donor,f.donor],d=>d.marker='underwaterProgressVersion',
  d=>d.mappings.push(structuredClone(d.mappings[0])),d=>d.mappings[1].to=d.mappings[0].to,
  d=>d.mappings[0].from.scene='missing',d=>d.mappings[0].to.scene='missing',d=>d.sources[0].scenes[0].reward=99,
  d=>d.mappings[0].statePolicy='drop',d=>d.mappings[0].boardPolicy={policy:'discard'},d=>d.mappings.pop()
 ]){const d=structuredClone(f.definition);change(d);assert.throws(()=>M.apply(original,campaigns,[...M.definitions,d]));assert.equal(JSON.stringify(original),before);}
 const bad=structuredClone(campaigns);bad.find(c=>c.id===f.host).scenes[1].puzzle.answer=999;assert.throws(()=>M.validate(bad,[f.definition]));
 const generated=structuredClone(campaigns);for(const c of generated.filter(c=>[f.host,f.donor].includes(c.id)))for(const scene of c.scenes)delete scene.puzzle.fixed;
 const generatedDefinition=structuredClone(f.definition);for(const s of generatedDefinition.sources)for(const scene of s.scenes)delete scene.puzzle.fixed;
 assert.throws(()=>M.validate(generated,[generatedDefinition]),/generated/);
 const board=structuredClone(M.definitions[0]);board.mappings[0].boardPolicy.destination='different';assert.throws(()=>M.validate(C.campaigns,[board]),/compatibility/);
});
test('synthetic merger handles multiple source chapters, differing rewards, permutations, partial state and unplayed chapters',()=>{
 const f=future(),campaigns=[...C.campaigns,...f.campaigns],defs=[...M.definitions,f.definition];
 for(let mask=0;mask<16;mask++){
  const old=sourceFuture(f,mask),bytes=JSON.stringify(old),next=M.apply(old,campaigns,defs);assert.equal(JSON.stringify(old),bytes);
  assert.equal(next.active,f.host);assert.equal(next.positions[f.host],0);assert(!next.completed.includes(f.host));assert.equal(E.ledgerTotal(next),E.ledgerTotal(old));assert.equal(E.stars(next),E.stars(old));
  assert(!(`${f.host}:0`in next.ledger));assert(!(`${f.host}:3`in next.ledger));assert.deepEqual(next.runs,old.runs);
  for(const [i,m]of M.validate(campaigns,[f.definition])[0].mappings.entries()){
   assert.equal(m.toKey in next.ledger,!!(mask&(1<<i)));assert.deepEqual(next.locals[m.toKey],old.locals[m.fromKey]);assert.equal(next.hints[m.toKey],old.hints[m.fromKey]);assert.equal(next.attempts[m.toKey],old.attempts[m.fromKey]);if(mask&(1<<i)){assert(next.manualCompletions[m.toKey]);assert(next.defects.includes(m.toKey));}
  }
  assert.deepEqual(E.restore(JSON.stringify(next),campaigns,defs),next);assert.deepEqual(M.apply(next,campaigns,defs),next);assert.equal(next.ledger['1:0'],2);
 }
 const old=sourceFuture(f);old.completed.push(f.host,f.donor);old.positions[f.host]=old.positions[f.donor]=2;const next=M.apply(old,campaigns,defs);assert.equal(next.positions[f.host],0);assert(!next.completed.includes(f.host));
 old.ledger[f.host+':0']=99;assert.equal(E.restore(JSON.stringify(old),campaigns,defs),null);
});
test('multiple definitions are deterministic and configuration alone drives engine and persistence',()=>{
 const a=future(),b=future(2),campaigns=[...C.campaigns,...a.campaigns,...b.campaigns],defs=[...M.definitions,a.definition,b.definition];
 const old=sourceFuture(a,9),second=sourceFuture(b,6);for(const name of ['ledger','locals','hints','attempts','runs','manualCompletions','positions'])Object.assign(old[name]||=( {}),second[name]);old.defects.push(...second.defects);
 const before=JSON.stringify(old),next=E.restore(before,campaigns,defs);assert(next);assert.deepEqual(M.apply(old,campaigns,defs),M.apply(old,campaigns,[...defs].reverse()));
 const db=storage(before),tab=P.create(db.raw,{catalog:{campaigns,rooms:C.rooms},definitions:defs}),plan=tab.storage.planConsolidation(JSON.stringify(next),before,null);
 assert.equal(plan.backups.length,2);tab.storage.applyConsolidation(plan);for(const key of plan.backups)assert.equal(JSON.parse(db.data.get(key)).main,before);
 assert.equal(db.data.get(MAIN),JSON.stringify(next));assert.deepEqual(E.restore(db.data.get(MAIN),campaigns,defs),next);
});
test('all underwater masks retain partial boards, Undo and all profile bytes, with idempotent old/new file round trips',()=>{
 const room=C.rooms.find(r=>r.id==='temple-blocks'),session=B.reduce(room,B.session(room),{kind:'cube',value:1});session.hints=2;session.totalEntry='';
 const boards={version:1,catalogVersion:2,entries:{'temple-blocks':session}},boardBytes=JSON.stringify(boards,null,2);
 for(let mask=0;mask<8;mask++)for(const id of P.IDS){
  const original=underwater(mask),before=JSON.stringify(original,null,2),db=storage(before,boardBytes,id),tab=P.create(db.raw),next=E.restore(before,C.campaigns);
  for(const other of P.IDS.filter(p=>p!==id))db.data.set(P.keyFor(MAIN,other),'other-'+other);
  tab.storage.repairConsolidation(JSON.stringify(next),before,boardBytes);assert.equal(db.data.get(P.keyFor(BOARD,id)),boardBytes);
  const backup=db.data.get(M.backupKey(M.definitions[0],id));assert.deepEqual(JSON.parse(backup),{version:1,main:before,boards:boardBytes});
  for(const other of P.IDS.filter(p=>p!==id))assert.equal(db.data.get(P.keyFor(MAIN,other)),'other-'+other);
  for(const file of [T.pack(original,boards,id),T.pack(next,boards,id)]){const valid=T.validate(JSON.stringify(file),E,C,B);assert.deepEqual(valid.main,next);assert.deepEqual(valid.boards.entries['temple-blocks'],session);assert.deepEqual(T.validate(JSON.stringify(T.pack(valid.main,valid.boards,id)),E,C,B).main,next);}
  assert.throws(()=>tab.storage.planConsolidation(JSON.stringify(next),JSON.stringify(next),boardBytes),/No consolidation/);assert.equal(db.data.get(M.backupKey(M.definitions[0],id)),backup);
 }
});
test('mixed markers reject donor credit, while independently migrated definitions retain their own progress',()=>{
 const a=future(),b=future(2),campaigns=[...C.campaigns,...a.campaigns,...b.campaigns],defs=[...M.definitions,a.definition,b.definition];
 let old=sourceFuture(a,3);old=M.apply(old,campaigns,[a.definition]);const second=sourceFuture(b,4);for(const name of ['ledger','locals','hints','attempts','runs','manualCompletions'])Object.assign(old[name]||={},second[name]);
 const next=M.apply(old,campaigns,defs);assert.equal(next[a.definition.marker],1);assert.equal(next[b.definition.marker],1);assert.equal(next.ledger[a.host+':4'],4);assert.equal(next.ledger[b.host+':5'],1);
 for(const mark of [0,2]){const broken=underwater();broken.underwaterProgressVersion=mark;assert.equal(E.restore(JSON.stringify(broken),C.campaigns),null);}const mixed=underwater();mixed.underwaterProgressVersion=1;assert.equal(E.restore(JSON.stringify(mixed),C.campaigns),null);
});
test('planning checks main and board bytes, revalidates delayed plans and never overwrites historical backups',()=>{
 const before=JSON.stringify(underwater()),next=JSON.stringify(E.restore(before,C.campaigns)),db=storage(before),tab=P.create(db.raw),plan=tab.storage.planConsolidation(next,before,null);
 db.data.set(BOARD,'changed');assert.throws(()=>tab.storage.applyConsolidation(plan),/changed|Invalid/);assert.equal(db.data.get(MAIN),before);db.data.delete(BOARD);
 db.data.set(MAIN,before+' ');assert.throws(()=>tab.storage.applyConsolidation(plan),/changed/);db.data.set(MAIN,before);
 assert.throws(()=>tab.storage.applyConsolidation({...plan,main:JSON.stringify(E.fresh())}),/Invalid/);
 const backup=M.backupKey(M.definitions[0],'p1'),historical=JSON.stringify({version:1,main:'exact historical source',boards:null});db.data.set(backup,historical);tab.storage.applyConsolidation(plan);assert.equal(db.data.get(backup),historical);
 const other=storage(before);other.data.set(backup,'bad');assert.throws(()=>P.create(other.raw).storage.repairConsolidation(next,before),/unreadable/);assert.equal(other.data.get(MAIN),before);
});
test('backup and record write failures preserve exact bytes and revisions; only successful migration invalidates stale tabs',()=>{
 for(const failure of ['backup','revision','main','verify']){
  const before=JSON.stringify(underwater()),next=JSON.stringify(E.restore(before,C.campaigns)),db=storage(before),stale=P.create(db.raw),tab=P.create(db.raw),backup=M.backupKey(M.definitions[0],'p1');let once=true;
  db.fail((key,value)=>{if(once&&(failure==='backup'&&key===backup||failure==='revision'&&key===rev('p1')||failure==='main'&&key===MAIN)){once=false;throw Error('quota');}if(failure==='verify'&&key===MAIN&&value===next){db.data.set(BOARD,'unexpected change');}});
  assert.throws(()=>tab.storage.repairConsolidation(next,before));assert.equal(db.data.get(MAIN),before);assert.equal(db.data.get(BOARD),undefined);assert.equal(db.data.get(rev('p1')),undefined);
  stale.storage.setItem(MAIN,before);db.fail(()=>{});tab.storage.repairConsolidation(next,before);assert.throws(()=>stale.storage.setItem(MAIN,'stale'),/another tab/);assert.equal(JSON.parse(db.data.get(backup)).main,before);
 }
});
test('failed rollback blocks main and board writes and keeps recoverable source bytes',()=>{
 const before=JSON.stringify(underwater()),next=JSON.stringify(E.restore(before,C.campaigns)),db=storage(before),tab=P.create(db.raw),backup=M.backupKey(M.definitions[0],'p1');let changed=false;
 db.fail((key,value,op)=>{if(key===MAIN&&value===next){changed=true;db.data.set(BOARD,'corrupt');}if(changed&&key===BOARD&&op==='remove')throw Error('cannot restore');});
 assert.throws(()=>tab.storage.repairConsolidation(next,before),/Saving is paused/);assert.deepEqual(JSON.parse(db.data.get(backup)),{version:1,main:before,boards:null});
 db.fail(()=>{});const reloaded=P.create(db.raw);assert.throws(()=>reloaded.storage.setItem(MAIN,before),/paused/);assert.equal(reloaded.storedProfiles().length,3);assert.throws(()=>tab.storage.setItem(MAIN,before),/paused/);assert.throws(()=>tab.storage.setItem(BOARD,'{}'),/paused/);assert.equal(tab.status().available,false);
 const plan=reloaded.planImport([{id:'p1',name:'Recovered',main:next,boards:JSON.stringify({version:1,catalogVersion:2,entries:{}})}]);reloaded.applyImport(plan);
 assert.equal(JSON.parse(db.data.get(MAIN)).underwaterProgressVersion,1);P.create(db.raw).storage.setItem(MAIN,next);assert.equal(JSON.parse(db.data.get(backup)).main,before);
});

test('unknown affected state is rejected, while invalid board/backup writes never touch progress',()=>{
 const before=JSON.stringify(underwater()),next=JSON.stringify(E.restore(before,C.campaigns));
 for(const field of ['locals','hints','attempts','manualCompletions']){const old=underwater();old[field]={...old[field],'29:8':field==='locals'?{partial:1}:1};assert.equal(E.restore(JSON.stringify(old),C.campaigns),null);}
 const bad=storage(before,'{"version":1,"entries":{"unknown-room":{}}}');assert.throws(()=>P.create(bad.raw).storage.repairConsolidation(next,before),/board/);assert.equal(bad.data.get(MAIN),before);
 const db=storage(before),tab=P.create(db.raw),backup=M.backupKey(M.definitions[0],'p1');
 db.raw.setItem=(key,value)=>{if(key!==backup)db.data.set(key,value);};assert.throws(()=>tab.storage.repairConsolidation(next,before),/Backup verification/);assert.equal(db.data.get(MAIN),before);assert.equal(db.data.get(rev('p1')),undefined);
});
test('registry backup keys participate in profile deletion and read-only recovery discovery',()=>{
 const f=future(),defs=[...M.definitions,f.definition],before=JSON.stringify(underwater()),db=storage(before),tab=P.create(db.raw,{definitions:defs}),backup=M.backupKey(f.definition,'p1'),other=M.backupKey(f.definition,'p2');
 db.data.set(backup,JSON.stringify({version:1,main:before,boards:null}));db.data.set(other,'keep-other-profile');
 const scan=require(root+'save-check.js');const readOnly={...db.raw,get length(){return db.data.size;},key:i=>[...db.data.keys()][i]};assert(scan.collect(readOnly,E,C,B).otherAdventureKeys.includes(backup));
 const plan=tab.planDelete();assert(plan.keys.includes(backup));tab.applyDelete(plan);assert(!db.data.has(backup));assert.equal(db.data.get(other),'keep-other-profile');
});

test('controller pauses both engines after an unresolved migration setup error',()=>{
 const {fixture}=require('./bonus-dom-support.cjs'),Plans=require('./solution-actions.cjs');
 const before=JSON.stringify(underwater()),boards=JSON.stringify({version:1,catalogVersion:2,entries:{}}),backup=M.backupKey(M.definitions[0],'p1');
 const a=fixture({extraStorage:{[MAIN]:before,[BOARD]:boards,[backup]:'unreadable historical backup'},hash:'#home'});
 assert.match(a.$('storageNotice').textContent,/unreadable/);assert.throws(()=>a.window.AdventureProfiles.storage.setItem(BOARD,'replacement'),/unreadable/);
 a.route('#adventure-19');Plans.perform(a,'rune-floor');a.$('bonusCheck').click();assert.equal(a.store.get(MAIN),before);assert.equal(a.store.get(BOARD),boards);assert.equal(a.store.get(backup),'unreadable historical backup');
});
