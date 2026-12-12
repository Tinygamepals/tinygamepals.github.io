(function(){
'use strict';
const E=window.AdventureEngine,G=window.AdventureGenerator,P=window.AdventureStore,C=window.AdventureCatalog,campaigns=C.visibleCampaigns,$=id=>document.getElementById(id),profiles=window.AdventureProfiles,profileID=profiles.effectiveKey();
const loaded=P.load(profileID,profiles.storage);let state=loaded.state,pending=null,memoryTimer=null,varietyTimer=null,mazeAnimation=null,token=0,cache=null,cloud=null;
$('storageNotice').textContent=loaded.notice;
function save(){try{if(!profiles.isCurrent())throw Error('Profile changed. Reload to continue.');cloud?.assertLocalContext();P.save(profileID,state,profiles.storage);}catch(e){$('storageNotice').textContent=e?.code==='reset'?cloudError(e):'Progress cannot be saved in this browser right now. You can still play until you leave the page.';}}
function node(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function button(text,action,cls='secondary'){return window.PuzzleControls.button(text,action,cls);}
function difficultyBadge(rating,extra=''){const b=node('span',rating,('difficulty-badge '+extra).trim());b.dataset.tier=rating.split(' ')[0].toLowerCase();return b;}
const campaign=()=>campaigns.find(c=>c.id===state.activeAdventure),record=()=>P.getAdventure(state,campaign()),index=()=>campaign().scenes.findIndex(s=>s.id===record().currentScene),current=()=>campaign().scenes[index()],key=()=>state.activeAdventure+':'+current()?.id;
const isSolved=()=>!!current()&&record().completedScenes.includes(current().id);
function local(){const id=current().id;return record().puzzles[id]||(record().puzzles[id]={});}
function puzzle(){const c=campaign(),a=record(),s=current(),id=a.seed+'|'+c.id+'|'+s.id+'|'+state.difficulty;if(cache?.id!==id){let p=G.puzzle(s,{seed:a.seed,sceneId:s.id,mode:state.difficulty,adventure:c});if(p.type==='reasoning')p=C.rooms.find(r=>r.id===p.roomID);cache={id,p};}return cache.p;}
function setLocal(name,value){local()[name]=value;save();}
function arrayValue(name,fallback){const v=local()[name];return Array.isArray(v)&&v.length===fallback.length&&v.every(Number.isInteger)?v:[...fallback];}
function cancelMemoryTurn(){token++;if(mazeAnimation){mazeAnimation.cancel();mazeAnimation=null;}if(memoryTimer!==null)clearTimeout(memoryTimer);if(varietyTimer!==null)clearTimeout(varietyTimer);memoryTimer=varietyTimer=null;}
function stopVoice(){window.AdventureSpeech.stop();window.AdventureListening?.stop();}
function setAttribution(parent,afterEl,id,text){let el=$(id);if(!text){if(el)el.remove();return;}if(!el){el=node('p',text,'story-attribution');el.id=id;afterEl.insertAdjacentElement('afterend',el);}else el.textContent=text;}
function focusControl(text){[...$('puzzleControls').querySelectorAll('button')].find(n=>n.textContent===text)?.focus({preventScroll:true});}
function say(text,success=false){$('feedback').textContent=text;$('feedback').className=success?'success':'';}
function ask(title,text,action){$('confirmDialog').returnValue='';pending=action;$('confirmTitle').textContent=title;$('confirmText').textContent=text;$('confirmDialog').showModal();}
$('confirmDialog').addEventListener('close',()=>{const action=pending;pending=null;if($('confirmDialog').returnValue==='confirm'&&action)Promise.resolve().then(action).catch(e=>{$('storageNotice').textContent=cloudError(e);});});
function hideScreens(){for(const id of ['completionScreen','mapScreen','chooseScreen','playScreen'])$(id).hidden=true;}
function showHome(push=true){cancelMemoryTurn();stopVoice();hideScreens();$('mapScreen').hidden=false;if(push&&location.hash!=='#home')history.pushState(null,'','#home');renderMap();window.scrollTo({top:0});}
function showMap(push=true){cancelMemoryTurn();stopVoice();hideScreens();$('chooseScreen').hidden=false;if(push&&location.hash!=='#map')history.pushState(null,'','#map');renderMap();$('worldsTitle').focus({preventScroll:true});window.scrollTo({top:0});}
function focusChapter(){(!$('completionScreen').hidden?$('completionTitle'):$('sceneTitle')).focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}
function openCampaign(id,push=true){if(!campaigns.some(c=>c.id===id))return showMap(false);cancelMemoryTurn();stopVoice();state.activeAdventure=id;P.getAdventure(state,campaign());save();if(push)history.pushState(null,'','#adventure-'+id);renderCurrent();focusChapter();}
function refreshStars(){$('totalStars').textContent=String(P.stars(state));$('maxStars').textContent=String(campaigns.reduce((n,c)=>n+c.scenes.length,0));}
function renderMap(){refreshStars();const selected=P.isComplete(state,state.activeAdventure)?campaigns.find(c=>!P.isComplete(state,c.id))||campaign():campaign(),a=state.adventures[selected.id],started=!!a&&(a.completedScenes.length>0||Object.keys(a.puzzles).length>0);
$('featuredLabel').textContent=started?'YOUR CURRENT ADVENTURE':'YOUR NEXT ADVENTURE';$('featuredTitle').textContent=selected.icon+' '+selected.title;$('featuredDescription').textContent=selected.subtitle;$('featuredMeta').replaceChildren(difficultyBadge(selected.rating),node('span',` · ${selected.scenes.length} challenges · ${P.stars(state,selected.id)} / ${selected.scenes.length} stars`));$('continueArea').replaceChildren(button(started?'Continue your journey':'Start',()=>openCampaign(selected.id),'primary'),button('Choose a different adventure',()=>showMap()));const done=campaigns.filter(c=>P.isComplete(state,c.id)).length;$('adventureSummary').textContent=`${done} of ${campaigns.length} completed · ${campaigns.length-done} remaining`;
const grid=$('campaignGrid');grid.replaceChildren();for(const c of campaigns){const earned=P.stars(state,c.id),done=P.isComplete(state,c.id),started=earned>0||!!state.adventures[c.id],card=button('',()=>openCampaign(c.id),'world-card');card.dataset.adventureId=String(c.id);card.style.setProperty('--accent',c.color);if(done)card.classList.add('is-complete');card.setAttribute('aria-label',`${c.title}, ${c.rating}, ${earned} of ${c.scenes.length} stars. ${done?'Completed':started?'In progress':'Not started'}`);const cover=node('span',undefined,'world-cover');cover.append(node('span',c.icon,'world-emoji'));if(done){const mark=node('span',undefined,'world-status');mark.setAttribute('role','img');mark.setAttribute('aria-label','Completed');const ns='http://www.w3.org/2000/svg',icon=document.createElementNS(ns,'svg');icon.setAttribute('viewBox','0 0 26 26');icon.setAttribute('aria-hidden','true');const circle=document.createElementNS(ns,'circle');circle.setAttribute('cx','13');circle.setAttribute('cy','13');circle.setAttribute('r','13');const tick=document.createElementNS(ns,'path');tick.setAttribute('d','M7 13l4 4 8-8');icon.append(circle,tick);mark.append(icon);cover.append(mark);}const copy=node('span',undefined,'world-content'),foot=node('span',undefined,'world-footer');copy.append(node('span',c.title,'world-title'),difficultyBadge(c.rating,'adventure-rating'),node('span',c.subtitle,'world-description'));foot.append(node('span',`${earned} / ${c.scenes.length} stars`),node('span',done?'Completed':started?'In progress':'Not started',done?'world-completion':'world-state'));copy.append(foot);card.append(cover,copy);grid.append(card);}}
function academyStats(){const a=state.adventures[state.activeAdventure],done=campaign().scenes.filter(s=>a?.completedScenes.includes(s.id));return{students:done.reduce((n,s)=>n+(s.students||0),0),spells:done.flatMap(s=>s.spells||[]),abilities:[...new Set(done.flatMap(s=>s.ability?[s.ability]:[]))]};}
function context(){const mine=token;return{scope:key(),local,save,render:renderPlay,check,feedback:say,solved:isSolved(),scene:current(),active:()=>mine===token&&!$('playScreen').hidden,schedule:(fn,delay)=>{varietyTimer=setTimeout(()=>{if(mine===token&&!$('playScreen').hidden)fn();},delay);}};}
function successText(p){if(p.type==='grouped-choice')return window.ReflectionActivities.success(p,local().activityState?.choices);return p.after||current().after;}
function renderCurrent(){cancelMemoryTurn();hideScreens();if(!current()){if(P.isComplete(state,state.activeAdventure))return showCompletion(campaign());record().currentScene=campaign().scenes.find(s=>!record().completedScenes.includes(s.id)).id;save();} $('playScreen').hidden=false;renderPlay();}
function renderPlay(){cancelMemoryTurn();if(!current())return renderCurrent();const c=campaign(),s=current(),p=puzzle(),solved=isSolved();refreshStars();$('campaignName').textContent=c.title;$('campaignStars').textContent=`★ ${P.stars(state,c.id)} / ${c.scenes.length}`;$('regularProgressBar').setAttribute('aria-valuemax',String(c.scenes.length));$('regularProgressBar').setAttribute('aria-valuenow',String(P.stars(state,c.id)));$('progressFill').style.width=`${100*P.stars(state,c.id)/c.scenes.length}%`;$('chapterLabel').replaceChildren(difficultyBadge(c.rating));$('readAloud').hidden=!('speechSynthesis'in window);$('milestones').textContent=`${P.stars(state,c.id)} / ${c.scenes.length} challenges complete`;if(c.milestoneSummary==='academy'){const a=academyStats();$('milestones').textContent=`${a.students}/30 students safe · ${a.spells.length}/12 spells · ${a.abilities.length}/6 abilities`;}
$('sceneTitle').textContent=s.title;$('storyText').textContent=p.story||s.story;setAttribution($('storyText').parentElement,$('storyText'),'storyAttribution','');$('puzzleHeading').textContent='YOUR CHALLENGE';$('rewardLabel').textContent='+1 ★';let instruction=s.instruction??p.instruction??p.prompt;$('puzzlePrompt').textContent=window.AdventureUI.copy(instruction);$('puzzlePrompt').hidden=!instruction;window.AdventureUI.layout($('regularLayout'),p);$('feedback').textContent='';$('feedback').className='';
const controls=$('puzzleControls');controls.replaceChildren();if(p.mechanic){window.BoardUI.initialize(p,local());window.BoardUI.render(p,controls,context());}else{if(p.listening&&window.AdventureListening)window.AdventureListening.render(p.listening,controls,context());const field=node('fieldset');field.style.cssText='border:0;padding:0;margin:0;min-width:0';field.disabled=solved&&p.type!=='inspection';controls.append(field);renderPuzzle(p,field);placeQuestion(p,field);window.AdventureUI.prepare(field);}renderHints(p);$('next').hidden=!solved;if(solved){say(successText(p),true);$('helpControls').hidden=true;$('next').textContent=index()===c.scenes.length-1?'See your ending':'Continue the story';}}
function goScene(i){cancelMemoryTurn();stopVoice();record().currentScene=campaign().scenes[i]?.id??null;save();renderCurrent();focusChapter();}
function check(value,incorrect){if(isSolved())return;const p=puzzle(),valid=p.mechanic?window.BoardUI.validate(p,value):E.validate(p,value);if(valid){if(current().wand)local().wand=String(value);if(cloud?.enabled){const next=structuredClone(state);P.complete(next,state.activeAdventure,current().id);try{cloud.recordCompletion(current().id,state.activeAdventure,next);}catch(e){say(cloudError(e));return;}}else{P.complete(state,state.activeAdventure,current().id);save();}stopVoice();renderPlay();$('feedback').focus({preventScroll:true});}else{save();const custom=p.wrongFeedback&&(typeof p.wrongFeedback==='string'?p.wrongFeedback:p.wrongFeedback[String(value)]);say(incorrect||custom||window.PuzzleFeedback.fallback);}}
function cloudError(e){return e?.code==='reset'?'Progress changed after a reset. Try the new challenge.':e?.code==='confirm'?'Progress changed. Review it and confirm again.':e?.code==='offline'||e?.code==='auth'?'Connect and sign in again before changing shared progress.':e?.code==='busy'?'Progress is updating. Please try again.':'Progress could not be updated. Your saved progress is kept.';}
function writeLocal(next){if(!profiles.isCurrent())throw Error('Profile changed.');const valid=P.normalize(next),key=P.KEY+profileID,previous=profiles.storage.getItem(key);try{P.save(profileID,valid,profiles.storage);if(profiles.storage.getItem(key)!==JSON.stringify(valid))throw Error('Progress could not be saved.');}catch(error){try{if(previous===null)profiles.storage.removeItem(key);else profiles.storage.setItem(key,previous);}catch(_){}throw error;}state=valid;}
function restartCampaign(){const id=state.activeAdventure;const open=stamp=>{if(!profiles.isCurrent()||state.activeAdventure!==id)return;ask('Reset this adventure?','This resets only this adventure’s stars and puzzles. Your other adventures stay safe.',async()=>{const next=structuredClone(state);P.resetAdventure(next,id);if(cloud?.enabled)await cloud.change(next,stamp,id);else writeLocal(next);cancelMemoryTurn();stopVoice();cache=null;renderCurrent();focusChapter();});};if(cloud?.enabled)cloud.prepareChange(id).then(open).catch(e=>{$('storageNotice').textContent=cloudError(e);});else open(null);}
$('newPlaythrough').addEventListener('click',restartCampaign);$('completionReplay').addEventListener('click',restartCampaign);
function replaceProgress(next,options={}){const finish=()=>{cancelMemoryTurn();stopVoice();cache=null;showHome();};if(cloud?.enabled)return cloud.change(P.normalize(next),options.stamp,options.adventure).then(finish);writeLocal(next);finish();}
function resetProgress(options){return replaceProgress(P.fresh(),options);}
$('resetAll').addEventListener('click',()=>{if(profiles.isAdmin())return;ask('Reset this profile?',`This clears ${profiles.current().name}’s adventure stars and puzzles. Other profiles and games are unaffected.`,()=>{try{resetProgress();}catch(e){$('storageNotice').textContent=e.message;}});});
function invalidateProfile(){cloud?.stop();cancelMemoryTurn();stopVoice();pending=null;if($('confirmDialog').open)$('confirmDialog').close();}
window.addEventListener('adventure-profile-change',invalidateProfile);
window.addEventListener('storage',event=>{if(event.key=== 'legendary-adventurers-profiles-v1')invalidateProfile();});
$('backMap').addEventListener('click',()=>showHome());$('backHome').addEventListener('click',()=>showHome());
function showCompletion(c){cancelMemoryTurn();stopVoice();hideScreens();$('completionScreen').hidden=false;refreshStars();$('completionTitle').textContent='Adventure complete!';$('completionAdventure').textContent=c.icon+' '+c.title;$('completionStars').textContent=`★ ${P.stars(state,c.id)} / ${c.scenes.length}`;$('completionStory').textContent=c.ending;setAttribution($('completionStory').parentElement,$('completionStory'),'completionAttribution',c.attribution||'');const next=nextAdventure();$('completionNext').hidden=!next;$('completionNextTitle').textContent=next?'Next: '+next.title:'All challenges are complete. Choose an adventure to play again.';$('completionRead').hidden=!('speechSynthesis'in window);$('completionTitle').focus({preventScroll:true});window.scrollTo({top:0});}
function nextAdventure(){const start=campaigns.indexOf(campaign());for(let n=1;n<campaigns.length;n++){const c=campaigns[(start+n)%campaigns.length];if(!P.isComplete(state,c.id))return c;}return null;}
$('completionNext').addEventListener('click',()=>{const c=nextAdventure();if(c)openCampaign(c.id);});$('completionChoose').addEventListener('click',()=>showMap());
function answerForm(p,box){if(p.type==='code'&&p.availableDigits){renderShellCode(p,box);return;}const form=node('form',undefined,'answer-form'),label=node('label',p.type==='expression'?'Your number sentence':p.type==='memory'||p.type==='sequence'?'Your answer, in order':'Your answer');label.htmlFor='answer';const input=window.PuzzleControls.input();input.id='answer';input.autocomplete='off';input.maxLength=240;input.setAttribute('aria-describedby','puzzlePrompt feedback');input.value=typeof local().text==='string'?local().text:'';
 if(p.type==='code'){input.inputMode='numeric';input.className='code';input.maxLength=p.answer.length;input.placeholder='·'.repeat(p.answer.length);}else if(p.type==='number'||(p.type==='choice'&&p.options.every(x=>/^\d+$/.test(String(x)))))input.inputMode='numeric';else input.inputMode='text';input.addEventListener('input',()=>setLocal('text',input.value));form.append(label,input);
 if(p.type==='expression'){const pad=node('div',undefined,'expression-pad');for(const x of [...new Set(p.operands.map(String)),'+','−','×','÷','(',')'])pad.append(button(x,()=>{input.value+=x;setLocal('text',input.value);input.focus();}));pad.append(button('Clear',()=>{input.value='';setLocal('text','');}));form.append(pad);}

 const submit=node('button','Check answer','primary');submit.type='submit';form.append(submit);form.addEventListener('submit',event=>{event.preventDefault();if(p.type==='memory'&&!local().hidden){say('Hide the objects first, then try to recall them. Looking again is always allowed.');return;}check(input.value);});box.append(form);}
function seededShuffle(items,tag){const out=[...items],rng=G.random(record().seed+'|'+current().id+'|'+tag);for(let i=out.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
function svgEl(tag,attrs,parent){const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v]of Object.entries(attrs||{}))n.setAttribute(k,String(v));if(parent)parent.append(n);return n;}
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
 if(p.illustratedBooks){const shelf=node('div',undefined,'illustrated-books');shelf.setAttribute('role','group');shelf.setAttribute('aria-label','Books on the shelf: '+p.illustratedBooks.map(b=>b.name+' book, '+b.heightCm+' cm, spine digit '+b.digit).join('; '));const maxH=Math.max(...p.illustratedBooks.map(b=>b.heightCm));for(const b of p.illustratedBooks){const col=node('div',undefined,'illustrated-book'),stage=node('div',undefined,'book-stage'),spine=node('div',undefined,'book-spine');spine.style.setProperty('--book-h',Math.round((b.heightCm/maxH)*120)+'px');spine.style.setProperty('--book-color',b.color);spine.append(node('strong',String(b.digit),'book-digit'),node('span',b.name,'book-name'));stage.append(spine);col.append(stage,node('span',b.heightCm+' cm','book-height'));shelf.append(col);}box.append(shelf);}
 if(p.mirrorRow){const wrap=node('div',undefined,'mirror-prompt');wrap.setAttribute('role','img');wrap.setAttribute('aria-label','Original arrows: '+p.mirrorRow.join(', ')+', with a vertical mirror on the right');const arrows=node('div',undefined,'arrow-row');for(const a of p.mirrorRow)arrows.append(node('span',a,'arrow-card'));const mirror=node('div',undefined,'mirror-line');mirror.append(node('span','Mirror','mirror-tag'));wrap.append(arrows,mirror);box.append(wrap);}
 if(p.scoopRecipe){const wrap=node('div',undefined,'scoop-recipe');const row=node('div',undefined,'scoop-cards');row.setAttribute('role','group');row.setAttribute('aria-label','Recipe scoops: '+p.scoopRecipe.recipe.map(r=>r.label).join(', '));for(const r of p.scoopRecipe.recipe){const card=node('div',undefined,'scoop-card');card.append(node('span',r.icon,'scoop-icon'),node('strong',r.label,'scoop-label'));row.append(card);}wrap.append(node('p',p.scoopRecipe.heading||'Magic flour recipe:','scoop-heading'),row);box.append(wrap);}
 if(p.visualGroups){const wrap=node('div',undefined,'visual-groups');for(const g of p.visualGroups){const sec=node('div',undefined,'visual-group');if(g.heading)sec.append(node('p',g.heading,'visual-group-heading'));sec.append(window.PuzzleControls.cardRow(g.items,{icon:x=>x.icon||'',label:x=>x.label||String(x),ariaLabel:(g.heading?g.heading+': ':'')+g.items.map(x=>x.label||String(x)).join(', '),cls:'visual-group-row'+(g.tone?' visual-group-row--'+g.tone:'')}));wrap.append(sec);}box.append(wrap);}
 if(p.lever){const L=p.lever,max=L.max||4,step=36,cx=180,by=54,wrap=node('div',undefined,'lever-visual'),s=svgEl('svg',{viewBox:'0 0 360 132',class:'lever-svg',role:'img','aria-label':`Level lever balanced on a center pivot with equal-spaced ticks 1 to ${max} units on each side. A ${L.left.kg} kg weight hangs ${L.left.at} units left of the pivot. A ${L.right.kg} kg counterweight can hang ${L.right.min} to ${max} units right of the pivot.`});svgEl('rect',{x:22,y:by-4,width:316,height:8,rx:4,fill:'#4e6f68'},s);svgEl('polygon',{points:`${cx},${by+4} ${cx-16},${by+32} ${cx+16},${by+32}`,fill:'#104e44'},s);svgEl('text',{x:cx,y:by+46,'text-anchor':'middle','font-size':11,'font-weight':800,fill:'#104e44'},s).textContent='Pivot';for(let d=-max;d<=max;d++){const x=cx+d*step;if(d!==0){svgEl('line',{x1:x,y1:by-6,x2:x,y2:by+6,stroke:'#234840','stroke-width':2},s);svgEl('text',{x,y:by-13,'text-anchor':'middle','font-size':11,'font-weight':700,fill:'#3b5e56'},s).textContent=String(Math.abs(d));}if(d===-L.left.at){svgEl('line',{x1:x,y1:by+4,x2:x,y2:by+28,stroke:'#157d60','stroke-width':3},s);svgEl('rect',{x:x-22,y:by+28,width:44,height:26,rx:6,fill:'#157d60',stroke:'#104e44','stroke-width':2},s);svgEl('text',{x,y:by+45,'text-anchor':'middle','font-size':12,'font-weight':800,fill:'#fff'},s).textContent=L.left.kg+' kg';}else if(d>=L.right.min&&d<=max){svgEl('line',{x1:x,y1:by+4,x2:x,y2:by+22,stroke:'#8aa59d','stroke-width':2,'stroke-dasharray':'3 3'},s);svgEl('circle',{cx:x,cy:by+32,r:10,fill:'#f2f7f5',stroke:'#7b9990','stroke-width':1.5},s);svgEl('text',{x,y:by+36,'text-anchor':'middle','font-size':11,'font-weight':800,fill:'#3b5e56'},s).textContent='?';}}wrap.append(s,node('p',`Left side: ${L.left.kg} kg at ${L.left.at} units · Right side: ${L.right.kg} kg placed at 1, 2, 3, or 4 units.`,'lever-caption'));box.append(wrap);}
 if(p.visualCards){const grid=node('div',undefined,'visual-fact-cards');grid.style.setProperty('--fact-cols',String(p.visualCards.length));grid.setAttribute('role','group');grid.setAttribute('aria-label',p.visualCardsAria||'Reference facts');for(const c of p.visualCards){const card=node('div',undefined,'visual-fact-card');if(c.icon)card.append(node('span',c.icon,'visual-fact-icon'));if(c.label)card.append(node('span',c.label,'visual-fact-label'));if(c.value)card.append(node('strong',c.value,'visual-fact-value'));if(c.detail)card.append(node('span',c.detail,'visual-fact-detail'));grid.append(card);}box.append(grid);}
 if(p.starGrid){const wrap=node('div',undefined,'star-grid-reference');if(p.starGrid.caption)wrap.append(node('p',p.starGrid.caption,'star-grid-caption'));wrap.append(starGridSvg(p.starGrid.size||3,p.starGrid.stars,p.starGrid.ariaLabel||'Original sky card'));box.append(wrap);}
}
function chestSvg(){const s=svgEl('svg',{viewBox:'0 0 160 100','aria-hidden':'true',class:'chest-illustration'});for(const [tag,attrs]of [['path',{d:'M16 42 Q16 12 80 12 Q144 12 144 42 V88 H16 Z',fill:'#b97c45',stroke:'#704726','stroke-width':5}],['path',{d:'M16 42 H144 M42 18 V88 M118 18 V88',fill:'none',stroke:'#e8bc55','stroke-width':8}],['rect',{x:68,y:38,width:24,height:24,rx:4,fill:'#f4cf65',stroke:'#704726','stroke-width':3}],['circle',{cx:80,cy:49,r:3.5,fill:'#704726'}]])svgEl(tag,attrs,s);return s;}
function hidingBoxSvg(card){const s=svgEl('svg',{viewBox:'0 0 120 84','aria-hidden':'true',class:'hiding-box-svg'});svgEl('rect',{x:0,y:0,width:120,height:84,rx:10,fill:'#f4f8f7'},s);const sym=svgEl('text',{x:60,y:26,'text-anchor':'middle','font-size':22,fill:'#d68a1c'},s);sym.textContent=card.symbol==='moon'?'🌙':'⭐';const fill=card.boxColor==='red'?'#d95f5f':'#4a88c7',stroke=card.boxColor==='red'?'#8a2d2d':'#234f7a';svgEl('rect',{x:30,y:38,width:60,height:36,rx:6,fill,stroke,'stroke-width':3},s);svgEl('line',{x1:30,y1:50,x2:90,y2:50,stroke,'stroke-width':2.5},s);svgEl('circle',{cx:60,cy:56,r:3.5,fill:'#fff4cc'},s);return s;}
function renderChoiceCards(p,box){
 const cards=p.shuffleChoices?seededShuffle(p.choiceCards,'choice-cards-v1'):p.choiceCards;
 if(p.type==='logic'&&cards.some(c=>c.quote)){
  const clues=node('ul',undefined,'clues logic-clue-list');
  for(const card of cards){
   const item=node('li',undefined,'logic-clue-card');
   if(card.icon){const ic=node('span',card.icon+' ','inline-clue-icon');ic.setAttribute('aria-hidden','true');item.append(ic);}
   item.append(node('strong',(card.label||String(card.value))+':','logic-clue-speaker'),document.createTextNode(' '+card.quote));
   clues.append(item);
  }
  const choices=window.PuzzleControls.choices(cards,{label:c=>c.label||String(c.value),select:c=>check(c.value),decorate:(b,c)=>{b.dataset.choiceValue=String(c.value);}});
  box.append(clues,choices);
  return;
 }
 if(p.compactChoices){
  const choices=window.PuzzleControls.choices(cards,{compact:true,icon:c=>c.icon||'',label:c=>c.label||String(c.value),select:c=>check(c.value),decorate:(b,c)=>{b.dataset.choiceValue=String(c.value);if(c.ariaLabel)b.setAttribute('aria-label',c.ariaLabel);}});
  box.append(choices);
  return;
 }
 const grid=node('div',undefined,'choices illustrated-choices'+(cards.length===3?' illustrated-choices--3':cards.length===4?' illustrated-choices--4':''));
 for(const card of cards){
  const b=button('',()=>check(card.value),'choice illustrated-choice'+(card.arrows?' arrow-choice':'')+(card.stars?' star-grid-choice':''));b.dataset.choiceValue=String(card.value);
  if(card.illustration==='hiding-box')b.append(hidingBoxSvg(card));
  else if(card.stars){b.append(starGridSvg(p.starGrid?.size||3,card.stars));if(card.ariaLabel)b.setAttribute('aria-label',card.ariaLabel);}
  else if(card.icon)b.append(node('span',card.icon,'choice-card-icon'));
  if(card.label)b.append(node('strong',card.label,'choice-card-title'));
  if(card.arrows){const row=node('div',undefined,'arrow-row');for(const a of card.arrows)row.append(node('span',a,'arrow-card'));b.append(row);b.setAttribute('aria-label',(card.label?card.label+': ':'')+card.arrows.join(', '));}
  if(card.quote)b.append(node('span',card.quote,'choice-card-quote'));
  if(card.details){const ul=node('ul',undefined,'choice-card-details');for(const d of card.details)ul.append(node('li',d));b.append(ul);}
  grid.append(b);
 }
 box.append(grid);
}
function renderToggleLogic(p,box){
 const valid=p.toggleOptions.map(o=>o.id||o),selected=Array.isArray(local().toggled)?local().toggled.filter((x,i,a)=>valid.includes(x)&&a.indexOf(x)===i):[];
 const group=node('div',undefined,'switch-toggle-group');group.setAttribute('role','group');group.setAttribute('aria-label',p.toggleGroupLabel||(p.bellCount?'Piano keys':'Switch settings'));if(p.bellCount)group.classList.add('bell-keys');
 for(const opt of p.toggleOptions){
  const id=opt.id||opt,label=opt.label||String(opt),on=selected.includes(id);
  const b=button('',()=>{const next=on?selected.filter(x=>x!==id):[...selected,id];setLocal('toggled',next);renderPlay();},'secondary switch-toggle'+(on?' is-selected':''));
  b.dataset.switchToggle=id;b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',`${label}: ${on?'on':'off'}`);
  if(p.bellCount){const swatch=node('span',undefined,'bell-key-swatch');swatch.style.backgroundColor=opt.color;b.append(swatch,node('strong',label,'switch-toggle-label'),node('span',opt.bells.join(', '),'bell-key-numbers'));b.setAttribute('aria-label',`${label}, bells ${opt.bells.join(', ')}`);}else b.append(node('strong',label,'switch-toggle-label'),node('span',on?'On':'Off','switch-toggle-state'));group.append(b);
 }
 const reset=button('Reset puzzle',()=>{setLocal('toggled',[]);renderPlay();});reset.disabled=!selected.length;
 box.append(group,reset,button('Check answer',()=>check(selected),'primary'));
}
function renderSubsetSum(p,box){
 const validIds=p.items.map(x=>x.id),selected=Array.isArray(local().subset)?local().subset.filter((x,i,a)=>validIds.includes(x)&&a.indexOf(x)===i):[],history=Array.isArray(local().subsetUndo)?local().subsetUndo:[];
 const commit=next=>{local().subsetUndo=[...history,[...selected]].slice(-50);local().subset=next;save();renderPlay();};
 const maxCols=Math.max(...p.items.map(x=>x.cols)),maxRows=Math.max(...p.items.map(x=>x.rows));
 const grid=node('div',undefined,'battery-grid');grid.setAttribute('role','group');grid.setAttribute('aria-label','Battery packs');
 grid.style.setProperty('--battery-max-cols',String(maxCols));grid.style.setProperty('--battery-max-rows',String(maxRows));
 for(const item of p.items){
  const on=selected.includes(item.id),b=button('',()=>commit(on?selected.filter(x=>x!==item.id):[...selected,item.id]),'secondary battery-pack'+(on?' is-selected':''));
  b.dataset.subsetItem=item.id;b.setAttribute('aria-pressed',String(on));
  b.setAttribute('aria-label',`${item.label}: ${item.rows} rows of ${item.cols} cells${on?', selected':''}`);
  const header=node('div',undefined,'battery-pack-head');header.append(node('strong',item.label));
  const stage=node('div',undefined,'battery-cells-stage');
  const cells=node('div',undefined,'battery-cells');cells.style.setProperty('--cols',String(item.cols));
  for(let k=0;k<item.rows*item.cols;k++)cells.append(node('span','','battery-cell'));
  stage.append(cells);b.append(header,stage);grid.append(b);
 }
 const undo=button('Undo',()=>{if(!history.length)return;local().subset=history.at(-1);local().subsetUndo=history.slice(0,-1);save();renderPlay();});undo.disabled=!history.length;
 const reset=button('Reset puzzle',()=>{local().subset=[];local().subsetUndo=[];save();renderPlay();});reset.disabled=!selected.length&&!history.length;
 box.append(grid,node('p',selected.length?'Selected: '+selected.map(id=>p.items.find(x=>x.id===id).label).join(', '):'Tap battery packs to select them.','card-answer'),undo,reset,button('Check answer',()=>check(selected),'primary'));
}
const TRAIL_STYLES={
 paper:{color:'#1b8a5a',off:0,label:'Paper'},
 paw:{color:'#e07a22',off:-9,label:'Paw'},
 shoe:{color:'#3568c4',off:9,label:'Shoe'}
};
function renderGridSelect(p,box){
 if(p.codeInput){
  if(p.moves&&p.moves.length){
   const row=node('div',undefined,'move-cards');row.setAttribute('role','list');row.setAttribute('aria-label','Moves: '+p.moves.map(m=>`${m.count} ${m.dir}`).join(', '));
   for(const m of p.moves){const card=node('div',undefined,'move-card');card.setAttribute('role','listitem');card.append(node('span',m.arrow,'move-arrow'),node('strong',String(m.count),'move-count'));row.append(card);}
   box.append(row);
  }
  const w=p.width,h=p.height,cellSize=56,mL=24,mT=24,W=mL+w*cellSize,H=mT+h*cellSize;
  const wrap=node('div',undefined,'grid-select-wrap grid-code-wrap');
  const svg=svgEl('svg',{viewBox:`0 0 ${W} ${H}`,role:'img',class:'grid-select-svg grid-code-svg','aria-label':p.gridAria||`${w} by ${h} numbered map`},wrap);
  for(let x=0;x<w;x++){const t=svgEl('text',{x:mL+x*cellSize+cellSize/2,y:16,'text-anchor':'middle','font-size':13,'font-weight':800,fill:'#355962'},svg);t.textContent=String(x+1);}
  for(let y=0;y<h;y++){const t=svgEl('text',{x:11,y:mT+y*cellSize+cellSize/2+5,'text-anchor':'middle','font-size':13,'font-weight':800,fill:'#355962'},svg);t.textContent=String(y+1);}
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const isStart=p.showStart!==false&&p.start&&p.start[0]===x&&p.start[1]===y,isFinish=p.finish&&p.finish[0]===x&&p.finish[1]===y;
   svgEl('rect',{x:mL+x*cellSize+2,y:mT+y*cellSize+2,width:cellSize-4,height:cellSize-4,rx:6,fill:isFinish?'#fff2cc':isStart?'#e8f3f8':'#fafcfb',stroke:'#c3d4d1','stroke-width':1.5},svg);
   if(isStart){const t=svgEl('text',{x:mL+x*cellSize+cellSize/2,y:mT+y*cellSize+15,'text-anchor':'middle','font-size':9.5,'font-weight':800,fill:'#1c4a58'},svg);t.textContent=p.startLabel||'START';}
   if(isFinish){const t=svgEl('text',{x:mL+x*cellSize+cellSize/2,y:mT+y*cellSize+cellSize/2+9,'text-anchor':'middle','font-size':24},svg);t.textContent=p.finishIcon||'✏️';}
  }
  if(p.trails){
   const order=['shoe','paw','paper'];
   const sorted=[...p.trails].sort((a,b)=>order.indexOf(a.kind)-order.indexOf(b.kind));
   for(const tr of sorted){
    const st=TRAIL_STYLES[tr.kind]||TRAIL_STYLES.paper,off=st.off;
    const pts=tr.points.map(([x,y])=>`${(mL+x*cellSize+cellSize/2+off).toFixed(1)},${(mT+y*cellSize+cellSize/2+off).toFixed(1)}`).join(' ');
    svgEl('polyline',{points:pts,fill:'none',stroke:'#fafcfb','stroke-width':9.5,'stroke-linecap':'round','stroke-linejoin':'round','pointer-events':'none'},svg);
    svgEl('polyline',{points:pts,fill:'none',stroke:st.color,'stroke-width':5.5,'stroke-linecap':'round','stroke-linejoin':'round','pointer-events':'none','data-trail':tr.kind},svg);
   }
   const legend=node('div',undefined,'trail-legend');
   for(const k of ['paper','paw','shoe']){
    const item=node('span',undefined,'trail-legend-item');
    const sw=node('span','','trail-swatch');sw.style.background=TRAIL_STYLES[k].color;
    item.append(sw,node('span',TRAIL_STYLES[k].label));legend.append(item);
   }
   wrap.append(legend);
  }
  box.append(wrap);
  const form=node('form',undefined,'answer-form'),inp=window.PuzzleControls.input({id:'gridCode',mode:'numeric',value:local().gridCode||'',maxLength:4});
  inp.placeholder=p.placeholder||'Enter code';inp.setAttribute('aria-label',p.placeholder||'Enter code');
  inp.addEventListener('input',()=>{local().gridCode=inp.value;save();});
  form.append(inp,button('Check answer',()=>{},'primary'));
  form.querySelector('button').type='submit';
  form.addEventListener('submit',e=>{e.preventDefault();check(inp.value);});
  box.append(form);
  return;
 }
 const picked=Array.isArray(local().gridPick)&&local().gridPick.length===2?local().gridPick:null,history=Array.isArray(local().gridUndo)?local().gridUndo:[];
 const commit=pt=>{local().gridUndo=[...history,picked].slice(-50);local().gridPick=pt;save();renderPlay();};
 if(p.compass){const comp=node('p','↑ North (up) · ↓ South (down) · ← West (left) · → East (right)','compass-bar');box.append(comp);}
 if(p.steps&&p.steps.length){const ul=node('ul',undefined,'clues reasoning-facts');for(const st of p.steps)ul.append(node('li',st));box.append(ul);}
 const w=p.width,h=p.height,cellSize=56,W=w*cellSize,H=h*cellSize;
 const wrap=node('div',undefined,'grid-select-wrap');
 const svg=svgEl('svg',{viewBox:`0 0 ${W} ${H}`,role:'group',class:'grid-select-svg','aria-label':p.gridAria||`${w} by ${h} floor map`},wrap);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const isSel=picked&&picked[0]===x&&picked[1]===y,isStart=p.start&&p.start[0]===x&&p.start[1]===y,isFinish=p.finish&&p.finish[0]===x&&p.finish[1]===y;
  const g=svgEl('g',{'data-grid-cell':`${x},${y}`,role:'button',tabindex:isSolved()?-1:0,'aria-pressed':String(!!isSel),'aria-label':`Column ${x+1}, row ${y+1}${isStart?', start':''}${isFinish?', finish':''}${isSel?', selected':''}`},svg);
  svgEl('rect',{x:x*cellSize+2,y:y*cellSize+2,width:cellSize-4,height:cellSize-4,rx:6,fill:isSel?'#d5ebdf':isFinish?'#fff2cc':isStart?'#e8f3f8':'#fafcfb',stroke:isSel?'#156b5d':'#c3d4d1','stroke-width':isSel?3:1.5},g);
  if(isStart){const t=svgEl('text',{x:x*cellSize+cellSize/2,y:y*cellSize+16,'text-anchor':'middle','font-size':10,'font-weight':800,fill:'#24505e'},g);t.textContent=p.startLabel||'START';}
  if(isFinish){const t=svgEl('text',{x:x*cellSize+cellSize/2,y:y*cellSize+cellSize/2+8,'text-anchor':'middle','font-size':22},g);t.textContent=p.finishIcon||'✏️';}
  g.addEventListener('click',()=>{if(!isSolved())commit([x,y]);});
  g.addEventListener('keydown',e=>{if(!isSolved()&&['Enter',' '].includes(e.key)){e.preventDefault();commit([x,y]);}});
 }
 box.append(wrap);
 const undo=button('Undo',()=>{if(!history.length)return;local().gridPick=history.at(-1);local().gridUndo=history.slice(0,-1);save();renderPlay();});undo.disabled=!history.length;
 const reset=button('Reset puzzle',()=>{local().gridPick=null;local().gridUndo=[];save();renderPlay();});reset.disabled=!picked&&!history.length;
 box.append(node('p',picked?`Selected square: column ${picked[0]+1}, row ${picked[1]+1}`:'Tap a square on the map to choose it.','card-answer'),undo,reset,button('Check answer',()=>check(picked||[-1,-1]),'primary'));
}
function renderNetworkPipes(p,box){
 const w=p.width||4,h=p.height||4,blocked=new Set(p.blocked||[]),rotations=arrayValue('rotations',p.initial).map(n=>(n%4+4)%4),history=Array.isArray(local().pipeUndo)?local().pipeUndo:[];
 const trace=isSolved()?E.circuitNetworks(p,rotations):null;
 const frame=node('div',undefined,'pipe-network-frame');
 const leftCol=node('div',undefined,'pipe-endpoints');leftCol.style.gridTemplateRows=`repeat(${h},1fr)`;
 const rightCol=node('div',undefined,'pipe-endpoints');rightCol.style.gridTemplateRows=`repeat(${h},1fr)`;
 const splitLabel=txt=>{const parts=String(txt||'').trim().split(/\s+/);return{icon:parts[0]||'',name:parts.slice(1).join(' ')||txt};};
 for(let row=0;row<h;row++){
  const en=p.networks.find(n=>Math.floor(n.entry.cell/w)===row);
  if(en){const info=splitLabel(en.entryLabel),ep=node('span',info.icon,'pipe-endpoint-icon');ep.setAttribute('role','img');ep.setAttribute('aria-label',`${info.name} inlet, row ${row+1}`);ep.dataset.pipeEndpoint=`entry-${en.id}`;ep.dataset.row=String(row+1);leftCol.append(ep);}
  else leftCol.append(node('span','','pipe-endpoint-spacer'));
  const exMatch=p.networks.flatMap(n=>(n.exits||[n.exit]).map((e,k)=>({n,e,k}))).find(m=>Math.floor(m.e.cell/w)===row),ex=exMatch&&exMatch.n;
  if(ex){const info=splitLabel(exMatch.e.label||ex.exitLabel),ep=node('span',info.icon,'pipe-endpoint-icon');ep.setAttribute('role','img');ep.setAttribute('aria-label',`${info.name} outlet, row ${row+1}`);ep.dataset.pipeEndpoint=`exit-${ex.id}`+(ex.exits?`-${exMatch.k+1}`:'');ep.dataset.row=String(row+1);rightCol.append(ep);}
  else rightCol.append(node('span','','pipe-endpoint-spacer'));
 }
 const grid=node('div',undefined,'circuit-board pipe-grid');grid.style.gridTemplateColumns=`repeat(${w},minmax(0,1fr))`;
 const directions=['up','right','down','left'];
 rotations.forEach((r,i)=>{
  if(blocked.has(i)){const blk=node('div','🧱','tile tile-blocked');blk.setAttribute('aria-label',`Row ${Math.floor(i/w)+1}, column ${i%w+1}: blocked`);grid.append(blk);return;}
  const ports=p.ports[i].map(n=>(n+r)%4),netId=trace?trace.cells[i]:'';
  const stroke=netId==='water'?'#2c86c9':netId==='syrup'?'#c97b22':netId==='mixed'?'#9b4da8':netId?'#157d60':'#3d5a63';
  const b=button('',()=>{if(p.ports[i].length===4)return;local().pipeUndo=[...history,[...rotations]].slice(-100);rotations[i]=(r+1)%4;local().rotations=rotations;save();renderPlay();$('puzzleControls').querySelector(`button[data-pipe-tile="${i}"]`)?.focus({preventScroll:true});},'tile'+(netId?' pipe-'+netId:''));
  b.dataset.pipeTile=String(i);b.setAttribute('aria-label',`Row ${Math.floor(i/w)+1}, column ${i%w+1}: ${ports.map(n=>directions[n]).join(' and ')}. Rotate clockwise.`);
  const svg=svgEl('svg',{viewBox:'0 0 80 80','aria-hidden':'true'});
  for(const d of ports)svgEl('path',{d:`M40 40 L${[40,80,40,0][d]} ${[0,40,80,40][d]}`,stroke,'stroke-width':11,'stroke-linecap':'round'},svg);
  svgEl('circle',{cx:40,cy:40,r:6,fill:stroke},svg);
  b.append(svg);grid.append(b);
 });
 frame.append(leftCol,grid,rightCol);
 const legend=node('p',undefined,'pipe-legend');
 for(const net of p.networks)legend.append(node('span',net.legend||(net.exits?`${net.entryLabel} → ${net.exits.map(e=>e.label||net.exitLabel).join(' & ')}`:`${net.entryLabel} → ${net.exitLabel}`),'pipe-legend-item'));
 box.append(frame,legend);
 const undo=button('Undo',()=>{if(!history.length)return;local().rotations=history.at(-1);local().pipeUndo=history.slice(0,-1);save();renderPlay();});undo.disabled=!history.length;
 const reset=button('Reset puzzle',()=>{local().rotations=[...p.initial];local().pipeUndo=[];save();renderPlay();});reset.disabled=!history.length;
 box.append(undo,reset,button(p.checkLabel||'Check the pipes',()=>{const res=E.circuitNetworks(p,rotations);if(res.valid){check(rotations);return;}const msg=p.networkMessages||{};say(res.mixed?(msg.mixed||'The water and maple syrup pipes mixed together! Keep the two paths separate.'):!res.sealed?(msg.leak||'Some pipe openings are leaking. Make sure every opening connects cleanly.'):!res.allCovered?(msg.uncovered||'Connect every pipe tile into the water or maple syrup network with no unused loops.'):(p.networkHint||'Check that Water reaches Rain and Syrup reaches Pancakes with no leaks.'));},'primary'));
}
function renderOrderedMaze(p,box){
 const moves=Array.isArray(local().orderedMoves)?local().orderedMoves.filter(d=>['up','down','left','right'].includes(d)):[];
 const trail=[[...p.start]];let pos=[...p.start];
 for(const d of moves){const next=E.mazeMove(pos,d,p);if(next[0]!==pos[0]||next[1]!==pos[1]){pos=next;trail.push([...pos]);}}
 const arrows={up:'↑',right:'→',down:'↓',left:'←'};
 const grid=node('div',undefined,'maze ordered-maze'+(p.currents?' canal-maze':''));grid.style.gridTemplateColumns=`repeat(${p.width},minmax(0,1fr))`;
 const curDesc=p.currents?' Currents: '+Object.entries(p.currents).map(([xy,dir])=>{const [cx,cy]=xy.split(',').map(Number);return `column ${cx+1} row ${cy+1} ${dir}`;}).join('; ')+'.':'';
 grid.setAttribute('role','img');grid.setAttribute('aria-label',`${p.boardAria||'Floor map'}. You are at column ${pos[0]+1}, row ${pos[1]+1}.${p.currents&&p.end?` Goal is column ${p.end[0]+1}, row ${p.end[1]+1}.`:''} ${moves.length} steps taken.${curDesc}`);
 for(let y=0;y<p.height;y++)for(let x=0;x<p.width;x++){
  const wall=p.walls.some(w=>w[0]===x&&w[1]===y),here=pos[0]===x&&pos[1]===y,visited=trail.some(t=>t[0]===x&&t[1]===y),isStart=p.start[0]===x&&p.start[1]===y,cur=p.currents?.[x+','+y],isGoal=!p.orderedPath&&p.end&&p.end[0]===x&&p.end[1]===y;
  const cls='maze-cell'+(wall?' wall':'')+(cur?' is-current':'')+(here?' is-here':'')+(isGoal?' is-goal':'')+(!wall&&visited?' is-trail':'');
  const cell=node('span',undefined,cls);
  if(wall)cell.textContent='×';
  else if(here&&cur){cell.append(node('span',p.actor||'🪥','maze-actor'),node('span',arrows[cur],'maze-current-badge'));cell.dataset.current=cur;}
  else if(here)cell.textContent=p.actor||'🕵️';
  else if(isGoal)cell.textContent=p.goalIcon||'🐉';
  else if(cur){const ar=node('span',arrows[cur],'maze-current-arrow');ar.setAttribute('aria-hidden','true');cell.append(ar);cell.dataset.current=cur;}
  else cell.textContent=isStart?'🚩':visited?'•':'·';
  grid.append(cell);
 }
 box.append(grid);
 const controls=node('div',undefined,'directions');
 for(const [d,label,col,row]of [['up','Up',2,1],['left','Left',1,2],['down','Down',2,2],['right','Right',3,2]]){
  const b=button(label,()=>{const forced=p.currents?.[pos[0]+','+pos[1]];if(forced&&forced!==d){say('The canal current only flows '+forced+' from this tile. Follow the arrow or tap Undo.');return;}const next=E.mazeMove(pos,d,p);if(next[0]===pos[0]&&next[1]===pos[1]){say(p.blockedMessage||'The hallway wall blocks that move.');return;}setLocal('orderedMoves',[...moves,d]);renderPlay();focusControl(label);});
  b.style.gridColumn=String(col);b.style.gridRow=String(row);controls.append(b);
 }
 const undo=button('Undo',()=>{setLocal('orderedMoves',moves.slice(0,-1));renderPlay();});undo.disabled=!moves.length;
 const reset=button('Reset puzzle',()=>{setLocal('orderedMoves',[]);renderPlay();});reset.disabled=!moves.length;
 box.append(controls,node('p',`Steps taken: ${moves.length}`,'card-answer'),undo,reset,button('Check our destination',()=>check({position:pos,moves}),'primary'));
}
function renderPerformance(p,box){
 const card=node('div',undefined,'performance-card');
 const shownPrompt=$('puzzlePrompt')?.textContent?.trim()||'';
 if(p.instruction&&window.AdventureUI.copy(p.instruction).trim()!==shownPrompt)card.append(node('p',p.instruction,'performance-instruction'));
 const target=node('div',undefined,'performance-target'+(p.secret?' performance-secret':''));
 if(p.secret)target.setAttribute('aria-label','Secret target: '+p.target.label+(p.target.detail?'. '+p.target.detail:''));
 if(p.target.icon)target.append(node('span',p.target.icon,'performance-icon'));
 target.append(node('strong',p.target.label,'performance-label'));
 if(p.target.detail)target.append(node('p',p.target.detail,'performance-detail'));
 card.append(target);
 if(p.optionalNote)card.append(node('p',p.optionalNote,'performance-note'));
 box.append(card,button(p.completionLabel||'My friend guessed it!',()=>check({completed:true}),'primary ui-check'));
}
function renderEqualSector(p,box){
 const validCuts=arr=>Array.isArray(arr)?[...new Set(arr.map(Number).filter(n=>Number.isInteger(n)&&n>=0&&n<p.directions&&(!p.availableDirections||p.availableDirections.includes(n+1))))]:[];
 const selected=validCuts(local().sectorCuts),history=Array.isArray(local().sectorHistory)?local().sectorHistory.map(validCuts):[];
 const commit=next=>{local().sectorHistory=[...history,[...selected]].slice(-50);local().sectorCuts=next;save();renderPlay();};
 const svg=svgEl('svg',{viewBox:'0 0 260 260',role:'img',class:'sector-cake','aria-label':`Round chocolate cake with ${selected.length} of ${p.cuts} straight cuts selected`});
 svgEl('circle',{cx:130,cy:130,r:108,fill:'#f7e6c9',stroke:'#c79a56','stroke-width':4},svg);
 svgEl('circle',{cx:130,cy:130,r:96,fill:'#6c4129',stroke:'#4a2b19','stroke-width':4},svg);
 svgEl('circle',{cx:130,cy:130,r:86,fill:'none',stroke:'#8e5b3c','stroke-width':2,'stroke-dasharray':'6 6'},svg);
 for(let i=0;i<p.directions;i++){
  const rad=(i*Math.PI)/p.directions-Math.PI/2,x1=130+96*Math.cos(rad),y1=130+96*Math.sin(rad),x2=130-96*Math.cos(rad),y2=130-96*Math.sin(rad),on=selected.includes(i);
  svgEl('line',{x1,y1,x2,y2,stroke:on?'#fff4c2':'rgba(255,244,194,0.22)','stroke-width':on?5:1.5,'stroke-linecap':'round','stroke-dasharray':on?'none':'4 6'},svg);
  const lx=130+114*Math.cos(rad),ly=130+114*Math.sin(rad),t=svgEl('text',{x:lx,y:ly+4,'text-anchor':'middle','font-size':12,'font-weight':800,fill:on?'#175c4f':'#6a5d52'},svg);t.textContent=String(i+1);
 }
 svgEl('circle',{cx:130,cy:130,r:6,fill:'#f8d98c',stroke:'#4a2b19','stroke-width':2},svg);
 const status=node('p',`Cuts selected: ${selected.length} / ${p.cuts}`,'sector-status');status.setAttribute('role','status');
 const controls=node('div',undefined,'sector-controls');
 for(let i=0;i<p.directions;i++){
  if(p.availableDirections&&!p.availableDirections.includes(i+1))continue;
  const on=selected.includes(i),deg=Math.round(i*180/p.directions),b=button('',()=>commit(on?selected.filter(x=>x!==i):[...selected,i]),'secondary sector-cut-btn');
  b.dataset.sectorCut=String(i);b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',`Cut ${i+1} (${deg} degrees)${on?', selected':''}`);
  const mini=svgEl('svg',{viewBox:'0 0 32 32','aria-hidden':'true',class:'sector-cut-icon'});
  svgEl('circle',{cx:16,cy:16,r:13,fill:'#f7e6c9',stroke:'#7a5539','stroke-width':2},mini);
  const rad=(i*Math.PI)/p.directions-Math.PI/2;
  svgEl('line',{x1:16+11*Math.cos(rad),y1:16+11*Math.sin(rad),x2:16-11*Math.cos(rad),y2:16-11*Math.sin(rad),stroke:'#175c4f','stroke-width':3,'stroke-linecap':'round'},mini);
  b.append(mini,node('span','Cut '+(i+1)));controls.append(b);
 }
 const undo=button('Undo',()=>{if(!history.length)return;local().sectorCuts=history.at(-1);local().sectorHistory=history.slice(0,-1);save();renderPlay();});undo.disabled=!history.length;
 const reset=button('Reset puzzle',()=>{local().sectorCuts=[];local().sectorHistory=[];save();renderPlay();});reset.disabled=!selected.length&&!history.length;
 box.append(svg,status,controls,undo,reset,button('Check answer',()=>check(selected),'primary'));
}
function placeQuestion(p,box){
 const prompt=$('puzzlePrompt');
 // The question follows reference material; the original prompt is hidden, never duplicated in speech.
 const references=[...box.children].filter(n=>n.matches('.clues,.puzzle-table-scroll,.illustrated-books,.mirror-prompt,.scoop-recipe,.visual-groups,.visual-fact-cards,.star-grid-reference,.inspection-divider,.puzzle-facts'));
 if(p.type==='inspection'){prompt.hidden=true;return;}
 if(p.question||references.length){const q=node('p',p.question||prompt.textContent,'evidence-question puzzle-facts');if(!q.textContent)return;
  if(p.question){prompt.hidden=false;if(references.length)references.at(-1).insertAdjacentElement('afterend',q);else box.insertBefore(q,box.firstChild);}else{references.at(-1).insertAdjacentElement('afterend',q);prompt.hidden=true;}
 }
}
function renderCountRoute(p,box){
 const start=p.start[1]*p.width+p.start[0],end=p.end[1]*p.width+p.end[0],stored=local().routePath;
 const legal=path=>Array.isArray(path)&&path[0]===start&&new Set(path).size===path.length&&path.every((n,i)=>Number.isInteger(n)&&n>=0&&n<p.width*p.height&&(!i||Math.abs(n%p.width-path[i-1]%p.width)+Math.abs(Math.floor(n/p.width)-Math.floor(path[i-1]/p.width))===1))&&!path.slice(0,-1).includes(end);
 const path=legal(stored)?stored:[start],pos=path.at(-1),board=node('div',undefined,'count-route-board');board.style.setProperty('--route-cols',String(p.width));board.setAttribute('role','group');board.setAttribute('aria-label','Visited-room clues. Rows from top to bottom: '+p.rowCounts.join(', ')+'. Columns from left to right: '+p.columnCounts.join(', ')+'. Diamond: row '+(p.start[1]+1)+', column '+(p.start[0]+1)+'. Door: row '+(p.end[1]+1)+', column '+(p.end[0]+1)+'.');
 board.append(node('span','', 'route-corner'));for(const n of p.columnCounts)board.append(node('strong',String(n),'route-count'));
 for(let y=0;y<p.height;y++){board.append(node('strong',String(p.rowCounts[y]),'route-count'));for(let x=0;x<p.width;x++){const i=y*p.width+x,cell=node('span',i===pos?'🐾':i===start?'💎':i===end?'🚪':'','route-room'+(path.includes(i)?' is-visited':''));cell.setAttribute('aria-label',`Room row ${y+1}, column ${x+1}${path.includes(i)?', visited':''}${i===pos?', current position':''}`);if(path.includes(i)){const j=path.indexOf(i);for(const next of [path[j-1],path[j+1]].filter(n=>n!==undefined)){const dx=next%p.width-x,dy=Math.floor(next/p.width)-y;cell.classList.add(dx===1?'to-right':dx===-1?'to-left':dy===1?'to-down':'to-up');}}board.append(cell);}}
 const controls=node('div',undefined,'directions');for(const [d,label,dx,dy,col,row]of [['up','Up',0,-1,2,1],['left','Left',-1,0,1,2],['down','Down',0,1,2,2],['right','Right',1,0,3,2]]){const b=button(label,()=>{if(pos===end)return;const x=pos%p.width+dx,y=Math.floor(pos/p.width)+dy,n=y*p.width+x;if(x<0||y<0||x>=p.width||y>=p.height||path.includes(n)){say('Choose an unvisited neighboring room.');return;}setLocal('routePath',[...path,n]);renderPlay();});b.style.gridColumn=String(col);b.style.gridRow=String(row);controls.append(b);}
 const undo=button('Undo',()=>{setLocal('routePath',path.slice(0,-1));renderPlay();});undo.disabled=path.length===1;
 box.append(board,controls,undo,button('Reset puzzle',()=>{setLocal('routePath',[start]);renderPlay();}),button('Check answer',()=>check(path),'primary'));
}
function renderPuzzle(p,box){
 if(window.GearUI&&window.GearUI.render(p,box,context()))return;
 if(window.ImageUI.render(p,box,context()))return;
 if(window.JugUI.render(p,box,context()))return;
 if(window.MechanicalUI.render(p,box,context()))return;
 if(window.InspectionUI.render(p,box,context()))return;
 if(p.codeVersion&&local().codeVersion!==p.codeVersion){local().codeVersion=p.codeVersion;if(!isSolved())local().text='';}
 if(p.sequenceVersion&&local().sequenceVersion!==p.sequenceVersion){local().sequenceVersion=p.sequenceVersion;if(!isSolved()){local().cardTokens=[];local().text='';}save();}
 if(p.mathVersion&&local().mathVersion!==p.mathVersion){local().mathVersion=p.mathVersion;if(!isSolved())local().text='';}
 if(p.factClues){const clues=node('ul',undefined,'clues reasoning-facts');p.factClues.forEach((text,i)=>{const item=node('li',text);if(p.icingTray&&i===0){item.classList.add('icing-reference');item.textContent='Starting tray, left to right:';item.setAttribute('aria-label',text);const tray=node('div',undefined,'icing-tray');for(const color of p.icingTray){const piece=node('span',undefined,'icing-piece');piece.append(node('span',undefined,'icing-swatch icing-'+color.toLowerCase()),node('span',color));tray.append(piece);}item.append(tray);}if(p.factClueLabels?.[i])item.setAttribute('aria-label',p.factClueLabels[i]);clues.append(item);});box.append(clues);}
 if(p.codeOrder){const order=node('p','Code: '+p.codeOrder.join('  '),'reasoning-code-order puzzle-facts');order.setAttribute('aria-label','Code order: '+p.codeOrderNames.join(', '));box.append(order);}
 if(p.clueTable){const wrap=node('div',undefined,'puzzle-table-scroll'),table=node('table',undefined,'reasoning-table puzzle-facts'),head=node('thead'),row=node('tr');table.append(node('caption',p.clueTable.caption));for(const title of p.clueTable.headers)row.append(node('th',title));head.append(row);table.append(head);const body=node('tbody');for(const values of p.clueTable.rows){const tr=node('tr');for(const value of values)tr.append(node('td',value));body.append(tr);}table.append(body);table.setAttribute('aria-label',p.clueTable.caption+'. '+p.clueTable.rows.map(values=>values.map((value,i)=>p.clueTable.headers[i]+': '+value).join(', ')).join('. '));wrap.append(table);box.append(wrap);}
 renderVisualFacts(p,box);
 if(window.PlanningUI.render(p,box,context()))return;
 if(window.ActivityUI.render(p,box,context()))return;
 if(window.VarietyUI.supports(p.type)){window.VarietyUI.render(p,box,context());return;}
 if(p.type==='subset-sum'){renderSubsetSum(p,box);return;}
 if(p.type==='grid-select'){renderGridSelect(p,box);return;}
 if(p.type==='performance'){renderPerformance(p,box);return;}
 if(p.type==='equal-sector'){renderEqualSector(p,box);return;}
 if(p.type==='number-memory'){renderNumberMemory(p,box);return;}
 if(p.type==='memory'&&p.recallMode==='positions'){window.PositionMemoryUI.render(p,box,context());return;}
 if((p.type==='sequence'&&!p.answer.every(x=>/^\d+$/.test(String(x))))||p.type==='memory'){renderTokenCards(p,box);return;}
 if(p.type==='code'&&p.clues){const clues=node('ul',undefined,'clues code-clues');for(const c of p.clues){const li=node('li'),counts=node('span',undefined,'clue-counts');const phrases=p.matchMode==='position-only'?[`${c.exact} ${c.exact===1?'digit':'digits'} in the correct position`]:[`${c.exact} right spot`,`${c.misplaced} right digit, wrong spot`];for(const phrase of phrases)counts.append(node('span',phrase,'clue-phrase'));li.setAttribute('aria-label',c.guess+'. '+phrases.join(', '));li.append(node('strong',c.guess,'clue-guess'),counts);clues.append(li);}box.append(clues);}
 if(['number','expression','code','sequence'].includes(p.type)){answerForm(p,box);return;}
 if(p.type==='birthday'){renderBirthday(p,box);return;}
 if(p.type==='poses'){renderPoses(p,box);return;}
 if(p.type==='reflection'){box.append(window.PuzzleControls.choices(p.options,{select:check}));return;}
 if((p.type==='choice'||p.type==='logic')&&Array.isArray(p.toggleOptions)){renderToggleLogic(p,box);return;}
 if((p.type==='choice'||p.type==='logic')&&p.choiceCards){renderChoiceCards(p,box);return;}
 if(p.type==='choice'&&p.illustration==='chests'){const choices=window.PuzzleControls.choices(p.options,{select:check,cls:'choice chest-choice',textual:false,decorate:(b)=>{const text=node('span',b.textContent);b.replaceChildren(chestSvg(),text);}});choices.classList.add('chest-choices');box.append(choices);return;}
 if(p.type==='choice'||p.type==='logic'){if(p.options.every(x=>/^\d+$/.test(String(x)))){answerForm(p,box);return;}box.append(window.PuzzleControls.choices(p.options,{select:check}));return;}
 if(p.type==='physical'){const checked=Array.isArray(local().checked)?local().checked:[];p.tasks.forEach((text,i)=>{const row=node('div',undefined,'task'),input=window.PuzzleControls.input(),label=node('label',text);input.type='checkbox';input.id='task-'+i;label.htmlFor=input.id;input.checked=checked.includes(i);input.addEventListener('change',()=>setLocal('checked',[...box.querySelectorAll('input')].flatMap((n,j)=>n.checked?[j]:[])));row.append(input,label);box.append(row);});box.append(button('We did it together',()=>check(local().checked||[]),'primary'));return;}
 if(p.type==='grid'){const givens=p.givens||Array(9).fill(0),values=arrayValue('grid',givens),grid=node('div',undefined,'grid-board');values.forEach((v,i)=>{const input=window.PuzzleControls.input();input.type='text';input.inputMode='numeric';input.maxLength=1;input.autocomplete='off';input.value=v?String(v):'';if(givens[i]){input.value=String(givens[i]);values[i]=givens[i];input.readOnly=true;input.classList.add('grid-given');}input.setAttribute('aria-label',`Row ${Math.floor(i/3)+1}, column ${i%3+1}${givens[i]?', given '+givens[i]:''}`);input.addEventListener('input',()=>{const d=input.value.replace(/\D/g,'').slice(-1);input.value=d;values[i]=d?Number(d):0;setLocal('grid',values);if(!isSolved())say('');});grid.append(input);});const reset=button('Reset puzzle',()=>{const fresh=[...givens];setLocal('grid',fresh);say('');renderPlay();});const checkBtn=button('Check answer',()=>check(values),'primary');box.append(grid,reset,checkBtn);return;}
 if(p.type==='rotation'&&p.networks){renderNetworkPipes(p,box);return;}
 if(p.type==='rotation'){const rotations=arrayValue('rotations',p.initial).map(n=>(n%4+4)%4),ep=p.endpoints||(current().widgetCopy?.showCircuitEndpoints?{startIcon:'🔋',startAria:'Battery entrance, left of tile 1',endIcon:'💡',endAria:'Lamp exit, right of tile 9',endOnAria:'Lamp on, right of tile 9'}:null),caption=node('div',undefined,'board-caption');caption.append(node('span',ep?.captionIn||current().widgetCopy?.circuitIn||'IN · tile 1'),node('span',isSolved()?(ep?.captionOutOn||ep?.captionOut||current().widgetCopy?.circuitOutOn||current().widgetCopy?.circuitOut||'OUT · tile 9'):(ep?.captionOut||current().widgetCopy?.circuitOut||'OUT · tile 9')));if(!ep?.hideCaption)box.append(caption);const grid=node('div',undefined,'circuit-board'+(p.trackStyle==='coaster'?' coaster-board':'')),directions=['up','right','down','left'],stroke=p.trackStyle==='coaster'?'#b55d3c':'#267e6e';rotations.forEach((r,i)=>{const ports=p.ports[i].map(n=>(n+r)%4),b=button('',()=>{rotations[i]=(r+1)%4;setLocal('rotations',rotations);renderPlay();$('puzzleControls').querySelectorAll('.tile')[i].focus({preventScroll:true});},'tile');b.setAttribute('aria-label',`Tile ${i+1}: ${ports.map(n=>directions[n]).join(' and ')}. Rotate clockwise.`);const svg=svgEl('svg',{viewBox:'0 0 80 80','aria-hidden':'true'});for(const d of ports)svgEl('path',{d:`M40 40 L${[40,80,40,0][d]} ${[0,40,80,40][d]}`,stroke,'stroke-width':10,'stroke-linecap':'round'},svg);b.append(svg,node('small',String(i+1)));grid.append(b);});if(ep){const frame=node('div',undefined,'circuit-frame'+(ep.startLabel?' circuit-frame--labeled':'')),start=node('span',ep.startLabel||ep.startIcon,'circuit-source'+(ep.startLabel?' circuit-badge':'')),end=node('span',ep.endLabel||(isSolved()&&ep.endOnIcon?ep.endOnIcon:ep.endIcon),'circuit-lamp'+(ep.endLabel?' circuit-badge':'')+(isSolved()?' is-lit':''));start.setAttribute('aria-label',ep.startAria||'Entrance, left of tile 1');end.setAttribute('aria-label',isSolved()?(ep.endOnAria||ep.endAria||'Exit, right of tile 9'):(ep.endAria||'Exit, right of tile 9'));frame.append(start,grid,end);box.append(frame);}else box.append(grid);box.append(button('Check the connection',()=>check(rotations),'primary'));return;}
 if(p.type==='maze'&&p.movement==='count-route'){renderCountRoute(p,box);return;}
 if(p.type==='maze'&&(p.orderedPath||p.currents)){renderOrderedMaze(p,box);return;}
 if(p.type==='maze'&&p.movement==='slide'){renderSlidingMaze(p,box);return;}
 if(p.type==='maze'){let v=arrayValue('position',p.start);if(v[0]<0||v[1]<0||v[0]>=p.width||v[1]>=p.height||p.walls.some(w=>w[0]===v[0]&&w[1]===v[1]))v=[...p.start];const grid=node('div',undefined,'maze');grid.setAttribute('role','img');grid.setAttribute('aria-label',`Maze. You are at column ${v[0]+1}, row ${v[1]+1}. Goal is column ${p.end[0]+1}, row ${p.end[1]+1}. Walls: ${p.walls.map(w=>'column '+(w[0]+1)+' row '+(w[1]+1)).join('; ')}.`);for(let y=0;y<p.height;y++)for(let x=0;x<p.width;x++){const wall=p.walls.some(w=>w[0]===x&&w[1]===y);grid.append(node('span',wall?'×':v[0]===x&&v[1]===y?'🐾':p.end[0]===x&&p.end[1]===y?(p.goalIcon||'💎'):'·','maze-cell'+(wall?' wall':'')));}box.append(grid);const controls=node('div',undefined,'directions');for(const [d,label,col,row]of [['up','Up',2,1],['left','Left',1,2],['down','Down',2,2],['right','Right',3,2]]){const b=button(label,()=>moveMaze(d));b.style.gridColumn=String(col);b.style.gridRow=String(row);controls.append(b);}box.append(controls,button('Check our destination',()=>check(v),'primary'));}
}
function renderBirthday(p,box){
 const S=window.SoloChallenges,month=Number(local().birthdayMonth)||0,form=node('form',undefined,'birthday-form'),label=node('label','Your birthday month'),select=node('select');select.id='birthdayMonth';label.htmlFor=select.id;
 for(const [value,text]of [[0,'Choose your month'],...S.months.map((m,i)=>[i+1,m])]){const opt=node('option',text);opt.value=String(value);select.append(opt);}select.value=String(month);
 select.addEventListener('change',()=>{setLocal('birthdayMonth',Number(select.value));setLocal('birthdayNumber','');setLocal('birthdayOrder','');setLocal('birthdayPicked',[]);renderPlay();$('birthdayNumber').focus();});
 const numberLabel=node('label','What number is your month? January is 1.'),number=window.PuzzleControls.input();number.id='birthdayNumber';numberLabel.htmlFor=number.id;number.inputMode='numeric';number.autocomplete='off';number.maxLength=2;number.value=local().birthdayNumber||'';number.addEventListener('input',()=>setLocal('birthdayNumber',number.value));
 form.append(label,select,numberLabel,number,node('h3','Build the birthday line'),node('p','Two pretend teammates are joining you: Mia was born in February and Leo in March. Add your month and arrange all three from earliest to latest in the year. Matching months can stand next to one another.','birthday-story'));
 const basePeople=[...(month?[{id:'you',month,label:'You'}]:[]),...p.friends.map(f=>({...f,label:f.name}))],people=seededShuffle(basePeople,'birthday-cards-v1'),picked=Array.isArray(local().birthdayPicked)?local().birthdayPicked.filter(id=>people.some(person=>person.id===id)):[],cards=node('div',undefined,'birthday-cards');
 for(const person of people){const card=button(person.label,()=>{setLocal('birthdayPicked',[...picked,person.id]);setLocal('birthdayOrder',[...picked,person.id].map(id=>people.find(f=>f.id===id).month).join(', '));renderPlay();},'secondary');card.disabled=!month||picked.includes(person.id);card.setAttribute('data-person',person.id);cards.append(card);}
 form.append(cards,node('p',picked.length?'Your line: '+picked.map(id=>people.find(f=>f.id===id).label).join(' → '):'Tap each name once to build a line.','birthday-line'),button('Clear line',()=>{setLocal('birthdayOrder','');setLocal('birthdayPicked',[]);renderPlay();},'secondary'));
 const submit=node('button','Check birthday line','primary');submit.type='submit';form.append(submit);form.addEventListener('submit',event=>{event.preventDefault();check({month:Number(select.value),number:number.value,order:picked.length===people.length?picked.map(id=>people.find(f=>f.id===id).month):[]});});box.append(form);
}
const colorHex={Red:'#e35d6a',Orange:'#f2994a',Yellow:'#f2cf5b',Green:'#49a87a',Blue:'#4e97d8',Purple:'#9b6fd6'};
function renderPageOrder(p,box){
 const pages=seededShuffle(p.pages,'page-order-v1');if(pages.every((pg,i)=>pg.id===p.answer[i])&&pages.length>1)[pages[0],pages[1]]=[pages[1],pages[0]];
 const validIds=pages.map(pg=>pg.id),tokens=Array.isArray(local().cardTokens)?local().cardTokens.filter((x,i,a)=>validIds.includes(x)&&a.indexOf(x)===i).slice(0,p.answer.length):[];
 const list=node('div',undefined,'page-order-cards');list.setAttribute('role','group');list.setAttribute('aria-label','Diary pages to put in order');
 for(const pg of pages){
  const pos=tokens.indexOf(pg.id),b=button('',()=>{if(pos<0&&tokens.length<p.answer.length){setLocal('cardTokens',[...tokens,pg.id]);renderPlay();}},'secondary page-order-card'+(pos>=0?' is-selected':''));
  b.dataset.cardValue=pg.id;b.dataset.pageId=pg.id;b.disabled=pos>=0;b.setAttribute('aria-pressed',String(pos>=0));
  b.append(node('span',pos>=0?String(pos+1):'','page-order-badge'),node('span',pg.text,'page-order-text'));
  b.setAttribute('aria-label',(pos>=0?`Position ${pos+1}: `:'')+pg.text);list.append(b);
 }
 const undo=button('Undo',()=>{setLocal('cardTokens',tokens.slice(0,-1));renderPlay();});undo.disabled=!tokens.length;
 const reset=button('Reset puzzle',()=>{setLocal('cardTokens',[]);renderPlay();});reset.disabled=!tokens.length;
 box.append(list,undo,reset,button('Check answer',()=>check(tokens.join(' ')),'primary'));
}
function renderRainbowBridge(p,box){
 const options=seededShuffle(p.options||p.answer,'rainbow-palette-v1');if(options.every((c,i)=>c===p.answer[i])&&options.length>1)[options[0],options[1]]=[options[1],options[0]];
 const rep=!!p.allowRepeat,tokens=Array.isArray(local().cardTokens)?local().cardTokens.filter((x,i,a)=>options.includes(x)&&(rep||a.indexOf(x)===i)).slice(0,p.answer.length):[];
 if(p.startColors){const start=node('div',undefined,'rainbow-start');start.append(node('strong','Starting row'));const row=node('div',undefined,'rainbow-start-row');row.setAttribute('role','group');row.setAttribute('aria-label','Starting row: '+p.startColors.join(', '));for(const c of p.startColors){const chip=node('span',undefined,'rainbow-start-chip');const sw=node('span',undefined,'color-order-swatch');sw.style.background=colorHex[c]||'#ccc';chip.append(sw,node('span',c));row.append(chip);}start.append(row);const rules=node('ol',undefined,'clues reasoning-facts');for(const r of p.rules||[])rules.append(node('li',r));start.append(rules);box.append(start);}
 const bridge=node('div',undefined,'rainbow-bridge'),arch=svgEl('svg',{viewBox:'0 0 360 110','aria-hidden':'true',class:'rainbow-arch'});
 svgEl('path',{d:'M20 96 Q180 4 340 96',fill:'none',stroke:'#d7e8e0','stroke-width':18,'stroke-linecap':'round'},arch);bridge.append(arch);
 const slots=node('div',undefined,'rainbow-slots');slots.setAttribute('role','group');slots.setAttribute('aria-label','Rainbow bridge light slots');
 for(let i=0;i<p.answer.length;i++){
  const color=tokens[i],slot=node('div',undefined,'rainbow-slot'+(color?' is-filled':''));slot.dataset.slotIndex=String(i);
  const dot=node('span',color?'':String(i+1),'rainbow-dot');if(color)dot.style.background=colorHex[color]||'#ccc';
  slot.append(dot,node('span',color||'Empty','rainbow-slot-label'));slot.setAttribute('aria-label',`Light ${i+1}: ${color||'empty'}`);slots.append(slot);
 }
 bridge.append(slots);
 const pad=node('div',undefined,'sequence-pad visual-order-palette rainbow-palette');pad.setAttribute('role','group');pad.setAttribute('aria-label','Bridge light colors');
 for(const color of options){
  const used=!rep&&tokens.includes(color),full=tokens.length>=p.answer.length,b=button('',()=>{if(!used&&!full){setLocal('cardTokens',[...tokens,color]);renderPlay();}},'secondary color-order-btn');
  b.dataset.cardValue=color;b.disabled=used||full;b.setAttribute('aria-pressed',String(used));
  const sw=node('span',undefined,'color-order-swatch');sw.style.background=colorHex[color]||'#ccc';b.append(sw,node('span',color));pad.append(b);
 }
 const undo=button('Undo',()=>{setLocal('cardTokens',tokens.slice(0,-1));renderPlay();});undo.disabled=!tokens.length;
 const reset=button('Reset puzzle',()=>{setLocal('cardTokens',[]);renderPlay();});reset.disabled=!tokens.length;
 box.append(bridge,pad,undo,reset,button('Check answer',()=>check(tokens.join(' ')),'primary'));
}
function renderPianoKeys(p,box){
 const options=p.options||[...new Set(p.answer)],tokens=Array.isArray(local().cardTokens)?local().cardTokens.filter(x=>options.includes(x)).slice(0,p.answer.length):[];
 const ref=node('div',undefined,'piano-reference');ref.setAttribute('role','group');ref.setAttribute('aria-label','Reference melody: '+(p.referenceMelody||[]).join(', '));
 ref.append(node('span','Music card:','piano-half-label'));
 const refNotes=node('div',undefined,'piano-ref-notes');for(const note of p.referenceMelody||[]){const chip=node('span',undefined,'piano-ref-chip');const sw=node('span',undefined,'color-order-swatch');sw.style.background=colorHex[note]||'#ccc';chip.append(sw,node('span',note));refNotes.append(chip);}ref.append(refNotes);
 const halves=node('div',undefined,'piano-slots'),halfLen=Math.ceil(p.answer.length/2);
 for(const [label,start,end]of [['Forward (1–'+halfLen+')',0,halfLen],['Backward ('+(halfLen+1)+'–'+p.answer.length+')',halfLen,p.answer.length]]){
  const row=node('div',undefined,'piano-half');row.append(node('span',label,'piano-half-label'));
  const strip=node('div',undefined,'piano-slot-strip');
  for(let i=start;i<end;i++){const color=tokens[i],slot=node('span',undefined,'piano-slot'+(color?' is-filled':''));slot.dataset.slotIndex=String(i);const sw=node('span',color?'':String(i+1),'piano-slot-dot');if(color)sw.style.background=colorHex[color]||'#ccc';slot.append(sw,node('span',color||'·','piano-slot-name'));slot.setAttribute('aria-label',`Note ${i+1}: ${color||'empty'}`);strip.append(slot);}
  row.append(strip);halves.append(row);
 }
 const keys=node('div',undefined,'sequence-pad visual-order-palette piano-keys');keys.setAttribute('role','group');keys.setAttribute('aria-label','Colored piano keys');
 for(const color of options){
  const b=button('',()=>{if(tokens.length<p.answer.length){setLocal('cardTokens',[...tokens,color]);renderPlay();}},'secondary piano-key');
  b.dataset.cardValue=color;b.style.setProperty('--key-color',colorHex[color]||'#ccc');
  const sw=node('span',undefined,'color-order-swatch');sw.style.background=colorHex[color]||'#ccc';b.append(sw,node('span',color));keys.append(b);
 }
 const undo=button('Undo',()=>{setLocal('cardTokens',tokens.slice(0,-1));renderPlay();});undo.disabled=!tokens.length;
 const reset=button('Reset puzzle',()=>{setLocal('cardTokens',[]);renderPlay();});reset.disabled=!tokens.length;
 box.append(ref,halves,keys,undo,reset,button('Check answer',()=>check(tokens.join(' ')),'primary'));
}
function renderTonePad(p,box){
 const tones=['Low','Middle','High'],tokens=Array.isArray(local().cardTokens)?local().cardTokens.filter(x=>tones.includes(x)).slice(0,p.answer.length):[];
 const slots=node('div',undefined,'tone-slots');slots.setAttribute('role','group');slots.setAttribute('aria-label','Your tone pattern');
 for(let i=0;i<p.answer.length;i++){
  const t=tokens[i],slot=node('div',undefined,'tone-slot'+(t?' is-filled tone-'+t.toLowerCase():''));
  slot.append(node('span',String(i+1),'tone-slot-num'),node('strong',t||'·','tone-slot-label'));
  slots.append(slot);
 }
 const pad=node('div',undefined,'tone-pad');pad.setAttribute('role','group');pad.setAttribute('aria-label','Choose a tone');
 for(const t of tones){
  const b=button('',()=>{if(tokens.length<p.answer.length){setLocal('cardTokens',[...tokens,t]);renderPlay();}},'secondary tone-btn tone-'+t.toLowerCase());
  b.dataset.cardValue=t;b.setAttribute('aria-label',`${t} tone`);
  b.append(node('span',t==='Low'?'🔉':t==='Middle'?'🔊':'🔔','tone-icon'),node('strong',t));
  pad.append(b);
 }
 const previewRow=node('div',undefined,'tone-preview-row'),previewButtons=new Map();previewRow.setAttribute('role','group');previewRow.setAttribute('aria-label','Test tones');previewRow.append(node('span','Test:','tone-preview-label'));
 for(const t of tones){
  const pb=button('♪ '+t,()=>window.AdventureListening?.previewTone(t,{scope:key()}),'secondary tone-preview-btn');
  pb.dataset.tonePreview=t;pb.setAttribute('aria-label',`Test ${t} sound`);previewButtons.set(t,pb);previewRow.append(pb);
 }
 window.AdventureListening?.registerPreviews?.(previewButtons,key());
 const undo=button('Undo',()=>{setLocal('cardTokens',tokens.slice(0,-1));renderPlay();});undo.disabled=!tokens.length;
 const reset=button('Reset puzzle',()=>{setLocal('cardTokens',[]);renderPlay();});reset.disabled=!tokens.length;
 box.append(previewRow,slots,pad,undo,reset,button('Check answer',()=>check(tokens.join(' ')),'primary'));
}
function renderTokenCards(p,box){
 if(p.type==='sequence'&&p.presentation==='page-order'){renderPageOrder(p,box);return;}
 if(p.type==='sequence'&&p.presentation==='rainbow-bridge'){renderRainbowBridge(p,box);return;}
 if(p.type==='sequence'&&p.presentation==='piano-keys'){renderPianoKeys(p,box);return;}
 if(p.type==='sequence'&&p.presentation==='tone-pad'){renderTonePad(p,box);return;}
 if(p.type==='sequence'&&p.presentation==='lineup'){
  const items=seededShuffle(p.lineupItems,'lineup-palette-v1');if(items.every((it,i)=>it.id===p.answer[i])&&items.length>1)[items[0],items[1]]=[items[1],items[0]];
  const validIds=items.map(it=>it.id),tokens=Array.isArray(local().cardTokens)?local().cardTokens.filter((x,i,a)=>validIds.includes(x)&&a.indexOf(x)===i).slice(0,p.answer.length):[];
  const pad=window.PuzzleControls.ordered(items,tokens.map(id=>items.find(it=>it.id===id)),{compact:true,icon:it=>it.icon,label:it=>it.label,select:it=>{if(!tokens.includes(it.id)&&tokens.length<p.answer.length){setLocal('cardTokens',[...tokens,it.id]);renderPlay();}},decorate:(b,it)=>{b.dataset.cardValue=it.id;}});
  pad.classList.add('lineup-palette');pad.setAttribute('role','group');pad.setAttribute('aria-label',p.paletteAria||'Choices');
  const answer=window.PuzzleControls.orderedAnswer(tokens,{emptyText:'Tap the cards in order.',label:id=>items.find(it=>it.id===id)?.label||id});
  const undo=button('Undo',()=>{setLocal('cardTokens',tokens.slice(0,-1));renderPlay();});undo.disabled=!tokens.length;
  const reset=button('Reset puzzle',()=>{setLocal('cardTokens',[]);renderPlay();});reset.disabled=!tokens.length;
  box.append(pad,answer,undo,reset,button('Check answer',()=>check(tokens.join(' ')),'primary'));
  return;
 }
 if(p.type==='memory'&&p.recallMode==='missing-object'){
  const list=node('div',undefined,'memory-items memory-word-cards');
  if(!local().hidden)for(const item of p.items)list.append(node('span',item,'memory-word-card'));
  list.hidden=!!local().hidden;
  box.append(list);
  if(!local().hidden){box.append(button('Hide and recall',()=>{stopVoice();local().missingChoice='';setLocal('hidden',true);renderPlay();},'primary'));return;}
  box.append(button('Show words again',()=>{local().missingChoice='';setLocal('hidden',false);renderPlay();},'secondary'));
  box.append(node('p','Still here:','memory-section-label'));
  const remaining=node('div',undefined,'memory-remaining memory-word-cards');
  remaining.setAttribute('role','group');remaining.setAttribute('aria-label','Remaining items');
  for(const item of p.remainingItems)remaining.append(node('span',item,'memory-word-card'));
  box.append(remaining,node('p','Which one is missing?','memory-section-label'));
  const chosen=typeof local().missingChoice==='string'&&p.options.includes(local().missingChoice)?local().missingChoice:'';
  const choices=node('div',undefined,'memory-word-cards memory-missing-choices');
  choices.setAttribute('role','group');choices.setAttribute('aria-label','Choose the missing item');
  for(const item of p.options){
   const b=button(item,()=>{setLocal('missingChoice',item);renderPlay();},'secondary memory-word-card'+(chosen===item?' is-selected':''));
   b.dataset.cardValue=item;b.setAttribute('aria-pressed',String(chosen===item));
   choices.append(b);
  }
  const reset=button('Reset puzzle',()=>{setLocal('missingChoice','');renderPlay();});reset.disabled=!chosen;
  box.append(choices,reset,button('Check answer',()=>check(chosen),'primary'));
  return;
 }
 if(p.recallKind==='numbers'&&local().recallVersion!==p.recallVersion){local().recallVersion=p.recallVersion;local().hidden=false;local().cardTokens=[];}
 const isWordMemory=p.type==='memory'&&p.recallKind!=='numbers';
 if(p.type==='memory'){
  const list=node('div',undefined,p.recallKind==='numbers'?'memory-items memory-number-cards':'memory-items memory-word-cards');
  if(!local().hidden)for(const item of p.items)list.append(node('span',item,p.recallKind==='numbers'?'memory-number-card':'memory-word-card'));
  list.hidden=!!local().hidden;
  box.append(list);
  if(!local().hidden){box.append(button('Hide and recall',()=>{stopVoice();setLocal('hidden',true);renderPlay();},'primary'));return;}
  box.append(button(p.recallKind==='numbers'?'Show numbers again':'Show words again',()=>{setLocal('cardTokens',[]);setLocal('hidden',false);renderPlay();},'secondary'));
 }
 const options=[...new Set(p.options||p.answer)].sort((a,b)=>String(a).localeCompare(String(b)));
 const uniqueMemory=p.type==='memory'&&new Set(p.items).size===p.items.length;
 const tokens=Array.isArray(local().cardTokens)?local().cardTokens.filter((x,i,a)=>options.includes(x)&&(!uniqueMemory||a.indexOf(x)===i)).slice(0,p.answer.length):[];
 const pad=window.PuzzleControls.ordered(options,tokens,{allowRepeat:!uniqueMemory,label:x=>p.optionLabels?.[x]||String(x),cls:isWordMemory?'secondary memory-word-card':'secondary',select:x=>{if(tokens.length<p.answer.length&&(!uniqueMemory||!tokens.includes(x))){setLocal('cardTokens',[...tokens,x]);renderPlay();}},decorate:(card,x)=>{card.dataset.cardValue=String(x);if(p.recallKind==='numbers')card.classList.add('memory-number-card');if(isWordMemory&&tokens.includes(x))card.classList.add('is-used');if(p.icingTray)card.append(node('span',undefined,'icing-swatch icing-'+String(x).toLowerCase()));}});
 pad.className=(p.optionLabels?'sequence-pad labeled-sequence':'sequence-pad')+(p.recallKind==='numbers'?' memory-number-cards':isWordMemory?' memory-word-cards':'');
 const undo=button('Undo',()=>{setLocal('cardTokens',tokens.slice(0,-1));renderPlay();});undo.disabled=!tokens.length;
 const emptyText=isWordMemory?(p.recallMode==='backward'?'Tap each word in reverse order, from last to first.':'Tap each word in order.'):'Your answer will appear here.';
 const answer=window.PuzzleControls.orderedAnswer(tokens,{emptyText,label:x=>p.optionLabels?.[x]||String(x)});
 if(isWordMemory){
  const reset=button('Reset puzzle',()=>{setLocal('cardTokens',[]);renderPlay();});reset.disabled=!tokens.length;
  box.append(pad,answer,undo,reset,button('Check answer',()=>check(tokens.join(' ')),'primary'));
 }else{
  box.append(pad,answer,undo,button('Check answer',()=>check(tokens.join(' ')),'primary'));
 }
}
function renderNumberMemory(p,box){
 const S=window.SoloChallenges,round=S.memoryRound(p,local().memoryNumbers),display=node('div',undefined,'number-memory-display');display.id='memoryLatest';display.setAttribute('role','status');display.setAttribute('aria-live','polite');display.append(node('p',round.last===undefined?'You start.':(round.numbers.length%2?'You chose':'Bella chose'),'memory-speaker'),node('strong',round.last===undefined?'?':String(round.last),'memory-number'));
 const status=round.failed?'You lost this attempt — that number was already used.':round.won?'You and Bella remembered every number!':round.turn==='bella'?"Bella’s turn…":'Your turn. Choose a number.';
 box.append(display,node('p',status,'memory-status'));
 const pad=node('div',undefined,'number-memory-pad');for(let n=1;n<=p.max;n++){const b=button(String(n),()=>{const now=S.memoryRound(p,local().memoryNumbers);if(now.failed||now.won||now.turn!=='you')return;setLocal('memoryNumbers',[...now.numbers,n]);if(S.memoryRound(p,local().memoryNumbers).won)check(local().memoryNumbers);else renderPlay();},'secondary');b.setAttribute('data-memory-number',String(n));b.disabled=round.failed||round.won||round.turn==='bella';pad.append(b);}box.append(pad);
 if(round.failed)box.append(button('Try again',()=>{setLocal('memoryNumbers',[]);renderPlay();},'primary'));
 if(round.turn==='bella'&&!round.failed&&!round.won&&!isSolved()){
  const turnKey=key(),length=round.numbers.length;
  memoryTimer=setTimeout(()=>{memoryTimer=null;if($('playScreen').hidden||key()!==turnKey||puzzle().type!=='number-memory'||local().memoryNumbers?.length!==length)return;const n=S.bellaNumber(p,local().memoryNumbers);if(n===null)return;setLocal('memoryNumbers',[...local().memoryNumbers,n]);if(S.memoryRound(p,local().memoryNumbers).won)check(local().memoryNumbers);else renderPlay();},1400);
 }
}
function renderPoses(p,box){
 const chosen=p.poseChoices.find(pose=>pose.id===local().poseChoice),cards=node('div',undefined,'pose-cards');
 for(const pose of p.poseChoices){const card=button('',()=>{setLocal('poseChoice',pose.id);renderPlay();},'pose-card secondary');card.setAttribute('aria-pressed',String(chosen?.id===pose.id));card.setAttribute('data-pose',pose.id);card.append(node('span',pose.emoji,'pose-emoji'),node('strong',pose.title+'. '),node('span',pose.instruction));cards.append(card);}
 box.append(cards,node('p',chosen?'Your pose: '+chosen.title+'. '+chosen.instruction:'Choose one of the three cards before trying a pose.','selected-pose'),button('I tried this pose',()=>check({pose:local().poseChoice,tried:true}),'primary'));
}
function renderShellCode(p,box){const text=typeof local().text==='string'&&[...local().text].every(x=>p.availableDigits.includes(x))&&(!p.singleUse||new Set(local().text).size===local().text.length)?local().text:'';const form=node('form',undefined,'answer-form'),slots=node('div',undefined,'code-slots');slots.setAttribute('role','group');slots.setAttribute('aria-label','Your four-digit code');for(let i=0;i<p.answer.length;i++){const cell=node('span',text[i]??'·','code-slot');cell.setAttribute('aria-label','Code position '+(i+1)+': '+(text[i]??'empty'));slots.append(cell);}form.append(node('p','Your code','map-note'),slots);const pad=node('div',undefined,'shell-digit-pad');for(const digit of p.availableDigits){const b=button('',()=>{const value=local().text||'';if(value.length<p.answer.length&&(!p.singleUse||!value.includes(digit))){setLocal('text',value+digit);renderPlay();}},'secondary shell-digit');b.dataset.codeDigit=digit;b.setAttribute('aria-label','Shell '+digit);b.disabled=!!p.singleUse&&text.includes(digit);b.append(node('span','🐚','shell-icon'),node('strong',digit));pad.append(b);}const submit=node('button','Check answer','primary');submit.type='submit';submit.dataset.uiAction='check';form.addEventListener('submit',event=>{event.preventDefault();check(local().text||'');});form.append(pad,button('Undo',()=>{setLocal('text',text.slice(0,-1));renderPlay();}),button('Reset puzzle',()=>{setLocal('text','');renderPlay();}),submit);box.append(form);}
function slidingState(p){return E.slideStateValid(p,local().sliding)?local().sliding:{position:[...p.start]};}
function renderSlidingMaze(p,box){const state=slidingState(p),history=Array.isArray(local().mazeUndo)?local().mazeUndo.filter(s=>E.slideStateValid(p,s)).slice(-100):[],grid=node('div',undefined,'maze sliding-maze');grid.style.gridTemplateColumns=`repeat(${p.width},minmax(0,1fr))`;grid.setAttribute('role','img');grid.setAttribute('aria-label',`Slippery island. Captain at column ${state.position[0]+1}, row ${state.position[1]+1}. Treasure door at column ${p.end[0]+1}, row ${p.end[1]+1}. Rocks stop sliding.`);for(let y=0;y<p.height;y++)for(let x=0;x<p.width;x++){const wall=p.walls.some(w=>w[0]===x&&w[1]===y),cell=node('span',wall?'🪨':x===p.end[0]&&y===p.end[1]?p.goalIcon||'🚪':'·','maze-cell'+(wall?' wall':''));cell.dataset.mazeCell=String(y*p.width+x);if(x===state.position[0]&&y===state.position[1]){cell.textContent='';cell.append(node('span',p.actor||'🦦','sliding-captain'));}grid.append(cell);}box.append(grid);const controls=node('div',undefined,'directions');for(const [d,label,col,row]of [['up','Up',2,1],['left','Left',1,2],['down','Down',2,2],['right','Right',3,2]]){const b=button(label,()=>moveSlidingMaze(d));b.dataset.slideDirection=d;b.style.gridColumn=String(col);b.style.gridRow=String(row);controls.append(b);}box.append(controls);const possible=['up','right','down','left'].some(d=>E.slideMove(state,d,p)!==state);if(!possible&&!E.slideFinished(p,state))box.append(node('p','Captain Buttons is stuck. Use Undo to try another turn.','maze-stuck'));const undo=button('Undo',()=>{if(!history.length)return;local().sliding=history.at(-1);local().mazeUndo=history.slice(0,-1);save();renderPlay();focusControl('Undo');});undo.disabled=!history.length;box.append(undo,button('Reset puzzle',()=>{local().sliding={position:[...p.start]};local().mazeUndo=[];save();renderPlay();}),button('Check answer',()=>check(slidingState(p)),'primary'));}
function moveSlidingMaze(d){if(isSolved()||mazeAnimation?.playState==='running')return;const p=puzzle(),old=slidingState(p),next=E.slideMove(old,d,p);if(next===old){say('A rock or the edge blocks that direction. Try another direction.');return;}const history=Array.isArray(local().mazeUndo)?local().mazeUndo.filter(s=>E.slideStateValid(p,s)):[];local().mazeUndo=[...history,structuredClone(old)].slice(-100);local().sliding=next;save();renderPlay();focusControl(d[0].toUpperCase()+d.slice(1));const cells=$('puzzleControls').querySelectorAll('[data-maze-cell]'),from=cells[old.position[1]*p.width+old.position[0]].getBoundingClientRect(),to=cells[next.position[1]*p.width+next.position[0]].getBoundingClientRect(),actor=$('puzzleControls').querySelector('.sliding-captain');if(actor.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const mine=token;mazeAnimation=actor.animate([{transform:`translate(${from.x-to.x}px,${from.y-to.y}px)`},{transform:'translate(0,0)'}],{duration:Math.min(500,160+(Math.abs(old.position[0]-next.position[0])+Math.abs(old.position[1]-next.position[1]))*55),easing:'linear'});for(const b of $('puzzleControls').querySelectorAll('[data-slide-direction]'))b.disabled=true;mazeAnimation.onfinish=()=>{if(mine!==token)return;mazeAnimation=null;for(const b of $('puzzleControls').querySelectorAll('[data-slide-direction]'))b.disabled=false;};}}
function moveMaze(d){if($('playScreen').hidden||!current()||puzzle().type!=='maze'||isSolved())return;const p=puzzle();if(p.movement==='slide'){moveSlidingMaze(d);return;}if(p.orderedPath||p.currents){const moves=Array.isArray(local().orderedMoves)?local().orderedMoves:[];let pos=[...p.start];for(const m of moves)pos=E.mazeMove(pos,m,p);const forced=p.currents?.[pos[0]+','+pos[1]];if(forced&&forced!==d){say('The canal current only flows '+forced+' from this tile. Follow the arrow or tap Undo.');return;}const next=E.mazeMove(pos,d,p);if(next[0]===pos[0]&&next[1]===pos[1]){say(p.blockedMessage||'The hallway wall blocks that move.');return;}setLocal('orderedMoves',[...moves,d]);renderPlay();focusControl(d[0].toUpperCase()+d.slice(1));return;}const v=arrayValue('position',p.start),next=E.mazeMove(v,d,p);if(next[0]===v[0]&&next[1]===v[1]){say('A wall or the edge blocks that move. Try another direction.');return;}setLocal('position',next);renderPlay();focusControl(d[0].toUpperCase()+d.slice(1));}
window.addEventListener('keydown',event=>{if(['INPUT','SELECT','TEXTAREA'].includes(document.activeElement.tagName)||$('confirmDialog').open)return;const d={ArrowUp:'up',ArrowRight:'right',ArrowDown:'down',ArrowLeft:'left'}[event.key];if(d&&!$('playScreen').hidden&&current()&&puzzle().type==='maze'&&!isSolved()){event.preventDefault();moveMaze(d);}});

