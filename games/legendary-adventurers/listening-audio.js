/**
 * AUTHORITATIVE PUZZLE-FAMILY SPECIFICATIONS
 * General product and UI rules: PRODUCT_GUIDANCE.md, UI_DESIGN_SPEC.md.
 * Update these specifications, implementation and tests together.
 *
 * Audio-only listening
 * **Audio-only listening puzzles:** Listening clues (`listening-audio.js`) render one Listen button (`🔊 Listen`) per clip with unlimited tap-to-restart replay (every tap restarts from the beginning; no Stop toggle, no speed switcher, and no Transcript / Sound pattern / visual tone fallback DOM anywhere). Keep Listen controls outside `<fieldset disabled>` so solved chapters remain replayable. Playback failures show only a neutral accessible retry status (`Couldn't play audio. Tap Listen to try again.`). Story Read aloud and listening audio are mutually interrupting through central session-token invalidation. Tone testing rows use compact single-row layout (`Test: | ♪ Low | ♪ Middle | ♪ High`). Tone-pattern answer choices (`.tone-btn`) are always silent (including when slots are full or during active playback); only explicit `Test:` preview buttons play individual reference tones, and `Test:` buttons never alter the player's answer.
 */
(function(root){
'use strict';
const TONES={Low:330,Middle:550,High:880};
let sessionId=0,timers=[],nodes=[],ctx=null,currentUtterance=null,speechActive=false,activeKey=null,activeError=null,uiRegistry=null,previewRegistry=null;

function audioContext(){
 const AC=root.AudioContext||root.webkitAudioContext;
 if(!AC)return null;
 if(ctx&&ctx.state==='closed')ctx=null;
 if(!ctx)ctx=new AC();
 return ctx;
}

function syncUI(){
 if(uiRegistry){
  for(const [cid,b]of uiRegistry.playButtons){
   if(!b||!b.isConnected)continue;
   const active=Boolean(activeKey&&activeKey.scope===uiRegistry.scope&&activeKey.clipId===cid);
   b.classList.toggle('is-playing',active);
   if(active)b.dataset.playing='true';else delete b.dataset.playing;
  }
  const errEl=uiRegistry.errorEl;
  if(errEl&&errEl.isConnected){
   const msg=activeError&&activeError.scope===uiRegistry.scope?activeError.message:'';
   errEl.textContent=msg;
   errEl.hidden=!msg;
  }
 }
 if(previewRegistry){
  for(const [name,b]of previewRegistry.buttons){
   if(!b||!b.isConnected)continue;
   const active=Boolean(activeKey&&activeKey.scope===previewRegistry.scope&&activeKey.previewTone===name);
   b.classList.toggle('is-playing',active);
   if(active)b.dataset.playing='true';else delete b.dataset.playing;
  }
 }
}

function stop(opts={}){
 const hadSpeech=speechActive||Boolean(root.AdventureSpeech?.isPlaying?.())||Boolean(root.speechSynthesis?.speaking||root.speechSynthesis?.pending);
 if(opts.stopStory!==false&&root.AdventureSpeech?.isPlaying?.())root.AdventureSpeech.stop({cancel:false});
 sessionId++;
 for(const id of timers)clearTimeout(id);
 timers=[];
 for(const n of nodes){try{n.onended=null;n.stop?.();n.disconnect?.();}catch(_){}}
 nodes=[];
 currentUtterance=null;
 speechActive=false;
 activeKey=null;
 if(opts.clearError!==false)activeError=null;
 if(opts.cancelSpeech!==false&&hadSpeech&&root.speechSynthesis){try{root.speechSynthesis.cancel();}catch(_){}}
 syncUI();
}

function failSession(mine,scope,code,onError){
 if(mine!==sessionId)return;
 activeKey=null;
 speechActive=false;
 currentUtterance=null;
 activeError={scope:scope||'default',message:"Couldn't play audio. Tap Listen to try again."};
 syncUI();
 onError?.(code);
}

function scheduleTone(ac,freq,startTime,durSec,gainLevel){
 const osc=ac.createOscillator(),gain=ac.createGain();
 osc.type='triangle';
 osc.frequency.setValueAtTime(freq,startTime);
 gain.gain.setValueAtTime(0.0001,startTime);
 gain.gain.exponentialRampToValueAtTime(gainLevel,startTime+0.02);
 gain.gain.setValueAtTime(gainLevel,Math.max(startTime+0.025,startTime+durSec-0.04));
 gain.gain.exponentialRampToValueAtTime(0.0001,startTime+durSec);
 osc.connect(gain);gain.connect(ac.destination);
 osc.onended=()=>{try{osc.disconnect();gain.disconnect();}catch(_){}};
 osc.start(startTime);osc.stop(startTime+durSec+0.02);
 nodes.push(osc,gain);
 return osc;
}

function resumeAndRun(ac,mine,scope,onError,run){
 if((ac.state==='suspended'||ac.state==='interrupted')&&typeof ac.resume==='function'){
  Promise.resolve(ac.resume()).then(()=>{
   if(mine!==sessionId)return;
   if(ac.state&&ac.state!=='running'){failSession(mine,scope,'suspended',onError);return;}
   run();
  },()=>failSession(mine,scope,'resume-rejected',onError));
  return true;
 }
 if(ac.state&&ac.state!=='running'){failSession(mine,scope,'unavailable',onError);return false;}
 run();
 return true;
}

function previewTone(name,opts={}){
 const freq=TONES[name];
 if(!freq)return false;
 stop();
 const mine=sessionId,scope=opts.scope||'default',ac=audioContext();
 if(!ac){failSession(mine,scope,'unavailable',opts.onError);return false;}
 activeKey=opts.scope?{scope,previewTone:name}:null;
 activeError=null;
 syncUI();
 return resumeAndRun(ac,mine,scope,opts.onError,()=>{
  if(mine!==sessionId)return;
  try{
   let ended=false;
   const finish=()=>{if(ended||mine!==sessionId)return;ended=true;if(activeKey?.previewTone===name)activeKey=null;syncUI();opts.onEnd?.();};
   const osc=scheduleTone(ac,freq,ac.currentTime,0.24,.2);
   osc.onended=()=>{try{osc.disconnect();}catch(_){}finish();};
   timers.push(setTimeout(finish,270));
  }catch(_){failSession(mine,scope,'failed',opts.onError);}
 });
}

function playTones(sequence,{onStep,onEnd,onError,scope,clipId}={}){
 stop();
 const mine=sessionId,effScope=scope||'default';
 const ac=Array.isArray(sequence)&&sequence.length&&sequence.every(n=>TONES[n])?audioContext():null;
 if(!ac){failSession(mine,effScope,'unavailable',onError);return false;}
 activeKey=clipId?{scope:effScope,clipId}:null;
 activeError=null;
 syncUI();
 return resumeAndRun(ac,mine,effScope,onError,()=>{
  if(mine!==sessionId)return;
  try{
   const base=ac.currentTime,toneS=0.3,stepS=0.49;
   let lastOsc=null,ended=false;
   const finish=()=>{if(ended||mine!==sessionId)return;ended=true;activeKey=null;syncUI();onEnd?.();};
   sequence.forEach((name,i)=>{
    const t=base+i*stepS;
    lastOsc=scheduleTone(ac,TONES[name],t,toneS,.22);
    if(onStep)timers.push(setTimeout(()=>{if(mine===sessionId)onStep(i,name);},i*490));
   });
   if(lastOsc)lastOsc.onended=()=>{try{lastOsc.disconnect();}catch(_){}finish();};
   timers.push(setTimeout(finish,Math.round(((sequence.length-1)*stepS+toneS+0.05)*1000)));
  }catch(_){failSession(mine,effScope,'failed',onError);}
 });
}

function speakClip(text,{onStart,onEnd,onError,scope,clipId}={}){
 stop();
 const mine=sessionId,effScope=scope||'default';
 if(!root.speechSynthesis||typeof root.SpeechSynthesisUtterance!=='function'){failSession(mine,effScope,'unavailable',onError);return false;}
 activeKey=clipId?{scope:effScope,clipId}:null;
 activeError=null;
 let started=false,settled=false,failed=false;
 const u=new root.SpeechSynthesisUtterance(text);
 u.lang='en-US';
 u.rate=0.9;
 currentUtterance=u;
 speechActive=true;
 syncUI();
 const wd=setTimeout(()=>{
  if(mine!==sessionId||started||settled||root.speechSynthesis?.speaking)return;
  settled=true;failed=true;
  if(root.speechSynthesis){try{root.speechSynthesis.cancel();}catch(_){}}
  failSession(mine,effScope,'timeout',onError);
 },4500);
 timers.push(wd);
 u.onstart=()=>{if(mine!==sessionId||settled)return;started=true;clearTimeout(wd);onStart?.();};
 u.onend=()=>{
  if(mine!==sessionId||settled)return;
  settled=true;clearTimeout(wd);speechActive=false;currentUtterance=null;activeKey=null;syncUI();onEnd?.();
 };
 u.onerror=()=>{
  if(mine!==sessionId||settled)return;
  settled=true;failed=true;clearTimeout(wd);failSession(mine,effScope,'failed',onError);
 };
 try{
  if(root.speechSynthesis.paused&&typeof root.speechSynthesis.resume==='function')root.speechSynthesis.resume();
  root.speechSynthesis.speak(u);
  return !failed;
 }catch(_){
  settled=true;clearTimeout(wd);failSession(mine,effScope,'failed',onError);
  return false;
 }
}

function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}

function render(listening,box,api){
 if(!listening)return;
 const scope=api?.scope||'default';
 if(activeKey&&activeKey.scope!==scope)stop();
 if(activeError&&activeError.scope!==scope)activeError=null;
 const btn=root.PuzzleControls.button;
 const clips=Array.isArray(listening.clips)?listening.clips:[{id:'main',label:listening.label||'',kind:listening.kind||'speech',text:listening.text,tones:listening.tones}];
 const list=el('div',undefined,'listening-list');
 list.setAttribute('role','group');
 list.setAttribute('aria-label',listening.heading||'Audio clues');
 const playButtons=new Map();

 for(const clip of clips){
  const item=el('div',undefined,'listening-item');
  item.dataset.listeningClip=clip.id;
  const row=el('div',undefined,'listening-row');
  const playBtn=btn('',()=>{
   // Credit a clue only when playback has actually begun (or completed), never on a failed Listen tap.
   const heard=api?.onClueHeard;
   if(clip.kind==='tones')playTones(clip.tones,{scope,clipId:clip.id,onStep:heard?i=>{if(i===0)heard();}:undefined,onEnd:heard});
   else speakClip(clip.text,{scope,clipId:clip.id,onStart:heard,onEnd:heard});
  },'secondary listening-play');
  const icon=el('span','🔊','listening-icon');icon.setAttribute('aria-hidden','true');
  playBtn.append(icon,el('span','Listen'));
  playBtn.dataset.listeningPlay=clip.id;
  playBtn.setAttribute('aria-label',clip.label?`Listen: ${clip.label}`:'Listen');
  playButtons.set(clip.id,playBtn);
  if(clip.label)row.append(el('span',clip.label,'listening-clip-label'));
  row.append(playBtn);
  item.append(row);
  list.append(item);
 }

 const errEl=el('p',undefined,'listening-error');
 errEl.setAttribute('role','status');errEl.setAttribute('aria-live','polite');errEl.hidden=true;
 list.append(errEl);
 uiRegistry={scope,playButtons,errorEl:errEl};
 box.append(list);
 syncUI();
}

function registerPreviews(buttonsMap,scope='default'){
 previewRegistry={scope,buttons:buttonsMap};
 syncUI();
}

function activeSession(){return activeKey?{...activeKey}:null;}

const api={TONES,stop,previewTone,playTones,speakClip,render,registerPreviews,activeSession};
if(typeof module!=='undefined')module.exports=api;else root.AdventureListening=api;
})(typeof window!=='undefined'?window:globalThis);
