(function(root){'use strict';
// Shared chooser and next-adventure order: never mutate the gameplay catalog or alter progress.
// World membership and order are explicitly curated for story appeal and variety.
const definitions=[
  {
    "id": "wonder",
    "name": "Wonder Island",
    "description": "Magical surprises",
    "ids": [
      1,
      19,
      24,
      5,
      43
    ]
  },
  {
    "id": "whimsy",
    "name": "Whimsy World",
    "description": "Funny little disasters",
    "ids": [
      45,
      31,
      11,
      22,
      15,
      46,
      34,
      42,
      40
    ]
  },
  {
    "id": "starwave",
    "name": "Starwave Islands",
    "description": "Beyond the horizon",
    "ids": [
      9,
      10,
      33,
      12,
      16,
      39,
      18
    ]
  },
  {
    "id": "moonshadow",
    "name": "Moonshadow Kingdom",
    "description": "Secrets and mysteries",
    "ids": [
      44,
      20,
      27,
      3,
      6,
      7,
      38,
      17,
      8
    ]
  }
];
const illustrations={
  "whimsy": "<ellipse cx=\"70\" cy=\"79\" rx=\"65\" ry=\"10\" fill=\"#d8be8f\"/><path d=\"M8 76 Q68 48 132 76 L120 88 H22Z\" fill=\"#8bbd80\"/><g stroke=\"#966746\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><circle cx=\"45\" cy=\"34\" r=\"26\" fill=\"#fff2cd\"/><path d=\"M19 34H71 M45 8V60 M27 16L63 52 M27 52L63 16 M45 34L29 76 M45 34L61 76\" fill=\"none\"/><rect x=\"65.0\" y=\"29.0\" width=\"12\" height=\"10\" rx=\"3\" fill=\"#ed967d\" stroke-width=\"1.5\"/><rect x=\"57.4\" y=\"47.4\" width=\"12\" height=\"10\" rx=\"3\" fill=\"#ed967d\" stroke-width=\"1.5\"/><rect x=\"39.0\" y=\"55.0\" width=\"12\" height=\"10\" rx=\"3\" fill=\"#ed967d\" stroke-width=\"1.5\"/><rect x=\"20.6\" y=\"47.4\" width=\"12\" height=\"10\" rx=\"3\" fill=\"#ed967d\" stroke-width=\"1.5\"/><rect x=\"13.0\" y=\"29.0\" width=\"12\" height=\"10\" rx=\"3\" fill=\"#ed967d\" stroke-width=\"1.5\"/><rect x=\"20.6\" y=\"10.6\" width=\"12\" height=\"10\" rx=\"3\" fill=\"#ed967d\" stroke-width=\"1.5\"/><rect x=\"39.0\" y=\"3.0\" width=\"12\" height=\"10\" rx=\"3\" fill=\"#ed967d\" stroke-width=\"1.5\"/><rect x=\"57.4\" y=\"10.6\" width=\"12\" height=\"10\" rx=\"3\" fill=\"#ed967d\" stroke-width=\"1.5\"/><rect x=\"83\" y=\"38\" width=\"37\" height=\"39\" rx=\"3\" fill=\"#f7d17b\"/><path d=\"M77 40L102 17L127 40Z\" fill=\"#ca7661\"/><circle cx=\"102\" cy=\"49\" r=\"9\" fill=\"#fff\"/><path d=\"M102 43V49L107 51\" fill=\"none\"/><rect x=\"96\" y=\"63\" width=\"12\" height=\"14\" fill=\"#966746\"/></g>",
  "wonder": "<ellipse cx=\"70\" cy=\"76\" rx=\"66\" ry=\"13\" fill=\"#a0d4df\"/><path d=\"M14 73Q35 46 65 53Q100 45 126 73Q70 94 14 73\" fill=\"#e0c28b\"/><path d=\"M25 65Q70 35 114 65Q70 78 25 65\" fill=\"#8cbb79\"/><path d=\"M41 65Q35 35 48 18\" stroke=\"#976c46\" stroke-width=\"7\" fill=\"none\"/><ellipse cx=\"48\" cy=\"10\" rx=\"7\" ry=\"22\" fill=\"#5c9964\" transform=\"rotate(-65 48 20)\"/><ellipse cx=\"48\" cy=\"10\" rx=\"7\" ry=\"22\" fill=\"#5c9964\" transform=\"rotate(-30 48 20)\"/><ellipse cx=\"48\" cy=\"10\" rx=\"7\" ry=\"22\" fill=\"#5c9964\" transform=\"rotate(15 48 20)\"/><ellipse cx=\"48\" cy=\"10\" rx=\"7\" ry=\"22\" fill=\"#5c9964\" transform=\"rotate(60 48 20)\"/><ellipse cx=\"48\" cy=\"10\" rx=\"7\" ry=\"22\" fill=\"#5c9964\" transform=\"rotate(100 48 20)\"/><rect x=\"76\" y=\"32\" width=\"31\" height=\"34\" rx=\"2\" fill=\"#eab0c9\"/><path d=\"M71 35L91 11L112 35Z\" fill=\"#a97fbc\"/><rect x=\"84\" y=\"49\" width=\"12\" height=\"17\" rx=\"6\" fill=\"#8f6c9e\"/><path d=\"M59 66V52\" stroke=\"#fff\" stroke-width=\"3\"/><circle cx=\"59\" cy=\"48\" r=\"8\" fill=\"#f3a4a4\"/>",
  "starwave": "<path d=\"M6 74Q70 60 134 74\" stroke=\"#8ab8d8\" stroke-width=\"3\" fill=\"none\"/><path d=\"M17 69Q43 50 70 69L44 86Z\" fill=\"#a8c7a0\"/><path d=\"M80 73Q101 56 125 73L103 88Z\" fill=\"#a8c7a0\"/><path d=\"M88 66L91 39H105L109 66Z\" fill=\"#fff2db\"/><path d=\"M89 47H107L108 54H88Z\" fill=\"#d97b75\"/><path d=\"M87 40L98 29L110 40Z\" fill=\"#6d8db7\"/><path d=\"M104 42L132 32V52Z\" fill=\"#ffe5a3\" opacity=\".8\"/><ellipse cx=\"43\" cy=\"25\" rx=\"30\" ry=\"13\" fill=\"#f7d395\" stroke=\"#b28d59\" stroke-width=\"2\"/><path d=\"M18 25Q43 9 68 25M18 25Q43 41 68 25M35 37L39 47H50L54 37\" stroke=\"#b28d59\" stroke-width=\"2\" fill=\"none\"/><rect x=\"36\" y=\"45\" width=\"18\" height=\"8\" rx=\"2\" fill=\"#b28d59\"/><circle cx=\"111\" cy=\"12\" r=\"9\" fill=\"#f8e5a9\"/><path d=\"M79 9V19M74 14H84M125 18V26M121 22H129\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
  "moonshadow": "<circle cx=\"107\" cy=\"21\" r=\"18\" fill=\"#f8e7ac\"/><circle cx=\"115\" cy=\"15\" r=\"17\" fill=\"#ece5f7\"/><path d=\"M7 79Q70 59 133 79L120 88H20Z\" fill=\"#a7a2c7\"/><g stroke=\"#705d91\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M29 75V40H44V75M85 75V40H101V75M44 75V27H85V75Z\" fill=\"#b4a0ce\"/><path d=\"M24 41L36 22L49 41ZM80 41L93 22L106 41ZM40 28L64 7L89 28Z\" fill=\"#8067aa\"/><path d=\"M57 75V58Q64 47 71 58V75Z\" fill=\"#685581\"/><rect x=\"58\" y=\"33\" width=\"12\" height=\"13\" rx=\"6\" fill=\"#ffe8a5\"/><path d=\"M64 33V46M58 39H70\" stroke-width=\"1.5\"/></g><path d=\"M14 50Q14 39 25 39Q36 39 36 50V61L31 57L25 61L20 57L14 61Z\" fill=\"#fff\" stroke=\"#b4a0ce\" stroke-width=\"1.5\"/><circle cx=\"22\" cy=\"49\" r=\"1.8\" fill=\"#705d91\"/><circle cx=\"29\" cy=\"49\" r=\"1.8\" fill=\"#705d91\"/><path d=\"M116 51V59M112 55H120M13 13V23M8 18H18\" stroke=\"#a68cc7\" stroke-width=\"2\" stroke-linecap=\"round\"/>"
};
function group(campaigns){
 const personal=campaigns.filter(c=>c.ownerUid!==undefined);campaigns=campaigns.filter(c=>c.ownerUid===undefined);
 const seen=new Set(),result=definitions.map(w=>{const adventures=w.ids.map(id=>campaigns.find(c=>c.id===id)).filter(Boolean);for(const c of adventures){if(seen.has(c.id))throw Error('Duplicate adventure world: '+c.id);seen.add(c.id);}return {...w,adventures};});
 // A newly published adventure must remain playable even before a theme is assigned.
 const other=campaigns.filter(c=>!seen.has(c.id));if(other.length)result.push({id:'other',name:'More Adventures',description:'New discoveries',adventures:other});
 if(personal.length)result.push({id:'imaginary',name:'Imaginary Island',description:'Where your imagination comes to life.',adventures:personal});
 return result.filter(w=>w.adventures.length);
}
// Walk the same order as the chooser, skipping completed adventures and wrapping once.
function next(campaigns,currentId,isComplete){
 const ordered=group(campaigns).flatMap(w=>w.adventures),start=ordered.findIndex(c=>c.id===currentId);
 for(let n=1;n<=ordered.length;n++){const c=ordered[(start+n)%ordered.length];if(c.id!==currentId&&!isComplete(c.id))return c;}
 return null;
}
// Count completed adventures using the current profile's earned credit, never the number of started cards.
function section(world,node,completed){
 const section=node('section',undefined,'catalog-world');section.dataset.world=world.id;
 const heading=node('header',undefined,'catalog-world-banner');const copy=node('div',undefined,'catalog-world-copy');
 const title=node('h3',world.name);title.id='catalog-world-'+world.id;section.setAttribute('aria-labelledby',title.id);
 copy.append(title,node('p',world.description,'catalog-world-description'));if(completed!==null)copy.append(node('p',`${completed} of ${world.adventures.length} adventures`,'catalog-world-count'));heading.append(copy);
 if(illustrations[world.id]){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 140 92');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');svg.classList.add('catalog-world-art');svg.innerHTML=illustrations[world.id];heading.append(svg);}
 const grid=node('div',undefined,'campaign-grid');section.append(heading,grid);return {section,grid};
}
// Only distinct fully completed adventures count; the finale is one of the eight.
function imaginaryStatus(campaigns,isComplete){
 const completedIds=new Set(campaigns.filter(c=>c.ownerUid===undefined&&isComplete(c.id)).map(c=>c.id)),completed=completedIds.size,final=campaigns.some(c=>c.finalAdventure&&completedIds.has(c.id));
 return {completed,final,eligible:completed>=8&&final};
}
function imaginarySection(status,node){
 const {section:panel,grid}=section({id:'imaginary',name:'Imaginary Island',description:status.unlocked?'Where your imagination comes to life.':'Design your own adventure, choose your favorite puzzles, and bring your imagination to life!',adventures:[]},node,null);
 const banner=panel.firstElementChild,icon=node('span',status.unlocked?'🏝️':'🔒','imaginary-island-icon');icon.setAttribute('role','img');icon.setAttribute('aria-label',status.unlocked?'Unlocked':'Locked');banner.append(icon);
 if(!status.unlocked){
  const requirements=node('div',undefined,'imaginary-requirements');
  // Keep adventure-count labels exclusive to playable worlds; reuse their visual style only.
  requirements.append(node('p','Unlock Requirements','imaginary-requirements-title'));
  const requirement=(text,done,count)=>{const row=node('div',undefined,'imaginary-requirement'),mark=node('span',done?'✓':'○','imaginary-requirement-mark');mark.setAttribute('aria-label',done?'Completed':'Not completed');if(done)mark.classList.add('is-met');row.append(mark,node('span',text));if(count)row.append(node('span',count,'imaginary-count'));return row;};
  if(status.registered===false)requirements.append(requirement('Create a profile',false));
  requirements.append(requirement('Complete 8 adventures',status.completed>=8,`${Math.min(status.completed,8)}/8`),requirement('Complete The School of Forbidden Magic',status.final));banner.append(requirements);
 }
 return {section:panel,grid};
}
const api={group,next,section,imaginaryStatus,imaginarySection};if(typeof module!=='undefined')module.exports=api;else root.CatalogWorlds=api;
})(typeof window!=='undefined'?window:globalThis);

