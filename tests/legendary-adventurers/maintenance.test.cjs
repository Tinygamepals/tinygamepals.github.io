const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{spawnSync}=require('node:child_process'),C=require('../../games/legendary-adventurers/adventure-catalog.js');
test('room IDs stay stable through reordering and reject missing/duplicate mappings',()=>{
 const reversed=[...C.rooms].reverse();assert(C.validateRoomIDs(reversed));
 for(const room of reversed)assert.equal(C.campaigns.find(c=>c.reasoningID===room.id).id,C.roomAdventureIDs[room.id]);
 assert.equal(C.roomAdventureIDs['star-chart'],29);assert.equal(C.roomAdventureIDs['temple-blocks'],36);
 assert.throws(()=>C.validateRoomIDs([...C.rooms,{id:'new-room'}]),/Missing/);
 const bad={...C.roomAdventureIDs,'rune-floor':20};assert.throws(()=>C.validateRoomIDs(C.rooms,bad),/Duplicate/);
});
test('static build discovers new scripts and standalone assets without changing output or source protection',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'adventurers-build-')),source=path.join(root,'games/legendary-adventurers'),script=path.join(root,'scripts/build_adventurers.mjs'),out=path.join(root,'out');
 fs.mkdirSync(source,{recursive:true});fs.mkdirSync(path.dirname(script));fs.copyFileSync(path.resolve(__dirname,'../../scripts/build_adventurers.mjs'),script);
 fs.writeFileSync(path.join(source,'index.html'),'<script src="new.js?v=1"></script>');fs.writeFileSync(path.join(source,'game.json'),'{}');fs.writeFileSync(path.join(source,'new.js'),'const works=true;');fs.writeFileSync(path.join(source,'recover.html'),'<script src="missing.js"></script>');
 const run=(dest=out)=>spawnSync(process.execPath,[script,dest],{encoding:'utf8'});
 try{
  assert.match(run().stderr,/Invalid asset.*missing.js/);
  fs.writeFileSync(path.join(source,'missing.js'),'function broken( {');assert.notEqual(run().status,0);
  fs.writeFileSync(path.join(source,'missing.js'),'const recovered=true;');fs.writeFileSync(path.join(source,'recover.html'),'<script src="missing.js"></script><script>const = ;</script>');assert.notEqual(run().status,0);
  fs.writeFileSync(path.join(source,'recover.html'),'<script src="missing.js"></script>');assert.equal(run().status,0);
  for(const name of fs.readdirSync(source))assert.deepEqual(fs.readFileSync(path.join(out,name)),fs.readFileSync(path.join(source,name)));
  assert.match(run(source).stderr,/Build outside source/);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
