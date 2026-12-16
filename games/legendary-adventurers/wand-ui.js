(function(root){'use strict';
const powers={
 Phoenix:['🔥','#c65d35','#fce6cc','Fiery and brave','M75 29 C49 15 70 13 68 2 Q88 10 83 20 Q93 14 89 4 C104 23 86 35 74 29'],
 Frost:['❄️','#397fa9','#e1f4fc','Cool and clever','M75 1 V31 M62 8 L88 24 M62 24 L88 8 M70 5 L75 10 L80 5 M70 27 L75 22 L80 27'],
 Thunder:['⚡','#99721c','#fff4cf','Fast and fearless','M75 0 L61 19 H74 L69 35 L90 12 H77 L84 0 Z'],
 Forest:['🌿','#44845d','#e4f1df','Kind and wild','M75 27 Q48 22 57 3 Q75 1 75 23 Q77 0 94 2 Q99 23 75 27'],
 Moonlight:['🌙','#7560a9','#eee6fc','Quiet and mysterious','M84 0 A16 16 0 1 0 91 24 A13 13 0 0 1 84 0'],
 Crystal:['💎','#a34d85','#fce6f2','Bright and creative','M75 0 L88 12 L82 27 L75 33 L68 27 L62 12 Z']
};
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e;};
function svg(tag,attrs,parent){const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v]of Object.entries(attrs))e.setAttribute(k,v);if(parent)parent.append(e);return e;}
// The choice and earned badge share the same six authored wand illustrations.
function drawWand(name,parent,transform='rotate(40 75 45)'){const p=powers[name],g=svg('g',{transform},parent);svg('path',{d:'M69 77 Q66 49 72 25 L79 25 Q83 50 78 77 Q74 84 69 77',fill:'#79553e',stroke:p[1],'stroke-width':1.5},g);svg('path',{d:p[4],fill:name==='Frost'?'none':p[2],stroke:p[1],'stroke-width':2,'stroke-linecap':'round','stroke-linejoin':'round'},g);svg('path',{d:'M69 43 L79 46 M69 50 L79 53 M69 57 L79 60',stroke:p[1],'stroke-width':3,'stroke-linecap':'round'},g);}
function art(name){const p=powers[name],s=svg('svg',{viewBox:'0 0 150 90',class:'wand-art','aria-hidden':'true'});if(!p)return s;drawWand(name,s);for(const [x,y]of [[23,20],[120,52],[43,70],[113,14]])svg('path',{d:'M'+x+' '+(y-4)+' l1 3 3 1 -3 1 -1 3 -1 -3 -3 -1 3 -1Z',fill:p[1],opacity:.8},s);return s;}
function keepsakeArt(name){const s=svg('svg',{viewBox:'0 0 240 175',class:'wand-keepsake-art','aria-hidden':'true',focusable:'false'});
 svg('circle',{cx:120,cy:85,r:65,fill:'#fff4cf'},s);
 svg('circle',{cx:120,cy:85,r:77,fill:'none',stroke:'#e4c67c','stroke-dasharray':'2 9'},s);
 svg('path',{d:'M120 3V17 M120 153V167 M38 85H52 M188 85H202 M62 27L73 38 M167 132L178 143 M62 143L73 132 M167 38L178 27',stroke:'#dfb660','stroke-width':2,'stroke-linecap':'round',opacity:.6},s);
 drawWand(name,s,'translate(120 85) scale(1.9) translate(-75 -45) rotate(40 75 45)');
 for(const [x,y,r] of [[34,47,12],[207,28,13],[202,131,11],[46,140,10]])svg('path',{d:`M${x} ${y-r} l${r*.25} ${r*.75} ${r*.75} ${r*.25} -${r*.75} ${r*.25} -${r*.25} ${r*.75} -${r*.25} -${r*.75} -${r*.75} -${r*.25} ${r*.75} -${r*.25}Z`,fill:'#d5a747'},s);
 return s;
}
// One keepsake is derived from the completed run's actual wand (never a collection or invented default).
function keepsake(name,ending=false){if(!Object.hasOwn(powers,name))return null;const panel=el('span',null,'wand-keepsake');panel.append(el('span',ending?'✦ Your Magic Awakens! ✦':'✦ Your Magic Awakens ✦','wand-keepsake-label'),keepsakeArt(name),el('strong',name+' Wand','wand-keepsake-name'),el('span',powers[name][3],'wand-keepsake-trait'),el('span','The magic is yours forever!','wand-keepsake-message'));return panel;}
function choose(box,p,local,saved,solved,check,refresh){const selected=solved?saved:local.wandSelection,grid=el('div',null,'wand-grid');for(const name of p.options){const v=powers[name],b=el('button',null,'wand-card');b.type='button';b.disabled=solved;b.style.setProperty('--wand-color',v[1]);b.style.setProperty('--wand-bg',v[2]);b.dataset.wand=name;b.setAttribute('aria-pressed',String(selected===name));b.append(art(name),el('strong',name+' Wand'),el('span',v[3]));b.onclick=()=>{local.wandSelection=name;refresh();};grid.append(b);}const submit=el('button',selected?'Choose '+selected+' Wand':'Choose your wand','primary');submit.type='button';submit.disabled=solved||!powers[selected];submit.onclick=()=>check(selected);box.append(grid,submit);}
function reward(box,s){const power=powers[s.ability],together=s.id==='thirteenth';if(!power&&!together)return;const note=el('span',null,'wand-reward');note.style.setProperty('--reward-bg',together?'#f3f7ef':power[2]);note.style.setProperty('--reward-accent',together?'#52754a':power[1]);note.append(el('strong',together?'🌈 Togetherlight awakened!':power[0]+' '+s.ability+' magic awakened!'),el('span',together?'The legendary thirteenth spell — the magic of working together.':'New spells: '+s.spells.join(' and ')+'.'));box.append(note);if(s.rewardTail)box.append(el('span',s.rewardTail,'wand-tail'));}
function ending(title,subtitle,story,c,name,stats){document.getElementById('wandEndingReward')?.remove();document.getElementById('wandEndingArt')?.remove();document.getElementById('wandEndingStats')?.remove();if(!c.personalizedWands)return;title.textContent='The Legendary Magician';subtitle.textContent=powers[name]?'Master of the '+name+' Wand':'Moonstone Academy';const panel=keepsake(name,true);if(panel){panel.id='wandEndingReward';panel.querySelector('svg').id='wandEndingArt';story.before(panel);}}
root.WandUI={choose,reward,ending,keepsake};
})(window);
