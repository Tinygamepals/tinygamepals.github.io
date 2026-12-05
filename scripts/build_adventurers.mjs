import {readFileSync,existsSync,mkdirSync,copyFileSync,readdirSync} from 'node:fs';
import {resolve,join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';
const repo=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const source=join(repo,'games/legendary-adventurers');
const out=resolve(process.argv[2]||'/tmp/legendary-adventurers-build');
if(out===source||source.startsWith(out+'/')||out.startsWith(source+'/'))throw Error('Build outside source directory.');
const html=readFileSync(join(source,'index.html'),'utf8');
for(const match of html.matchAll(/(?:src|href)="([^"]+)"/g)){
 const ref=match[1].split('?')[0];if(ref.startsWith('#')||ref==='../../')continue;
 if(ref.includes('://')||ref.startsWith('/')||ref.includes('..')||!existsSync(join(source,ref)))throw Error('Invalid asset: '+ref);
}
for(const name of ['adventure-expansion.js','solo-challenges.js','tiling-puzzles.js','arithmetic-puzzles.js','layer-puzzles.js','tower-puzzles.js','word-puzzles.js','escape-puzzles.js','reasoning-puzzles.js','variety-puzzles.js','escape-ui.js','variety-ui.js','progress-tools.js','progress-ui.js','domain-recovery.js','recover.js','save-check.js','profiles.js','profile-ui.js','engine.js','campaigns.js','generator.js','app.js','bonus-pack.js','bonus-engine.js','bonus-registry.js','adventure-catalog.js','hint-policy.js','adventure-ui.js','isometric-cubes.js','bonus-app.js'])new vm.Script(readFileSync(join(source,name),'utf8'),{filename:name});
JSON.parse(readFileSync(join(source,'game.json'),'utf8'));
function copy(dir,target){mkdirSync(target,{recursive:true});for(const ent of readdirSync(dir,{withFileTypes:true})){const src=join(dir,ent.name),dst=join(target,ent.name);if(ent.isDirectory())copy(src,dst);else copyFileSync(src,dst);}}
copy(source,out);console.log('Static production build verified: '+out);
