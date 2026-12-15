(function(root){
'use strict';
const Creator=typeof module!=='undefined'?require('./adventure-creator.js'):root.AdventureCreator;
const MESSAGES={
 auth:'Authentication required',
 permission:'Repository permission missing',
 not_configured:'Adventure Creator is not configured',
 missing_label:'Required label unavailable',
 validation:'Request rejected',
 rate_limit:'Rate limited',
 server:'Server unavailable',
 network:'Network error',
 timeout:'Request timed out',
 ambiguous:'Submission outcome unconfirmed',
 invalid:'Unexpected response',
 aborted:'Request cancelled',
};

class CreatorAPIError extends Error{
 constructor(code,{httpStatus=null,ambiguous=false}={}){
  super(MESSAGES[code]||'Submission failed');
  this.name='CreatorAPIError';
  this.code=code;
  this.httpStatus=Number.isInteger(httpStatus)?httpStatus:null;
  this.ambiguous=Boolean(ambiguous);
 }
}

function validateConfig(config){
 if(!config||config.enabled!==true||config.owner!=='Tinygamepals'||config.repo!=='game-progress'){
  throw new CreatorAPIError('not_configured');
 }
}

function create(config,{fetch:request=root.fetch,token,timeout=15000,label=Creator.ISSUE_LABEL,maxPages=20}={}){
 validateConfig(config);
 const base='https://api.github.com/repos/Tinygamepals/game-progress';

 async function sendRequest(method,suffix,{body=null,signal=null,isWrite=false}={}){
  const secret=typeof token==='function'?token():null;
  if(!secret)throw new CreatorAPIError('auth');
  if(signal?.aborted)throw new CreatorAPIError('aborted');
  let httpStatus=null,callerAborted=false,timedOut=false;
  const controller=new AbortController();
  const onAbort=()=>{callerAborted=true;controller.abort();};
  signal?.addEventListener('abort',onAbort,{once:true});
  const timer=setTimeout(()=>{timedOut=true;controller.abort();},timeout);
  try{
   const headers={
    Authorization:'Bearer '+secret,
    Accept:'application/vnd.github+json',
    'X-GitHub-Api-Version':'2022-11-28',
   };
   const options={method,headers,redirect:'error',credentials:'omit',cache:'no-store',signal:controller.signal};
   if(body!==null){headers['Content-Type']='application/json';options.body=JSON.stringify(body);}
   const response=await request(base+suffix,options);
   httpStatus=Number.isInteger(response?.status)?response.status:null;
   if(response?.redirected)throw new CreatorAPIError('invalid',{httpStatus});
   if(!response?.ok){
    let data={};
    try{data=await response.json();}catch(_){}
    const status=response.status;
    if(status===401)throw new CreatorAPIError('auth',{httpStatus});
    if(status===403){
     const remaining=response.headers?.get?.('x-ratelimit-remaining');
     const retry=response.headers?.get?.('retry-after');
     throw new CreatorAPIError(remaining==='0'||retry?'rate_limit':'permission',{httpStatus});
    }
    if(status===404||status===410)throw new CreatorAPIError('not_configured',{httpStatus});
    if(status===422){
     const labelError=Array.isArray(data?.errors)&&data.errors.some(e=>e?.field==='label'||e?.field==='labels'||/label/i.test(String(e?.resource||'')));
     throw new CreatorAPIError(labelError?'missing_label':'validation',{httpStatus});
    }
    if(status===429)throw new CreatorAPIError('rate_limit',{httpStatus});
    if(status>=500)throw new CreatorAPIError(isWrite?'ambiguous':'server',{httpStatus,ambiguous:isWrite});
    throw new CreatorAPIError(isWrite?'ambiguous':'invalid',{httpStatus,ambiguous:isWrite});
   }
   let data;
   try{data=await response.json();}catch(_){
    throw new CreatorAPIError(isWrite?'ambiguous':'invalid',{httpStatus,ambiguous:isWrite});
   }
   const linkHeader=response.headers?.get?.('link')||'';
   return{status:httpStatus,data,linkHeader};
  }catch(err){
   if(err instanceof CreatorAPIError)throw err;
   if(callerAborted)throw new CreatorAPIError('aborted',{httpStatus});
   if(isWrite)throw new CreatorAPIError('ambiguous',{httpStatus,ambiguous:true});
   throw new CreatorAPIError(timedOut?'timeout':'network',{httpStatus});
  }finally{
   clearTimeout(timer);
   signal?.removeEventListener('abort',onAbort);
  }
 }

 async function verifyRepository(signal){
  const {status,data}=await sendRequest('GET','',{signal,isWrite:false});
  if(status!==200||data?.private!==true||data?.full_name!=='Tinygamepals/game-progress'||data?.has_issues!==true){
   throw new CreatorAPIError('not_configured',{httpStatus:status});
  }
  return{private:true,fullName:data.full_name,hasIssues:true};
 }

 async function findIssueByReference(submissionRef,signal){
  if(!Creator.isValidRef(submissionRef))throw new CreatorAPIError('validation');
  for(let page=1;page<=maxPages;page++){
   const {data,linkHeader}=await sendRequest('GET','/issues?state=all&per_page=100&page='+page,{signal,isWrite:false});
   if(!Array.isArray(data))throw new CreatorAPIError('invalid');
   for(const item of data){
    if(!item||item.pull_request)continue;
    if(Creator.bodyMatchesSubmissionRef(item.body,submissionRef)){
     const issueNumber=Number.isInteger(item.number)&&item.number>0?item.number:null;
     const hasRequiredLabel=Array.isArray(item.labels)&&item.labels.some(entry=>(typeof entry==='string'?entry:entry?.name)===label);
     return{found:true,complete:true,issueNumber,state:item.state||'open',hasRequiredLabel};
    }
   }
   const hasNext=/rel=["']?next["']?/i.test(linkHeader)||(!linkHeader&&data.length===100);
   if(!hasNext)return{found:false,complete:true};
  }
  return{found:false,complete:false};
 }

 async function createIssue(payload,signal,{repoVerified=false}={}){
  if(!payload||typeof payload.title!=='string'||typeof payload.body!=='string'||!Creator.isValidRef(payload.submissionRef)){
   throw new CreatorAPIError('validation');
  }
  if(!repoVerified)await verifyRepository(signal);
  const {status,data}=await sendRequest('POST','/issues',{
   body:{title:payload.title,body:payload.body,labels:[label]},
   signal,
   isWrite:true,
  });
  if(status!==201||!Number.isInteger(data?.number)||data.number<=0){
   throw new CreatorAPIError('ambiguous',{httpStatus:status,ambiguous:true});
  }
  const hasRequiredLabel=Array.isArray(data.labels)&&data.labels.some(entry=>(typeof entry==='string'?entry:entry?.name)===label);
  return{confirmed:true,issueNumber:data.number,hasRequiredLabel};
 }

 return{verifyRepository,findIssueByReference,createIssue};
}

const api={CreatorAPIError,validateConfig,create};
if(typeof module!=='undefined')module.exports=api;else root.GitHubIssuesAPI=api;
})(typeof window!=='undefined'?window:globalThis);
