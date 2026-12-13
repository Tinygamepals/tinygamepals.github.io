(function(root){'use strict';const MAX_FILE_BYTES=2*1024*1024;
const store=()=>typeof module!=='undefined'?require('./progress.js'):root.AdventureStore;
function pack(state,name){return{format:'legendary-adventurers-progress-v2',name,progress:store().normalize(state)};}
function inspect(text){if(typeof text!=='string'||text.length>MAX_FILE_BYTES)throw Error('Choose a current progress file smaller than 2 MB.');let file;try{file=JSON.parse(text);}catch(_){throw Error('This file is not valid JSON.');}if(file?.format!=='legendary-adventurers-progress-v2')throw Error('Choose a current-format progress export.');return{state:store().normalize(file.progress),name:file.name};}
function validate(text){return inspect(text).state;}
function edit(state,c,flags){if(flags.length!==c.scenes.length||flags.some(x=>typeof x!=='boolean'))throw Error('Choose valid chapters.');const next=store().normalize(state),a=store().getAdventure(next,c);a.completedScenes=c.scenes.filter((_,i)=>flags[i]).map(s=>s.id);a.currentScene=c.scenes.find(s=>!a.completedScenes.includes(s.id))?.id??null;return next;}
const api={MAX_FILE_BYTES,pack,validate,inspect,edit};if(typeof module!=='undefined')module.exports=api;else root.ProgressTools=api;
})(typeof window!=='undefined'?window:globalThis);
