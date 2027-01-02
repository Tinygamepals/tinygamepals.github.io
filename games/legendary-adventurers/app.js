(function(){
'use strict';
function start(){
const E=window.AdventureEngine,G=window.AdventureGenerator,P=window.AdventureStore,C=window.AdventureCatalog,campaigns=C.ownedCampaigns,$=id=>document.getElementById(id),profiles=window.AdventureProfiles,profileID=profiles.effectiveKey();
const firebase=!!window.FirebaseProfileConfig?.enabled;
const unavailableMessage='Adventure submissions are unavailable on your current connection.';
const connectionUnavailable=()=>firebase&&(navigator.onLine===false||cloud?.status().availability==='unavailable');
const cloudAvailable=()=>firebase&&cloud?.status().availability==='available'&&navigator.onLine!==false;
const loaded=P.load(profileID,profiles.storage);let state=loaded.state,pending=null,token=0,cache=null,cloud=null,creatorUI=null,followUpUI=null,invitations=[],invitationRequest=0,ideaQuota=null,renderedIdeaLimit='',publicationRequest=null,publicationBusy=new Set(),publicationErrors=new Map(),viewport=null,challengeState={};
$('storageNotice').textContent=loaded.notice;
// Editing an answer invalidates old failed-attempt feedback, without rebuilding the board.
for(const event of ['input','change'])$('puzzleControls').addEventListener(event,e=>{if(e.target.matches('input,select,textarea')&&!isSolved())say('');});
function save(){try{if(!profiles.isCurrent())throw Error('Profile changed. Reload to continue.');P.save(profileID,state,profiles.storage);clearStorageWarning();}catch(e){reportProgressError(e);}}
const {node,button}=window.PuzzleDOM;
function difficultyBadge(rating,extra=''){const b=node('span',rating,('difficulty-badge '+extra).trim());b.dataset.tier=rating.split(' ')[0].toLowerCase();return b;}
const campaign=()=>campaigns.find(c=>c.id===state.activeAdventure),record=()=>P.getAdventure(state,campaign()),index=()=>campaign().scenes.findIndex(s=>s.id===record().currentScene),current=()=>campaign().scenes[index()],key=()=>state.activeAdventure+':'+current()?.id;
const isSolved=()=>!!current()&&record().completedScenes.includes(current().id);
function local(){return challengeState;}
function puzzle(){const c=campaign(),a=record(),s=current(),id=a.seed+'|'+c.id+'|'+s.id+'|'+state.difficulty;if(cache?.id!==id){let p=G.puzzle(s,{seed:a.seed,sceneId:s.id,mode:state.difficulty,adventure:c});if(p.type==='reasoning')p=C.rooms.find(r=>r.id===p.roomID);cache={id,p};}return cache.p;}

const timers=new Set();
function cancelSceneWork(){token++;challengeState={};puzzleUI.cancel();for(const id of timers)clearTimeout(id);timers.clear();viewport?.destroy();viewport=null;}
function schedule(fn,delay){const mine=token,id=setTimeout(()=>{timers.delete(id);if(mine===token&&profiles.isCurrent()&&!$('playScreen').hidden)fn();},delay);timers.add(id);return id;}
function stopVoice(){window.AdventureSpeech.stop();window.AdventureListening?.stop();}
function setAttribution(parent,afterEl,id,text){let el=$(id);if(!text){if(el)el.remove();return;}if(!el){el=node('p',text,'story-attribution');el.id=id;afterEl.insertAdjacentElement('afterend',el);}else el.textContent=text;}

function say(text,success=false){$('feedback').textContent=text;$('feedback').className=success?'success':'';}
function ask(title,text,action,options={}){$('confirmDialog').returnValue='';pending=action;$('confirmTitle').textContent=title;$('confirmText').textContent=text;$('confirmText').hidden=!text;$('confirmCancel').textContent=options.cancelText||'Cancel';$('confirmAction').textContent=options.confirmText||'Confirm';$('confirmDialog').showModal();}
$('confirmDialog').addEventListener('close',()=>{const action=pending;pending=null;if($('confirmDialog').returnValue==='confirm'&&action)Promise.resolve().then(action).catch(reportProgressError);});
function hideScreens(){for(const id of ['completionScreen','mapScreen','chooseScreen','playScreen','creatorScreen'])$(id).hidden=true;creatorUI?.close();followUpUI?.close();layout.update();}
function showHome(push=true){cancelSceneWork();stopVoice();hideScreens();$('mapScreen').hidden=false;if(push&&location.hash!=='#home')history.pushState(null,'','#home');renderMap();window.scrollTo({top:0});}
// A deployment check is independent of progress synchronization. Only reload on the chooser.
const deployedBuild=document.querySelector('meta[name="adventure-build"]')?.content||'',refreshScrollKey='legendary-adventurers-build-scroll';
let checkingBuild=false,reloadingBuild=false;
function restoreBuildScroll(){
 try{const saved=JSON.parse(sessionStorage.getItem(refreshScrollKey)||'null');if(!saved)return;
 sessionStorage.removeItem(refreshScrollKey);
 if(saved.profile===profileID&&saved.version===deployedBuild&&location.hash==='#map')requestAnimationFrame(()=>{if(!$('chooseScreen').hidden)window.scrollTo({top:saved.y,behavior:'instant'});});
 }catch(_){}
}
async function checkListBuild(){
 if(!/^[a-f0-9]{16}$/.test(deployedBuild)||checkingBuild||reloadingBuild||$('chooseScreen').hidden)return;
 checkingBuild=true;
 try{
  const endpoint=new URL('version.json',location.href);endpoint.searchParams.set('_',String(Date.now()));
  const response=await fetch(endpoint,{cache:'no-store'});if(!response.ok)return;
  const {version}=await response.json();
  if(!/^[a-f0-9]{16}$/.test(version)||version===deployedBuild||$('chooseScreen').hidden||document.hidden||location.hash!=='#map'||!profiles.isCurrent()||$('storageNotice').textContent||document.querySelector('dialog[open]')||(cloud?.enabled&&['local','pending','syncing'].includes(cloud.status().code)))return;
  const url=new URL(location.href);if(url.searchParams.get('build')===version)return; // stale CDN HTML: never loop
  // Session-only handoff; skip refresh if storage is unavailable rather than risk losing unsaved play.
  sessionStorage.setItem(refreshScrollKey,JSON.stringify({version,profile:profileID,y:window.scrollY}));
  url.searchParams.set('build',version);reloadingBuild=true;location.replace(url.href);
 }catch(_){}finally{checkingBuild=false;}
}
function showMap(push=true){cancelSceneWork();stopVoice();hideScreens();$('chooseScreen').hidden=false;if(push&&location.hash!=='#map')history.pushState(null,'','#map');renderMap();$('worldsTitle').focus({preventScroll:true});window.scrollTo({top:0});restoreBuildScroll();checkListBuild();refreshInvitations();void refreshPublications();}
// A pending delivery must remain accessible for idempotent reconciliation, even at quota.
function creatorLimit(){
 const limit=window.AdventureCreator.submissionLimit(ideaQuota);
 return limit&&!window.AdventureCreator.loadDraft(profiles.effectiveKey(),profiles.storage).draft.pendingSubmission?limit:'';
}
function showCreator(push=true){if(!firebase||connectionUnavailable()||!profiles.current().uid||!profiles.isCurrent()||!imaginaryIsland().unlocked||creatorLimit()){if(location.hash==='#creator')history.replaceState(null,'','#map');return showMap(false);}cancelSceneWork();stopVoice();hideScreens();$('creatorScreen').hidden=false;if(!creatorUI||!creatorUI.open())return showMap(false);if(push&&location.hash!=='#creator')history.pushState(null,'','#creator');window.scrollTo({top:0});}
function showFollowUp(ref,push=true){
 if(!firebase||connectionUnavailable()||!profiles.isCurrent()||!profiles.current().uid||!imaginaryIsland().unlocked){history.replaceState(null,'','#map');return showMap(false);}
 cancelSceneWork();stopVoice();hideScreens();$('creatorScreen').hidden=false;
 if(push&&location.hash!=='#follow-up-'+ref)history.pushState(null,'','#follow-up-'+ref);
 window.scrollTo({top:0});void followUpUI?.open(ref);
}
// Fetch only on chooser entry, restored visibility or sync projection, not during play.
async function refreshInvitations(){
 if(!cloudAvailable()||!profiles.isCurrent()||!profiles.current().uid||!imaginaryIsland().unlocked||$('chooseScreen').hidden)return;
 const ticket=++invitationRequest;
 try{
  const client=await profiles.cloudClient();
  const current=()=>ticket===invitationRequest&&profiles.isCurrent();
  // Quota reads and follow-up invitations are independent; a slow quota read must not block Form 2.
  await Promise.allSettled([
   window.FirebaseProfiles.withDeadline(client.listFollowUps(),4000,'Firebase Firestore','Connection check').then(selected=>{
    if(!current()||JSON.stringify(invitations)===JSON.stringify(selected))return;
    invitations=selected;if(!$('chooseScreen').hidden)renderMap();
   }),
   Promise.resolve().then(()=>window.FirebaseProfiles.withDeadline(client.getSubmissionQuota(),4000,'Firebase Firestore','Connection check')).then(quota=>{
    if(!current())return;
    ideaQuota=quota;if(!$('chooseScreen').hidden&&renderedIdeaLimit!==creatorLimit())renderMap();
   })
  ]);
 }catch(_){} // A failed invitation read must not change the progress sync status.
}
function refreshPublicationView(){
 if(!profiles.isCurrent())return;
 if((!$('playScreen').hidden||!$('completionScreen').hidden)&&!playableCampaigns().some(c=>c.id===state.activeAdventure)){showMap();return;}
 if(!$('mapScreen').hidden||!$('chooseScreen').hidden)renderMap();else refreshStars();
}
function refreshPublications(){
 if(!cloudAvailable()||!profiles.isCurrent()||!profiles.current().uid)return Promise.resolve();
 if(publicationRequest)return publicationRequest;
 const eligible=campaigns.filter(c=>c.submissionRef);
 if(!eligible.length)return Promise.resolve();
 // Invoke the async read so publication failures cannot affect progress sync.
 publicationRequest=(async()=>{
  let changed=false;const client=await profiles.cloudClient();
  if(!client.getPublication)return;
  await Promise.all(eligible.map(async c=>{
   if(publicationBusy.has(c.id))return;
   const old=C.publicationStatus(c),uid=profiles.current().uid;
   try{
    const status=await window.FirebaseProfiles.withDeadline(client.getPublication(c),4000,'Firebase Firestore','Check adventure publication');
    if(!profiles.isCurrent()||profiles.current().uid!==uid||publicationBusy.has(c.id))return;
    C.rememberPublication(c,status);changed=changed||old!==C.publicationStatus(c);
   }catch(e){
    if(!profiles.isCurrent()||publicationBusy.has(c.id))return;
    if(['permission-denied','unauthenticated','auth/session-mismatch'].includes(e?.code)){C.rememberPublication(c,'unknown');changed=changed||old!==C.publicationStatus(c);}
   }
  }));
  if(changed)refreshPublicationView();
 })().catch(()=>{}).finally(()=>{publicationRequest=null;});
 return publicationRequest;
}
// Publishing is one-way in the game UI; manual Firebase changes preserve saved progress.
function publishAdventure(c){
 if(publicationBusy.has(c.id))return;
 ask('Publish?','Release '+c.title+' to its creator?',async()=>{
  if(publicationBusy.has(c.id)||!profiles.isCurrent())return;
  publicationBusy.add(c.id);publicationErrors.delete(c.id);refreshPublicationView();
  try{
   await publicationRequest;
   await requireAdmin();
   const client=await profiles.cloudClient();
   const status=await window.FirebaseProfiles.withDeadline(client.publishAdventure(c),10000,'Firebase Firestore','Update adventure publication');
   if(profiles.isCurrent())C.rememberPublication(c,status);
  }catch(e){if(profiles.isCurrent())publicationErrors.set(c.id,'Publication failed: '+(['permission-denied','unauthenticated'].includes(e?.code)?'permission error.':navigator.onLine===false?'no internet.':'server error.'));}
  finally{publicationBusy.delete(c.id);refreshPublicationView();void refreshPublications();}
 },{confirmText:'Publish'});
}
function focusChapter(){(!$('completionScreen').hidden?$('completionTitle'):$('sceneTitle')).focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}
function openCampaign(id,push=true){if(!profiles.isCurrent()||!playableCampaigns().some(c=>c.id===id)){history.replaceState(null,'','#map');return showMap(false);}cancelSceneWork();stopVoice();state.activeAdventure=id;P.getAdventure(state,campaign());save();if(push)history.pushState(null,'','#adventure-'+id);renderCurrent();focusChapter();}
function imaginaryIsland(){const status=window.CatalogWorlds.imaginaryStatus(campaigns,id=>P.isComplete(state,id));return {...status,registered:firebase?!!profiles.current().uid:undefined,unlocked:profiles.imaginaryUnlocked(status.eligible)};}
function playableCampaigns(){const visible=C.visibleCampaigns;return imaginaryIsland().unlocked?visible:visible.filter(c=>c.ownerUid===undefined);}
function refreshStars(){const imaginary=imaginaryIsland(),playable=playableCampaigns();$('totalStars').textContent=String(playable.reduce((n,c)=>n+P.stars(state,c.id),0));$('maxStars').textContent=String(playable.reduce((n,c)=>n+c.scenes.length,0));return imaginary;}
// Keep the release menu outside the playable button and out of the card's layout flow.
function releaseMenu(c,done){const menu=node('details',undefined,'personal-release-menu'+(done?' is-complete':'')),trigger=node('summary',undefined,'personal-release-trigger'),panel=node('div',undefined,'personal-release-actions'),action=button('Publish',()=>{menu.open=false;publishAdventure(c);},'secondary');trigger.append(node('span','Beta','personal-release-label'));trigger.setAttribute('aria-label','Beta — publication actions');action.disabled=publicationBusy.has(c.id);panel.append(action);if(publicationErrors.has(c.id)){panel.append(node('p',publicationErrors.get(c.id),'world-description'));menu.open=true;}menu.append(trigger,panel);menu.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){e.stopPropagation();menu.open=false;trigger.focus();}});return menu;}
document.addEventListener('click',e=>{for(const menu of document.querySelectorAll('.personal-release-menu[open]'))if(!menu.contains(e.target))menu.open=false;});
function renderMap(){const imaginary=refreshStars();const playable=playableCampaigns(),active=playable.find(c=>c.id===state.activeAdventure)||playable[0],selected=P.isComplete(state,active.id)?playable.find(c=>!P.isComplete(state,c.id))||active:active,a=state.adventures[selected.id],started=!!a;
$('featuredLabel').textContent=started?'YOUR CURRENT ADVENTURE':'YOUR NEXT ADVENTURE';$('featuredTitle').textContent=selected.icon+' '+selected.title;$('featuredDescription').textContent=selected.subtitle;$('featuredMeta').replaceChildren(difficultyBadge(selected.rating),node('span',` · ${selected.scenes.length} challenges · ${P.stars(state,selected.id)} / ${selected.scenes.length} stars`));$('continueArea').replaceChildren(button(started?'Continue your journey':'Start',()=>openCampaign(selected.id),'primary'),button('Choose a different adventure',()=>showMap()));
function renderCard(c,grid){const earned=P.stars(state,c.id),done=P.isComplete(state,c.id),started=earned>0||!!state.adventures[c.id],card=button('',()=>openCampaign(c.id),'world-card');card.dataset.adventureId=String(c.id);card.style.setProperty('--accent',c.color);const status=C.publicationStatus(c),beta=c.ownerUid!==undefined&&status!=='published',canPublish=beta&&c.submissionRef&&profiles.isAdmin()&&status==='in_creation';if(done)card.classList.add('is-complete');if(c.finalAdventure)card.classList.add('world-card-final');const keepsake=done&&c.personalizedWands?window.WandUI.keepsake(state.adventures[c.id]?.wand):null,teaser=!done&&c.finalAdventure&&c.personalizedWands?window.WandUI.teaser():null;card.setAttribute('aria-label',`${c.title}, ${c.rating}, ${earned} of ${c.scenes.length} stars. ${done?'Completed':started?'In progress':'Not started'}${beta?'. Beta':''}${keepsake?`. ${state.adventures[c.id].wand} Wand earned.`:teaser?'. Complete this adventure to earn your wand.':''}`);const cover=node('span',undefined,'world-cover');cover.append(node('span',c.icon,'world-emoji'));if(beta&&!canPublish)cover.append(node('span','Beta','world-beta-label'));if(done){const mark=node('span',undefined,'world-status');mark.setAttribute('role','img');mark.setAttribute('aria-label','Completed');const ns='http://www.w3.org/2000/svg',icon=document.createElementNS(ns,'svg');icon.setAttribute('viewBox','0 0 26 26');icon.setAttribute('aria-hidden','true');const circle=document.createElementNS(ns,'circle');circle.setAttribute('cx','13');circle.setAttribute('cy','13');circle.setAttribute('r','13');const tick=document.createElementNS(ns,'path');tick.setAttribute('d','M7 13l4 4 8-8');icon.append(circle,tick);mark.append(icon);cover.append(mark);}const copy=node('span',undefined,'world-content'),foot=node('span',undefined,'world-footer');if(c.finalAdventure)copy.append(node('span','THE FINAL ADVENTURE','world-final-label'));copy.append(node('span',c.title,'world-title'),difficultyBadge(c.rating,'adventure-rating'),node('span',c.subtitle,'world-description'));foot.append(node('span',`${earned} / ${c.scenes.length} stars`),node('span',done?'Completed':started?'In progress':'Not started',done?'world-completion':'world-state'));if(keepsake||teaser)copy.append(keepsake||teaser);copy.append(foot);card.append(cover,copy);if(canPublish){const wrap=node('div',undefined,'personal-release-card');wrap.append(card,releaseMenu(c,done));grid.append(wrap);}else grid.append(card);}
const list=$('campaignGrid');list.replaceChildren();for(const world of window.CatalogWorlds.group(playable).filter(w=>w.id!=='imaginary')){const {section,grid}=window.CatalogWorlds.section(world,node,world.adventures.filter(c=>P.isComplete(state,c.id)).length);list.append(section);for(const c of world.adventures)renderCard(c,grid);}
// All registered profiles use the same permanent island unlock for creator access.
const island=window.CatalogWorlds.imaginarySection(imaginary,node);
if(firebase&&!profiles.current().uid){const requirements=island.section.querySelector(".imaginary-requirements"),create=button("Create Profile",()=>window.FirebaseProfileUI.createProfile(),"secondary");create.disabled=connectionUnavailable();requirements?.append(create);if(create.disabled)requirements?.append(node('p','Online profiles are unavailable on your current connection.','map-note'));}list.append(node('hr',undefined,'creator-catalog-separator'),island.section);
if(firebase&&imaginary.unlocked&&profiles.current().uid){
 for(const c of playable.filter(c=>c.ownerUid!==undefined))renderCard(c,island.grid);
 if(!connectionUnavailable()&&invitations.length){
  // The invitation card is sufficient; keep the island banner unchanged.
  for(const idea of invitations){
   const card=node('div',undefined,'creator-catalog-card creator-invitation');
   card.append(node('h3','🎉 Your Idea Has Been Selected!','creator-card-title'),node('strong',idea.title),node('p','Your adventure is one step closer to becoming legendary!','creator-card-description'),button('🪄 Bring Your Story to Life',()=>showFollowUp(idea.submissionRef),'primary'));
   island.grid.append(card);
  }
 }
 // Show new idea creation only when there are no pending invitations.
 const tpl=$('creatorCardTemplate');renderedIdeaLimit=creatorLimit();
  if(connectionUnavailable()&&tpl){
   const card=tpl.content.firstElementChild.cloneNode(true);
   card.querySelector('.creator-card-description').textContent=unavailableMessage;
   card.querySelector('.creator-card-button').disabled=true;
   island.grid.append(card);
  }else if(!invitations.length&&renderedIdeaLimit){
   const card=node('div',undefined,'creator-catalog-card creator-limit');
   card.append(node('h3','🌱 Give Your Idea Time to Grow!','creator-card-title'),node('p',window.AdventureCreator.submissionLimitMessage(renderedIdeaLimit),'creator-card-description'));
   island.grid.append(card);
  }else if(tpl&&!invitations.length){const card=tpl.content.firstElementChild.cloneNode(true);card.querySelector('.creator-card-button').addEventListener('click',()=>showCreator(true));island.grid.append(card);}
}
if(!island.grid.childElementCount)island.grid.remove();
}
function academyStats(){const a=state.adventures[state.activeAdventure],done=campaign().scenes.filter(s=>a?.completedScenes.includes(s.id));return{students:done.reduce((n,s)=>n+(s.students||0),0),spells:done.flatMap(s=>s.spells||[]),abilities:[...new Set(done.flatMap(s=>s.ability?[s.ability]:[]))]};}
function context(){const mine=token,active=()=>mine===token&&profiles.isCurrent()&&!$('playScreen').hidden;return{scope:key(),local,refresh:refreshPuzzle,render:refreshPuzzle,check,feedback:say,get solved(){return isSolved();},scene:current(),active,schedule};}
function personalized(text){const s=current(),w=record().wand;return String(text||'').replaceAll('{chosenWand}',w?'Your '+w+' Wand':'Your wand').replaceAll('{Owner}',!w?'The':w===s.ability?'Your':"Your friend's").replaceAll('{owner}',!w?'the':w===s.ability?'your':"your friend's");}
function successText(p){if(p.type==='grouped-choice')return window.ReflectionActivities.success(p,local().activityState?.choices);return personalized(p.after||current().after);}
function updateChapterProgress(){const c=campaign();refreshStars();const stars=P.stars(state,c.id);$('campaignStars').textContent=`★ ${stars} / ${c.scenes.length}`;$('regularProgressBar').setAttribute('aria-valuemax',String(c.scenes.length));$('regularProgressBar').setAttribute('aria-valuenow',String(stars));$('progressFill').style.width=`${100*stars/c.scenes.length}%`;$('milestones').textContent=`${stars} / ${c.scenes.length} challenges complete`;$('next').hidden=!isSolved();$('next').textContent=index()===c.scenes.length-1?'See your ending':'Continue the story';}
function renderCurrent(){cancelSceneWork();hideScreens();if(!current()){if(P.isComplete(state,state.activeAdventure))return showCompletion(campaign());record().currentScene=campaign().scenes.find(s=>!record().completedScenes.includes(s.id)).id;save();}$('playScreen').hidden=false;layout.update();renderChapter();}
function drawPuzzle(){const p=puzzle(),body=$('puzzleBody');if(current().wand&&campaign().personalizedWands){window.WandUI.choose(body,p,local(),record().wand,isSolved(),check,refreshPuzzle);return;}if(p.mechanic)window.BoardUI.render(p,body,context());else{body.disabled=isSolved()&&p.type!=='inspection';puzzleUI.render(p,body);puzzleUI.placeQuestion(p,body);window.AdventureUI.prepare(body);}}
function renderChapter(){const c=campaign(),s=current(),p=puzzle();$('campaignName').textContent=c.title;$('chapterLabel').replaceChildren(difficultyBadge(c.rating));$('readAloud').hidden=!window.AdventureSpeech.available();$('sceneTitle').textContent=s.title;$('storyText').textContent=personalized(p.story||s.story);setAttribution($('storyText').parentElement,$('storyText'),'storyAttribution','');$('puzzleHeading').textContent='YOUR CHALLENGE';$('rewardLabel').textContent='+1 ★';const instruction=s.instruction??p.instruction??p.prompt;$('puzzlePrompt').textContent=window.AdventureUI.copy(instruction);$('puzzlePrompt').hidden=!instruction;say('');
 const controls=$('puzzleControls');controls.replaceChildren();const listening=node('div');listening.id='puzzleListening';controls.append(listening);if(p.listening&&window.AdventureListening){
  const audio=context();
  // Keep playback evidence in the owning chapter across answer re-renders, never in saved progress.
  if(p.type==='inspection')audio.onClueHeard=()=>{if(!audio.active()||audio.solved)return;const s=audio.local(),I=window.InspectionActivities;s.inspection=I.hear(p,s.inspection||I.initial());};
  window.AdventureListening.render(p.listening,listening,audio);
 }else listening.hidden=true;
 const body=node(p.mechanic?'div':'fieldset');body.id='puzzleBody';body.style.cssText='border:0;padding:0;margin:0;min-width:0';controls.append(body);if(p.mechanic)window.BoardUI.initialize(p,local());viewport=window.PuzzleViewport.create(controls,()=>profiles.isCurrent()&&!$('playScreen').hidden);drawPuzzle();updateChapterProgress();renderHints(p);if(isSolved())renderSolvedState(false);
}
function refreshPuzzle(){const body=$('puzzleBody');if(!body||!viewport||$('playScreen').hidden||!profiles.isCurrent())return;viewport.run(()=>{body.replaceChildren();drawPuzzle();});}
function renderSolvedState(refresh=true){if(refresh)refreshPuzzle();updateChapterProgress();$('helpControls').hidden=true;say(successText(puzzle()),true);if(campaign().personalizedWands)window.WandUI.reward($('feedback'),current(),record().wand);}
function goScene(i){cancelSceneWork();stopVoice();record().currentScene=campaign().scenes[i]?.id??null;save();renderCurrent();focusChapter();}
// Blank text is never a completed answer, even if a puzzle validator accepts it.
function check(value,incorrect){if(isSolved())return;if(value==null||(typeof value==='string'&&!value.trim())){say(incorrect||window.PuzzleFeedback.fallback);return;}const p=puzzle(),valid=p.mechanic?window.BoardUI.validate(p,value):E.validate(p,value);if(valid){if(cloud?.enabled){const next=structuredClone(state);P.complete(next,state.activeAdventure,current().id);if(current().wand)next.adventures[state.activeAdventure].wand=value;try{cloud.recordCompletion(current().id,state.activeAdventure,next);}catch(e){reportProgressError(e);return;}}else{P.complete(state,state.activeAdventure,current().id);if(current().wand)record().wand=value;save();}stopVoice();renderSolvedState();}else{const custom=p.wrongFeedback&&(typeof p.wrongFeedback==='string'?p.wrongFeedback:p.wrongFeedback[String(value)]);say(incorrect||custom||window.PuzzleFeedback.fallback);}}
// Cloud failures are silent for players; device-save failures must still be visible.
const storageWarning='Progress could not be saved in this browser. Check available storage and try again.';
function showStorageWarning(){$('storageNotice').textContent=storageWarning;if(!$('playScreen').hidden)say(storageWarning);}
function clearStorageWarning(){if($('storageNotice').textContent===storageWarning)$('storageNotice').textContent='';}
function reportProgressError(e){if(cloud?.enabled){cloud.reportProgressError(e);return;}showStorageWarning();}
function cloudError(e){return e?.code==='reset'?'Progress changed after a reset. Try the new challenge.':e?.code==='confirm'?'Progress changed. Review it and confirm again.':e?.code==='offline'||e?.code==='auth'?'Connect and sign in again before changing shared progress.':e?.code==='busy'?'Progress is updating. Please try again.':'Progress could not be updated. Your saved progress is kept.';}
function writeLocal(next){if(!profiles.isCurrent())throw Error('Profile changed.');const valid=P.normalize(next),key=P.KEY+profileID,previous=profiles.storage.getItem(key);try{P.save(profileID,valid,profiles.storage);if(profiles.storage.getItem(key)!==JSON.stringify(valid))throw Error('Progress could not be saved.');}catch(error){try{if(previous===null)profiles.storage.removeItem(key);else profiles.storage.setItem(key,previous);}catch(_){}throw error;}state=valid;clearStorageWarning();}
// Shared progress errors use the existing header sync status; retry never repeats a destructive reset.
let resettingAdventure=false;
function restartCampaign(){
 if(resettingAdventure||$('confirmDialog').open)return;
 const id=state.activeAdventure,stillHere=()=>profiles.isCurrent()&&state.activeAdventure===id&&(!$('playScreen').hidden||!$('completionScreen').hidden);
 const setBusy=busy=>{resettingAdventure=busy;for(const name of ['newPlaythrough','completionReplay'])$(name).disabled=busy;};
 ask('Reset this adventure?','This resets only this adventure’s stars and puzzles. Your other adventures stay safe.',async()=>{
  if(!stillHere())return;setBusy(true);
  try{if(!stillHere())return;const next=structuredClone(state);P.resetAdventure(next,id);if(cloud?.enabled)await cloud.change(next,id);else writeLocal(next);if(!stillHere())return;cancelSceneWork();stopVoice();cache=null;renderCurrent();focusChapter();}
  catch(e){if(profiles.isCurrent())reportProgressError(e);}
  finally{setBusy(false);}
 });
}
$('newPlaythrough').addEventListener('click',restartCampaign);$('completionReplay').addEventListener('click',restartCampaign);
function replaceProgress(next,options={}){const finish=()=>{cancelSceneWork();stopVoice();cache=null;showHome();};if(cloud?.enabled)return cloud.change(P.normalize(next),options.adventure).then(finish);writeLocal(next);finish();}
function resetProgress(options){return replaceProgress(P.fresh(),options);}
$('resetAll').addEventListener('click',()=>{if(profiles.isAdmin()||profiles.canViewAdminCatalog?.())return;ask('Reset this profile?',`This clears ${profiles.current().name}’s adventure stars and puzzles. Other profiles and games are unaffected.`,()=>resetProgress());});
function invalidateProfile(){cloud?.stop();creatorUI?.invalidate();followUpUI?.close();invitationRequest++;invitations=[];ideaQuota=null;renderedIdeaLimit='';publicationBusy.clear();publicationErrors.clear();if(!$('creatorScreen').hidden)showHome(false);cancelSceneWork();stopVoice();pending=null;if($('confirmDialog').open)$('confirmDialog').close();}
window.addEventListener('adventure-profile-change',invalidateProfile);
window.addEventListener('storage',event=>{if(event.key==='legendary-adventurers-profiles-v1')invalidateProfile();});
// Home is always available outside the story, including after the final chapter.
for(const id of ['backMap','backHome','completionHome'])$(id).addEventListener('click',()=>showHome());
function showCompletion(c){cancelSceneWork();stopVoice();hideScreens();$('completionScreen').hidden=false;refreshStars();$('completionTitle').textContent='Adventure complete!';$('completionAdventure').textContent=c.icon+' '+c.title;$('completionStars').textContent=`★ ${P.stars(state,c.id)} / ${c.scenes.length}`;$('completionStory').textContent=c.ending;if(c.endingEmphasis&&c.ending.includes(c.endingEmphasis)){const i=c.ending.indexOf(c.endingEmphasis),strong=node('strong',c.endingEmphasis);$('completionStory').replaceChildren(document.createTextNode(c.ending.slice(0,i)),strong,document.createTextNode(c.ending.slice(i+c.endingEmphasis.length)));}window.WandUI.ending($('completionTitle'),$('completionAdventure'),$('completionStory'),c,c.personalizedWands?state.adventures[c.id]?.wand:null,c.personalizedWands?academyStats():null);setAttribution($('completionStory').parentElement,$('completionStory'),'completionAttribution',c.attribution||'');const next=nextAdventure();$('completionNext').hidden=!next;$('completionNextTitle').hidden=!next;$('completionNextTitle').textContent=next?'Next: '+next.title:'';$('completionRead').hidden=!('speechSynthesis'in window);$('completionTitle').focus({preventScroll:true});window.scrollTo({top:0});}
function nextAdventure(){return window.CatalogWorlds.next(playableCampaigns(),campaign().id,id=>P.isComplete(state,id));}
$('completionNext').addEventListener('click',()=>{const c=nextAdventure();if(c)openCampaign(c.id);});$('completionChoose').addEventListener('click',()=>showMap());

