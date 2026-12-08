(function(root){
'use strict';
const TONES={Low:330,Middle:550,High:880};
let token=0,timers=[],nodes=[],ctx=null,onStopCallback=null;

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
 const cb=onStopCallback;
 onStopCallback=null;
 if(cb)cb();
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

function playTones(sequence,{onStep,onEnd,onError}={}){
 stop();
 const mine=token,toneMs=300,gapMs=190;
 if(!audioContext()){onError?.('unavailable');return false;}
 let i=0;
 function next(){
  if(mine!==token)return;
  if(i>=sequence.length){onStopCallback=null;onEnd?.();return;}
  const name=sequence[i],freq=TONES[name];
  if(!freq||!playSingleTone(freq,toneMs,.22)){onStopCallback=null;onError?.('failed');return;}
  onStep?.(i,name);
  i++;
  timers.push(setTimeout(next,toneMs+gapMs));
 }
 next();
 return true;
}

function speakClip(text,{onStart,onEnd,onError}={}){
 stop();
 const mine=token;
 if(!root.speechSynthesis||typeof root.SpeechSynthesisUtterance!=='function'){onError?.('unavailable');return false;}
 try{
  const u=new root.SpeechSynthesisUtterance(text);
  u.lang='en-US';
  u.rate=0.9;
  u.onend=()=>{if(mine===token){onStopCallback=null;onEnd?.();}};
  u.onerror=()=>{if(mine===token){onStopCallback=null;onError?.('failed');}};
  onStart?.();
  root.speechSynthesis.speak(u);
  return true;
 }catch(_){onError?.('failed');return false;}
}

function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}

function render(listening,box,api){
 if(!listening)return;
 const local=api.local();
 if(!local.listening||typeof local.listening!=='object')local.listening={transcript:{}};
 if(!local.listening.transcript||typeof local.listening.transcript!=='object')local.listening.transcript={};
 const state=local.listening,btn=root.PuzzleControls.button;
 const clips=Array.isArray(listening.clips)?listening.clips:[{id:'main',label:listening.label||'',kind:listening.kind||'speech',text:listening.text,tones:listening.tones}];
 const list=el('div',undefined,'listening-list');
 list.setAttribute('role','group');
 list.setAttribute('aria-label',listening.heading||'Audio clues');

 let playingId=null;
 const playButtons=new Map();

 function setPlaying(id){
  playingId=id;
  for(const [cid,b]of playButtons){
   const active=cid===id;
   b.textContent=active?'Stop':'Listen';
   b.setAttribute('aria-pressed',String(active));
   b.classList.toggle('is-playing',active);
  }
 }

 for(const clip of clips){
  const item=el('div',undefined,'listening-item');
  item.dataset.listeningClip=clip.id;
  const row=el('div',undefined,'listening-row');

  const playBtn=btn('Listen',()=>{
   if(playingId===clip.id){stop();return;}
   if(root.AdventureSpeech)root.AdventureSpeech.stop();
   const fail=()=>{
    setPlaying(null);
    state.transcript[clip.id]=true;api.save();
    transcriptBox.hidden=false;
    toggleBtn.textContent=clip.kind==='tones'?'Hide sound pattern':'Hide transcript';
    toggleBtn.setAttribute('aria-expanded','true');
   };
   const finish=()=>setPlaying(null);
   setPlaying(clip.id);
   onStopCallback=()=>setPlaying(null);
   const ok=clip.kind==='tones'
    ?playTones(clip.tones,{onEnd:finish,onError:fail})
    :speakClip(clip.text,{onEnd:finish,onError:fail});
   if(ok){setPlaying(clip.id);onStopCallback=()=>setPlaying(null);}
  },'secondary listening-play');
  playBtn.dataset.listeningPlay=clip.id;
  playBtn.setAttribute('aria-pressed','false');
  if(clip.label)playBtn.setAttribute('aria-label',`Listen: ${clip.label}`);
  playButtons.set(clip.id,playBtn);

  const show=!!state.transcript[clip.id];
  const toggleBtn=btn(show?(clip.kind==='tones'?'Hide sound pattern':'Hide transcript'):(clip.kind==='tones'?'Sound pattern':'Transcript'),()=>{
   state.transcript[clip.id]=!state.transcript[clip.id];api.save();api.render();
  },'text-button listening-transcript-toggle');
  toggleBtn.dataset.listeningTranscript=clip.id;
  toggleBtn.setAttribute('aria-expanded',String(show));

  if(clip.label)row.append(el('span',clip.label,'listening-clip-label'));
  row.append(playBtn,toggleBtn);
  item.append(row);

  const transcriptBox=el('div',undefined,'listening-transcript');
  transcriptBox.hidden=!show;
  if(clip.kind==='tones'){
   const bars=el('div',undefined,'tone-pattern-fallback');
   bars.setAttribute('aria-label','Visual sound pattern');
   for(const t of clip.tones)bars.append(el('span',t,'tone-bar tone-bar-'+t.toLowerCase()));
   transcriptBox.append(bars);
  }else{
   transcriptBox.append(el('p',clip.text));
  }
  item.append(transcriptBox);
  list.append(item);
 }

 box.append(list);
}

const api={TONES,stop,previewTone,playTones,speakClip,render};
if(typeof module!=='undefined')module.exports=api;else root.AdventureListening=api;
})(typeof window!=='undefined'?window:globalThis);
