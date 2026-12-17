'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {execFileSync}=require('node:child_process');

// Ordered chapter identities are the sole mandatory adventure invalidation boundary.
function check(before,after,oldRevision,newRevision){
 const previous=new Map(before.map(a=>[a.id,a]));
 let catalogChanged=before.length!==after.length;
 for(const a of after){
  const old=previous.get(a.id),version=a.version??1;
  if(!old){catalogChanged=true;continue;}
  const oldVersion=old.version??1;
  assert.ok(version>=oldVersion,`Adventure ${a.id}: version must not decrease`);
  if(JSON.stringify(old.scenes.map(s=>s.id))!==JSON.stringify(a.scenes.map(s=>s.id)))
   assert.ok(version>oldVersion,`Adventure ${a.id}: ordered chapter IDs changed; increment adventure version`);
  if(version!==oldVersion)catalogChanged=true;
 }
 if(catalogChanged)assert.ok(newRevision>oldRevision,'Increment cloud catalog revision for adventure catalog compatibility changes');
}
const adventure=(ids,version=1)=>({id:1,version,scenes:ids.map(id=>({id}))});
test('structural changes require a version and cloud catalog revision bump',()=>{
 const before=[adventure(['a','b'])];
 for(const ids of [['a','x','b'],['a'],['b','a'],['a','c']]){
  assert.throws(()=>check(before,[adventure(ids)],1,2),/ordered chapter IDs/);
  assert.throws(()=>check(before,[adventure(ids,2)],1,1),/catalog revision/);
  check(before,[adventure(ids,2)],1,2);
 }
});
test('content edits preserve credit; corrective whole-adventure bump is allowed',()=>{
 const before=[adventure(['a','b'])],after=structuredClone(before);
 after[0].scenes[0].puzzle={type:'number'};after[0].scenes[0].story='New story';
 check(before,after,1,1);
 check(before,[adventure(['a','b'],2)],1,2);
 assert.throws(()=>check([adventure(['a'],2)],[adventure(['a'])],2,2),/decrease/);
});
test('PR adventure versions match structural changes against base',{skip:process.env.GITHUB_EVENT_NAME!=='pull_request'},()=>{
 const base=JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH,'utf8')).pull_request.base.sha;
 assert.match(base,/^[0-9a-f]{40}$/);
 const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:16*1024*1024});
 try{git('cat-file','-e',base+'^{commit}');}catch{git('fetch','--no-tags','--depth=1','origin',base);}
 const dir='games/legendary-adventurers',tmp=fs.mkdtempSync(path.join(os.tmpdir(),'adventure-base-'));
 try{
  const files=git('ls-tree','-r','--name-only',base,'--',dir+'/adventures',dir+'/adventure-content.js').trim().split('\n');
  for(const file of files){const dest=path.join(tmp,file.slice(dir.length+1));fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,git('show',base+':'+file));}
  const revision=source=>{const match=source.match(/["']?catalogRevision["']?\s*:\s*(\d+)/);assert.ok(match,'Missing cloud catalog revision');return Number(match[1]);};
  check(require(path.join(tmp,'adventure-content.js')),require('../../'+dir+'/adventure-content.js'),revision(git('show',base+':'+dir+'/cloud-progress-config.js')),revision(fs.readFileSync(path.join(__dirname,'../../',dir,'cloud-progress-config.js'),'utf8')));
 }finally{fs.rmSync(tmp,{recursive:true,force:true});}
});
