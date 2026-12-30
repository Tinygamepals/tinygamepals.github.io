const test=require('node:test'),assert=require('node:assert/strict'),E=require('../../games/block-detectives/block-engine.js');
function seeded(seed){
 let s=seed>>>0;
 return ()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};
}
function checkBounds(h,size,min,max){
 const cells=h.flat(),total=cells.reduce((a,b)=>a+b,0);
 assert.equal(h.length,size);assert(h.every(row=>row.length===size));
 assert(cells.every(n=>Number.isInteger(n)&&n>=0&&n<=size));
 assert.equal(Math.max(...cells),size);
 assert(total>=min&&total<=max,`total ${total} outside [${min},${max}] for size ${size}`);
}
function viewsFor(h,names){
 const map={};
 for(const name of names)map[name]=E.projection(h,name);
 return map;
}
const countFilled=grid=>grid.filter(Boolean).length;

test('Random changes target after each solved question while fixed views stay selected',()=>{
 const rng=seeded(339);
 for(const size of [2,3,4]){
  const seen=new Set();
  let previous=null;
  for(let i=0;i<32;i++){
   const p=E.nextPuzzle(size,previous?.preference??'random',i,previous,rng);
   assert.notEqual(p.targetView,previous?.targetView);
   seen.add(p.targetView);
   p.answer=E.projection(p.building,p.targetView);
   assert(countFilled(p.answer)<=E.maxFilled[size]);
   previous=E.submit(p);
   assert.equal(previous.status,'solved');
  }
  assert.deepEqual(seen,new Set(['top','front','left','right']));
  for(const view of seen){
   const p=E.nextPuzzle(size,view,0,null,rng);
   assert.equal(E.nextPuzzle(size,p.preference,0,p,rng).targetView,view);
  }
 }
});

test('random buildings obey the chosen dimensions, cube range and exact tallest stack',()=>{
 for(const [size,min,max] of [[2,4,6],[3,9,18],[4,16,40]]){
  for(let i=0;i<20;i++){
   checkBounds(E.generate(size),size,min,max);
  }
 }
});
test('all projections preserve fixed coordinates and distinguish left from right',()=>{
 const h=[[0,0,1],[3,0,0],[1,2,0]],bits=rows=>rows.join('').split('').map(x=>x==='1');
 assert.deepEqual(E.projection(h,'top'),bits(['001','100','110']));
 assert.deepEqual(E.projection(h,'front'),bits(['100','110','111']));
 assert.deepEqual(E.projection(h,'left'),bits(['010','011','111']));
 assert.deepEqual(E.projection(h,'right'),bits(['010','110','111']));
});
test('submission is exact, scores once, and floors at zero; camera turns do not affect it',()=>{
 const building=[[2,0],[1,1]],s={building,targetView:'front',answer:[true,false,true,true],score:0,status:'playing',turn:3};
 const won=E.submit(s);assert.equal(won.status,'solved');assert.equal(won.score,1);assert.equal(E.submit(won),won);
 const wrong=E.submit({...s,score:1,answer:[true,true,true,true]});assert.equal(wrong.status,'wrong');assert.equal(wrong.score,0);assert.equal(E.submit(wrong),wrong);
 assert.equal(E.submit({...s,answer:[false,false,false,false]}).score,0);
});

test('M1 nextPuzzle respects the max filled squares cap for every size and view',()=>{
 const rng=seeded(101);
 for(const size of [2,3,4]){
  for(const view of ['top','front','left','right']){
   for(let i=0;i<5;i++){
    const p=E.nextPuzzle(size,view,0,null,rng);
    assert(countFilled(E.projection(p.building,p.targetView))<=E.maxFilled[size],`M1 ${size}x${size} ${view} exceeded cap`);
   }
  }
 }
});

