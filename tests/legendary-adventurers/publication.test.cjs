const test=require('node:test'),assert=require('node:assert/strict'),C=require('../../games/legendary-adventurers/adventure-catalog.js');
test('publication gates personal stories, not ownership or progress',()=>{
 const beta=C.campaigns.find(c=>c.id===48),published=C.campaigns.find(c=>c.id===47),owner=beta.ownerUid;
 assert.throws(()=>C.validate([{...published,submissionRef:undefined}]),/Invalid release submission reference/);
 const records=new Map(),profile=uid=>({current:()=>({uid}),isCurrent:()=>true,storage:{getItem:k=>records.get(k)||null,setItem:(k,v)=>records.set(k,v),removeItem:k=>records.delete(k)}});
 const p=profile(owner),admin=profile('admin'),other=profile('other');
 const visible=(uid,asAdmin=false,viewer=p)=>C.visibleFor(uid,C.campaigns,asAdmin,c=>C.publicationStatus(c,viewer)).map(c=>c.id);
 assert(!visible(owner).includes(published.id));assert(!visible(owner).includes(beta.id));assert(visible('admin',true,admin).includes(published.id));
 C.rememberPublication(published,'published',p);assert(visible(owner).includes(published.id));assert(visible('admin',true,admin).includes(beta.id));assert(!visible('other',false,other).includes(beta.id));assert(!visible(null).includes(beta.id));
 assert(C.forOwner(owner).includes(beta));
 assert.equal(C.submissionPublication(beta,{submissionRef:beta.submissionRef,status:'published',publishedAdventureId:999}),'unknown');
 assert.equal(C.submissionPublication(beta,{submissionRef:beta.submissionRef,status:'published',publishedAdventureId:beta.id}),'published');
 C.rememberPublication(beta,'published',p);assert(visible(owner).includes(beta.id));assert(!visible('other',false,other).includes(beta.id));assert.equal(C.publicationStatus(beta,other),'unknown');
 assert.equal(C.publicationStatus(beta,profile(owner)),'published');
 C.rememberPublication(beta,'in_creation',p);assert(!visible(owner).includes(beta.id));assert(C.forOwner(owner).includes(beta));
 C.rememberPublication(beta,'unknown',p);assert(!visible(owner).includes(beta.id));
});

test('returning to Beta keeps the creator’s saved chapter credit',()=>{
 const fs=require('node:fs'),vm=require('node:vm'),beta=C.campaigns.find(c=>c.id===48),owned=C.forOwner(beta.ownerUid),visible=owned.filter(c=>c.id!==beta.id);
 const browser={AdventureCatalog:{ownedCampaigns:owned,visibleCampaigns:visible},AdventureGenerator:{newSeed:()=> 'seed'},structuredClone};
 browser.window=browser;vm.runInNewContext(fs.readFileSync(require.resolve('../../games/legendary-adventurers/progress.js'),'utf8'),browser);
 const P=browser.AdventureStore,s=P.fresh();P.complete(s,beta.id,beta.scenes[0].id);
 assert.deepEqual(Array.from(P.normalize(s).adventures[beta.id].completedScenes),[beta.scenes[0].id]);
});
