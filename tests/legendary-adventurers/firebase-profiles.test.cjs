const {test}=require('node:test'),assert=require('node:assert/strict');
const {create,nameKey,normalizeRegistrationName,TAKEN,META,GUEST,KEY}=require('../../games/legendary-adventurers/firebase-profiles.js');
function fixture(){
 const values=new Map(),users=new Map(),sessions=new Map();
 const storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,String(v)),removeItem:k=>values.delete(k)};
 const auth={restore:async k=>sessions.get(k),register:async(k,email,name)=>{if(users.has(k))throw Object.assign(Error(),{code:'auth/email-already-in-use'});const user={uid:'uid-'+users.size,displayName:name};users.set(k,user);sessions.set(k,user);return user;},login:async(k,email,pin)=>{if(pin!=='123456'||!users.has(k))throw Object.assign(Error(),{code:'auth/invalid-credential'});sessions.set(k,users.get(k));return sessions.get(k);},remove:async k=>sessions.delete(k),observe:async()=>()=>{}};
 return {storage,open:()=>create(storage,auth),auth,users,sessions};
}
test('profile identity and PIN validation',async()=>{
 assert.equal(await nameKey(' Bella 🌈 '),await nameKey('BELLA 🌈'));
 assert.notEqual(await nameKey('Bella 🌈'),await nameKey('Bella 🦄'));
 const maxName='PlayerX '+ '🦒'.repeat(8);
 assert.equal(normalizeRegistrationName(maxName),maxName);
 assert.throws(()=>normalizeRegistrationName('A '+ '🦒'.repeat(9)),/8 emojis or fewer/);
 assert.throws(()=>normalizeRegistrationName(maxName+'🦒'),/too long/);
 assert.throws(()=>normalizeRegistrationName('Player@123'),/English letters/);
 assert.throws(()=>normalizeRegistrationName('玩家'),/English letters/);
 assert.equal(normalizeRegistrationName('  Player   👨‍👩‍👧‍👦  '),'Player 👨‍👩‍👧‍👦');
 const f=fixture(),p=await f.open();
 assert.equal((await p.register('Bella','1234','1234')).ok,false);
 assert.equal((await p.register('Bella','123456','654321')).ok,false);
});
test('guest conversion, remembered profiles, three slots and removal',async()=>{
 const f=fixture();let p=await f.open();
 assert.equal(p.current().name,'Guest');f.storage.setItem(KEY+GUEST,'guest credit');
 assert.equal((await p.register('Magic Unicorn 🦄','012345','012345')).ok,true);
 p=await f.open();const first=p.effectiveKey();assert.equal(f.storage.getItem(KEY+first),'guest credit');assert.equal(f.storage.getItem(KEY+GUEST),null);
 assert.equal((await p.register('Rainbow Dragon 🐉','123456','123456')).ok,true);
 p=await f.open();const second=p.effectiveKey();assert.notEqual(first,second);assert.equal(f.storage.getItem(KEY+second),null);
 assert.equal(p.select('p1').ok,true);p=await f.open();assert.equal(p.effectiveKey(),first);
 assert.equal((await p.register('Star','123456','123456')).ok,true);p=await f.open();assert.equal(p.canAdd(),false);
 assert.equal((await p.remove('p3')).ok,true);p=await f.open();assert.equal(p.effectiveKey(),first);
 assert.equal((await p.remove('p1')).ok,true);p=await f.open();assert.equal(p.effectiveKey(),second);assert.equal(f.storage.getItem(KEY+first),'guest credit');
 assert.equal((await p.remove('p2')).ok,true);p=await f.open();assert.equal(p.current().name,'Guest');assert.equal(f.storage.getItem(KEY+GUEST),null);
 f.storage.setItem(KEY+GUEST,'new guest credit');
 assert.equal((await p.login('Rainbow Dragon 🐉','000000')).ok,false);assert.equal(f.storage.getItem(KEY+GUEST),'new guest credit');
 assert.equal((await p.login('Rainbow Dragon 🐉','123456')).ok,true);p=await f.open();assert.equal(p.effectiveKey(),second);assert.equal(f.storage.getItem(KEY+GUEST),null);
 assert.equal(f.storage.getItem(KEY+first),'guest credit');assert.equal(JSON.parse(f.storage.getItem(META)).profiles.length,1);
});


