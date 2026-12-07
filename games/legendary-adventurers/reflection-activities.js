(function(root){
'use strict';
const guestLines={duck:'The duck dances so hard that its feet get tangled in the tickets.',frog:'The frog sings so loudly that Mr Hops’ ears spin around.',ghost:'The ghost hiccups and accidentally floats into the roof.'};
function validTicket(p,value){return !!value&&typeof value==='object'&&!Array.isArray(value)&&p.groups.every(g=>g.choices.some(c=>c.id===value[g.id]));}
function validate(p,value){if(p.type==='small-assignment')return Array.isArray(value)&&value.length===p.spaces.length&&value.every((id,i)=>id===p.answer[i]);if(p.type==='grouped-choice')return validTicket(p,value)&&(!p.countTask||(typeof value.countEntry==='string'&&/^\d+$/.test(value.countEntry)&&Number(value.countEntry)===p.countTask.answer));return false;}
function place(p,cells,piece,index){if(Object.hasOwn(p.fixedPlacements||{},index)||Object.values(p.fixedPlacements||{}).includes(piece)||!p.pieces.some(q=>q.id===piece)||!Number.isInteger(index)||index<0||index>=p.spaces.length)return [...cells];return cells.map((id,i)=>i===index?piece:id===piece?'':id);}
function success(p,value){if(p.type!=='grouped-choice')return p.after;if(!validTicket(p,value))return p.neutralAfter;const chosen=Object.fromEntries(p.groups.map(g=>[g.id,g.choices.find(c=>c.id===value[g.id]).label.toLowerCase()]));return 'Oliver imagines tomorrow’s '+chosen.ride+', a pile of '+chosen.snack+', and a '+chosen.guest+'.\n\n'+guestLines[value.guest]+'\n\nOliver laughs. “All right. Tomorrow sounds brilliant!”';}
const api={validate,validTicket,place,success};if(typeof module!=='undefined')module.exports=api;root.ReflectionActivities=api;
})(typeof window!=='undefined'?window:globalThis);
