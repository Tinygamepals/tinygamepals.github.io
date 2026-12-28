import {readFileSync,existsSync,mkdirSync,copyFileSync,readdirSync} from 'node:fs';
import {resolve,join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';
const repo=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const source=join(repo,'games/legendary-adventurers');
const out=resolve(process.argv[2]||'/tmp/legendary-adventurers-build');
if(out===source||source.startsWith(out+'/')||out.startsWith(source+'/'))throw Error('Build outside source directory.');
// Discover executable sources and HTML entry points; no second source manifest.
const isDevOnly=(dir,ent)=>dir===source&&((ent.isDirectory()&&ent.name==='reference')||(!ent.isDirectory()&&ent.name.endsWith('.md')&&ent.name!=='OUR_STORY.md'));
function files(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(ent=>isDevOnly(dir,ent)?[]:ent.isDirectory()?files(join(dir,ent.name)):[join(dir,ent.name)]);}
const sources=files(source);
for(const path of sources.filter(path=>path.endsWith('.html'))){
 const html=readFileSync(path,'utf8');
 for(const tag of html.matchAll(/<(?:script|link|img|audio|video|source)\b[^>]*>/gi)){
  for(const match of tag[0].matchAll(/(?:src|href)=["']([^"']+)["']/gi)){
   const ref=match[1].split(/[?#]/)[0];if(!ref)continue;
   const asset=resolve(dirname(path),ref);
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
// Loader assets are validated just like HTML script references.
for(const path of sources.filter(path=>path.endsWith('.js'))){
 const js=readFileSync(path,'utf8');new vm.Script(js,{filename:path});
 for(const match of js.matchAll(/\blocalAsset\(\s*['"]([^'"]+)['"]\s*\)/g)){
  const ref=match[1].split(/[?#]/)[0],asset=resolve(dirname(path),ref);
  if(!ref.startsWith('./')||!asset.startsWith(source+'/')||!existsSync(asset))throw Error('Invalid loader asset in '+path+': '+ref);
 }
}
JSON.parse(readFileSync(join(source,'game.json'),'utf8'));
function copy(dir,target){mkdirSync(target,{recursive:true});for(const ent of readdirSync(dir,{withFileTypes:true})){if(isDevOnly(dir,ent))continue;const src=join(dir,ent.name),dst=join(target,ent.name);if(ent.isDirectory())copy(src,dst);else copyFileSync(src,dst);}}
copy(source,out);console.log('Static production build verified: '+out);
