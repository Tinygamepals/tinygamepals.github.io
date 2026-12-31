(function(root){
'use strict';
let legacyGuestKey=null;
try{
 const old=JSON.parse(root.localStorage.getItem('legendary-adventurers-profiles-v1'));
 // Only copy an unambiguous single local guest save. Leave original local records untouched.
 if(old?.profiles?.length===1&&!old.profiles[0].adminId&&!old.activeAdmin)legacyGuestKey=old.active;
}catch(_){}
root.FirebaseProfileConfig=Object.freeze({
 ...root.GameFirebase.config,
 legacyGuestKey
});
})(window);
