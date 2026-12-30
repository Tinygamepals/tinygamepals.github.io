const test=require('node:test'),assert=require('node:assert/strict'),E=require('../../games/block-detectives/block-engine.js');
test('random buildings obey the chosen dimensions, cube range and exact tallest stack',()=>{
 for(const [size,min,max] of [[2,4,6],[3,9,18],[4,16,40]]){
  for(let i=0;i<20;i++){
   const h=E.generate(size),cells=h.flat(),total=cells.reduce((a,b)=>a+b,0);
   assert.equal(h.length,size);assert(h.every(row=>row.length===size));
   assert(cells.every(n=>Number.isInteger(n)&&n>=0&&n<=size));
   assert.equal(Math.max(...cells),size);assert(total>=min&&total<=max);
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
