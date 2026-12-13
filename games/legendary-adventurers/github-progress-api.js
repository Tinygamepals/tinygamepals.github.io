(function(root){'use strict';
const R=typeof module!=='undefined'?require('./sync-rules.js'):root.SyncRules;
function encode(text){const bytes=new TextEncoder().encode(text);let binary='';for(const n of bytes)binary+=String.fromCharCode(n);return btoa(binary);}
function decode(text){if(typeof text!=='string'||text.length>R.MAX_BYTES*1.5||!/^[A-Za-z0-9+/=\s]*$/.test(text))throw new R.SyncError('invalid');const binary=atob(text.replace(/\s/g,''));return new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(binary,c=>c.charCodeAt(0)));}
function configuration(c,id){if(!c.profiles||typeof c.profiles!=='object'||new Set(Object.values(c.profiles).map(p=>p.profileId)).size!==Object.keys(c.profiles).length||!Number.isSafeInteger(c.catalogRevision)||c.catalogRevision<1)throw new R.SyncError('configuration');if(c.owner!=='Tinygamepals'||c.repo!=='game-progress'||c.branch!=='main'||!/^[a-z0-9][a-z0-9-]{0,63}$/.test(c.game)||!Object.values(c.profiles).some(p=>p.profileId===id)||!/^[a-z0-9-]{8,80}$/.test(id))throw new R.SyncError('configuration');}
function safeCause(cause,fallback){if(!(cause instanceof SyntaxError))return cause;const e=new SyntaxError(fallback);if(typeof cause.stack==='string'){const frames=cause.stack.split('\n').slice(1).join('\n');e.stack='SyntaxError: '+fallback+(frames?'\n'+frames:'');}return e;}
function create(config,profileId,{fetch:request=root.fetch,token,timeout=15000,now=Date.now}={}){
 configuration(config,profileId);const path=config.game+'/'+profileId+'.json',base='https://api.github.com/repos/'+config.owner+'/'+config.repo+'/contents/'+path;
 async function call(method,sha,snapshot,signal){
  let httpStatus=null;const secret=token();if(!secret)throw new R.SyncError('auth');const controller=new AbortController(),abort=()=>controller.abort();if(signal?.aborted)throw new R.SyncError('aborted');signal?.addEventListener('abort',abort,{once:true});const timer=setTimeout(abort,timeout);
  try{const headers={Authorization:'Bearer '+secret,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'},options={method,headers,redirect:'error',credentials:'omit',cache:'no-store',signal:controller.signal};
   if(method==='PUT'){if(!/^[a-f0-9]{40}$/.test(sha))throw new R.SyncError('invalid');const text=R.canonical(snapshot);if(new TextEncoder().encode(text).length>R.MAX_BYTES)throw new R.SyncError('invalid');headers['Content-Type']='application/json';options.body=JSON.stringify({message:'Sync game progress',branch:config.branch,sha,content:encode(text)});}
   const response=await request(base+(method==='GET'?'?ref='+encodeURIComponent(config.branch):''),options);
   httpStatus=response.status;if(response.redirected)throw new R.SyncError('invalid');
   if(!response.ok){let data={};try{data=await response.json();}catch(_){}const status=response.status;let code=status===401?'auth':status===404?'missing':status===409?'conflict':status===403?'permission':status===422?'invalid':status===429||status>=500?'retry':'invalid';
    if(status===422&&(data.errors?.some(e=>e.field==='sha')||/sha.*(match|missing|expected)/i.test(data.message||'')))code='conflict';
    if(status===403&&(response.headers.get('x-ratelimit-remaining')==='0'||response.headers.get('retry-after')))code='retry';
    const error=new R.SyncError(code),retry=response.headers.get('retry-after'),reset=response.headers.get('x-ratelimit-reset');error.retryAfter=Math.max(0,retry?(Number.isFinite(Number(retry))?Number(retry)*1000:Date.parse(retry)-now()):reset?Number(reset)*1000-now():0)||0;throw error;
   }
   let data;try{data=await response.json();}catch(cause){throw Object.assign(new R.SyncError(method==='PUT'?'retry':'invalid'),{cause:safeCause(cause,'Invalid response JSON')});}if(method==='GET'){if(data.type!=='file'||data.path!==path||data.encoding!=='base64'||!/^[a-f0-9]{40}$/.test(data.sha)||!Number.isFinite(data.size)||data.size>R.MAX_BYTES)throw new R.SyncError('invalid');let snapshot;try{const text=decode(data.content);if(new TextEncoder().encode(text).length!==data.size)throw Error();snapshot=JSON.parse(text);}catch(cause){throw Object.assign(new R.SyncError('invalid'),{cause:safeCause(cause,'Invalid progress JSON')});}return{snapshot,sha:data.sha,method,httpStatus};}
   if(!/^[a-f0-9]{40}$/.test(data.content?.sha||''))throw new R.SyncError('retry');return{sha:data.content.sha};
  }catch(e){const error=e instanceof R.SyncError?e:Object.assign(new R.SyncError(signal?.aborted?'aborted':'retry'),{cause:e});error.method=method;error.httpStatus=httpStatus;throw error;}finally{clearTimeout(timer);signal?.removeEventListener('abort',abort);}
 }
 return{get:signal=>call('GET',null,null,signal),put:(sha,snapshot,signal)=>call('PUT',sha,snapshot,signal)};
}
const api={create,configuration,encode,decode};if(typeof module!=='undefined')module.exports=api;else root.GitHubProgressAPI=api;
})(typeof window!=='undefined'?window:globalThis);
