const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dir=path.resolve(__dirname,'../../games/legendary-adventurers'),read=p=>fs.readFileSync(path.join(dir,p),'utf8');
test('independent adventure modules assemble the same ordered catalog in Node and the browser',()=>{
 const catalog=require(path.join(dir,'adventure-content.js')),html=read('index.html'),scripts=[...html.matchAll(/<script\b[^>]*src="([^"?]+)(?:\?[^" ]*)?"/g)].map(m=>m[1]),files=fs.readdirSync(path.join(dir,'adventures')).filter(p=>p.endsWith('.js'));
 const browser={};browser.window=browser;vm.createContext(browser);
 const imported=scripts.filter(p=>p.startsWith('adventures/'));
 assert.equal(imported.length,catalog.length);assert.equal(new Set(imported).size,files.length);
 for(const file of imported){assert(scripts.indexOf(file)<scripts.indexOf('adventure-content.js'));const record=require(path.join(dir,file));assert.match(path.basename(file),new RegExp('^'+record.id+'-[a-z0-9-]+\\.js$'));assert.strictEqual(catalog.find(c=>c.id===record.id),record);vm.runInContext(read(file),browser,{filename:file});}
 vm.runInContext(read('adventure-content.js'),browser);
 assert.deepEqual(JSON.parse(JSON.stringify(browser.AdventureDefinitions)),catalog);
 const missing={window:{}};assert.throws(()=>vm.runInNewContext(read('adventure-content.js'),missing),/Adventure module not loaded/);
});
