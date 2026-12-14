/**
 * AUTHORITATIVE PUZZLE-FAMILY SPECIFICATIONS
 * General product and UI rules: PRODUCT_GUIDANCE.md, UI_DESIGN_SPEC.md.
 * Update specifications, implementation and tests together.
 *
 * Memory recall: Explorer 3, Adventurer 4, Expert 5, Legendary 6 items.
 * Familiar unique words; unique numbers with exactly three single digits
 * (1–9) and remaining items double digits (10–49).
 * Explorer forward only; other tiers forward, backward or one missing item
 * for both words and numbers. No position recall. Seeded shuffled lists,
 * unlimited study/retry, no hidden-list speech or DOM leakage.
 * Missing numbers use direct numeric input; missing words use word cards.
 * Shared study/recall card styles; preserve earned credit and memory-only attempts.
 * Turn-taking number-memory is separate and unchanged.
 */
(function(root){'use strict';
const tiers={Explorer:{single:3,double:0,words:3},Adventurer:{single:3,double:1,words:4},Expert:{single:3,double:2,words:5},Legendary:{single:3,double:3,words:6}};
function rule(tier){const r=tiers[String(tier).split(' ')[0]];if(!r)throw Error('Unknown memory tier');return {...r};}
function validate(p,tier){
 if(p.type!=='memory')return true;
 const r=rule(tier),mode=p.recallMode||'forward',items=p.items;
 if(!Array.isArray(items)||new Set(items).size!==items.length||items.length!==r.words)throw Error('Memory item count or uniqueness outside '+tier+' criteria');
 if(!['forward','backward','missing-object'].includes(mode)||(r.words===3&&mode!=='forward'))throw Error('Memory recall mode outside '+tier+' criteria');
 if(p.recallKind==='numbers'){const v=items.map(Number);if(v.filter(n=>Number.isInteger(n)&&n>=1&&n<=9).length!==r.single||v.filter(n=>Number.isInteger(n)&&n>=10&&n<=49).length!==r.double)throw Error('Number memory composition outside '+tier+' criteria');}
 if(mode==='missing-object'){const remaining=p.remainingItems;if(!Array.isArray(remaining)||remaining.length!==items.length-1||new Set(remaining).size!==remaining.length||remaining.some(x=>!items.includes(x))||!Array.isArray(p.answer)||p.answer.length!==1||!items.includes(p.answer[0])||remaining.includes(p.answer[0]))throw Error('Invalid missing recall');}
 else if(!Array.isArray(p.answer)||p.answer.length!==items.length||p.answer.some((x,i)=>x!==items[mode==='backward'?items.length-1-i:i]))throw Error('Invalid recall order');
 return true;
}
const api={rule,validate};if(typeof module!=='undefined')module.exports=api;else root.MemoryRules=api;
})(typeof window!=='undefined'?window:globalThis);
