const test=require('node:test'),assert=require('node:assert/strict');
const E=require('../../games/legendary-adventurers/board-engine.js'),R=require('../../games/legendary-adventurers/board-registry.js'),raw=require('../../games/legendary-adventurers/board-puzzles.js'),H=require('../../games/legendary-adventurers/hint-policy.js');
const C=require('../../games/legendary-adventurers/adventure-catalog.js');
const pack=C.rooms,get=id=>pack.find(p=>p.id===id);
test('all stable IDs certified with adventure-derived tiers',()=>{assert.equal(pack.length,raw.length);assert.equal(new Set(pack.map(p=>p.id)).size,raw.length);assert.deepEqual([...new Set(pack.map(p=>p.tier).filter(Boolean))].sort(),['Adventurer','Expert','Explorer','Legendary']);for(const p of pack){assert(p.enabled,p.id+': '+p.validation.reason);assert(H.hints(p).length>0);assert(p.title&&p.icon&&p.instruction);assert(E.solve(p).examples.length>0);assert(!E.validate(p,E.initial(p)),p.id);}});
test('accept every equivalent solution, including exact covers, color renamings and bridges',()=>{for(const p of pack)for(const state of E.solve(p).examples)assert(E.validate(p,state),p.id);assert.equal(E.solve(get('rune-floor')).examples.length,12);assert.equal(E.solve(get('kingdom-split')).examples.length,120);assert.equal(E.solve(get('stone-bridge')).examples.length,1);const p=get('tower-network'),s=structuredClone(E.solve(p).examples[0]);s.colors=s.colors.map(x=>({sun:'star',moon:'sun',leaf:'moon'})[x]);assert(E.validate(p,s));});
test('optimization is solved independently: minimum paths, color count and maximum trades',()=>{const expected={'lava-crossing':4,'robot-rescue':13,'tower-network':3,'stone-bridge':4,'goblin-market':2,'dragon-trade':6};for(const [id,n]of Object.entries(expected))assert.equal(E.solve(get(id)).optimum,n);const p=get('robot-rescue');assert.equal(E.robot(p,E.solve(p).examples[0].commands).x,2);assert(!E.validate(p,{commands:'LLLL'+E.solve(p).examples[0].commands}));assert(!E.validate(get('dragon-trade'),{sparks:17,moons:0,eggs:6}));});
test('invalid shapes, repeated tiles, bad routes and impossible inventories rejected',()=>{const p=get('kingdom-split'),s=structuredClone(E.solve(p).examples[0]);s.cells[0]=s.cells[1];s.cells[3]='X';assert(!E.validate(p,s));assert(!E.validate(get('lava-crossing'),{path:[[0,0],[2,2]]}));assert(!E.validate(get('stone-bridge'),{chain:[0,0,3]}));assert(!E.validate(get('crystal-reactor'),{selected:[0,0,0]}));assert(!E.validate(get('tower-network'),{colors:['sun','sun','sun','sun','sun']}));assert(!E.validate(get('clock-portal'),{elapsed:810}));for(const p of pack)assert(!E.validate(p,{}),p.id);});
test('source transformations, coordinates, folds and reverse operations agree with independent examples',()=>{assert.deepEqual(E.solve(get('ghost-swap')).examples[0].order,['Bat','Cat','Owl','Fox']);assert.deepEqual(E.solve(get('ghost-mirror')).examples[0].choice,'↓↘↑←');assert.deepEqual(E.solve(get('color-cauldron')).examples[0].row,['red','yellow','red','blue','blue']);assert.equal(E.solve(get('patrol-clock')).examples[0].station,'B');assert.deepEqual(E.foldCells(get('frost-fold')),[4,7]);assert.deepEqual(E.solve(get('temple-blocks')).examples[0].selected,[1,4,5,6,7,8,9,10,11]);});
test('actions conserve resources; undo, reset and hints work for every room',()=>{for(const p of pack){let s=E.session(p);s=E.reduce(p,s,{kind:'hint'});s=E.reduce(p,s,{kind:'hint'});s=E.reduce(p,s,{kind:'hint'});assert.equal(s.hints,2);assert.throws(()=>E.reduce(p,s,{kind:'guide'}),/Unsupported/);s.undo.push(structuredClone(s.state));s.state=structuredClone(E.solve(p).examples[0]);assert(E.validate(p,s.state),p.id);if(p.mechanic==='restricted_navigation'&&E.needsTurnCount(p))s=E.reduce(p,s,{kind:'left-turn-answer',value:String([...s.state.commands].filter(c=>c==='L').length)});s=E.reduce(p,s,{kind:'check'});assert(s.solved);assert.deepEqual(E.restore(p,JSON.stringify(s)),s);s=E.reduce(p,s,{kind:'undo'});assert.deepEqual(s.state,E.initial(p));s=E.reduce(p,s,{kind:'reset'});assert.deepEqual(s,E.session(p));}let p=get('goblin-market'),s=E.session(p);assert.deepEqual(E.reduce(p,s,{kind:'trade',index:1}).state,s.state);for(let i=0;i<3;i++)s=E.reduce(p,s,{kind:'trade',index:0});assert.deepEqual(s.state.inventory,{emerald:0,silver:7,key:0});for(let i=0;i<2;i++)s=E.reduce(p,s,{kind:'trade',index:1});assert(E.validate(p,s.state));});
test('registry rejects duplicate IDs and disables unverified or unsatisfiable content',()=>{assert.throws(()=>R.create([raw[0],raw[0]]),/Duplicate puzzle ID/);assert(!R.create([{id:'unknown-room',title:'Unknown',tier:'Explorer',icon:'?',mechanic:'unknown',instruction:'Test',data:{}}])[0].enabled);const bad=structuredClone(raw.find(p=>p.id==='kingdom-split'));bad.data.lanterns=[];assert(!R.create([bad])[0].enabled);assert.equal(E.restore(get('rune-floor'),'broken'),null);});

