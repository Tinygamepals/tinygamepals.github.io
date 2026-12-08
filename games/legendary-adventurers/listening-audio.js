(function(root){
'use strict';
const TONES={Low:330,Middle:550,High:880};
let token=0,timers=[],nodes=[],ctx=null;

function audioContext(){
 const AC=root.AudioContext||root.webkitAudioContext;
 if(!AC)return null;
 if(!ctx)ctx=new AC();
 if(ctx.state==='suspended'&&typeof ctx.resume==='function'){try{ctx.resume();}catch(_){}}
 return ctx;
}

function stop(){
 token++;
 for(const id of timers)clearTimeout(id);
 timers=[];
 for(const n of nodes){try{n.stop?.();n.disconnect?.();}catch(_){}}
 nodes=[];
 if(root.speechSynthesis){try{root.speechSynthesis.cancel();}catch(_){}}
}

function playSingleTone(freq,durationMs,gainLevel=.22){
 const ac=audioContext();
 if(!ac)return false;
 try{
  const osc=ac.createOscillator(),gain=ac.createGain(),now=ac.currentTime,dur=durationMs/1000;
  osc.type='triangle';
  osc.frequency.setValueAtTime(freq,now);
  gain.gain.setValueAtTime(0.0001,now);
  gain.gain.exponentialRampToValueAtTime(gainLevel,now+0.02);
  gain.gain.setValueAtTime(gainLevel,Math.max(now+0.025,now+dur-0.04));
  gain.gain.exponentialRampToValueAtTime(0.0001,now+dur);
  osc.connect(gain);gain.connect(ac.destination);
  osc.start(now);osc.stop(now+dur+0.02);
  nodes.push(osc,gain);
  return true;
 }catch(_){return false;}
}

function previewTone(name){
 const freq=TONES[name];
 if(!freq)return false;
 stop();
 return playSingleTone(freq,240,.2);
}

function playTones(sequence,{slow=false,onStep,onEnd,onError}={}){
 stop();
 const mine=token,toneMs=slow?440:280,gapMs=slow?240:180;
 if(!audioContext()){onError?.('unavailable');return false;}
 let i=0;
 function next(){
  if(mine!==token)return;
  if(i>=sequence.length){onEnd?.();return;}
  const name=sequence[i],freq=TONES[name];
  if(!freq||!playSingleTone(freq,toneMs,.22)){onError?.('failed');return;}
  onStep?.(i,name);
  i++;
  timers.push(setTimeout(next,toneMs+gapMs));
 }
 next();
 return true;
}

function speakClip(text,{slow=false,onStart,onEnd,onError}={}){
 stop();
 const mine=token;
 if(!root.speechSynthesis||typeof root.SpeechSynthesisUtterance!=='function'){onError?.('unavailable');return false;}
 try{
  const u=new root.SpeechSynthesisUtterance(text);
  u.lang='en-US';
  u.rate=slow?0.68:0.95;
  u.onend=()=>{if(mine===token)onEnd?.();};
  u.onerror=()=>{if(mine===token)onError?.('failed');};
  onStart?.();
  root.speechSynthesis.speak(u);
  return true;
 }catch(_){onError?.('failed');return false;}
}

function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}

function render(listening,box,api){
 if(!listening)return;
 const local=api.local();
 if(!local.listening||typeof local.listening!=='object')local.listening={slow:false,transcript:{},played:{}};
 const state=local.listening,btn=root.PuzzleControls.button;
 const panel=el('section',undefined,'listening-panel');
 panel.setAttribute('aria-label',listening.heading||'Audio clues');

 const header=el('div',undefined,'listening-header');
 header.append(el('span',listening.heading||'🎧 Listen carefully','listening-title'));
 const speedGroup=el('div',undefined,'listening-speed');
 speedGroup.setAttribute('role','group');speedGroup.setAttribute('aria-label','Playback speed');
 const normalBtn=btn('Normal speed',()=>{state.slow=false;api.save();api.render();},'secondary listening-speed-btn');
 normalBtn.setAttribute('aria-pressed',String(!state.slow));normalBtn.dataset.listeningSpeed='normal';
 const slowBtn=btn('Slower',()=>{state.slow=true;api.save();api.render();},'secondary listening-speed-btn');
 slowBtn.setAttribute('aria-pressed',String(!!state.slow));slowBtn.dataset.listeningSpeed='slow';
 speedGroup.append(normalBtn,slowBtn);
 header.append(speedGroup);
 panel.append(header);

 const status=el('p','','listening-status');
 status.setAttribute('role','status');status.setAttribute('aria-live','polite');

 const clips=Array.isArray(listening.clips)?listening.clips:[{id:'main',label:listening.label||'Secret message',kind:listening.kind||'speech',text:listening.text,tones:listening.tones}];
 const list=el('div',undefined,'listening-clips'+(clips.length>1?' is-multi':''));

 for(const clip of clips){
  const card=el('div',undefined,'listening-clip');
  card.dataset.listeningClip=clip.id;
  if(clips.length>1||clip.label)card.append(el('p',clip.label,'listening-clip-label'));
  const controls=el('div',undefined,'listening-controls');
  const played=!!state.played[clip.id];
  const playBtn=btn(played?'🔁 Replay':'▶ Play',()=>{
   if(root.AdventureSpeech)root.AdventureSpeech.stop();
   state.played[clip.id]=true;api.save();
   playBtn.textContent='🔁 Replay';
   status.textContent=clip.kind==='tones'?'Playing tone pattern…':'Playing message…';
   const fail=()=>{
    status.textContent='Audio playback is unavailable on this browser. Showing the text fallback below.';
    state.transcript[clip.id]=true;api.save();
    transcriptBox.hidden=false;toggleBtn.textContent=clip.kind==='tones'?'Hide sound pattern':'Hide transcript';toggleBtn.setAttribute('aria-expanded','true');
   };
   if(clip.kind==='tones'){
    playTones(clip.tones,{slow:!!state.slow,onEnd:()=>{status.textContent='Tone pattern finished. Tap Replay to hear it again.';},onError:fail});
   }else{
    speakClip(clip.text,{slow:!!state.slow,onEnd:()=>{status.textContent='Message finished. Tap Replay to hear it again.';},onError:fail});
   }
  },'primary listening-play');
  playBtn.dataset.listeningPlay=clip.id;

  const show=!!state.transcript[clip.id];
  const toggleBtn=btn(show?(clip.kind==='tones'?'Hide sound pattern':'Hide transcript'):(clip.kind==='tones'?'Show sound pattern':'Show transcript'),()=>{
   state.transcript[clip.id]=!state.transcript[clip.id];api.save();api.render();
  },'secondary listening-transcript-toggle');
  toggleBtn.dataset.listeningTranscript=clip.id;
  toggleBtn.setAttribute('aria-expanded',String(show));
  controls.append(playBtn,toggleBtn);
  card.append(controls);

  const transcriptBox=el('div',undefined,'listening-transcript');
  transcriptBox.hidden=!show;
  if(clip.kind==='tones'){
   const bars=el('div',undefined,'tone-pattern-fallback');
   bars.setAttribute('aria-label','Visual sound pattern');
   for(const t of clip.tones){
    const bar=el('span',t,'tone-bar tone-bar-'+t.toLowerCase());
    bars.append(bar);
   }
   transcriptBox.append(bars);
  }else{
   transcriptBox.append(el('p',clip.text));
  }
  card.append(transcriptBox);
  list.append(card);
 }

 panel.append(list,status);
 box.append(panel);
}

const api={TONES,stop,previewTone,playTones,speakClip,render};
if(typeof module!=='undefined')module.exports=api;else root.AdventureListening=api;
})(typeof window!=='undefined'?window:globalThis);