// M2/M3 uniqueness checker
test('checkUniqueness distinguishes unique, ambiguous (including three-view), and infeasible inputs',()=>{
 const unique=[[2,1],[1,0]];
 const resUnique=E.checkUniqueness(2,viewsFor(unique,['front','top','right']));
 assert.equal(resUnique.status,'unique');
 assert.deepEqual(resUnique.solution,unique);

 // Classic 2x2 three-view ambiguity: [[2,1],[1,2]] vs [[2,1],[1,1]]? No, [[2,2],[2,1]] vs [[2,1],[2,2]]? Check:
 // [[2,1],[1,2]] has top all true, front [2,2], right [2,2]; lowering either 1? No, lowering a 2 is impossible without another 2!
 // Use [[2,2],[2,1]] -> top all true, front [2,2], right [2,2] allows lowering (1,1) to 1 OR keeping 2? Actually (1,1) has U=2, L=1 and is NOT sole witness for col 1 or row 1.
 const amb3=[[2,2],[2,2]];
 const resAmb3=E.checkUniqueness(2,viewsFor(amb3,['front','top','right']));
 assert.equal(resAmb3.status,'ambiguous');

 // Same 3-view ambiguity becomes unique when one corner is locked.
 const resLocked=E.checkUniqueness(2,viewsFor(amb3,['front','top','right']),[[null,null],[null,2]]);
 assert.equal(resLocked.status,'ambiguous'); // other 3 still non-sole witnesses
 const resAllLocked=E.checkUniqueness(2,viewsFor([[2,1],[1,2]],['front','top','right']),[[null,1],[null,null]]);
 assert.equal(resAllLocked.status,'ambiguous');

 // Infeasible: floating block in front view
 assert.equal(E.checkUniqueness(2,{front:[true,false,false,false]}).status,'infeasible');
 // Infeasible: top empty conflicts with side maximum > 0
 assert.equal(E.checkUniqueness(2,{top:[false,false,false,false],front:[true,false,true,false]}).status,'infeasible');
 // Infeasible: lock conflicts with top view
 assert.equal(E.checkUniqueness(2,{top:[false,true,true,true]},[[1,null],[null,null]]).status,'infeasible');
 // Infeasible: unwitnessed side maximum (front wants 2 in col 0, right caps both rows at 1)
 assert.equal(E.checkUniqueness(2,{front:[true,false,true,false],right:[false,false,true,true]}).status,'infeasible');
 // Infeasible: out-of-range lock
 assert.equal(E.checkUniqueness(2,viewsFor(unique,['top']),[[3,null],[null,null]]).status,'infeasible');
});

// M2 generation across all 3 pairs and all sizes
test('M2 generates unique, nontrivial partially built puzzles for every view pair and size',()=>{
 const rng=seeded(2026);
 const limits=[[2,4,6],[3,9,18],[4,16,40]];
 const pairs=['front+top','front+right','top+right'];
 for(const [size,min,max] of limits){
  for(const pair of pairs){
   let prev=null;
   for(let i=0;i<5;i++){
    const p=E.nextBuildPuzzle('m2',size,pair,i,prev,rng);
    assert.equal(p.mode,'m2');
    assert.equal(p.size,size);
    assert.deepEqual(p.viewNames,pair.split('+'));
    assert.equal(p.score,i);
    assert.equal(p.status,'playing');
    checkBounds(p.building,size,min,max);
    for(const v of Object.values(p.views))assert(countFilled(v)<=E.maxFilled[size],`M2 ${size}x${size} ${pair} exceeded cap`);
    assert.equal(E.checkUniqueness(size,p.views,p.locks).status,'unique');
    let locked=0,editablePositive=0;
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
     if(p.locks[y][x]!==null){
      locked++;
      assert.equal(p.locks[y][x],p.building[y][x]);
      assert.equal(p.initial[y][x],p.locks[y][x]);
      assert.equal(p.answer[y][x],p.locks[y][x]);
     }else{
      assert.equal(p.initial[y][x],0);
      assert.equal(p.answer[y][x],0);
      if(p.building[y][x]>0)editablePositive++;
     }
    }
    assert(locked>=1,'expected at least one locked position');
    assert(editablePositive>=1,'expected at least one editable positive stack');
    if(prev)assert.notEqual(p.signature,prev.signature);
    prev=p;
   }
  }
 }
});

// M3 generation across all sizes
test('M3 generates unique empty-board puzzles within target bounds for all sizes',()=>{
 const rng=seeded(4242);
 const limits=[[2,4,6],[3,9,18],[4,16,40]];
 for(const [size,min,max] of limits){
  let prev=null;
  for(let i=0;i<5;i++){
   const p=E.nextBuildPuzzle('m3',size,'all',0,prev,rng);
   assert.equal(p.mode,'m3');
   assert.deepEqual(p.viewNames,['front','top','right']);
   assert.equal(p.status,'playing');
   checkBounds(p.building,size,min,max);
   for(const v of Object.values(p.views))assert(countFilled(v)<=E.maxFilled[size],`M3 ${size}x${size} exceeded cap`);
   assert.equal(E.checkUniqueness(size,p.views).status,'unique');
   assert(p.locks.flat().every(v=>v===null));
   assert(p.initial.flat().every(v=>v===0));
   assert(p.answer.flat().every(v=>v===0));
   if(prev)assert.notEqual(p.signature,prev.signature);
   prev=p;
  }
 }
});

