/**
 * AUTHORITATIVE PUZZLE-FAMILY SPECIFICATIONS
 * General product and UI rules: PRODUCT_GUIDANCE.md, UI_DESIGN_SPEC.md.
 * Update these specifications, implementation and tests together.
 *
 * Inspection and investigation
 * Inspection references contain only known suspect/record data. Short interactive clue sets reveal evidence on inspection; speech never exposes unseen evidence. Every inspection puzzle requires at least one valid clue inspection, regardless of display mode or authored required-evidence IDs. Any object counts; for audio-assisted investigations, actual playback of any authored listening clue also counts. This is temporary chapter state; use neutral premature-submission feedback.
 * **All inspection modes** (single, grouped, accumulating, inline, one-field, multi-field, choice, visual cards, compact choice cards, code/number) follow one hierarchy: `.inspection-investigation` (or `.inspection-inline-evidence` for inline clues) → `<hr class="inspection-divider">` (`12px` above, `12px` below) → `.answer-form.inspection-answers` with concise combined instructions and regular body weight (`400`) questions and choice labels (`8px` above choices or associated `<label for>` input). Short conditions use plain wrapping lines; never duplicate the question above clues or rely on heuristic suppression.
 * **Short inline evidence rule:** When an inspection puzzle has 1–4 short plain-text objects and no explicit exploration/discovery gameplay reason (`discoveryReason`), use `displayMode: 'inline'` to render `.inspection-inline-clue` paragraphs (`icon` + `<strong>Name:</strong> description`) directly with natural inline word wrapping (no click-to-inspect buttons or empty central panel). Keep 5+ objects, structured records/tables/marks, and grouped/discovery scenes interactive (`displayMode: 'single'` or accumulated notebook).
 * Table-only clues are valid in interactive evidence panels: the heading and table convey the record without redundant prose.
 * Use `groups` when evidence and suspects are conceptually distinct, placing evidence above the central panel and suspects below.
 * Allow concise `shortLabel` text on suspect buttons while preserving full names in evidence text, answer options, and `aria-label`.
 * Keep button grids balanced: `data-count="3"` uses 3 columns; `data-count="4"` uses 2×2 on iPhone portrait (`<640px`) and 4 columns on iPad/desktop (`>=640px`). Compact choice fields (`presentation: 'compact'`) use equal columns via `--compact-cols`.
 *
 * Weighing investigation
 * A weighing puzzle's `Clear plan` empties pans without erasing collected evidence, `Start over` resets the experiment, and guessed boxes are never validated before conclusive proof.
 */
(function(root){
'use strict';
function validateDefinition(p){
 if(p.type!=='inspection'||!p.fixed||!Array.isArray(p.objects)||p.objects.length<2||new Set(p.objects.map(o=>o.id)).size!==p.objects.length||p.objects.some(o=>!o.id||!o.label||(!o.text&&(!o.table?.headers?.length||!o.table?.rows?.length||p.displayMode==='inline')))||!Array.isArray(p.fields)||!p.fields.length||new Set(p.fields.map(f=>f.id)).size!==p.fields.length)throw Error('Invalid inspection activity');
 if(p.displayMode!==undefined&&!['single','inline'].includes(p.displayMode))throw Error('Invalid inspection displayMode');
 if(p.requiredEvidence&&(!Array.isArray(p.requiredEvidence)||new Set(p.requiredEvidence).size!==p.requiredEvidence.length||!p.requiredEvidence.every(id=>p.objects.some(o=>o.id===id))))throw Error('Invalid required evidence');
 for(const f of p.fields){if(!f.label||!['choice','number','code'].includes(f.kind)||!Object.hasOwn(p.answer,f.id))throw Error('Invalid inspection field');if(f.presentation!==undefined&&f.presentation!=='compact')throw Error('Invalid inspection field presentation');if(f.kind==='choice'&&(!f.options?.length||new Set(f.options.map(o=>o.id)).size!==f.options.length||!f.options.some(o=>o.id===p.answer[f.id])))throw Error('Invalid inspection options');if(f.kind!=='choice'&&!/^\d+$/.test(p.answer[f.id]))throw Error('Invalid numeric/code answer');}return true;
}
function initial(){return{version:1,inspected:[],answers:{},history:[]};}
function validAnswers(p,a){return !!a&&typeof a==='object'&&!Array.isArray(a)&&Object.entries(a).every(([id,value])=>{const f=p.fields.find(f=>f.id===id);return f&&typeof value==='string'&&value.length<=64&&(f.kind!=='choice'||f.options.some(o=>o.id===value));});}
function validState(p,s){return !!s&&s.version===1&&Array.isArray(s.inspected)&&new Set(s.inspected).size===s.inspected.length&&s.inspected.every(id=>p.objects.some(o=>o.id===id))&&(s.selected===undefined||s.selected===null||s.inspected.includes(s.selected))&&(s.heard===undefined||(Boolean(p.listening)&&typeof s.heard==='boolean'))&&validAnswers(p,s.answers)&&Array.isArray(s.history)&&s.history.length<=50&&s.history.every(a=>validAnswers(p,a));}
function inspect(p,s,id){if(!p.objects.some(o=>o.id===id))return structuredClone(s);const next=structuredClone(s);if(!next.inspected.includes(id))next.inspected.push(id);next.selected=id;return next;}
function answer(p,s,id,value){const next=structuredClone(s),a={...s.answers,[id]:value};if(!validAnswers(p,a))return next;next.history=[...s.history,structuredClone(s.answers)].slice(-50);next.answers=a;return next;}
function undo(s){const next=structuredClone(s);if(next.history.length)next.answers=next.history.pop();return next;}
function hear(p,s){const next=structuredClone(s);if(p.listening)next.heard=true;return next;}
// Listening is evidence, not a requirement to tap a separate written suspect.
function hasInspection(p,value){return Boolean(p.listening&&value?.heard===true)||Array.isArray(value?.inspected)&&value.inspected.some(id=>p.objects.some(o=>o.id===id));}
function validate(p,value){const a=value?.answers||value;if(!hasInspection(p,value))return false;return validAnswers(p,a)&&p.fields.every(f=>f.kind==='number'?/^\d+$/.test(a[f.id]||'')&&Number(a[f.id])===Number(p.answer[f.id]):a[f.id]===p.answer[f.id]);}
const api={validateDefinition,initial,validState,inspect,hear,answer,undo,hasInspection,validate};if(typeof module!=='undefined')module.exports=api;else root.InspectionActivities=api;
})(typeof window!=='undefined'?window:globalThis);
