(function(root){'use strict';
// A four-digit client-side convenience lock is bypassable, not authentication.
const accounts=[{"id": "shirley", "name": "Shirley🦒🦒🦒🦒🦒🦒🦒🦒🦒🦒🦒🦒🦒", "verifier": "f99347873185db5f1209d88bc5a98427e87a99b81f61fb07f1441b2c7a690480"}, {"id": "bella", "name": "Bella 🤗🤗🤗🤗🤗🤗🤗🤗🤗🤗", "verifier": "6c81955adeaade1029828a0998d42e5cecd1b2c14626b5ad561f380e1d92dff9"}, {"id": "yuwei", "name": "Yuwei 🍼🍼🍼", "verifier": "ea297cebc901b03ccb215f06076b72152134e9aadeb49ca6d71ddeaf189a9cc1"}];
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