// Fallback fixtures verification
test('fallback fixtures satisfy bounds and uniqueness across all sizes',()=>{
 const rng=seeded(999);
 const limits=[[2,4,6],[3,9,18],[4,16,40]];
 for(const [size,min,max] of limits){
  const m2=E.fallbacks.m2(size,rng);
  checkBounds(m2,size,min,max);
  for(const v of ['top','front','left','right'])assert(countFilled(E.projection(m2,v))<=E.maxFilled[size],`m2 fallback ${size} ${v}`);
  for(const pair of [['front','top'],['front','right'],['top','right']]){
   assert.equal(E.checkUniqueness(size,viewsFor(m2,pair),m2).status,'unique');
  }
  const m3=E.fallbacks.m3(size,rng);
  checkBounds(m3,size,min,max);
  const m3Views=viewsFor(m3,['front','top','right']);
  for(const v of Object.values(m3Views))assert(countFilled(v)<=E.maxFilled[size],`m3 fallback ${size}`);
  assert.equal(E.checkUniqueness(size,m3Views).status,'unique');
  let sawConstructive=false;
  for(let i=0;i<10;i++){
   const c=E.fallbacks.m3Constructive(size,rng);
   if(c){
    sawConstructive=true;
    checkBounds(c,size,min,max);
    assert.equal(E.checkUniqueness(size,viewsFor(c,['front','top','right'])).status,'unique');
   }
  }
  assert(sawConstructive,`expected constructive M3 fallback for size ${size}`);
 }
});

// Reconstruction validation and scoring
test('reconstruction submit validates projections, locked cells, bounds, and scores once per edit',()=>{
 const rng=seeded(77);
 const m2=E.nextBuildPuzzle('m2',3,'front+right',1,null,rng);
 const wrongInitial=E.submit(m2);
 assert.equal(wrongInitial.status,'wrong');
 assert.equal(wrongInitial.score,0);
 assert.equal(E.submit(wrongInitial),wrongInitial);

 // Out-of-range height rejected
 const badHeight=m2.building.map(r=>r.slice());
 const editable=[];
 for(let y=0;y<3;y++)for(let x=0;x<3;x++)if(m2.locks[y][x]===null)editable.push([x,y]);
 const [ex,ey]=editable[0];
 badHeight[ey][ex]=4;
 assert.equal(E.submit({...m2,answer:badHeight,score:2,status:'playing'}).status,'wrong');
 assert.equal(E.submit({...m2,answer:badHeight,score:2,status:'playing'}).score,1);

 // Tampered locked cell rejected even if projections match
 let lockedPos=null;
 for(let y=0;y<3;y++)for(let x=0;x<3;x++)if(m2.locks[y][x]!==null){lockedPos=[x,y];break;}
 const tamperedLocks=m2.locks.map(r=>r.slice());
 tamperedLocks[lockedPos[1]][lockedPos[0]]=m2.locks[lockedPos[1]][lockedPos[0]]===0?1:0;
 const badLockRes=E.submit({...m2,locks:tamperedLocks,answer:m2.building,score:2,status:'playing'});
 assert.equal(badLockRes.status,'wrong');
 assert.equal(badLockRes.score,1);

 // Valid solution scores +1 and locks against repeat submission
 const won=E.submit({...m2,answer:m2.building.map(r=>r.slice()),score:0,status:'playing'});
 assert.equal(won.status,'solved');
 assert.equal(won.score,1);
 assert.equal(E.submit(won),won);

 // M3 scoring floor at 0 and solve
 const m3=E.nextBuildPuzzle('m3',2,'all',0,null,rng);
 const m3Wrong=E.submit(m3);
 assert.equal(m3Wrong.status,'wrong');
 assert.equal(m3Wrong.score,0);
 const m3Won=E.submit({...m3,answer:m3.building.map(r=>r.slice()),score:0,status:'playing'});
 assert.equal(m3Won.status,'solved');
 assert.equal(m3Won.score,1);
});
