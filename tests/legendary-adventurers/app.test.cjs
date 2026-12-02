const Plans=require('./solution-actions.cjs');
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'../../games/legendary-adventurers');
// A small DOM/event harness exercises the real application without a browser.
// Layout, rendering and browser-specific APIs require a separate device check.
class Element{
 constructor(tag,doc){this.tagName=tag.toUpperCase();this.doc=doc;this.children=[];this.listeners={};this.style={setProperty(){}};this.attrs={};this._text='';this.value='';this.hidden=false;this.checked=false;this.disabled=false;this.open=false;this.className='';this.classList={add:(...v)=>{this.className+=' '+v.join(' ');}};}
 set id(value){this._id=value;this.doc.ids[value]=this;}get id(){return this._id;}
 set textContent(value){this._text=String(value);this.children=[];}get textContent(){return this._text+this.children.map(n=>n.textContent).join('');}
 append(...nodes){for(const n of nodes){n.parent=this;this.children.push(n);}}replaceChildren(...nodes){this._text='';this.children=[];this.append(...nodes);}
 removeEventListener(type,cb){this.listeners[type]=(this.listeners[type]||[]).filter(f=>f!==cb);}
 addEventListener(type,cb){(this.listeners[type]??=[]).push(cb);}emit(type,event={}){for(const cb of this.listeners[type]||[])cb({preventDefault(){},...event});}
 click(){let a=this;while(a){if(a.disabled)return;a=a.parent;}this.emit('click');}
 focus(){this.doc.activeElement=this;}setAttribute(k,v){this.attrs[k]=String(v);}getAttribute(k){return this.attrs[k];}
 showModal(){this.open=true;this.returnValue='';}close(value='cancel'){this.open=false;this.returnValue=value;this.emit('close');}
 querySelectorAll(selector){const output=[];const matches=n=>selector.split(',').some(s=>{s=s.trim();if(s==='input')return n.tagName==='INPUT';if(s==='button')return n.tagName==='BUTTON';if(s.startsWith('.'))return n.className.split(' ').includes(s.slice(1));return n.tagName===s.toUpperCase();});function walk(n){for(const child of n.children){if(matches(child))output.push(child);walk(child);}}walk(this);return output;}
}
function app({saved,blocked=false,hash='',speech=false,classic=true}={}){
 const doc={ids:{},createElement(tag){return new Element(tag,this);},createElementNS(_ns,tag){return new Element(tag,this);},getElementById(id){return this.ids[id];}};doc.activeElement=doc.createElement('body');
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');for(const match of html.matchAll(/<([a-z]+)[^>]*\bid="([^"]+)"[^>]*>/gi)){const n=doc.createElement(match[1]);n.id=match[2];if(match[0].includes(' hidden'))n.hidden=true;}
 if(classic&&!saved){saved=E.fresh();saved.runs=Object.fromEntries(campaigns.map(c=>[c.id,'classic']));}
 const map=new Map(saved?[['legendary-adventurers-v1',JSON.stringify(saved)]]:[]),location={hash},events={},storage={getItem(k){if(blocked)throw Error('blocked');return map.get(k)||null;},setItem(k,v){if(blocked)throw Error('blocked');map.set(k,v);}};
 const window={document:doc,location,history:{pushState(_a,_b,h){location.hash=h;},replaceState(_a,_b,h){location.hash=h;}},scrollTo(){},addEventListener(t,f){(events[t]??=[]).push(f);}};
 if(speech)window.speechSynthesis={cancel(){},speak(u){window.lastSpoken=u;}};
 storage.removeItem=k=>map.delete(k);window.localStorage=storage;
 const context=vm.createContext({window,document:doc,location,history:window.history,localStorage:storage,structuredClone,console,SpeechSynthesisUtterance:function(text){this.text=text;}});
 for(const file of ['profiles.js','solo-challenges.js','engine.js','campaigns.js','generator.js','bonus-pack.js','bonus-engine.js','bonus-registry.js','adventure-expansion.js','adventure-catalog.js','hint-policy.js','bonus-app.js','progress-tools.js','app.js','profile-ui.js','progress-ui.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context,{filename:file});
 return {doc,window,map,$:id=>doc.ids[id],state:()=>JSON.parse(map.get('legendary-adventurers-v1')),route(h){location.hash=h;for(const f of events.popstate||[])f();},buttons(id){return doc.ids[id].querySelectorAll('button');},submit(text){const a=doc.ids.answer;a.value=text;a.emit('input');a.parent.emit('submit');}};
}
function card(a,id){return a.$('campaignGrid').children.find(n=>n.getAttribute('data-adventure-id')===String(id));}
function clickText(a,area,text){const b=a.buttons(area).find(b=>b.textContent===text);assert(b,`Missing button ${text}`);b.click();}
const G=require('../../games/legendary-adventurers/generator.js');
const E=require('../../games/legendary-adventurers/engine.js'),{campaigns}=require('../../games/legendary-adventurers/campaigns.js');
test('imported Phoenix slice: wrong answers, hints, reload, no double reward, ending',()=>{
 let a=app({saved:E.importHistory(),hash:'#adventure-8'});assert.equal(a.$('importHistory'),undefined);assert.equal(a.$('sceneTitle').textContent,'The Phoenix gate');assert.equal(a.$('totalStars').textContent,'39');assert.equal(a.$('hintArea').children.length,2);
 a.submit('42');assert.match(a.$('feedback').textContent,/Not quite/);assert.equal(E.stars(a.state()),39);a.$('hint').click();assert.equal(a.state().hints['8:6'],3);a.submit('042');assert.equal(E.stars(a.state()),40);
 a=app({saved:a.state(),hash:'#adventure-8'});assert.equal(a.$('next').hidden,false);assert.equal(a.$('totalStars').textContent,'40');a.$('next').click();clickText(a,'puzzleControls','Teacher Moss');assert.equal(E.stars(a.state()),40);clickText(a,'puzzleControls','Professor Quill');assert.equal(E.stars(a.state()),41);a.$('next').click();a.submit('5');assert.equal(E.stars(a.state()),42);a.$('next').click();a.submit('I kept trying.');a.$('next').click();assert.equal(a.$('sceneTitle').textContent,'A legendary team!');assert.equal(E.stars(a.state()),43);assert(a.state().completed.includes(8));assert.match(a.$('milestones').textContent,/30\/30 students safe/);
});
test('all eighteen classic and generated campaigns playable through actual controls and retain stars after reload',()=>{
 for(const classic of [true,false])for(const c of campaigns){let a=app({classic});card(a,c.id).click();for(const [i,scene] of c.scenes.entries()){const p=G.puzzle(a.state(),c,i,'explorer');assert.equal(a.$('sceneTitle').textContent,scene.title);if(['number','expression','code','sequence','memory'].includes(p.type)){if(p.type==='memory'){clickText(a,'puzzleControls','Hide and recall');const pad=a.$('puzzleControls').querySelectorAll('.sequence-pad')[0];assert.deepEqual(pad.children.slice(0,-1).map(n=>n.textContent),[...new Set(p.answer)].sort());}a.submit(p.type==='sequence'||p.type==='memory'?p.answer.join(' '):p.type==='expression'?p.solution:String(p.answer));}
 else if(['choice','logic'].includes(p.type)){if(p.options.every(x=>/^\d+$/.test(String(x))))a.submit(p.answers[0]);else clickText(a,'puzzleControls',p.answers[0]);}
 else if(p.type==='grid'){a.$('puzzleControls').querySelectorAll('input').forEach((n,i)=>{n.value=String(p.answer[i]);n.emit('input');});clickText(a,'puzzleControls','Check the magic square');}
 else if(p.type==='jug'){for(const action of E.shortestJug())clickText(a,'puzzleControls',action.replace(' A',' big jug').replace(' B',' small jug'));clickText(a,'puzzleControls','Check our measurement');}
 else if(p.type==='rotation'){p.initial.forEach((r,i)=>{for(let n=0;n<(p.answer[i]-r+4)%4;n++)a.$('puzzleControls').querySelectorAll('.tile')[i].click();});clickText(a,'puzzleControls','Check the connection');}
 else if(p.type==='maze'){for(const d of E.shortestMaze(p))clickText(a,'puzzleControls',d[0].toUpperCase()+d.slice(1));clickText(a,'puzzleControls','Check our destination');}
 else if(p.type==='birthday'){a.$('birthdayMonth').value='9';a.$('birthdayMonth').emit('change');a.$('birthdayNumber').value='9';a.$('birthdayNumber').emit('input');a.$('birthdayOrder').value='2,3,9';a.$('birthdayOrder').emit('input');a.$('puzzleControls').querySelectorAll('form')[0].emit('submit');}
 else if(p.type==='reflection')a.submit(p.options[0]);
 else if(p.type==='poses'){a.$('puzzleControls').querySelectorAll('.pose-card')[0].click();clickText(a,'puzzleControls','I tried this pose');}
 else if(p.type==='physical'){for(const n of a.$('puzzleControls').querySelectorAll('input')){n.checked=true;n.emit('change');}clickText(a,'puzzleControls','We did it together');}
 assert.equal(a.$('next').hidden,false,`${c.id}:${scene.id}`);a.$('next').click();}
 assert.equal(E.stars(a.state(),c.id),c.scenes.length);a=app({saved:a.state(),hash:`#adventure-${c.id}`});assert.equal(a.$('sceneTitle').textContent,'A legendary team!');
 }
});
test('saved progress, navigation and explicit reset confirmations preserve other adventures',()=>{const a=app({saved:E.importHistory(),hash:'#adventure-8'});assert.equal(a.$('bypass'),undefined);assert.equal(a.$('solution'),undefined);a.submit('042');assert.equal(E.stars(a.state()),40);a.$('next').click();a.$('backMap').click();card(a,1).click();a.$('completionReplay').click();a.$('confirmDialog').close('confirm');assert.equal(E.stars(a.state(),1),0);assert.equal(E.stars(a.state(),8),7);a.$('backMap').click();a.$('resetAll').click();a.$('confirmDialog').close('cancel');assert.equal(E.stars(a.state(),8),7);a.$('resetAll').click();a.$('confirmDialog').close('confirm');assert.equal(E.stars(a.state()),0);});
test('memory must be hidden, partial jugs survive refresh, blocked storage works',()=>{let a=app();card(a,3).click();a.submit('3972');a.$('next').click();a.submit('key moon book bell leaf cup star hat');assert.match(a.$('feedback').textContent,/Hide the objects/);assert.equal(E.stars(a.state()),1);
 const s=E.fresh();s.active=8;s.positions[8]=2;s.ledger={'8:0':1,'8:1':2};a=app({saved:s,hash:'#adventure-8'});clickText(a,'puzzleControls','fill big jug');a=app({saved:a.state(),hash:'#adventure-8'});assert.match(a.$('puzzleControls').textContent,/5 L/);assert.deepEqual(a.state().locals['8:2'].jugs,[5,0]);
 a=app({blocked:true});assert.match(a.$('storageNotice').textContent,/cannot be saved/);a.route('#adventure-19');a.$('bonusHint').click();a.$('bonusHint').click();Plans.perform(a,'rune-floor');a.$('bonusCheck').click();assert.equal(a.$('completionScreen').hidden,false);
});
test('legacy challenge progress and explicit speech survive navigation without a level selector',()=>{const saved=E.fresh();saved.difficulty='challenge';saved.runs=Object.fromEntries(campaigns.map(c=>[c.id,'classic']));const a=app({saved,speech:true});assert.equal(a.window.lastSpoken,undefined);assert.equal(a.$('difficulty'),undefined);assert.equal(a.state().difficulty,'challenge');a.route('#adventure-2');a.submit('4');a.$('next').click();a.submit('6');a.$('next').click();assert.match(a.$('puzzlePrompt').textContent,/3, 3, 8, 8/);a.$('readAloud').click();assert(a.window.lastSpoken.text.includes('Expert lock'));assert.equal(a.$('readAloud').textContent,'Stop reading');a.$('readAloud').click();assert.equal(a.$('readAloud').textContent,'Read aloud');a.submit('8/(3-8/3)');assert.equal(a.$('next').hidden,false);a.route('#map');assert.equal(a.$('chooseScreen').hidden,false);a.route('#adventure-2');assert.equal(a.$('next').hidden,false);});

test('generated puzzle survives refresh, hints/inputs persist, new playthrough resets only one world',()=>{
 let a=app({classic:false});card(a,1).click();const prompt=a.$('puzzlePrompt').textContent,seed=a.state().runs[1].seed;
 a.$('answer').value='999';a.$('answer').emit('input');a.$('hint').click();a=app({saved:a.state(),hash:'#adventure-1',classic:false});assert.equal(a.$('puzzlePrompt').textContent,prompt);assert.equal(a.$('answer').value,'999');assert.equal(a.state().hints['1:0'],1);assert.equal(a.state().runs[1].seed,seed);
 a.$('newPlaythrough').click();a.$('confirmDialog').close('cancel');assert.equal(a.state().runs[1].seed,seed);a.$('newPlaythrough').click();a.$('confirmDialog').close('confirm');assert.notEqual(a.state().runs[1].seed,seed);assert.equal(a.$('answer').value,'');assert.equal(a.state().hints['1:0'],undefined);
 a=app({saved:E.importHistory(),hash:'#adventure-8'});a.$('newPlaythrough').click();a.$('confirmDialog').close('confirm');assert.equal(E.stars(a.state()),33);assert.equal(E.stars(a.state(),8),0);assert.equal(typeof a.state().runs[8].seed,'string');assert.equal(a.$('sceneTitle').textContent,'Welcome to Moonstone Academy');
});

test('front page has exactly two journey actions and catalog is a separate screen',()=>{
 const a=app({classic:false});assert.equal(a.$('mapScreen').hidden,false);assert.equal(a.$('chooseScreen').hidden,true);assert.equal(a.$('playScreen').hidden,true);assert.equal(a.buttons('continueArea').length,2);assert.match(a.$('featuredTitle').textContent,/Survival Island/);assert.match(a.$('featuredMeta').textContent,/Explorer/);assert.equal(a.buttons('continueArea')[0].textContent,'Start');assert.equal(a.$('difficulty'),undefined);
 a.buttons('continueArea')[1].click();assert.equal(a.$('mapScreen').hidden,true);assert.equal(a.$('chooseScreen').hidden,false);assert.equal(a.$('campaignGrid').children.length,42);assert(a.$('campaignGrid').children.every(n=>['Explorer','Adventurer','Expert 🔥','Legendary 🔥🔥'].includes(n.querySelectorAll('.adventure-rating')[0].textContent)));
 a.$('backHome').click();assert.equal(a.$('mapScreen').hidden,false);assert.equal(a.$('chooseScreen').hidden,true);a.buttons('continueArea')[0].click();assert.equal(a.$('playScreen').hidden,false);assert.equal(a.$('sceneTitle').textContent,'The blue crystal');
});
test('featured adventure follows selected progress, refresh, import and completed worlds',()=>{
 let a=app({classic:false});a.buttons('continueArea')[1].click();card(a,5).click();const prompt=a.$('puzzlePrompt').textContent;a.route('#home');assert.match(a.$('featuredTitle').textContent,/Candy Kingdom/);assert.equal(a.buttons('continueArea')[0].textContent,'Continue your journey');
 a=app({saved:a.state(),hash:'#home',classic:false});assert.match(a.$('featuredTitle').textContent,/Candy Kingdom/);a.buttons('continueArea')[0].click();assert.equal(a.$('puzzlePrompt').textContent,prompt);a.route('#map');assert.equal(a.$('chooseScreen').hidden,false);a.route('#home');assert.equal(a.$('mapScreen').hidden,false);a.route('#adventure-5');assert.equal(a.$('playScreen').hidden,false);
 a=app({saved:E.importHistory()});assert.match(a.$('featuredTitle').textContent,/School of Forbidden Magic/);assert.match(a.$('featuredMeta').textContent,/Legendary.*6 \/ 10 stars/);a.buttons('continueArea')[0].click();assert.equal(a.$('sceneTitle').textContent,'The Phoenix gate');
 const s=E.fresh();s.ledger={'1:history':5};s.completed=[1];s.imported=true;a=app({saved:s});assert.match(a.$('featuredTitle').textContent,/The Crooked Fountain/);assert.equal(a.buttons('continueArea')[0].textContent,'Start');
});

test('expanded catalog supports multi-digit routes, accurate totals and unknown-route fallback',()=>{const a=app({classic:false,hash:'#adventure-18'});assert.equal(a.$('sceneTitle').textContent,'The constellation square');assert.doesNotMatch(a.$('chapterLabel').textContent,/Adventure \d+ of/);assert.match(a.$('chapterLabel').textContent,/Explorer|Adventurer|Expert|Legendary/);assert.equal(a.$('maxStars').textContent,'149');a.route('#adventure-9');assert.equal(a.$('sceneTitle').textContent,'A rocket full of letters');a.route('#adventure-99');assert.equal(a.$('mapScreen').hidden,false);assert.equal(a.$('playScreen').hidden,true);});

test('no story import is offered and only confirmed resets replace saved progress',()=>{const saved=E.importHistory();let a=app({saved});assert.equal(a.$('importHistory'),undefined);assert(!a.$('mapScreen').textContent.includes('Load'));a.$('resetAll').click();a.$('confirmDialog').close('cancel');a.route('#adventure-8');assert.equal(E.stars(a.state()),39);assert.equal(a.$('hintArea').children.length,2);a.$('newPlaythrough').click();assert.equal(a.$('confirmTitle').textContent,'Reset this adventure?');a.$('confirmDialog').close('cancel');assert.equal(E.stars(a.state()),39);a.$('newPlaythrough').click();a.$('confirmDialog').close('confirm');assert.equal(E.stars(a.state(),8),0);assert.equal(E.stars(a.state()),33);});

test('legacy solution flags do not reveal answers and new hints preserve puzzle state',()=>{const saved=E.importHistory();saved.locals['8:6']={solution:true};const a=app({saved,hash:'#adventure-8'});assert.equal(a.$('solution'),undefined);assert.equal(a.$('bypass'),undefined);assert(!a.$('hintArea').textContent.includes('042'));const before=a.state().locals['8:6'];a.$('hint').click();assert.deepEqual(a.state().locals['8:6'],before);assert(!a.$('hintArea').textContent.includes('042'));});
