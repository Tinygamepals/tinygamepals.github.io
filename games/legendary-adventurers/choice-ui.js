(function(root){'use strict';
const D=root.PuzzleDOM;
root.ChoiceUI={};
root.ChoiceUI.create=function(api){
const {node,button,svgEl}=root.PuzzleDOM;
const {local,setLocal,check,seededShuffle}=api;
const refreshPuzzle=api.refresh;
const starGridSvg=root.PuzzleFactsUI.starGridSvg;
function render(p,box){
 if(Array.isArray(p.toggleOptions))return renderToggleLogic(p,box);
 if(p.choiceCards)return renderChoiceCards(p,box);
 if(p.type==='choice'&&p.illustration==='chests'){const choices=root.PuzzleControls.choices(p.options,{select:check,cls:'choice chest-choice',textual:false,decorate:b=>{const text=node('span',D.content(b));D.children(b,chestSvg(),text);}});D.addClass(choices,'chest-choices');D.append(box,choices);return;}
 if(p.options.every(x=>/^\d+$/.test(String(x))))return api.answer(p,box);
 D.append(box,root.PuzzleControls.choices(p.options,{select:check}));
}
function chestSvg(){const s=svgEl('svg',{viewBox:'0 0 160 100','aria-hidden':'true',class:'chest-illustration'});for(const [tag,attrs]of [['path',{d:'M16 42 Q16 12 80 12 Q144 12 144 42 V88 H16 Z',fill:'#b97c45',stroke:'#704726','stroke-width':5}],['path',{d:'M16 42 H144 M42 18 V88 M118 18 V88',fill:'none',stroke:'#e8bc55','stroke-width':8}],['rect',{x:68,y:38,width:24,height:24,rx:4,fill:'#f4cf65',stroke:'#704726','stroke-width':3}],['circle',{cx:80,cy:49,r:3.5,fill:'#704726'}]])svgEl(tag,attrs,s);return s;}
function hidingBoxSvg(card){const s=svgEl('svg',{viewBox:'0 0 120 84','aria-hidden':'true',class:'hiding-box-svg'});svgEl('rect',{x:0,y:0,width:120,height:84,rx:10,fill:'#f4f8f7'},s);const sym=svgEl('text',{x:60,y:26,'text-anchor':'middle','font-size':22,fill:'#d68a1c'},s);D.text(sym,card.symbol==='moon'?'🌙':'⭐');const fill=card.boxColor==='red'?'#d95f5f':'#4a88c7',stroke=card.boxColor==='red'?'#8a2d2d':'#234f7a';svgEl('rect',{x:30,y:38,width:60,height:36,rx:6,fill,stroke,'stroke-width':3},s);svgEl('line',{x1:30,y1:50,x2:90,y2:50,stroke,'stroke-width':2.5},s);svgEl('circle',{cx:60,cy:56,r:3.5,fill:'#fff4cc'},s);return s;}
function renderChoiceCards(p,box){
 const cards=p.shuffleChoices?seededShuffle(p.choiceCards,'choice-cards-v1'):p.choiceCards;
 if(p.type==='logic'&&cards.some(c=>c.quote)){
  const clues=node('ul',undefined,'clues logic-clue-list');
  for(const card of cards){
   const item=node('li',undefined,'logic-clue-card');
   if(card.icon){const ic=node('span',card.icon+' ','inline-clue-icon');D.attr(ic,'aria-hidden','true');D.append(item,ic);}
   D.append(item,node('strong',(card.label||String(card.value))+':','logic-clue-speaker'),document.createTextNode(' '+card.quote));
   D.append(clues,item);
  }
  const choices=window.PuzzleControls.choices(cards,{label:c=>c.label||String(c.value),select:c=>check(c.value),decorate:(b,c)=>{D.data(b,'choiceValue',String(c.value));}});
  D.append(box,clues,choices);
  return;
 }
 if(p.compactChoices){
  const choices=window.PuzzleControls.choices(cards,{compact:true,icon:c=>c.icon||'',label:c=>c.label||String(c.value),select:c=>check(c.value),decorate:(b,c)=>{D.data(b,'choiceValue',String(c.value));if(c.ariaLabel)D.attr(b,'aria-label',c.ariaLabel);}});
  D.append(box,choices);
  return;
 }
 const grid=node('div',undefined,'choices illustrated-choices'+(cards.length===3?' illustrated-choices--3':cards.length===4?' illustrated-choices--4':''));
 for(const card of cards){
  const b=button('',()=>check(card.value),'choice illustrated-choice'+(card.arrows?' arrow-choice':'')+(card.stars?' star-grid-choice':''));D.data(b,'choiceValue',String(card.value));
  if(card.illustration==='hiding-box')D.append(b,hidingBoxSvg(card));
  else if(card.stars){D.append(b,starGridSvg(p.starGrid?.size||3,card.stars));if(card.ariaLabel)D.attr(b,'aria-label',card.ariaLabel);}
  else if(card.icon)D.append(b,node('span',card.icon,'choice-card-icon'));
  if(card.label)D.append(b,node('strong',card.label,'choice-card-title'));
  if(card.arrows){const row=node('div',undefined,'arrow-row');for(const a of card.arrows)D.append(row,node('span',a,'arrow-card'));D.append(b,row);D.attr(b,'aria-label',(card.label?card.label+': ':'')+card.arrows.join(', '));}
  if(card.quote)D.append(b,node('span',card.quote,'choice-card-quote'));
  if(card.details){const ul=node('ul',undefined,'choice-card-details');for(const d of card.details)D.append(ul,node('li',d));D.append(b,ul);}
  D.append(grid,b);
 }
 D.append(box,grid);
}
function renderToggleLogic(p,box){
 const valid=p.toggleOptions.map(o=>o.id||o),selected=Array.isArray(local().toggled)?local().toggled.filter((x,i,a)=>valid.includes(x)&&a.indexOf(x)===i):[];
 const group=node('div',undefined,'switch-toggle-group');D.attr(group,'role','group');D.attr(group,'aria-label',p.toggleGroupLabel||(p.bellCount?'Piano keys':'Switch settings'));if(p.bellCount)D.addClass(group,'bell-keys');
 for(const opt of p.toggleOptions){
  const id=opt.id||opt,label=opt.label||String(opt),on=selected.includes(id);
  const b=button('',()=>{const next=on?selected.filter(x=>x!==id):[...selected,id];setLocal('toggled',next);refreshPuzzle();},'secondary switch-toggle'+(on?' is-selected':''));
  D.data(b,'switchToggle',id);D.attr(b,'aria-pressed',String(on));D.attr(b,'aria-label',`${label}: ${on?'on':'off'}`);
  if(p.bellCount){const swatch=node('span',undefined,'bell-key-swatch');D.style(swatch,'backgroundColor',opt.color);D.append(b,swatch,node('strong',label,'switch-toggle-label'),node('span',opt.bells.join(', '),'bell-key-numbers'));D.attr(b,'aria-label',`${label}, bells ${opt.bells.join(', ')}`);}else D.append(b,node('strong',label,'switch-toggle-label'),node('span',on?'On':'Off','switch-toggle-state'));D.append(group,b);
 }
 const reset=button('Reset puzzle',()=>{setLocal('toggled',[]);refreshPuzzle();});D.prop(reset,'disabled',!selected.length);
 D.append(box,group,reset,button('Check answer',()=>check(selected),'primary'));
}
return {render};
};
})(window);