const hintTexts=p=>current()?.hints??window.HintPolicy.hints(p);
function renderHints(p){const hints=hintTexts(p),n=Math.min(local().hintsShown||0,hints.length);$('helpControls').hidden=isSolved()||!hints.length||p.type==='number-memory';$('hintArea').replaceChildren();for(let i=0;i<n;i++)$('hintArea').append(node('p',`Hint ${i+1}: ${hints[i]}`));$('hint').disabled=n>=hints.length;$('hint').textContent=n>=hints.length?'All hints shown':'Give me a hint';}
$('hint').addEventListener('click',()=>{local().hintsShown=Math.min((local().hintsShown||0)+1,hintTexts(puzzle()).length);save();renderHints(puzzle());});
function continueStory(){if(!isSolved())return;const c=campaign(),next=index()+1;if(next<c.scenes.length)goScene(next);else if(P.isComplete(state,c.id)){record().currentScene=null;save();showCompletion(c);}else{goScene(c.scenes.findIndex(s=>!record().completedScenes.includes(s.id)));}}
$('next').addEventListener('click',continueStory);
const spoken='.count-route-board,.signal-schedule,.signal-lamp,.timetable-board,.pulse-clock,.crossing-passenger,.parcel-piece,.parcel-slot,.planning-facts,.image-frame-label,.image-piece,.dream-page,.mechanical-note,.water-clock,.flow-arrivals,.release-control,.linked-switch,.linked-light,.assignment-space,.treasure-map-choice,.shell-digit,.cycle-question,.patrol-loop,.maze-stuck,.inspection-inline-clue,.inspection-evidence,.inspection-choice-selected,.inspection-question,.inspection-reveal,.clues li,.logic-clue-card,.puzzle-facts,.illustrated-books,.mirror-prompt,.compact-card-ref,.scoop-recipe,.compass-bar,.performance-instruction,.performance-target:not(.performance-secret),.performance-note,.sector-status,.page-order-card,.piano-reference,.carnival-ticket,.activity-group-label,.activity-choice,.crown-space,.activity-instruction,.choice,.pose-card,.birthday-line,.birthday-story,.task label,.memory-items:not([hidden]) span,.memory-remaining span,.memory-missing-choices button,.visual-group-heading,.visual-fact-card,.star-grid-caption,.memory-section-label,.triangle-side-total,.lever-svg,.lever-caption,.rainbow-start-row,.railway-diagram,.railway-switch,.switch-toggle,.path-legend,.path-points,.bonus-rules li,.support-instructions,.placement-instruction,.robot-instructions';
$('readAloud').addEventListener('click',()=>{const raw=[$('sceneTitle').textContent,$('storyText').textContent,$('puzzlePrompt').hidden?'':$('puzzlePrompt').textContent,...[...$('puzzleControls').querySelectorAll(spoken),...$('hintArea').querySelectorAll('p')].map(n=>n.getAttribute('aria-label')||n.textContent),isSolved()?$('feedback').textContent:''];const parts=[];for(const item of raw){const clean=String(item||'').trim();if(clean&&!parts.includes(clean))parts.push(clean);}window.AdventureSpeech.speak(parts.join('. '));});
$('completionRead').addEventListener('click',()=>window.AdventureSpeech.speak([campaign().title,$('completionStory').textContent].join('. ')));
window.addEventListener('pagehide',()=>{cancelMemoryTurn();stopVoice();});window.addEventListener('pageshow',e=>{if(e.persisted&&!$('playScreen').hidden)renderPlay();});
function route(){const old=location.hash.match(/^#bonus\/([a-z0-9-]+)$/);if(old){const c=C.byRoom(old[1]);history.replaceState(null,'',c?'#adventure-'+c.id:'#map');if(c)openCampaign(c.id,false);else showMap(false);return;}const m=location.hash.match(/^#adventure-(\d+)$/);if(m)openCampaign(Number(m[1]),false);else if(location.hash==='#map')showMap(false);else showHome(false);}
window.addEventListener('popstate',route);window.addEventListener('hashchange',route);
function cloudProjection(next,{reset}){if(reset){cancelMemoryTurn();stopVoice();cache=null;if(!$('playScreen').hidden){renderCurrent();focusChapter();return;}}refreshStars();if(!$('mapScreen').hidden||!$('chooseScreen').hidden)renderMap();else if(!$('playScreen').hidden&&current()){const c=campaign(),stars=P.stars(state,c.id);$('campaignStars').textContent=`★ ${stars} / ${c.scenes.length}`;$('progressFill').style.width=`${100*stars/c.scenes.length}%`;$('regularProgressBar').setAttribute('aria-valuenow',String(stars));$('milestones').textContent=`${stars} / ${c.scenes.length} challenges complete`;if(c.milestoneSummary==='academy'){const a=academyStats();$('milestones').textContent=`${a.students}/30 students safe · ${a.spells.length}/12 spells · ${a.abilities.length}/6 abilities`;}if(isSolved()){$('next').hidden=false;$('next').textContent=P.isComplete(state,c.id)?'See your ending':'Continue the story';}}}
function cloudStatus(s){$('syncHelp').hidden=!profiles.isAdmin();$('syncStatus').hidden=!s.enabled;$('syncStatus').textContent=s.text;$('syncHelpStatus').textContent=s.text;$('syncNow').hidden=!s.enabled;$('syncLast').hidden=!s.lastSuccess;$('syncLast').textContent=s.lastSuccess?'Last synced: '+new Date(s.lastSuccess).toLocaleString():'';window.dispatchEvent(new Event('adventure-sync-status'));}
let session;try{session=window.sessionStorage;}catch(_){session=null;}
cloud=window.FamilyCloud=window.FamilyProgressSync.create({config:window.CloudProgressConfig,identity:profileID,storage:profiles.storage,session,catalog:C.visibleCampaigns,store:P,getLocal:()=>state,commitLocal:writeLocal,isCurrent:()=>profiles.isCurrent(),onStatus:cloudStatus,onProjection:cloudProjection});
$('syncNow').addEventListener('click',()=>cloud.syncNow().catch(()=>{}));window.addEventListener('storage',event=>cloud.storageChanged(event.key,event.newValue));
window.addEventListener('online',()=>cloud.refresh().catch(()=>{}));window.addEventListener('focus',()=>cloud.refresh().catch(()=>{}));document.addEventListener('visibilitychange',()=>{if(!document.hidden)cloud.refresh().catch(()=>{});});
window.addEventListener('pagehide',()=>cloud.stop({keepSession:true}));window.addEventListener('pageshow',event=>{if(event.persisted&&cloud.enabled)location.reload();});
window.AdventureProgress={snapshot:()=>structuredClone(state),replace:replaceProgress,reset:resetProgress,confirm:ask,resolved:puzzle,prepareChange:id=>cloud.prepareChange(id),editContext:id=>cloud.editContext(id),additions:(next,id,context)=>cloud.enabled?cloud.additions(next,id,context):replaceProgress(next),errorMessage:cloudError};
if('scrollRestoration'in history)history.scrollRestoration='manual';
route();cloud.start();
})();
