(function(root){
'use strict';
const recordFields=new Set(['version','seed','currentScene','completedScenes','puzzles']);
const VERSION=2,KEY='legendary-adventurers-progress-v2:profile:',object=x=>x&&typeof x==='object'&&!Array.isArray(x);
const catalog=()=>typeof module!=='undefined'?require('./adventure-catalog.js').visibleCampaigns:root.AdventureCatalog.visibleCampaigns;
const seed=()=>typeof module!=='undefined'?require('./generator.js').newSeed():root.AdventureGenerator.newSeed();
function fresh(){return{version:VERSION,activeAdventure:catalog()[0].id,difficulty:'explorer',adventures:{}};}
function createAdventure(c,runSeed=seed()){return{version:c.version||1,seed:runSeed,currentScene:c.scenes[0].id,completedScenes:[],puzzles:{}};}
function getAdventure(s,c){let a=s.adventures[c.id];if(!object(a)||a.version!==(c.version||1)||typeof a.seed!=='string'||!a.seed||!Array.isArray(a.completedScenes))a=s.adventures[c.id]=createAdventure(c);for(const key of Object.keys(a))if(!recordFields.has(key))delete a[key];const ids=c.scenes.map(x=>x.id);a.completedScenes=[...new Set(a.completedScenes.filter(id=>ids.includes(id)))];if(a.currentScene!==null&&!ids.includes(a.currentScene))a.currentScene=ids.find(id=>!a.completedScenes.includes(id))??null;if(!object(a.puzzles))a.puzzles={};return a;}
function normalize(value){if(!object(value)||value.version!==VERSION||!object(value.adventures)||!['explorer','challenge'].includes(value.difficulty))throw Error('This is not a current progress file.');const s=structuredClone(value),cs=catalog();if(!cs.some(c=>c.id===s.activeAdventure))s.activeAdventure=cs[0].id;for(const id of Object.keys(s.adventures)){const c=cs.find(c=>String(c.id)===id);if(c){getAdventure(s,c).puzzles={};}else delete s.adventures[id];}return s;}
function load(id,storage=root.localStorage){let state;try{const raw=storage.getItem(KEY+id);if(!raw)return{state:fresh(),notice:''};state=normalize(JSON.parse(raw));if(raw!==JSON.stringify(state))try{storage.setItem(KEY+id,JSON.stringify(state));}catch(_){return{state,notice:'Progress loaded, but this browser could not update its saved record.'};}return{state,notice:''};}catch(e){return{state:fresh(),notice:'Saved progress could not be loaded. The original record is kept for recovery.'};}}

function save(id,s,storage=root.localStorage){const bytes=JSON.stringify(normalize(s)),previous=storage.getItem(KEY+id);if(previous!==null){try{normalize(JSON.parse(previous));}catch(_){const backup=KEY+id+':unreadable',saved=storage.getItem(backup);if(saved!==null&&saved!==previous)throw Error('An unreadable progress record is already preserved.');storage.setItem(backup,previous);if(storage.getItem(backup)!==previous)throw Error('Original progress could not be preserved.');}}storage.setItem(KEY+id,bytes);if(storage.getItem(KEY+id)!==bytes)throw Error('Progress write could not be verified.');}
function complete(s,id,scene){const c=catalog().find(c=>c.id===id);if(!c?.scenes.some(x=>x.id===scene))throw Error('Unknown chapter');const a=getAdventure(s,c);if(!a.completedScenes.includes(scene))a.completedScenes.push(scene);}
function resetAdventure(s,id){const c=catalog().find(c=>c.id===id);if(!c)throw Error('Unknown adventure');s.adventures[id]=createAdventure(c);}
function stars(s,id){return catalog().filter(c=>id===undefined||c.id===id).reduce((n,c)=>n+new Set((s.adventures[c.id]?.completedScenes||[]).filter(id=>c.scenes.some(x=>x.id===id))).size,0);}
function isComplete(s,id){const c=catalog().find(c=>c.id===id);return !!c&&stars(s,id)===c.scenes.length;}
const api={VERSION,KEY,fresh,normalize,load,save,getAdventure,complete,resetAdventure,stars,isComplete};if(typeof module!=='undefined')module.exports=api;else root.AdventureStore=api;
})(typeof window!=='undefined'?window:globalThis);
