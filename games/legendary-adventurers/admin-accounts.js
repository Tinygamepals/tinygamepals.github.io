(function(root){'use strict';
// A four-digit client-side convenience lock is bypassable, not authentication.
const accounts=[]; // Local browser tests inject synthetic accounts; production uses Firebase.
async function verify(code,registry=accounts){
 if(typeof code!=='string'||!/^\d{4}$/.test(code))return null;
 const matches=await Promise.all(registry.map(async account=>{
  const bytes=new TextEncoder().encode('legendary-adventurers/admin-code/v1|'+account.id+'|'+code);
  const digest=await root.crypto.subtle.digest('SHA-256',bytes);
  const hex=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('');
  return hex===account.verifier?account:null;
 }));
 return matches.find(Boolean)||null;
}
function importOwner(name,registry=accounts){const word=String(name||'').trim().match(/^[a-z]+/i)?.[0].toLowerCase();return registry.find(a=>a.name===name||a.id===word)?.id||null;}
const api={accounts,verify,importOwner};if(typeof module!=='undefined')module.exports=api;else root.AdminAccounts=api;
})(typeof window!=='undefined'?window:globalThis);
