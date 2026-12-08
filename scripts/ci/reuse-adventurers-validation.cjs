// Reuse only successful same-repository PR validation of the exact checkout tree.
// Missing/expired proof or unavailable API always falls back to full validation.
const {execFileSync}=require('node:child_process');
function decodeProof(data){
 const source='import io,json,sys,zipfile; z=zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read())); print(json.dumps(json.loads(z.read("adventurers-tested-tree.json"))))';
 return JSON.parse(execFileSync('python3',['-c',source],{input:Buffer.from(data),maxBuffer:1024*1024,timeout:10000,stdio:['pipe','pipe','pipe']}).toString());
}
async function reuse({github,context,core,readProof=decodeProof}){
 if(context.eventName!=='push'||context.ref!=='refs/heads/main')return false;
 const repo=context.repo,sha=context.sha;
 try{
  const current=await github.rest.git.getCommit({...repo,commit_sha:sha});
  if(current.data.parents[0]?.sha!==context.payload.before)return false;
  const prs=await github.paginate(github.rest.repos.listPullRequestsAssociatedWithCommit,{...repo,commit_sha:sha,per_page:100});
  for(const pr of prs){
   if(!pr.merged_at||pr.merge_commit_sha!==sha||pr.base.ref!=='main'||pr.head.repo?.full_name!==`${repo.owner}/${repo.repo}`)continue;
   const runs=await github.paginate(github.rest.actions.listWorkflowRuns,{...repo,workflow_id:'adventurers-tests.yml',event:'pull_request',head_sha:pr.head.sha,per_page:100});
   for(const run of runs){
    if(run.status!=='completed'||run.conclusion!=='success'||run.head_sha!==pr.head.sha||run.event!=='pull_request')continue;
    const artifacts=await github.paginate(github.rest.actions.listWorkflowRunArtifacts,{...repo,run_id:run.id,per_page:100});
    const artifact=artifacts.find(a=>a.name==='adventurers-tested-tree'&&!a.expired);
    if(!artifact)continue;
    const zip=await github.rest.actions.downloadArtifact({...repo,artifact_id:artifact.id,archive_format:'zip'});
    const proof=readProof(zip.data);
    if(proof.version===1&&proof.run===String(run.id)&&proof.head===pr.head.sha&&proof.tree===current.data.tree.sha){
     core.info(`Exact tree ${proof.tree} already passed PR #${pr.number}: ${run.html_url}`);
     return true;
    }
   }
  }
 }catch(error){core.warning(`Could not verify prior PR validation; running full checks: ${error.message}`);}
 return false;
}
module.exports=reuse;module.exports.decodeProof=decodeProof;
