(function(root){
'use strict';
const VERSION=2,KEY='legendary-adventurers-progress-v2:profile:',object=x=>x&&typeof x==='object'&&!Array.isArray(x);
const catalog=()=>typeof module!=='undefined'?require('./adventure-catalog.js').visibleCampaigns:root.AdventureCatalog.visibleCampaigns;
const seed=()=>typeof module!=='undefined'?require('./generator.js').newSeed():root.AdventureGenerator.newSeed();
function fresh(){return{version:VERSION,activeAdventure:catalog()[0].id,difficulty:'explorer',adventures:{}};}
function createAdventure(c,runSeed=seed()){return{version:c.version||1,seed:runSeed,currentScene:c.scenes[0].id,completedScenes:[],puzzles:{},...(c.id===12?{pirateIslandVersion:1}:{})};}
function getAdventure(s,c){let a=s.adventures[c.id];if(!object(a)||a.version!==(c.version||1)||typeof a.seed!=='string'||!a.seed||!Array.isArray(a.completedScenes)||!object(a.puzzles))a=s.adventures[c.id]=createAdventure(c);const ids=c.scenes.map(x=>x.id);a.completedScenes=[...new Set(a.completedScenes.filter(id=>ids.includes(id)))];if(a.currentScene!==null&&!ids.includes(a.currentScene))a.currentScene=ids.find(id=>!a.completedScenes.includes(id))??null;for(const id of Object.keys(a.puzzles))if(!ids.includes(id)||!object(a.puzzles[id]))delete a.puzzles[id];for(const scene of c.scenes)if(scene.stateVersion&&a.puzzles[scene.id]?.stateVersion!==scene.stateVersion)a.puzzles[scene.id]={stateVersion:scene.stateVersion};return a;}
// One current-format consolidation. Stable scene IDs; no historical ledger or backup system.
function consolidatePirate(s){if(s.activeAdventure===41)s.activeAdventure=12;const c=catalog().find(c=>c.id===12),donor=s.adventures[41];let host=s.adventures[12];const valid=a=>object(a)&&a.version===1&&typeof a.seed==='string'&&a.seed.length>0&&Array.isArray(a.completedScenes)&&object(a.puzzles);
 if(!c||(!valid(host)&&!valid(donor)))return;
 if(!valid(host))host=s.adventures[12]=createAdventure(c,donor.seed);
 let changed=false;
 if(host.pirateIslandVersion!==1){delete host.puzzles.code;delete host.puzzles.trail;host.pirateIslandVersion=1;changed=true;}
 if(valid(donor)){if(donor.completedScenes.includes('map-forgery')&&!host.completedScenes.includes('map-forgery'))host.completedScenes.push('map-forgery');const local=donor.puzzles['map-forgery'];if(object(local)&&!host.puzzles['map-forgery']){const copy=structuredClone(local),B=typeof module!=='undefined'?require('./bonus-engine.js'):root.BonusEngine,room=(typeof module!=='undefined'?require('./adventure-catalog.js'):root.AdventureCatalog).rooms.find(p=>p.id==='map-forgery');if(copy.board&&!B.restore(room,JSON.stringify(copy.board)))delete copy.board;host.puzzles['map-forgery']=copy;}delete s.adventures[41];changed=true;}
 if(changed)host.currentScene=c.scenes.find(scene=>!host.completedScenes.includes(scene.id))?.id??null;
}
function normalize(value){if(!object(value)||value.version!==VERSION||!object(value.adventures)||!['explorer','challenge'].includes(value.difficulty))throw Error('This is not a current progress file.');const s=structuredClone(value),cs=catalog();consolidatePirate(s);if(!cs.some(c=>c.id===s.activeAdventure))s.activeAdventure=cs[0].id;for(const c of cs)if(s.adventures[c.id])getAdventure(s,c);return s;}
function load(id,storage=root.localStorage){try{const raw=storage.getItem(KEY+id);if(!raw)return{state:fresh(),notice:''};return{state:normalize(JSON.parse(raw)),notice:''};}catch(e){return{state:fresh(),notice:'Saved progress could not be loaded. Starting fresh in this profile.'};}}
function save(id,s,storage=root.localStorage){storage.setItem(KEY+id,JSON.stringify(normalize(s)));}
function complete(s,id,scene){const c=catalog().find(c=>c.id===id);if(!c?.scenes.some(x=>x.id===scene))throw Error('Unknown chapter');const a=getAdventure(s,c);if(!a.completedScenes.includes(scene))a.completedScenes.push(scene);}
function resetAdventure(s,id){const c=catalog().find(c=>c.id===id);if(!c)throw Error('Unknown adventure');s.adventures[id]=createAdventure(c);}
function stars(s,id){return catalog().filter(c=>id===undefined||c.id===id).reduce((n,c)=>n+new Set((s.adventures[c.id]?.completedScenes||[]).filter(id=>c.scenes.some(x=>x.id===id))).size,0);}
function isComplete(s,id){const c=catalog().find(c=>c.id===id);return !!c&&stars(s,id)===c.scenes.length;}
const api={VERSION,KEY,fresh,normalize,load,save,getAdventure,complete,resetAdventure,stars,isComplete};if(typeof module!=='undefined')module.exports=api;else root.AdventureStore=api;
})(typeof window!=='undefined'?window:globalThis);
