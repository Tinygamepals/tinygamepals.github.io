(function(root){'use strict';
const tiers={Explorer:{single:4,double:0,words:3},Adventurer:{single:2,double:4,words:4},Expert:{single:3,double:5,words:6},Legendary:{single:0,double:8,words:8}};
function rule(tier){const r=tiers[String(tier).split(' ')[0]];if(!r)throw Error('Unknown memory tier');return {...r};}
function validate(p,tier){if(p.type!=='memory')return true;const r=rule(tier);if(!Array.isArray(p.items)||new Set(p.items).size!==p.items.length)throw Error('Memory items must be distinct');if(p.recallMode==='missing-object'){if(p.items.length!==5)throw Error('Missing-object memory needs five objects');return true;}if(p.recallKind==='numbers'){const values=p.items.map(Number);if(values.filter(n=>Number.isInteger(n)&&n>=1&&n<=9).length!==r.single||values.filter(n=>Number.isInteger(n)&&n>=10&&n<=49).length!==r.double||values.length!==r.single+r.double)throw Error('Number memory composition outside '+tier+' criteria');}else if(p.items.length!==r.words)throw Error('Word memory count outside '+tier+' criteria');return true;}
const api={rule,validate};if(typeof module!=='undefined')module.exports=api;else root.MemoryRules=api;
})(typeof window!=='undefined'?window:globalThis);
