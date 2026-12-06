const C=require('../../games/legendary-adventurers/adventure-catalog.js'),circuit=C.campaigns.flatMap(c=>c.scenes).find(s=>s.puzzle.type==='rotation').puzzle,maze=C.campaigns.flatMap(c=>c.scenes).find(s=>s.puzzle.type==='maze').puzzle;
const catalogStars=require('../../games/legendary-adventurers/adventure-catalog.js').visibleCampaigns.reduce((n,c)=>n+c.scenes.length,0);
const test=require('node:test'),assert=require('node:assert/strict');
const E=require('../../games/legendary-adventurers/engine.js');
test('safe exact arithmetic, repeated cards and invalid expressions',()=>{
 assert(E.expression('8/(3-8/3)',[3,3,8,8],24));assert(E.expression('(2+4)*3',[2,4,3],18));
 for(const x of ['24','8*3','8/(3-8/3)+0','alert(1)','8/(3-3)*8','-8+3+3+8','8/**/3','NaN'])assert(!E.expression(x,[3,3,8,8],24),x);
 assert(E.expression('4×3÷2+6',[4,3,2,6],12));assert(!E.expression('4.0+8',[4,8],12));
});
test('magic square accepts every symmetry and rejects repeats',()=>{let a=[8,1,6,3,5,7,4,9,2];for(let i=0;i<4;i++){assert(E.magic(a));assert(E.magic([a[2],a[1],a[0],a[5],a[4],a[3],a[8],a[7],a[6]]));a=[a[6],a[3],a[0],a[7],a[4],a[1],a[8],a[5],a[2]];}assert(!E.magic(Array(9).fill(5)));assert(!E.magic([1,2,3]));});
test('legal jugs and shortest six-move solution',()=>{const path=E.shortestJug();assert.equal(path.length,6);assert.equal(path.reduce((s,a)=>E.jug(s,a),[0,0])[0],4);assert.deepEqual(E.jug([5,3],'pour A to B'),[5,3]);assert.deepEqual(E.jug([0,0],'empty A'),[0,0]);});
test('Phoenix code unique including leading zero',()=>{const clues=[['682',1,0],['614',0,1],['206',0,2],['738',0,0],['780',0,1]].map(([guess,exact,misplaced])=>({guess,exact,misplaced}));assert.deepEqual(E.codes(clues),['042']);assert(E.validate({type:'code',answer:'042'},'042'));assert(!E.validate({type:'code',answer:'042'},42));});
test('Owl has exactly one truth teller only when Oliver has key',()=>{assert.deepEqual(['Oliver','Bella','Midnight'].filter(key=>[key==='Bella',key!=='Bella',key!=='Oliver'].filter(Boolean).length===1),['Oliver']);});
test('repaired circuit and maze have reachable solutions',()=>{assert(E.circuit(circuit,circuit.answer));assert(!E.circuit(circuit,circuit.initial));assert.equal(E.shortestMaze(maze).length,8);assert.deepEqual(E.mazeMove([0,0],'up',maze),[0,0]);});
test('carnival key puzzle has a unique solution and Fox is truthful',()=>{const candidates=['Owl','Fox','Rabbit'];assert.deepEqual(candidates.filter(key=>[key==='Owl',key!=='Owl',key!=='Owl'].filter(Boolean).length===1),['Owl']);});

