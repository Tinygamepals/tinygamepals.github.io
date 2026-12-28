const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dir=path.resolve(__dirname,'../../games/legendary-adventurers'),read=p=>fs.readFileSync(path.join(dir,p),'utf8');
test('one browser entry and one registry assemble the same ordered catalog as Node',()=>{
 const catalog=require(path.join(dir,'adventure-content.js')),html=read('index.html'),scripts=[...html.matchAll(/<script\b[^>]*src="([^"?]+)(?:\?[^" ]*)?"/g)].map(m=>m[1]),files=fs.readdirSync(path.join(dir,'adventures')).filter(p=>p.endsWith('.js'));
 assert.deepEqual(scripts,['bootstrap.js']);
 const browser={};browser.window=browser;vm.createContext(browser);
 const queued=[];
 browser.document={createElement:()=>({addEventListener(name,fn){this[name]=fn;}}),head:{append(script){queued.push(script);}}};
 vm.runInContext(read('bootstrap.js'),browser);
 assert.equal(queued[0].src.split('?')[0],'./adventure-content.js');
 vm.runInContext(read('adventure-content.js'),browser);queued[0].load();
 assert(queued.every(s=>s.async===false));
 const imported=queued.map(s=>s.src.split('?')[0]).filter(p=>p.startsWith('./adventures/'));
 assert.equal(imported.length,catalog.length);assert.equal(new Set(imported).size,files.length);
 const order=queued.map(s=>s.src.split('?')[0]);
 for(const file of imported){assert(order.indexOf(file)<order.indexOf('./adventure-catalog.js'));const record=require(path.join(dir,file));assert.match(path.basename(file),new RegExp('^'+record.id+'-[a-z0-9-]+\\.js$'));assert.strictEqual(catalog.find(c=>c.id===record.id),record);vm.runInContext(read(file),browser,{filename:file});}
 assert.deepEqual(JSON.parse(JSON.stringify(browser.AdventureDefinitions)),catalog);
 const missing={window:{}};vm.runInNewContext(read('adventure-content.js'),missing);assert.throws(()=>missing.window.AdventureDefinitions,/Adventure module not loaded/);
});
