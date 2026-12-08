(function(root){
'use strict';let token=0,playing=false,current=null;
function labels(){for(const id of ['readAloud','completionRead']){const b=document.getElementById(id);if(b)b.textContent=playing?'Stop reading':'Read aloud';}}
function stop(opts){
 const wasPlaying=playing;token++;playing=false;current=null;
 if(opts?.cancel!==false&&wasPlaying&&root.speechSynthesis){try{root.speechSynthesis.cancel();}catch(_){}}
 labels();
}
function speak(text,rate=.88){
 if(playing){stop();return;}
 if(root.AdventureListening)root.AdventureListening.stop({cancelSpeech:false});
 stop({cancel:false});
 if(!root.speechSynthesis||typeof root.SpeechSynthesisUtterance!=='function')return;
 const mine=token,u=new root.SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=rate;current=u;
 u.onend=u.onerror=()=>{if(mine!==token)return;playing=false;current=null;labels();};
 playing=true;labels();
 try{root.speechSynthesis.cancel();}catch(_){}
 root.speechSynthesis.speak(u);
}
root.AdventureSpeech={stop,speak,isPlaying:()=>playing};
})(window);
