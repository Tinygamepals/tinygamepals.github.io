(function(root){
'use strict';
const guestLines={duck:'The duck dances so hard that its feet get tangled in the tickets.',frog:'The frog sings so loudly that Mr Hops’ ears spin around.',ghost:'The ghost hiccups and accidentally floats into the roof.'};
function validTicket(p,value){return !!value&&typeof value==='object'&&!Array.isArray(value)&&p.groups.every(g=>g.choices.some(c=>c.id===value[g.id]));}
function validate(p,value){if(p.type==='small-assignment'){if(p.constraint?.kind==='line-sums'){if(!Array.isArray(value)||value.length!==p.spaces.length||new Set(value).size!==p.spaces.length)return false;const byId=new Map(p.pieces.map(q=>[q.id,q.value]));if(value.some(id=>!byId.has(id))||Object.entries(p.fixedPlacements||{}).some(([i,id])=>value[i]!==id))return false;return p.constraint.lines.every(line=>line.reduce((s,idx)=>s+byId.get(value[idx]),0)===p.constraint.target);}return Array.isArray(value)&&value.length===p.spaces.length&&value.every((id,i)=>id===p.answer[i]);}if(p.type==='grouped-choice')return validTicket(p,value)&&(!p.countTask||(typeof value.countEntry==='string'&&/^\d+$/.test(value.countEntry)&&Number(value.countEntry)===p.countTask.answer));return false;}
function place(p,cells,piece,index){if(Object.hasOwn(p.fixedPlacements||{},index)||Object.values(p.fixedPlacements||{}).includes(piece)||!p.pieces.some(q=>q.id===piece)||!Number.isInteger(index)||index<0||index>=p.spaces.length)return [...cells];return cells.map((id,i)=>i===index?piece:id===piece?'':id);}
function success(p,value){if(p.type!=='grouped-choice')return p.after;if(!validTicket(p,value))return p.neutralAfter;const chosen=Object.fromEntries(p.groups.map(g=>[g.id,g.choices.find(c=>c.id===value[g.id]).label.toLowerCase()]));return 'Oliver imagines tomorrow’s '+chosen.ride+', a pile of '+chosen.snack+', and a '+chosen.guest+'.\n\n'+guestLines[value.guest]+'\n\nOliver laughs. “All right. Tomorrow sounds brilliant!”';}
// AUTHORITATIVE object-placement operations: tap source/destination in either order to place or
// replace; occupied/empty destinations move in either order, two occupants swap, identical taps
// deselect, two empty destinations change selection. Selection/no-ops preserve feedback/history.
// Edits clear selection; Erase releases the selected occupant; Undo reverts one real edit and
// Reset restores the original fixed cells. Shared UI rules live in UI_DESIGN_SPEC.md.
// Fixed occupants are immutable. Unique used sources stay disabled; move/swap at destinations.
function placementState(config,value={}){
 const ids=config.items.map(x=>typeof x==='string'?x:x.id),fixed=config.fixed||{},seen=new Set(Object.values(fixed)),cells=Array(config.count).fill('');
 for(let i=0;i<cells.length;i++){if(Object.hasOwn(fixed,i))cells[i]=fixed[i];else{const id=value.cells?.[i];if(ids.includes(id)&&!seen.has(id)){cells[i]=id;seen.add(id);}}}
 return{cells,selection:value.selection||null,history:Array.isArray(value.history)?value.history.map(row=>[...row]):[]};
}
function placementAct(config,value,action){
 const state=placementState(config,value),cells=[...state.cells],fixed=config.fixed||{},editable=i=>Number.isInteger(i)&&i>=0&&i<cells.length&&!Object.hasOwn(fixed,i),ids=config.items.map(x=>typeof x==='string'?x:x.id),selection=state.selection;
 function edit(next){if(JSON.stringify(next)===JSON.stringify(cells))return state;return{cells:next,selection:null,history:[...state.history,cells].slice(-100)};}
 if(action.kind==='reset')return placementState(config);
 if(action.kind==='undo')return state.history.length?{cells:state.history.at(-1),selection:null,history:state.history.slice(0,-1)}:{...state,selection:null};
 if(action.kind==='erase'){if(selection?.kind!=='destination'||!editable(selection.index)||!cells[selection.index])return state;const next=[...cells];next[selection.index]='';return edit(next);}
 if(action.kind==='source'){
  if(!ids.includes(action.id)||cells.includes(action.id))return state;
  if(selection?.kind==='destination'&&editable(selection.index)){const next=[...cells];next[selection.index]=action.id;return edit(next);}
  return{...state,selection:selection?.kind==='source'&&selection.id===action.id?null:{kind:'source',id:action.id}};
 }
 if(action.kind==='destination'){
  const i=action.index;if(!editable(i))return state;
  if(selection?.kind==='source'&&!cells.includes(selection.id)&&ids.includes(selection.id)){const next=[...cells];next[i]=selection.id;return edit(next);}
  if(selection?.kind==='destination'&&editable(selection.index)){
   const j=selection.index;if(j===i)return{...state,selection:null};
   if(cells[i]||cells[j]){const next=[...cells];[next[i],next[j]]=[next[j],next[i]];return edit(next);}
  }
  return{...state,selection:{kind:'destination',index:i}};
 }
 return state;
}
// Sequence entry appends silently, preserves repeated values only when configured, and never overfills.
function sequenceAppend(values,id,ids,capacity,allowRepeat=false){return !ids.includes(id)||values.length>=capacity||!allowRepeat&&values.includes(id)?[...values]:[...values,id];}

const api={validate,validTicket,place,success,placementState,placementAct,sequenceAppend};if(typeof module!=='undefined')module.exports=api;root.ReflectionActivities=api;
})(typeof window!=='undefined'?window:globalThis);
