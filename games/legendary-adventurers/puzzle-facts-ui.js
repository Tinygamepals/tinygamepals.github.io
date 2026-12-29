(function(root){'use strict';
const {node,svgEl}=root.PuzzleDOM,$=id=>document.getElementById(id);
function starGridSvg(size,stars,ariaLabel){
 const cell=34,pad=9,total=pad*2+size*cell,attrs={viewBox:`0 0 ${total} ${total}`,class:'star-grid-svg'};
 if(ariaLabel){attrs.role='img';attrs['aria-label']=ariaLabel;}else attrs['aria-hidden']='true';
 const s=svgEl('svg',attrs);svgEl('rect',{x:1,y:1,width:total-2,height:total-2,rx:10,fill:'#153344',stroke:'#38647b','stroke-width':2},s);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++)svgEl('rect',{x:pad+x*cell,y:pad+y*cell,width:cell,height:cell,fill:'none',stroke:'#38647b','stroke-width':1.5},s);
 for(const [gx,gy]of stars){
  const cx=pad+gx*cell+cell/2,cy=pad+gy*cell+cell/2,pts=[];
  for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?4.8:11.5;pts.push(`${(cx+r*Math.cos(a)).toFixed(1)},${(cy+r*Math.sin(a)).toFixed(1)}`);}
  svgEl('polygon',{points:pts.join(' '),fill:'#f8da79',stroke:'#c79a2b','stroke-width':1},s);
 }
 return s;
}
function renderVisualFacts(p,box){
 // Continuous trail patterns are one reference, not individually boxed dance moves.
 if(p.arrowRows){const wrap=node('div',undefined,'arrow-pattern puzzle-facts'+(p.trailChoices?' trail-pattern':''));wrap.setAttribute('role','group');wrap.setAttribute('aria-label',p.patternLabel||'Dance move pattern');if(p.patternLabel)wrap.append(node('p',p.patternLabel,'map-note'));for(const moves of p.arrowRows){if(p.trailChoices){wrap.append(node('p',moves.join(' '),'trail-pattern-symbols'));continue;}const row=node('div',undefined,'arrow-row arrow-pattern-row');if(p.rowIcon){const icon=node('span',p.rowIcon,'choice-card-icon');icon.setAttribute('aria-hidden','true');row.append(icon);}for(const move of moves)row.append(node('span',move,'arrow-card'));wrap.append(row);}box.append(wrap);}
 if(p.illustratedBooks){const shelf=node('div',undefined,'illustrated-books');shelf.setAttribute('role','group');shelf.setAttribute('aria-label','Books on the shelf: '+p.illustratedBooks.map(b=>b.name+' book, '+b.heightCm+' cm, spine digit '+b.digit).join('; '));const maxH=Math.max(...p.illustratedBooks.map(b=>b.heightCm));for(const b of p.illustratedBooks){const col=node('div',undefined,'illustrated-book'),stage=node('div',undefined,'book-stage'),spine=node('div',undefined,'book-spine');spine.style.setProperty('--book-h',Math.round((b.heightCm/maxH)*120)+'px');spine.style.setProperty('--book-color',b.color);spine.append(node('strong',String(b.digit),'book-digit'),node('span',b.name,'book-name'));stage.append(spine);col.append(stage,node('span',b.heightCm+' cm','book-height'));shelf.append(col);}box.append(shelf);}
 if(p.mirrorRow){const wrap=node('div',undefined,'mirror-prompt');wrap.setAttribute('role','img');wrap.setAttribute('aria-label','Original arrows: '+p.mirrorRow.join(', ')+', with a vertical mirror on the right');const arrows=node('div',undefined,'arrow-row');for(const a of p.mirrorRow)arrows.append(node('span',a,'arrow-card'));const mirror=node('div',undefined,'mirror-line');mirror.append(node('span','Mirror','mirror-tag'));wrap.append(arrows,mirror);box.append(wrap);}
 if(p.scoopRecipe){const wrap=node('div',undefined,'scoop-recipe');const row=node('div',undefined,'scoop-cards');row.setAttribute('role','group');row.setAttribute('aria-label','Recipe scoops: '+p.scoopRecipe.recipe.map(r=>r.label).join(', '));for(const r of p.scoopRecipe.recipe){const card=node('div',undefined,'scoop-card');card.append(node('span',r.icon,'scoop-icon'),node('strong',r.label,'scoop-label'));row.append(card);}wrap.append(node('p',p.scoopRecipe.heading||'Magic flour recipe:','scoop-heading'),row);box.append(wrap);}
 if(p.visualGroups){const wrap=node('div',undefined,'visual-groups');for(const g of p.visualGroups){const sec=node('div',undefined,'visual-group');if(g.heading)sec.append(node('p',g.heading,'visual-group-heading'));sec.append(window.PuzzleControls.cardRow(g.items,{icon:x=>x.icon||'',label:x=>x.label||String(x),ariaLabel:(g.heading?g.heading+': ':'')+g.items.map(x=>x.label||String(x)).join(', '),cls:'visual-group-row'+(g.tone?' visual-group-row--'+g.tone:'')}));wrap.append(sec);}box.append(wrap);}
 if(p.lever){const L=p.lever,max=L.max||4,step=36,cx=180,by=54,wrap=node('div',undefined,'lever-visual'),s=svgEl('svg',{viewBox:'0 0 360 132',class:'lever-svg',role:'img','aria-label':`Level lever balanced on a center pivot with equal-spaced ticks 1 to ${max} units on each side. A ${L.left.kg} kg weight hangs ${L.left.at} units left of the pivot. A ${L.right.kg} kg counterweight can hang ${L.right.min} to ${max} units right of the pivot.`});svgEl('rect',{x:22,y:by-4,width:316,height:8,rx:4,fill:'#4e6f68'},s);svgEl('polygon',{points:`${cx},${by+4} ${cx-16},${by+32} ${cx+16},${by+32}`,fill:'#104e44'},s);svgEl('text',{x:cx,y:by+46,'text-anchor':'middle','font-size':11,'font-weight':800,fill:'#104e44'},s).textContent='Pivot';for(let d=-max;d<=max;d++){const x=cx+d*step;if(d!==0){svgEl('line',{x1:x,y1:by-6,x2:x,y2:by+6,stroke:'#234840','stroke-width':2},s);svgEl('text',{x,y:by-13,'text-anchor':'middle','font-size':11,'font-weight':700,fill:'#3b5e56'},s).textContent=String(Math.abs(d));}if(d===-L.left.at){svgEl('line',{x1:x,y1:by+4,x2:x,y2:by+28,stroke:'#157d60','stroke-width':3},s);svgEl('rect',{x:x-22,y:by+28,width:44,height:26,rx:6,fill:'#157d60',stroke:'#104e44','stroke-width':2},s);svgEl('text',{x,y:by+45,'text-anchor':'middle','font-size':12,'font-weight':800,fill:'#fff'},s).textContent=L.left.kg+' kg';}else if(d>=L.right.min&&d<=max){svgEl('line',{x1:x,y1:by+4,x2:x,y2:by+22,stroke:'#8aa59d','stroke-width':2,'stroke-dasharray':'3 3'},s);svgEl('circle',{cx:x,cy:by+32,r:10,fill:'#f2f7f5',stroke:'#7b9990','stroke-width':1.5},s);svgEl('text',{x,y:by+36,'text-anchor':'middle','font-size':11,'font-weight':800,fill:'#3b5e56'},s).textContent='?';}}wrap.append(s,node('p',`Left side: ${L.left.kg} kg at ${L.left.at} units · Right side: ${L.right.kg} kg placed at 1, 2, 3, or 4 units.`,'lever-caption'));box.append(wrap);}
 if(p.visualCards){const grid=node('div',undefined,'visual-fact-cards');grid.style.setProperty('--fact-cols',String(p.visualCards.length));grid.setAttribute('role','group');grid.setAttribute('aria-label',p.visualCardsAria||'Reference facts');for(const c of p.visualCards){const card=node('div',undefined,'visual-fact-card');if(c.icon)card.append(node('span',c.icon,'visual-fact-icon'));if(c.label)card.append(node('span',c.label,'visual-fact-label'));if(c.value)card.append(node('strong',c.value,'visual-fact-value'));if(c.detail)card.append(node('span',c.detail,'visual-fact-detail'));grid.append(card);}box.append(grid);}
 if(p.starGrid){const wrap=node('div',undefined,'star-grid-reference');if(p.starGrid.caption)wrap.append(node('p',p.starGrid.caption,'star-grid-caption'));wrap.append(starGridSvg(p.starGrid.size||3,p.starGrid.stars,p.starGrid.ariaLabel||'Original sky card'));box.append(wrap);}
}
function placeQuestion(p,box){
 const prompt=$('puzzlePrompt');
 if(p.symbolCipher||p.snowMerge||p.gloveTransforms||p.cloakMystery||(p.type==='reasoning'&&p.data?.directions)){prompt.hidden=true;return;}
 // The question follows reference material; the original prompt is hidden, never duplicated in speech.
 const references=[...box.children].filter(n=>n.matches('.clues,.puzzle-table-scroll,.illustrated-books,.mirror-prompt,.scoop-recipe,.visual-groups,.visual-fact-cards,.star-grid-reference,.inspection-divider,.puzzle-facts'));
 // A single-leg timetable is itself the answer control: put its question above the table without a separator.
 if(p.type==='timetable'&&!Array.isArray(p.legs)){const table=box.querySelector('.puzzle-table-scroll');if(table&&prompt.textContent.trim()){table.before(node('p',prompt.textContent,'puzzle-prompt'));prompt.hidden=true;return;}}
 if(p.type==='inspection'){prompt.hidden=true;return;}
 // Crossing objectives stay above a plain rule list, without a separator or duplicate prompt.
 if(p.type==='crossing'){prompt.hidden=!prompt.textContent.trim();return;}
 // Code instructions explain how to read the clues; keep them above all references.
 if(p.type==='code'){prompt.hidden=!prompt.textContent.trim();if(p.question){const q=node('p',p.question,'evidence-question puzzle-facts');if(references.length)references.at(-1).insertAdjacentElement('afterend',q);else box.insertBefore(q,box.firstChild);}return;}
 if(p.question||references.length){const q=node('p',p.question||prompt.textContent,'evidence-question puzzle-facts');if(!q.textContent)return;
  if(p.question){prompt.hidden=false;if(references.length)references.at(-1).insertAdjacentElement('afterend',q);else box.insertBefore(q,box.firstChild);}else{references.at(-1).insertAdjacentElement('afterend',q);prompt.hidden=true;}
 }
}
// Speaker statements share the same clue cards whether or not speakers are the answer choices.
function speakerClueList(cards){
 const clues=node('ul',undefined,'clues logic-clue-list');
 for(const card of cards){
  const item=node('li',undefined,'logic-clue-card');
  if(card.icon){const ic=node('span',card.icon+' ','inline-clue-icon');ic.setAttribute('aria-hidden','true');item.append(ic);}
  item.append(node('strong',(card.label||String(card.value))+':','logic-clue-speaker'),document.createTextNode(' '+card.quote));
  clues.append(item);
 }
 return clues;
}
function render(p,box){
 if(p.speakerClues)box.append(speakerClueList(p.speakerClues));
 if(p.factClues&&p.plainFacts){const clues=node('div',undefined,'reasoning-facts puzzle-facts');p.factClues.forEach(text=>clues.append(node('p',text)));box.append(clues);}
 else if(p.factClues){const clues=node('ul',undefined,'clues reasoning-facts');if(p.type==='crossing'){const rules=node('section',undefined,'crossing-rules');const heading=node('strong','Rules');heading.id='crossingRulesHeading';rules.setAttribute('aria-labelledby',heading.id);if(p.showRulesHeading!==false)rules.append(heading);else rules.removeAttribute('aria-labelledby');rules.append(clues);for(const text of p.factClues)clues.append(node('li',text));box.append(rules);}else{p.factClues.forEach((text,i)=>{const item=node('li',text);if(p.icingTray&&i===0){item.classList.add('icing-reference');item.textContent='Starting tray, left to right:';item.setAttribute('aria-label',text);const tray=node('div',undefined,'icing-tray');for(const color of p.icingTray){const piece=node('span',undefined,'icing-piece');piece.append(node('span',undefined,'icing-swatch icing-'+color.toLowerCase()),node('span',color));tray.append(piece);}item.append(tray);}if(p.factClueLabels?.[i])item.setAttribute('aria-label',p.factClueLabels[i]);clues.append(item);});box.append(clues);}}
 if(p.codeOrder){const order=node('p','Code: '+p.codeOrder.join('  '),'reasoning-code-order puzzle-facts');order.setAttribute('aria-label','Code order: '+p.codeOrderNames.join(', '));box.append(order);}
 if(p.clueTable){const wrap=node('div',undefined,'puzzle-table-scroll'),table=node('table',undefined,'reasoning-table puzzle-facts'),head=node('thead'),row=node('tr');table.append(node('caption',p.clueTable.caption));for(const title of p.clueTable.headers)row.append(node('th',title));head.append(row);table.append(head);const body=node('tbody');for(const values of p.clueTable.rows){const tr=node('tr');for(const value of values)tr.append(node('td',value));body.append(tr);}table.append(body);table.setAttribute('aria-label',p.clueTable.caption+'. '+p.clueTable.rows.map(values=>values.map((value,i)=>p.clueTable.headers[i]+': '+value).join(', ')).join('. '));wrap.append(table);box.append(wrap);}
 renderVisualFacts(p,box);

}
root.PuzzleFactsUI={render,placeQuestion,starGridSvg,speakerClueList};
})(window);
