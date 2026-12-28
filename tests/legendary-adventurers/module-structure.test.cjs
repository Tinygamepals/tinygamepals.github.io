const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dir=path.resolve(__dirname,'../../games/legendary-adventurers'),read=p=>fs.readFileSync(path.join(dir,p),'utf8');
test('the browser and Node registry assemble the same ordered catalog as Node',()=>{
 const catalog=require(path.join(dir,'adventure-content.js')),html=read('index.html'),scripts=[...html.matchAll(/<script\b[^>]*src="([^"?]+)(?:\?[^" ]*)?"/g)].map(m=>m[1]),files=fs.readdirSync(path.join(dir,'adventures')).filter(p=>p.endsWith('.js'));
 assert.deepEqual(scripts,['adventure-content.js','bootstrap.js']);
 const browser={};browser.window=browser;vm.createContext(browser);
 vm.runInContext(read('adventure-content.js'),browser);
 const imported=browser.AdventureModulePaths;
 assert.equal(imported.length,catalog.length);assert.equal(new Set(imported).size,files.length);
 for(const file of imported){const record=require(path.join(dir,file));assert.match(path.basename(file),new RegExp('^'+record.id+'-[a-z0-9-]+\\.js$'));assert.strictEqual(catalog.find(c=>c.id===record.id),record);vm.runInContext(read(file),browser,{filename:file});}
 assert.deepEqual(JSON.parse(JSON.stringify(browser.AdventureDefinitions)),catalog);
 const missing={window:{}};vm.runInNewContext(read('adventure-content.js'),missing);assert.throws(()=>missing.window.AdventureDefinitions,/Adventure module not loaded/);
});