// All partition tiers share the same exact-cover and marker rules; labels do not define a distinct geometric solution.
test('partition tier dimensions, section counts, markers and geometric covers',()=>{const fixtures=[['Explorer',3,2,[[0,0],[0,1],[1,1]],[[0,1],[1,0]]],['Adventurer',4,3,[[0,0],[0,1],[1,1]],[[0,1],[3,0],[0,2],[3,1]]],['Expert',4,4,[[0,0],[1,0],[2,0],[1,1]],[[0,0],[3,0],[0,2],[3,3]]],['Legendary',5,4,[[0,0],[1,0],[2,0],[3,0]],[[0,0],[4,0],[0,1],[0,2],[3,3]]]];for(const [tier,width,height,shape,lanterns] of fixtures){const p=R.create([{id:'test-'+tier,title:'Test partition',icon:'🌸',mechanic:'partition',instruction:'Partition',data:{width,height,shape,lanterns}}],tier)[0];assert(p.enabled,p.validation.reason);const solutions=E.solve(p).examples;assert.equal(E.partitionNames(p).length,lanterns.length);assert.equal(solutions.length,[1,1,2,6,24,120][lanterns.length]);assert(solutions.every(s=>E.validate(p,s)));const bad=structuredClone(p);bad.data.lanterns[0]=bad.data.lanterns[1];assert(!R.create([bad],tier)[0].enabled);}assert.deepEqual([get('garden-partition').data.width,get('garden-partition').data.height],[4,3]);assert.deepEqual([get('kingdom-split').data.width,get('kingdom-split').data.height],[5,4]);});

