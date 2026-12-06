const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
class Element{
 constructor(tag,doc){this.tagName=tag.toUpperCase();this.doc=doc;this.children=[];this.listeners={};this.style={setProperty(){}};this.attrs={};this._text='';this.value='';this.hidden=false;this.checked=false;this.disabled=false;this.open=false;this.className='';this.classList={add:(...names)=>{this.className=[...new Set([...this.className.split(' ').filter(Boolean),...names])].join(' ');}};}
 set id(value){this._id=value;this.doc.ids[value]=this;}get id(){return this._id;}
 set textContent(value){this._text=String(value);this.children=[];}get textContent(){return this._text+this.children.map(n=>n.textContent).join('');}
 append(...nodes){for(const n of nodes){if(n.parent)n.parent.children=n.parent.children.filter(child=>child!==n);n.parent=this;this.children.push(n);}}replaceChildren(...nodes){this._text='';this.children=[];this.append(...nodes);}
 removeEventListener(type,cb){this.listeners[type]=(this.listeners[type]||[]).filter(f=>f!==cb);}
 addEventListener(type,cb){(this.listeners[type]??=[]).push(cb);}emit(type,event={}){for(const cb of this.listeners[type]||[])cb({preventDefault(){},...event});}
 click(){let a=this;while(a){if(a.disabled)return;a=a.parent;}this.emit('click');}
 focus(){this.doc.activeElement=this;}setAttribute(k,v){this.attrs[k]=String(v);}getAttribute(k){return this.attrs[k];}
 showModal(){this.open=true;this.returnValue='';}close(value='cancel'){this.open=false;this.returnValue=value;this.emit('close');}
 querySelectorAll(selector){const output=[];const matches=n=>selector.split(',').some(s=>{s=s.trim();if(s==='input')return n.tagName==='INPUT';if(s==='button')return n.tagName==='BUTTON';if(s.startsWith('.'))return n.className.split(' ').includes(s.slice(1));return n.tagName===s.toUpperCase();});function walk(n){for(const child of n.children){if(matches(child))output.push(child);walk(child);}}walk(this);return output;}
}

const root=path.resolve(__dirname,'../../games/legendary-adventurers');
function fixture({hash='#bonus',main,bonus,blocked=false,extraStorage={}}={}){
 const doc={ids:{},createElement(tag){return new Element(tag,this);},createElementNS(_ns,tag){return new Element(tag,this);},getElementById(id){return this.ids[id];}};doc.activeElement=doc.createElement('body');
 for(const match of fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<([a-z]+)[^>]*\bid="([^"]+)"[^>]*>/gi)){const n=doc.createElement(match[1]);n.id=match[2];if(match[0].includes(' hidden'))n.hidden=true;}
 const mainKey='legendary-adventurers-v1',bonusKey='legendary-adventurers-bonus-v1',store=new Map();if(main)store.set(mainKey,JSON.stringify(main));if(bonus)store.set(bonusKey,JSON.stringify(bonus));for(const [k,v]of Object.entries(extraStorage))store.set(k,v);
 let reloadRequested=false;const events={},location={hash,reload(){reloadRequested=true;}},window={document:doc,location,history:{pushState(_a,_b,h){location.hash=h;},replaceState(_a,_b,h){location.hash=h;}},scrollTo(){},addEventListener(type,cb){(events[type]??=[]).push(cb);}},storage={getItem(k){if(blocked)throw Error('blocked');return store.get(k)||null;},setItem(k,v){if(blocked)throw Error('blocked');store.set(k,v);}};
 storage.removeItem=k=>store.delete(k);window.localStorage=storage;
 const timers=new Map();let timerID=0,clockNow=Date.now();class TestDate extends Date{static now(){return clockNow;}}const setTimeout=fn=>{timers.set(++timerID,fn);return timerID;},clearTimeout=id=>timers.delete(id),tick=(milliseconds=0)=>{clockNow+=milliseconds;const entry=timers.entries().next().value;if(entry){timers.delete(entry[0]);entry[1]();}};
 const context=vm.createContext({window,document:doc,location,history:window.history,localStorage:storage,structuredClone,console,setTimeout,clearTimeout,Date:TestDate});
 for(const name of ['reflection-activities.js','activity-ui.js','consolidations.js','profiles.js','solo-challenges.js','tiling-puzzles.js','arithmetic-puzzles.js','layer-puzzles.js','tower-puzzles.js','word-puzzles.js','escape-puzzles.js','reasoning-puzzles.js','variety-puzzles.js','escape-ui.js','variety-ui.js','inspection-activities.js','engine.js','campaigns.js','generator.js','bonus-pack.js','bonus-engine.js','bonus-registry.js','adventure-expansion.js','merger-plans.js','merger-content.js','adventure-catalog.js','hint-policy.js','adventure-ui.js','isometric-cubes.js','bonus-app.js','progress-tools.js','inspection-ui.js','app.js','profile-ui.js','progress-ui.js'])vm.runInContext(fs.readFileSync(path.join(root,name),'utf8'),context,{filename:name});
 return{tick,window,store,reloadRequested:()=>reloadRequested,$:id=>doc.ids[id],route(h){location.hash=h;for(const cb of events.popstate||[])cb();},state:()=>JSON.parse(store.get(window.AdventureProfiles.keyFor(bonusKey,window.AdventureProfiles.current().id))),campaignBytes:()=>store.get(window.AdventureProfiles.keyFor(mainKey,window.AdventureProfiles.current().id)),action(name){if(name==='plus'&&doc.ids.featherAnswer){const input=doc.ids.featherAnswer;input.value=String(Number(input.value||0)+1);input.emit('input');return;}const b=doc.ids.bonusWidget.querySelectorAll('button').find(b=>b.getAttribute('data-action')===name);if(!b)throw Error('Missing action '+name);b.click();}};
}
module.exports={fixture};