window.addEventListener('keydown',event=>{if(!profiles.isCurrent()||layout.isBlocked()||['INPUT','SELECT','TEXTAREA'].includes(document.activeElement.tagName)||$('confirmDialog').open||$('ourStoryDialog').open)return;const d={ArrowUp:'up',ArrowRight:'right',ArrowDown:'down',ArrowLeft:'left'}[event.key];if(d&&!$('playScreen').hidden&&current()&&puzzle().type==='maze'&&!isSolved()){event.preventDefault();puzzleUI.move(d);}});

const hintTexts=p=>window.HintPolicy.authored(key(),p)??current()?.hints??window.HintPolicy.hints(p);
function renderHints(p){const hints=hintTexts(p),n=Math.min(local().hintsShown||0,hints.length);$('helpControls').hidden=isSolved()||!hints.length||p.type==='number-memory';$('hintArea').replaceChildren();for(let i=0;i<n;i++)$('hintArea').append(node('p',`Hint ${i+1}: ${hints[i]}`));$('hint').disabled=n>=hints.length;$('hint').textContent=n>=hints.length?'All hints shown':'Give me a hint';}
$('hint').addEventListener('click',()=>{local().hintsShown=Math.min((local().hintsShown||0)+1,hintTexts(puzzle()).length);renderHints(puzzle());});
function continueStory(){if(!isSolved())return;const c=campaign(),next=index()+1;if(next<c.scenes.length)goScene(next);else if(P.isComplete(state,c.id)){record().currentScene=null;save();showCompletion(c);}else{goScene(c.scenes.findIndex(s=>!record().completedScenes.includes(s.id)));}}
$('next').addEventListener('click',continueStory);
$('readAloud').addEventListener('click',()=>window.AdventureSpeech.speak($('storyText').textContent.trim()));
$('completionRead').addEventListener('click',()=>window.AdventureSpeech.speak([campaign().title,$('completionStory').textContent].join('. ')));
window.addEventListener('pagehide',()=>{cancelSceneWork();stopVoice();});window.addEventListener('pageshow',e=>{if(e.persisted&&!$('playScreen').hidden)renderChapter();});
function route(){const old=location.hash.match(/^#bonus\/([a-z0-9-]+)$/);if(old){const c=C.byRoom(old[1]);history.replaceState(null,'',c?'#adventure-'+c.id:'#map');if(c)openCampaign(c.id,false);else showMap(false);return;}const m=location.hash.match(/^#adventure-(\d+)$/);if(m)openCampaign(Number(m[1]),false);else if(location.hash==='#map')showMap(false);else if(location.hash==='#creator')showCreator(false);else if(/^#follow-up-idea-[a-f0-9]{24}$/.test(location.hash))showFollowUp(location.hash.slice(11),false);else showHome(false);}
window.addEventListener('popstate',route);window.addEventListener('hashchange',route);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!$('chooseScreen').hidden){checkListBuild();refreshInvitations();}});
window.addEventListener('pageshow',event=>{if(event.persisted&&!$('chooseScreen').hidden)checkListBuild();});
function cloudProjection(next,{reset,chapterChanged}){if(reset||chapterChanged){cancelSceneWork();stopVoice();cache=null;if(!$('playScreen').hidden||(firebase&&!$('completionScreen').hidden)){renderCurrent();focusChapter();return;}}refreshStars();if(!$('mapScreen').hidden||!$('chooseScreen').hidden){renderMap();if(!$('chooseScreen').hidden)refreshInvitations();}else if(!$('playScreen').hidden&&current()){updateChapterProgress();if(isSolved()){$('helpControls').hidden=true;const body=$('puzzleBody');if(body?.tagName==='FIELDSET'&&puzzle().type!=='inspection')body.disabled=true;}}}
let copiedTimer=0,syncViewRevision=0,lastAvailability='unknown';
function clearCopyFeedback(){clearTimeout(copiedTimer);$('syncCopyFeedback').textContent='';}
function cloudStatus(s){
 const v=s.view,enabled=s.enabled;
 syncViewRevision++;clearCopyFeedback();
 // Only verified admins (including cached offline roles for diagnostics, not writes) see the Help status.
 const admin=profiles.isAdmin()||profiles.canViewAdminCatalog?.();
 $('syncInline').hidden=!enabled||!admin;
 $('syncStatus').textContent=v.label;$('syncStatus').hidden=!enabled;
 const retry=$('syncRetry');retry.disabled=!v.retry;retry.dataset.tone=v.tone;
 if(v.retry)retry.setAttribute('aria-label',v.label+' — Retry sync');else retry.removeAttribute('aria-label');
 $('syncRetryIcon').toggleAttribute('hidden',!v.retry);$('copySyncError').hidden=!enabled||!v.copy;
 window.dispatchEvent(new Event('adventure-sync-status'));
 const changed=lastAvailability!==s.availability;lastAvailability=s.availability;
 if(changed&&(!$('mapScreen').hidden||!$('chooseScreen').hidden))renderMap();
 if(s.code==='synced'){void refreshPublications();if(changed){void refreshInvitations();void profiles.verifyRemembered().catch(()=>{});}}
}
// Firebase is the sole cloud transport; ordinary localhost tests save locally.
cloud=firebase?window.FirebaseProgress.create({profiles,catalog:campaigns,store:P,getLocal:()=>state,commitLocal:writeLocal,onStatus:cloudStatus,onProjection:cloudProjection,onStorageError:showStorageWarning}):null;
$('syncRetry').addEventListener('click',()=>{if((profiles.isAdmin()||profiles.canViewAdminCatalog?.())&&cloud?.status().view.retry)cloud.syncNow().catch(()=>{});});
$('copySyncError').addEventListener('click',async()=>{
 const owner=cloud,revision=syncViewRevision;if(!(profiles.isAdmin()||profiles.canViewAdminCatalog?.())||!owner?.status().view.copy)return;const text=owner.diagnostics();if(!text)return;
 let message;try{await navigator.clipboard.writeText(text);message='Copied!';}catch(_){message='Copy failed';}
 if(owner!==cloud||revision!==syncViewRevision||!profiles.isCurrent()||!owner.status().view.copy)return;
 clearCopyFeedback();$('syncCopyFeedback').textContent=message;
 copiedTimer=setTimeout(clearCopyFeedback,2000);
});
if(cloud){
 for(const event of ['online','offline'])window.addEventListener(event,()=>{if(document.hidden)cloud.pause();else void cloud.syncNow();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cloud.pause();else void cloud.syncNow();});
 window.addEventListener('adventure-cloud-failure',e=>{cloud.connectionFailed(e.detail);});
}

