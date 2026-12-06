(function(root){
'use strict';let token=0,playing=false;
function labels(){for(const id of ['readAloud','completionRead']){const b=document.getElementById(id);if(b)b.textContent=playing?'Stop reading':'Read aloud';}}
function stop(){token++;playing=false;if(root.speechSynthesis)root.speechSynthesis.cancel();labels();}
function speak(text,rate=.88){if(playing){stop();return;}stop();if(!root.speechSynthesis)return;const mine=token,u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=rate;u.onend=u.onerror=()=>{if(mine!==token)return;playing=false;labels();};playing=true;labels();root.speechSynthesis.speak(u);}
root.AdventureSpeech={stop,speak};
})(window);
