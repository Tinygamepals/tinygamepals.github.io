(function(root){
'use strict';
function validateDefinition(p){
 if(p.type!=='inspection'||!p.fixed||!Array.isArray(p.objects)||p.objects.length<2||new Set(p.objects.map(o=>o.id)).size!==p.objects.length||p.objects.some(o=>!o.id||!o.label||!o.text)||!Array.isArray(p.fields)||!p.fields.length||new Set(p.fields.map(f=>f.id)).size!==p.fields.length)throw Error('Invalid inspection activity');
 if(p.displayMode!==undefined&&!['single','inline'].includes(p.displayMode))throw Error('Invalid inspection displayMode');
 if(p.requiredEvidence&&(!Array.isArray(p.requiredEvidence)||new Set(p.requiredEvidence).size!==p.requiredEvidence.length||!p.requiredEvidence.every(id=>p.objects.some(o=>o.id===id))))throw Error('Invalid required evidence');
 for(const f of p.fields){if(!f.label||!['choice','number','code'].includes(f.kind)||!Object.hasOwn(p.answer,f.id))throw Error('Invalid inspection field');if(f.presentation!==undefined&&f.presentation!=='compact')throw Error('Invalid inspection field presentation');if(f.kind==='choice'&&(!f.options?.length||new Set(f.options.map(o=>o.id)).size!==f.options.length||!f.options.some(o=>o.id===p.answer[f.id])))throw Error('Invalid inspection options');if(f.kind!=='choice'&&!/^\d+$/.test(p.answer[f.id]))throw Error('Invalid numeric/code answer');}return true;
}
function initial(){return{version:1,inspected:[],answers:{},history:[]};}
function validAnswers(p,a){return !!a&&typeof a==='object'&&!Array.isArray(a)&&Object.entries(a).every(([id,value])=>{const f=p.fields.find(f=>f.id===id);return f&&typeof value==='string'&&value.length<=64&&(f.kind!=='choice'||f.options.some(o=>o.id===value));});}
function validState(p,s){return !!s&&s.version===1&&Array.isArray(s.inspected)&&new Set(s.inspected).size===s.inspected.length&&s.inspected.every(id=>p.objects.some(o=>o.id===id))&&(s.selected===undefined||s.selected===null||s.inspected.includes(s.selected))&&validAnswers(p,s.answers)&&Array.isArray(s.history)&&s.history.length<=50&&s.history.every(a=>validAnswers(p,a));}
function inspect(p,s,id){if(!p.objects.some(o=>o.id===id))return structuredClone(s);const next=structuredClone(s);if(!next.inspected.includes(id))next.inspected.push(id);next.selected=id;return next;}
function answer(p,s,id,value){const next=structuredClone(s),a={...s.answers,[id]:value};if(!validAnswers(p,a))return next;next.history=[...s.history,structuredClone(s.answers)].slice(-50);next.answers=a;return next;}
function undo(s){const next=structuredClone(s);if(next.history.length)next.answers=next.history.pop();return next;}
function validate(p,value){const a=value?.answers||value;if(p.requiredEvidence&&!p.requiredEvidence.every(id=>value?.inspected?.includes(id)))return false;return validAnswers(p,a)&&p.fields.every(f=>f.kind==='number'?/^\d+$/.test(a[f.id]||'')&&Number(a[f.id])===Number(p.answer[f.id]):a[f.id]===p.answer[f.id]);}
const api={validateDefinition,initial,validState,inspect,answer,undo,validate};if(typeof module!=='undefined')module.exports=api;else root.InspectionActivities=api;
})(typeof window!=='undefined'?window:globalThis);