window.addEventListener('pagehide',event=>{if(event.persisted)cloud?.pause();else cloud?.stop();});window.addEventListener('pageshow',event=>{if(event.persisted&&cloud?.enabled)location.reload();else if(event.persisted&&cloud&&!document.hidden)void cloud.syncNow();});
// Reverify admin actions online; the cached story catalog never authorizes progress overrides.
async function requireAdmin(){
 if(!firebase||!profiles.isAdmin()||!profiles.isCurrent())throw Error('Admin connection required.');
 try{await profiles.refreshAdmin();}catch(e){reportProgressError(e);throw e;}
 if(!profiles.isAdmin()||!profiles.isCurrent())throw Error('Admin connection required.');
}
async function toggleCompletion(id){
 await requireAdmin();
 const c=playableCampaigns().find(c=>c.id===id),next=P.normalize(state);
 if(!c)return;
 if(P.isComplete(next,id)){
  P.resetAdventure(next,id);
  await cloud.change(next,id);
 }else{
  const record=P.getAdventure(next,c);
  record.completedScenes=c.scenes.map(s=>s.id);record.currentScene=null;
  await cloud.additions(next,id);
 }
 refreshStars();renderMap();
}
window.AdventureProgress={connectionUnavailable,toggleCompletion,resetAdminProgress:async()=>{await requireAdmin();return resetProgress();},snapshot:()=>P.normalize(state),challenge:()=>local(),refresh:refreshPuzzle,replace:replaceProgress,reset:resetProgress,confirm:ask,resolved:puzzle,additions:(next,id)=>cloud?.enabled?cloud.additions(next,id):replaceProgress(next),errorMessage:cloudError};
const layout=window.AdventureLayout.create({playScreen:$('playScreen'),notice:$('phoneRotationNotice'),onHome:()=>showHome(),onBlock:stopVoice,onOrientation:()=>window.AdventureSpeech.stop()});
const puzzleUI=window.PuzzleUI.create({$,local,check,current,puzzle,isSolved,key,stopVoice,seed:()=>record().seed,refresh:refreshPuzzle,render:refreshPuzzle,feedback:say,captureActive:()=>{const mine=token;return()=>mine===token&&profiles.isCurrent()&&!$('playScreen').hidden;},schedule});
if(firebase){
 creatorUI=window.AdventureCreatorUI.create({container:$('creatorScreen'),profiles,onBack:()=>showMap(true),onConfirm:ask});
 followUpUI=window.AdventureFollowUpUI.create({container:$('creatorScreen'),profiles,onBack:()=>showMap(true),onCompleted:ref=>{invitationRequest++;invitations=invitations.filter(i=>i.submissionRef!==ref);}});
}
if('scrollRestoration'in history)history.scrollRestoration='manual';
if(cloud){cloudStatus(cloud.status());cloud.start();cloudStatus(cloud.status());}route();
}
// Render from cached profiles and checkpoints first; verification and sync run in the background.
if(window.FirebaseProfileConfig?.enabled){
 const config=window.FirebaseProfileConfig,auth=window.FirebaseProfileAuth.create(config);
 window.AdventureReady=window.FirebaseProfiles.create(window.localStorage,auth,{onChange:()=>window.dispatchEvent(new Event('adventure-profile-change')),onInvalid:()=>location.reload(),legacyGuestKey:config.legacyGuestKey}).then(profiles=>{
  window.AdventureProfiles=profiles;
  window.addEventListener('storage',event=>{if(event.key===window.FirebaseProfiles.META)location.reload();});
  start();void profiles.verifyRemembered().catch(()=>{});return true;
 }).catch(()=>{document.getElementById('storageNotice').textContent='Could not load profiles. Check your connection and reload.';document.getElementById('profileButton').disabled=true;return false;});
}else start();
})();

