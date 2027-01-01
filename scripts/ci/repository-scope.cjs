// One scope decision per PR. Unknown/shared changes and incomplete diffs fail open to all suites.
const suites=['adventurers','detective','mafia','hanzi','shelf','guidance','doodle','pagesBuild','blockDetectives','dotBattle'];
function classify(paths,modifiedPaths=[]){
 const modified=new Set(modifiedPaths);
 const result=Object.fromEntries(suites.map(s=>[s,false]));
 const all=()=>suites.forEach(s=>result[s]=true);
 for(const p of paths){
  if(/\.md$/i.test(p)){result.guidance=true;if(p.startsWith('games/'))result.pagesBuild=true;continue;}
  if(/^\.github\/workflows\/|^scripts\/ci\/|^tests\/ci\//.test(p)){all();continue;}
  if(p==='scripts/check_guidance.py'){result.guidance=true;continue;}
  if(/^game-portrait\.(?:js|html)$/.test(p)){result.adventurers=result.dotBattle=result.pagesBuild=true;continue;}
  if(p==='scripts/build_pages.py'||p.startsWith('tests/pages/')){result.pagesBuild=true;continue;}
  if(/^(index\.html|home\.js|home\.css|games\.json|scripts\/update_game_index\.py)$/.test(p)){result.shelf=result.detective=result.pagesBuild=true;continue;}
  if(p.startsWith('tests/game-shelf/')){result.shelf=result.detective=true;continue;}
  if(p.startsWith('tests/mafia/')&&p.endsWith('requirements.txt')){result.mafia=result.detective=result.hanzi=true;continue;}
  if(p.startsWith('firebase/')){
   result.adventurers=result.dotBattle=true;
   if(p==='firebase/client.js')result.pagesBuild=true;
   continue;
  }
  const game=p.match(/^games\/([^/]+)\/(.*)$/);
  if(game){
   const [_,slug,file]=game;
   if(slug==='doodle-chicken' && file.startsWith('source/tests/')){result.doodle=true;continue;}
   if(file==='source/firestore.rules' && (slug==='dot-battle'||slug==='legendary-adventurers')){
    result[slug==='dot-battle'?'dotBattle':'adventurers']=true;
    continue;
   }
   result.pagesBuild=true;
   if(/^(game\.json|cover\.[^/]+)$/.test(file)){result.shelf=true;continue;}
   // Shelf only uses the existence of each game entry, not its contents.
   if(file==='index.html'&&!modified.has(p))result.shelf=true;
   const key={'legendary-adventurers':'adventurers','number-detective':'detective','mafia':'mafia','hanzi-practice':'hanzi','doodle-chicken':'doodle','block-detectives':'blockDetectives','dot-battle':'dotBattle'}[slug];
   if(key)result[key]=true;else if(file!=='index.html')result.shelf=true;
   continue;
  }
  if(/^tests\/legendary-adventurers\/|^scripts\/(?:provision_family_sync\.cjs|initialize_family_sync\.cjs|run_adventurers_browser\.py|build_adventurers\.mjs|audit_adventurer_diversity\.cjs)$/.test(p)){result.adventurers=true;continue;}
  if(/^tests\/(?:number|letter)-detective\//.test(p)){result.detective=true;continue;}
  if(p.startsWith('tests/dot-battle/')){result.dotBattle=true;continue;}
  if(p.startsWith('tests/block-detectives/')){result.blockDetectives=true;continue;}
  if(p.startsWith('tests/mafia/')){result.mafia=true;continue;}
  if(p.startsWith('tests/hanzi-practice/')||p==='scripts/build_hanzi_examples.py'){result.hanzi=true;continue;}
  all();
 }
 return result;
}
module.exports={suites,classify};