// Verify all four fold tiers against an independent reflection oracle.
test('fold/unfold keeps folded sheet 2×2 and enforces tier fold and punch counts',()=>{
 const specs=[['Explorer',2,[[0,0]]],['Adventurer',2,[[0,0],[1,1]]],['Expert',4,[[0,1]]],['Legendary',4,[[0,1],[1,0]]]];
 for(const [tier,height,holes] of specs){
  const width=4,raw={id:'fold-'+tier,title:'Fold test',icon:'📄',mechanic:'fold_unfold',instruction:'Unfold the sheet.',data:{width,height,holes}};
  const p=R.create([raw],tier)[0];assert(p.enabled,p.validation.reason);
  const expected=[];for(let y=0;y<height;y++)for(let x=0;x<width;x++)if(holes.some(([a,b])=>Math.min(x,width-1-x)===a&&(height===4?Math.min(y,height-1-y):y)===b))expected.push(y*width+x);
  assert.equal(expected.length,holes.length*(height===4?4:2));assert.deepEqual(E.foldCells(p),expected);assert(E.validate(p,{selected:[...expected].reverse()}));assert(!E.validate(p,{selected:expected.slice(1)}));assert(!E.validate(p,{selected:[...expected,expected[0]]}));assert(!E.safeState(p,{selected:[width*height]}));
  for(const bad of [{...raw.data,width:6},{...raw.data,height:height===2?4:2},{...raw.data,holes:[]},{...raw.data,holes:[...holes,[0,0]]},{...raw.data,holes:holes.map((h,i)=>i===0?[2,0]:h)},{...raw.data,holes:holes.map((h,i)=>i===0?[0]:h)}])assert(!R.create([{...raw,data:bad}],tier)[0].enabled);
  if(holes.length>1)assert(!R.create([{...raw,data:{width,height,holes:holes.map(()=>holes[0])}}],tier)[0].enabled);
 }
 assert.deepEqual(E.foldCells(get('frost-fold')),[4,7]);assert.deepEqual(E.foldCells(get('moon-boot-fold')),[0,3]);
 for(const id of ['frost-fold','moon-boot-fold']){const p=get(id);assert.equal(p.tier,'Explorer');assert.equal(p.data.width,4);assert.equal(p.data.height,2);}
 const G=require('../../games/legendary-adventurers/generator.js');
 for(const a of C.visibleCampaigns)for(const s of a.scenes)for(const mode of ['explorer','challenge']){
  const p=G.puzzle(s,{seed:'fold-contract',sceneId:a.id+':'+s.id,mode,adventure:a});const room=p.mechanic?p:C.rooms.find(r=>r.id===p.roomID);
  if(room?.mechanic==='fold_unfold')assert.equal(room.tier,a.rating.split(' ')[0]);
 }
});

test('Latin square tiers have exact dimensions, blank counts, unique deduction-only solutions and immutable givens',()=>{
 const S=['sun','moon','star'],L=['sun','moon','leaf','star'];
 const fixtures=[
 ['Explorer',S,[['sun','moon',null],[null,'star','sun'],['star',null,'moon']],3],
 ['Adventurer',S,[["sun",null,null],[null,"star","sun"],["star",null,null]],5],
 ['Expert',L,[['sun','moon',null,'star'],[null,'star','sun','moon'],['moon',null,'star',null],[null,'sun',null,null]],7],
 ['Legendary',L,[['sun',null,null,null],[null,'star',null,'moon'],[null,null,null,'leaf'],[null,'leaf','moon',null]],10]];
 for(const [tier,symbols,grid,empty] of fixtures){
  const raw={id:'latin-'+tier,title:'Latin test',icon:'☀',mechanic:'latin_grid',instruction:'Fill each row and column.',data:{symbols,grid}};
  const p=R.create([raw],tier)[0];assert(p.enabled,p.validation.reason);assert.equal(grid.flat().filter(v=>v===null).length,empty);assert(E.latinDeduction(p));const solutions=E.solve(p).examples;assert.equal(solutions.length,1);assert(E.validate(p,solutions[0]));
  const initial=E.initial(p),fixed=grid.flat().findIndex(Boolean),blank=grid.flat().indexOf(null),v=solutions[0].cells[blank];
  assert.deepEqual(E.apply(p,initial,{kind:'paint',index:fixed,value:symbols.find(s=>s!==initial.cells[fixed])}),initial);
  assert.deepEqual(E.apply(p,initial,{kind:'paint',index:blank,value:'invalid'}),initial);
  assert.deepEqual(E.apply(p,initial,{kind:'paint',index:99,value:v}),initial);
  let session=E.session(p);session=E.reduce(p,session,{kind:'paint',index:blank,value:v});assert.equal(session.state.cells[blank],v);session=E.reduce(p,session,{kind:'undo'});assert.deepEqual(session.state,initial);
  session=E.reduce(p,session,{kind:'paint',index:blank,value:v});session=E.reduce(p,session,{kind:'paint',index:blank,value:v});assert.deepEqual(session.state,initial);
  for(const wrong of ['Explorer','Adventurer','Expert','Legendary'].filter(t=>t!==tier))assert(!R.create([raw],wrong)[0].enabled);
 }
 const live=get('rune-security');assert.equal(live.tier,'Adventurer');assert.deepEqual(live.data.grid,fixtures[1][2]);assert.equal(E.solve(live).examples.length,1);
 const old={cells:Array(16).fill('sun')};assert(!E.safeState(live,old));assert.equal(E.restore(live,JSON.stringify({...E.session(live),state:old})),null);
 const P=require('../../games/legendary-adventurers/progress.js');const saved=P.fresh();P.complete(saved,40,'rune-security');assert.equal(P.stars(P.normalize(saved),40),1);
});

