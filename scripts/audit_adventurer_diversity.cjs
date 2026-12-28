#!/usr/bin/env node
'use strict';
const C=require('../games/legendary-adventurers/adventure-catalog.js');

// Compare complete authored configurations, independent of object key order.
// Generated templates may be reused; challenge variety is reviewed during design.
const fingerprint=p=>JSON.stringify(p,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)
 ?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);

function audit(campaigns=C.campaigns){
 const seen=new Map();
 let stars=0;
 for(const c of campaigns)for(const s of c.scenes){
  stars++;
  if(!s.generator?.fixed)continue;
  for(const p of [s.puzzle,s.challenge,...(s.generator.variants||[])].filter(Boolean)){
   const key=fingerprint(p);
   if(!seen.has(key))seen.set(key,new Set());
   seen.get(key).add(c.id+':'+s.id);
  }
 }
 return{
  adventures:campaigns.length,stars,
  rawDuplicates:[...seen.values()].filter(scenes=>scenes.size>1).map(scenes=>[...scenes])
 };
}
module.exports={audit};
if(require.main===module)console.log(JSON.stringify(audit(),null,2));
