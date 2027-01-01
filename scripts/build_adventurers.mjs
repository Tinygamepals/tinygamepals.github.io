import {readFileSync,existsSync,mkdirSync,writeFileSync,copyFileSync,readdirSync} from 'node:fs';
import {resolve,join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';
const repo=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const source=join(repo,'games/legendary-adventurers');
const out=resolve(process.argv[2]||'/tmp/legendary-adventurers-build');
if(out===source||source.startsWith(out+'/')||out.startsWith(source+'/'))throw Error('Build outside source directory.');
// Discover executable sources and HTML entry points; no second source manifest.
const isDevOnly=(dir,ent)=>dir===source&&((ent.isDirectory()&&['reference','source'].includes(ent.name))||(!ent.isDirectory()&&ent.name.endsWith('.md')&&ent.name!=='OUR_STORY.md'));
function files(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(ent=>isDevOnly(dir,ent)?[]:ent.isDirectory()?files(join(dir,ent.name)):[join(dir,ent.name)]);}
const sources=files(source);
const client=join(repo,'firebase/client.js');
let usesClient=false,usesTouch=false,usesPortrait=false;
const touch=join(repo,'game-touch.css');
const portrait=join(repo,'game-portrait.js'),portraitShell=join(repo,'game-portrait.html');
for(const path of sources.filter(path=>path.endsWith('.html'))){
 const html=readFileSync(path,'utf8');
 for(const tag of html.matchAll(/<(?:script|link|img|audio|video|source)\b[^>]*>/gi)){
  for(const match of tag[0].matchAll(/(?:src|href)=["']([^"']+)["']/gi)){
   const ref=match[1].split(/[?#]/)[0];if(!ref)continue;
   const asset=resolve(dirname(path),ref);
   if(path===join(source,'index.html')&&ref==='../../firebase/client.js'){
    usesClient=true;
    new vm.Script(readFileSync(client,'utf8'),{filename:client});
    continue;
   }
   // The shared touch policy is a repository asset; keep it in the standalone build too.
   if(path===join(source,'index.html')&&ref==='../../game-touch.css'&&existsSync(touch)){
    usesTouch=true;
    continue;
   }
   // The phone viewport has a shared script and shell, both required in a standalone build.
   if(path===join(source,'index.html')&&ref==='../../game-portrait.js'){
    usesPortrait=true;
    new vm.Script(readFileSync(portrait,'utf8'),{filename:portrait});
    readFileSync(portraitShell,'utf8');
    if(!existsSync(touch))throw Error('Missing portrait shell touch stylesheet');
    continue;
   }
   if(/^(?:[a-z]+:|\/\/|\/)/i.test(ref)||!asset.startsWith(source+'/')||!existsSync(asset))throw Error('Invalid asset in '+path+': '+ref);
  }
 }
 // Standalone recovery pages contain inline scripts too.
 for(const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi))if(!/\bsrc\s*=/i.test(match[1]))new vm.Script(match[2],{filename:path+' (inline)'});
}
// Stylesheets may import component styles and reference local artwork.
for(const path of sources.filter(path=>path.endsWith('.css'))){
 const css=readFileSync(path,'utf8').replace(/\/\*[\s\S]*?\*\//g,'');
 for(const match of css.matchAll(/url\(\s*['"]?([^'")\s]+)['"]?\s*\)/gi)){
  const ref=match[1].split(/[?#]/)[0];if(!ref||ref.startsWith('data:'))continue;
  const asset=resolve(dirname(path),ref);
  if(/^(?:[a-z]+:|\/\/|\/)/i.test(ref)||!asset.startsWith(source+'/')||!existsSync(asset))throw Error('Invalid stylesheet asset in '+path+': '+ref);
 }
}
for(const path of sources.filter(path=>path.endsWith('.js')))new vm.Script(readFileSync(path,'utf8'),{filename:path});
JSON.parse(readFileSync(join(source,'game.json'),'utf8'));
function copy(dir,target){mkdirSync(target,{recursive:true});for(const ent of readdirSync(dir,{withFileTypes:true})){if(isDevOnly(dir,ent))continue;const src=join(dir,ent.name),dst=join(target,ent.name);if(ent.isDirectory())copy(src,dst);else copyFileSync(src,dst);}}
copy(source,out);
// Keep the standalone game build self-contained.
if(usesClient){
 copyFileSync(client,join(out,'firebase-client.js'));
 const entry=join(out,'index.html');
 writeFileSync(entry,readFileSync(entry,'utf8').replace('../../firebase/client.js','firebase-client.js'));
}
if(usesTouch){
 copyFileSync(touch,join(out,'game-touch.css'));
 const entry=join(out,'index.html');
 writeFileSync(entry,readFileSync(entry,'utf8').replace('../../game-touch.css','game-touch.css'));
}
if(usesPortrait){
 copyFileSync(portrait,join(out,'game-portrait.js'));
 // The standalone entry lives at the output root instead of games/legendary-adventurers/.
 writeFileSync(join(out,'game-portrait.html'),readFileSync(portraitShell,'utf8').replace(' data-shell',' data-shell data-standalone'));
 const entry=join(out,'index.html');
 writeFileSync(entry,readFileSync(entry,'utf8').replace('src="../../game-portrait.js"','src="game-portrait.js" data-standalone'));
}
console.log('Static production build verified: '+out);
