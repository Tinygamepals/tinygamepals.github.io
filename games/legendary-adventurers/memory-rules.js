/**
 * AUTHORITATIVE PUZZLE-FAMILY SPECIFICATIONS
 * General product and UI rules: PRODUCT_GUIDANCE.md, UI_DESIGN_SPEC.md.
 * Update these specifications, implementation and tests together.
 *
 * Memory recall
 * Share one word-card component across study and recall screens: natural content-based width, flexible wrapping, ≥ 44px height, `10px 14px` padding, `8px` gap, white card with neutral border and `8px` radius inside a light green container.
 * Sequence word recall: Explorer 3 words forward; Adventurer 4, Expert 6, Legendary 8. Preserve the authored forward/backward direction; study and retry are unlimited. Missing-object recall is distinct (`sequence-ui.js`): five familiar objects with one missing.
 * Number recall uses distinct values, in seeded shuffled order: Explorer 4 single digits (1–9); Adventurer 2 single + 4 double digits (10–49); Expert 3 single + 5 double; Legendary 8 double. [`memory-rules.js`](memory-rules.js) is authoritative for resolved puzzles and fixed variants (applied across generated outputs, solo overrides and authored variants). Keep existing turn-taking number-memory rules separate. Position recall uses four columns for eight pages and preserves hidden-memory speech privacy.
 * A changed list does not invalidate earned credit. Unfinished attempts are memory-only; keep recall layout and reveal/retry controls.
 */
(function(root){'use strict';
const tiers={Explorer:{single:4,double:0,words:3},Adventurer:{single:2,double:4,words:4},Expert:{single:3,double:5,words:6},Legendary:{single:0,double:8,words:8}};
function rule(tier){const r=tiers[String(tier).split(' ')[0]];if(!r)throw Error('Unknown memory tier');return {...r};}
function validate(p,tier){if(p.type!=='memory')return true;const r=rule(tier);if(!Array.isArray(p.items)||new Set(p.items).size!==p.items.length)throw Error('Memory items must be distinct');if(p.recallMode==='missing-object'){if(p.items.length!==5)throw Error('Missing-object memory needs five objects');return true;}if(p.recallKind==='numbers'){const values=p.items.map(Number);if(values.filter(n=>Number.isInteger(n)&&n>=1&&n<=9).length!==r.single||values.filter(n=>Number.isInteger(n)&&n>=10&&n<=49).length!==r.double||values.length!==r.single+r.double)throw Error('Number memory composition outside '+tier+' criteria');}else if(p.items.length!==r.words)throw Error('Word memory count outside '+tier+' criteria');return true;}
const api={rule,validate};if(typeof module!=='undefined')module.exports=api;else root.MemoryRules=api;
})(typeof window!=='undefined'?window:globalThis);