test('new registration normalizes spaces and preserves legacy logins',async()=>{
 const f=fixture(),legacy='Old@Player  Space',legacyKey=await nameKey(legacy);
 f.users.set(legacyKey,{uid:'legacy-uid',displayName:legacy});
 let p=await f.open();
 assert.equal((await p.login(legacy,'123456')).ok,true);
 p=await f.open();assert.equal(p.current().uid,'legacy-uid');
 assert.equal((await p.register('New  Player','123456','123456')).ok,true);
 p=await f.open();assert.equal(p.current().name,'New Player');
 assert.equal((await p.register('NEW PLAYER','123456','123456')).error,TAKEN);
 const uid=p.current().uid;
 assert.equal((await p.remove(p.current().id)).ok,true);
 p=await f.open();assert.equal((await p.register('new player','123456','123456')).error,TAKEN);
 assert.equal((await p.login('New  Player','123456')).ok,true);
 p=await f.open();assert.equal(p.current().uid,uid);
});

test('cached admin catalog is immediate; confirmed role changes invalidate on sync',async()=>{
 const f=fixture();let admin=true,invalidated=false;
 f.auth.cloud=async()=>({isAdmin:async()=>admin});
 const guest=await f.open();
 await guest.register('Admin player','123456','123456');
 const p=await create(f.storage,f.auth,{onInvalid:()=>{invalidated=true;}});
 assert.equal(p.isAdmin(),false);assert.equal(p.canViewAdminCatalog(),false);
 await p.refreshAdmin();assert.equal(invalidated,true);
 const confirmed=await create(f.storage,f.auth,{onInvalid:()=>{invalidated=true;}});
 assert.equal(confirmed.isAdmin(),false);assert.equal(confirmed.canViewAdminCatalog(),true);
 await confirmed.refreshAdmin();assert.equal(confirmed.isAdmin(),true);
 const cloud=f.auth.cloud;f.auth.cloud=async()=>({isAdmin:async()=>{throw Object.assign(Error('Unavailable'),{code:'unavailable'});}});
 const offline=await f.open();assert.equal(offline.isAdmin(),false);assert.equal(offline.canViewAdminCatalog(),true);
 await assert.rejects(offline.refreshAdmin(),{code:'unavailable'});
 f.auth.cloud=cloud;admin=false;invalidated=false;
 await confirmed.refreshAdmin();assert.equal(confirmed.isAdmin(),false);assert.equal(confirmed.isCurrent(),false);assert.equal(invalidated,true);
 const revoked=await f.open();assert.equal(revoked.canViewAdminCatalog(),false);
});

test('remembered profiles load without waiting for Firebase and preserve local progress',async()=>{
 const f=fixture();const guest=await f.open();
 await guest.register('Local player','123456','123456');
 const saved=await f.open(),key=saved.effectiveKey(),meta=f.storage.getItem(META);
 f.storage.setItem(KEY+key,'saved credit');
 let resolveRestore;
 f.auth.restore=()=>new Promise(resolve=>{resolveRestore=resolve;});
 const local=await create(f.storage,f.auth,{timeoutMs:10000});
 assert.equal(local.effectiveKey(),key);assert.equal(local.isAdmin(),false);
 assert.equal(local.canViewAdminCatalog(),false);assert.equal(local.isCurrent(),true);
 const verification=local.verifyRemembered();
 assert.equal(local.effectiveKey(),key);
 resolveRestore({uid:local.current().uid});
 await verification;
 assert.equal(f.storage.getItem(META),meta);assert.equal(f.storage.getItem(KEY+key),'saved credit');
 f.auth.cloud=async()=>({isAdmin:()=>new Promise(()=>{})});
 const slowRole=await create(f.storage,f.auth,{timeoutMs:10});
 assert.equal(slowRole.effectiveKey(),key);
 await assert.rejects(slowRole.refreshAdmin(),{code:'deadline-exceeded'});
 assert.equal(slowRole.isCurrent(),true);
 f.auth.restore=async()=>null;
 let invalidated=false;
 const stale=await create(f.storage,f.auth,{onInvalid:()=>{invalidated=true;}});
 await stale.verifyRemembered();
 assert.equal(invalidated,true);assert.equal(stale.isCurrent(),false);
 assert.equal((await f.open()).current().name,'Guest');
 assert.equal(f.storage.getItem(KEY+key),'saved credit');
});
