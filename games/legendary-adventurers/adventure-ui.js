(function(root){
'use strict';
const labels={
 'Check answer':'Check answer','Check our idea':'Check answer','Check birthday line':'Check answer','Check our destination':'Check answer','Check our measurement':'Check answer','Check the connection':'Check answer','Check the magic square':'Check answer','Check fit':'Check answer','Check order':'Check answer','Check photo':'Check answer','Check route':'Check answer','Check timeline':'Check answer','Check word':'Check answer','Check code':'Check answer','Check heavier box':'Check answer','Check shoe code':'Check answer',
 'Undo':'Undo','Undo choice':'Undo','Undo move':'Undo','Undo step':'Undo',
 'Reset puzzle':'Reset puzzle','Reset board':'Reset puzzle','Reset order':'Reset puzzle','Clear photo':'Reset puzzle','Clear timeline':'Reset puzzle','Start path again':'Reset puzzle',
 'Give us a hint':'Give me a hint'
};
const label=text=>labels[text]||text;
const copy=text=>Object.entries(labels).reduce((value,[from,to])=>from===to?value:value.replaceAll(from,to),String(text||''));
let formSequence=0;
const parent=node=>root.PuzzleDOM.parent(node)||node.parent;
function formFor(node){for(let n=parent(node);n;n=parent(n))if(n.tagName==='FORM')return n;return null;}
function decorate(button){const D=root.PuzzleDOM;const text=label(root.PuzzleDOM.content(button));if(text!==root.PuzzleDOM.content(button))root.PuzzleDOM.text(button,text);const role=button.getAttribute('data-ui-action')||(text==='Check answer'?'check':text==='Undo'?'undo':['Reset puzzle','Start over'].includes(text)?'reset':null);if(role){D.attr(button,'data-ui-action',role);const classes=button.className.split(/\s+/).filter(Boolean);if(!classes.includes(role==='check'?'primary':'secondary'))classes.push(role==='check'?'primary':'secondary');if(role==='check')classes.push('ui-check');D.classes(button,[...new Set(classes)].join(' '));}return button;}
function prepare(container){const D=root.PuzzleDOM;
 const actions={undo:[],reset:[],check:[]};
 for(const button of root.PuzzleDOM.queryAll(container,'button')){decorate(button);const role=button.getAttribute('data-ui-action');if(role)actions[role].push(button);}
 if(!Object.values(actions).some(list=>list.length))return;
 const footer=root.PuzzleDOM.element('div',null,'action-footer');D.classes(footer,'puzzle-action-area');
 if(actions.undo.length||actions.reset.length){const group=root.PuzzleDOM.element('div',null,'action-history');D.classes(group,'puzzle-button-group');D.attr(group,'role','group');D.attr(group,'aria-label','Puzzle history controls');for(const b of [...actions.undo,...actions.reset])root.PuzzleDOM.append(group,b);root.PuzzleDOM.append(footer,group);}
 for(const button of actions.check){const form=formFor(button);if(form){if(!form.id)form.id='adventure-answer-form-'+(++formSequence);D.attr(button,'form',form.id);}root.PuzzleDOM.append(footer,button);}
 root.PuzzleDOM.append(container,footer);
}
// Keep the approved header spacing unless this font/label combination needs room.
// No font shrinking or forced no-wrap: enlarged text retains the CSS fallback.
function fitNavigation(nav){
 const width=nav.getBoundingClientRect().width;if(!width)return;
 nav.style.removeProperty('--adventure-nav-padding');
 const buttons=[...nav.children].filter(b=>!b.hidden),preferred=parseFloat(root.getComputedStyle(buttons[0]).paddingLeft),gap=parseFloat(root.getComputedStyle(nav).columnGap)||0;
 const total=buttons.reduce((n,b)=>n+b.getBoundingClientRect().width,0)+gap*(buttons.length-1);
 if(total<=width)return;
 const padding=preferred-(total-width+1)/(2*buttons.length);
 if(padding>=1)nav.style.setProperty('--adventure-nav-padding',padding+'px');
}
if(root.document&&root.ResizeObserver&&root.MutationObserver){
 const navs=[...root.document.querySelectorAll('.adventure-nav')];let scheduled=false;
 const update=()=>{if(scheduled)return;scheduled=true;root.requestAnimationFrame(()=>{scheduled=false;navs.forEach(fitNavigation);});};
 const resize=new root.ResizeObserver(update),labels=new root.MutationObserver(update);
 for(const nav of navs){resize.observe(nav);labels.observe(nav,{childList:true,characterData:true,subtree:true});}
 root.addEventListener('resize',update);root.document.fonts?.ready.then(update);root.document.fonts?.addEventListener('loadingdone',update);update();
}
const api={label,copy,prepare,decorate};if(typeof module!=='undefined')module.exports=api;root.AdventureUI=api;
})(typeof window!=='undefined'?window:globalThis);
