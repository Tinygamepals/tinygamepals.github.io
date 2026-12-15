const test=require('node:test'),assert=require('node:assert/strict'),V=require('../../games/legendary-adventurers/variety-puzzles.js'),G=require('../../games/legendary-adventurers/generator.js'),C=require('../../games/legendary-adventurers/adventure-catalog.js');
test('magic collection tiers use fixed values, exact counts and require one unique maximum route',()=>{
 for(const [tier,n,counts] of [['Explorer',4,[4,2,0]],['Adventurer',4,[5,3,0]],['Expert',5,[5,2,3]],['Legendary',5,[6,3,3]]]){
  for(let seed=0;seed<30;seed++){
   const p=V.makeMagicPath(seed,tier);assert(V.validateMagicPathDifficulty(p,tier));assert.equal(p.width,n);assert.deepEqual([1,3,-1].map(v=>p.grid.filter(c=>c.value===v).length),counts);
   const paths=[];function visit(i,path){if(i===p.grid.length-1){paths.push(path);return;}if(i%n<n-1)visit(i+1,[...path,i+1]);if(i<p.grid.length-n)visit(i+n,[...path,i+n]);}visit(0,[0]);
   const best=Math.max(...paths.map(path=>V.scorePath(p,path).score));assert.equal(V.pathOptimum(p).score,best);assert.equal(paths.filter(path=>V.scorePath(p,path).score===best).length,1);assert.equal(V.magicPathStats(p).optimalCount,1);
   for(const path of paths)assert.equal(V.validate(p,path),V.scorePath(p,path).score===best);
   assert(!V.validate(p,[0]));assert(!V.validate(p,[0,p.grid.length-1]));assert.deepEqual(p,V.makeMagicPath(seed,tier));
  }
 }
});
test('Coral Express uses the Expert pearl contract in both modes',()=>{const adventure=C.campaigns.find(c=>c.id===16),scene=adventure.scenes.find(s=>s.id==='route');assert.equal(scene.title,'The Enchanted Track Map');assert.equal(scene.stateVersion,3);const opts={seed:'magic-test',sceneId:'route',adventure};const a=G.puzzle(scene,{...opts,mode:'explorer'}),b=G.puzzle(scene,{...opts,mode:'challenge'});assert.equal(a.collectionTheme,'pearls');assert.deepEqual(a.grid,b.grid);assert(V.validateMagicPathDifficulty(a,'Expert'));});
