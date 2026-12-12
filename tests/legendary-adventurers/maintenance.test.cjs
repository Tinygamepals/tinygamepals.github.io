const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{spawnSync}=require('node:child_process'),C=require('../../games/legendary-adventurers/adventure-catalog.js');
test('static build discovers new scripts and standalone assets without changing output or source protection',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'adventurers-build-')),source=path.join(root,'games/legendary-adventurers'),script=path.join(root,'scripts/build_adventurers.mjs'),out=path.join(root,'out');
 fs.mkdirSync(source,{recursive:true});fs.mkdirSync(path.dirname(script));fs.copyFileSync(path.resolve(__dirname,'../../scripts/build_adventurers.mjs'),script);
 fs.writeFileSync(path.join(source,'index.html'),'<script src="new.js?v=1"></script>');fs.writeFileSync(path.join(source,'game.json'),'{}');fs.writeFileSync(path.join(source,'new.js'),'const works=true;');fs.writeFileSync(path.join(source,'recover.html'),'<script src="missing.js"></script>');fs.writeFileSync(path.join(source,'README.md'),'# Dev doc');fs.mkdirSync(path.join(source,'reference'));fs.writeFileSync(path.join(source,'reference','ADVENTURES.md'),'# Archive');
 const run=(dest=out)=>spawnSync(process.execPath,[script,dest],{encoding:'utf8'});
 try{
  assert.match(run().stderr,/Invalid asset.*missing.js/);
  fs.writeFileSync(path.join(source,'missing.js'),'function broken( {');assert.notEqual(run().status,0);
  fs.writeFileSync(path.join(source,'missing.js'),'const recovered=true;');fs.writeFileSync(path.join(source,'recover.html'),'<script src="missing.js"></script><script>const = ;</script>');assert.notEqual(run().status,0);
  fs.writeFileSync(path.join(source,'recover.html'),'<script src="missing.js"></script>');assert.equal(run().status,0);
  for(const name of ['index.html','game.json','new.js','recover.html','missing.js'])assert.deepEqual(fs.readFileSync(path.join(out,name)),fs.readFileSync(path.join(source,name)));
  assert(!fs.existsSync(path.join(out,'README.md')));assert(!fs.existsSync(path.join(out,'reference')));
  fs.mkdirSync(path.join(source,'styles'));fs.writeFileSync(path.join(source,'style.css'),'@import url("styles/controls.css?v=1");');
  assert.match(run().stderr,/Invalid stylesheet asset.*controls.css/);
  fs.writeFileSync(path.join(source,'styles/controls.css'),'.test{color:green}');assert.equal(run().status,0);
  assert.deepEqual(fs.readFileSync(path.join(out,'styles/controls.css')),fs.readFileSync(path.join(source,'styles/controls.css')));
  fs.writeFileSync(path.join(source,'styles/controls.css'),'.test{background:url("missing.svg")}');assert.match(run().stderr,/Invalid stylesheet asset.*missing.svg/);
  assert.match(run(source).stderr,/Build outside source/);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
