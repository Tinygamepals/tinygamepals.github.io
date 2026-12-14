/**
 * AUTHORITATIVE PUZZLE-FAMILY SPECIFICATIONS
 * General product and UI rules: PRODUCT_GUIDANCE.md, UI_DESIGN_SPEC.md.
 * Update these specifications, implementation and tests together.
 *
 * Jug and barrel
 * Write capacities and goals in natural prose without parenthesized capacities (e.g., *"Jug A holds 5 liters, and jug B holds 3 liters. Your goal is to get exactly 4 liters in jug A."*), followed by the allowed operations and pouring stop rule.
 */
(function(root){'use strict';
const classic={capacities:[5,3],initial:[0,0],operations:['fill','empty','pour'],goal:{container:0,amount:4}},config=p=>p?.capacities?p:classic;
function valid(p,v){p=config(p);return Array.isArray(v)&&v.length===p.capacities.length&&v.every((n,i)=>Number.isInteger(n)&&n>=0&&n<=p.capacities[i]);}
function definition(p){p=config(p);if(![2,3].includes(p.capacities.length)||!p.capacities.every(n=>Number.isInteger(n)&&n>0)||!valid(p,p.initial)||!p.operations?.length||p.operations.some(x=>!['fill','empty','pour'].includes(x))||!p.goal)throw Error('Invalid jug definition');if(p.goal.amounts?!valid(p,p.goal.amounts):!Number.isInteger(p.goal.container)||p.goal.container<0||p.goal.container>=p.capacities.length||!Number.isInteger(p.goal.amount)||p.goal.amount<0||p.goal.amount>p.capacities[p.goal.container])throw Error('Invalid jug goal');return true;}
function actions(p){p=config(p);const result=[];for(let i=0;i<p.capacities.length;i++){const label=String.fromCharCode(65+i);for(const kind of ['fill','empty'])if(p.operations.includes(kind))result.push(kind+' '+label);if(p.operations.includes('pour'))for(let j=0;j<p.capacities.length;j++)if(j!==i)result.push('pour '+label+' to '+String.fromCharCode(65+j));}return result;}
function move(p,v,action){p=config(p);if(!valid(p,v)||!actions(p).includes(action))return [...v];const next=[...v],a=action.match(/^(fill|empty|pour) ([A-C])(?: to ([A-C]))?$/),i=a[2].charCodeAt(0)-65;if(a[1]==='fill')next[i]=p.capacities[i];else if(a[1]==='empty')next[i]=0;else{const j=a[3].charCodeAt(0)-65,n=Math.min(next[i],p.capacities[j]-next[j]);next[i]-=n;next[j]+=n;}return next;}
function validate(p,v){p=config(p);return valid(p,v)&&(p.goal.amounts?p.goal.amounts.every((n,i)=>n===v[i]):v[p.goal.container]===p.goal.amount);}
function shortest(p){p=config(p);definition(p);const queue=[{v:p.initial,path:[]}],seen=new Set([p.initial.join(',')]);for(let index=0;index<queue.length;index++){const {v,path}=queue[index];if(validate(p,v))return path;for(const action of actions(p)){const next=move(p,v,action),key=next.join(',');if(!seen.has(key)){seen.add(key);queue.push({v:next,path:[...path,action]});}}}return null;}
const api={classic,config,valid,definition,actions,move,validate,shortest};if(typeof module!=='undefined')module.exports=api;else root.JugActivities=api;
})(typeof window!=='undefined'?window:globalThis);
