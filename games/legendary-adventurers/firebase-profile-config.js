(function(root){
'use strict';
const local=['localhost','127.0.0.1','[::1]'].includes(root.location.hostname),query=new URLSearchParams(root.location.search),preview=local&&query.get('firebaseProfiles')==='1';
let legacyGuestKey=null;
try{
 const old=JSON.parse(root.localStorage.getItem('legendary-adventurers-profiles-v1'));
 // Only copy an unambiguous single local guest save. Keep all legacy records untouched for M1.
 if(old?.profiles?.length===1&&!old.profiles[0].adminId&&!old.activeAdmin)legacyGuestKey=old.active;
}catch(_){}
root.FirebaseProfileConfig=Object.freeze({
 enabled:!local||preview,
 emulator:preview?'http://127.0.0.1:9099':null,
 legacyGuestKey,
 firebase:{apiKey:'AIzaSyAB5S2yd9TpSvMfRgu6TmhoKwCcfuoMjzM',authDomain:'tiny-game-pals.firebaseapp.com',projectId:'tiny-game-pals',storageBucket:'tiny-game-pals.firebasestorage.app',messagingSenderId:'816164035449',appId:'1:816164035449:web:e0ee479bc23e25afd06da8'}
});
})(window);
