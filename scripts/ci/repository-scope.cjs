// One scope decision per PR. Unknown/shared changes and incomplete diffs fail open to all suites.
const suites=['adventurers','detective','mafia','hanzi','shelf','guidance','doodle','pagesBuild','pagesTests'];
function classify(changes){
 const result=Object.fromEntries(suites.map(s=>[s,false]));
 const all=()=>suites.forEach(s=>result[s]=true);
 // Entry additions/removals affect game discovery; edits to existing entries do not.
 for(const {filename:p,status} of changes){
  if(typeof p!=='string'||!['added','removed','modified','changed'].includes(status)){all();continue;}
  if(/\.md$/i.test(p)){result.guidance=true;if(p==='games/legendary-adventurers/OUR_STORY.md')result.pagesBuild=true;continue;}
  if(/^\.github\/workflows\/|^scripts\/ci\/|^tests\/ci\//.test(p)){all();continue;}
  if(p==='scripts/check_guidance.py'){result.guidance=true;continue;}
  if(p==='scripts/build_pages.py'||p.startsWith('tests/pages/')){result.pagesBuild=result.pagesTests=true;continue;}
  if(p==='scripts/update_game_index.py'){result.shelf=result.detective=result.pagesBuild=result.pagesTests=true;continue;}
  if(/^(index\.html|home\.js|home\.css|games\.json)$/.test(p)){result.shelf=result.detective=result.pagesBuild=true;continue;}
  if(p.startsWith('tests/game-shelf/')){result.shelf=result.detective=true;continue;}
  if(p.startsWith('tests/mafia/')&&p.endsWith('requirements.txt')){result.mafia=result.detective=result.hanzi=true;continue;}
  const game=p.match(/^games\/([^/]+)\/(.*)$/);
  if(game){
   const [_,slug,file]=game;
   result.pagesBuild=true;
   if(/^(game\.json|cover\.[^/]+)$/.test(file)){result.shelf=true;continue;}
   if(file==='index.html'&&status!=='modified')result.shelf=true;
   const key={'legendary-adventurers':'adventurers','number-detective':'detective','mafia':'mafia','hanzi-practice':'hanzi','doodle-chicken':'doodle'}[slug];
   if(key)result[key]=true;else result.shelf=true;
   continue;
  }
  if(/^tests\/legendary-adventurers\/|^scripts\/(?:provision_family_sync\.cjs|initialize_family_sync\.cjs|run_adventurers_browser\.py|build_adventurers\.mjs|audit_adventurer_diversity\.cjs)$/.test(p)){result.adventurers=true;continue;}
  if(/^tests\/(?:number|letter)-detective\//.test(p)){result.detective=true;continue;}
  if(p.startsWith('tests/mafia/')){result.mafia=true;continue;}
  if(p.startsWith('tests/hanzi-practice/')||p==='scripts/build_hanzi_examples.py'){result.hanzi=true;continue;}
  all();
 }
 return result;
}
module.exports={suites,classify};