test('side photos use the viewer’s left-to-right orientation',()=>{const heights=[[1,2,0],[4,3,1],[0,2,3]];assert.deepEqual(E.blockPhoto({heights,direction:'right'}).selected,[1,3,4,6,7,8,9,10,11]);assert.deepEqual(E.blockPhoto({heights,direction:'left'}).selected,[1,4,5,6,7,8,9,10,11]);assert(E.validate(get('bridge-support'),{selected:[1,3,4,6,7,8,9,10,11]}));});

// Exercise the actual paint reducer instead of injecting solved states.
test('partition and tile placement paint, erase, undo, reset and solve through actions',()=>{
 for(const p of pack.filter(p=>['partition','tile_placement'].includes(p.mechanic))){
  const answer=E.solve(p).examples[0].cells;let s=E.session(p);const paint=(index,value)=>{s=E.reduce(p,s,{kind:'paint',index,value});};
  paint(0,answer[0]);assert.equal(s.state.cells[0],answer[0],p.id);paint(0,answer[0]);assert.equal(s.state.cells[0],'');s=E.reduce(p,s,{kind:'undo'});assert.equal(s.state.cells[0],answer[0]);s=E.reduce(p,s,{kind:'reset'});assert.deepEqual(s,E.session(p));
  const before=structuredClone(s);paint(-1,answer[0]);paint(answer.length,answer[0]);paint(0,'invalid');assert.deepEqual(s,before);
  answer.forEach((value,index)=>paint(index,value));assert.deepEqual(s.state.cells,answer);s=E.reduce(p,s,{kind:'check'});assert(s.solved,p.id);
 }
});

test('hundred locks packs are descending, with a mixed unique solution',()=>{const p=get('locked-room-locks');assert.deepEqual(p.data.values,[36,30,25,24,18,10]);assert(E.validate(p,{selected:[0,1,3,5]}));assert(!E.validate(p,{selected:[0,1,2,3]}));assert.equal(E.solve(p).examples.length,1);});

test('locked room shuffles preserve the unique candy split, liar, and genuine memory',()=>{const adventure=C.campaigns.find(c=>c.id===48),p=id=>adventure.scenes.find(s=>s.id===id).puzzle,P=require('../../games/legendary-adventurers/planning-activities.js'),V=require('../../games/legendary-adventurers/variety-puzzles.js');const lunch=p('locked-room-lunch');assert.deepEqual(lunch.items.map(i=>i.weight),[11,21,5,17,14,8]);assert(P.validateDistributionDifficulty(lunch,adventure.rating));const cells=lunch.items.map(i=>[17,21].includes(i.weight)?'R':'L');assert(P.validate(lunch,{...P.initial(lunch),cells}));const cat=p('locked-room-cat');assert.deepEqual(cat.people,['Owl','Guard','Cat','Frog']);assert.deepEqual(cat.statements.map(s=>s.speaker),cat.people);assert.deepEqual(V.liarSolutions(cat),[{holder:2,liar:'Cat'}]);const memories=get('locked-room-memories');assert.deepEqual(E.solve(memories).examples,[{choice:'B'}]);assert(!E.validate(memories,{choice:'A'}));assert(E.validate(memories,{choice:'B'}));});
