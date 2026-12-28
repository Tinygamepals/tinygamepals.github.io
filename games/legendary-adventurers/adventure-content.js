(function(root){'use strict';
// The single catalog order serves both Node and the browser.
const modules=[
  "./adventures/1-survival-island.js",
  "./adventures/19-the-crooked-fountain.js",
  "./adventures/20-the-ghost-who-crashed-the-party.js",
  "./adventures/3-haunted-castle.js",
  "./adventures/22-beta-and-the-delivery-disaster.js",
  "./adventures/24-the-upside-down-palace.js",
  "./adventures/5-the-candy-kingdom.js",
  "./adventures/43-the-gingerbread-army.js",
  "./adventures/6-the-cursed-carnival.js",
  "./adventures/7-the-mystery-mansion.js",
  "./adventures/27-the-town-where-time-went-crazy.js",
  "./adventures/8-the-school-of-forbidden-magic.js",
  "./adventures/9-the-moonbase-mail-run.js",
  "./adventures/10-the-firefly-forest.js",
  "./adventures/31-the-snowflake-letter.js",
  "./adventures/11-the-penguin-post-office.js",
  "./adventures/33-the-lantern-towers.js",
  "./adventures/12-the-island-that-disappears.js",
  "./adventures/34-the-stone-bridge.js",
  "./adventures/15-the-clockwork-city.js",
  "./adventures/38-the-naughty-baby-dragons.js",
  "./adventures/16-the-coral-express.js",
  "./adventures/39-the-crystal-lighthouse.js",
  "./adventures/40-the-singing-window.js",
  "./adventures/17-the-library-of-lost-dreams.js",
  "./adventures/18-the-starlight-observatory.js",
  "./adventures/42-the-lantern-gardens.js",
  "./adventures/44-oops-im-a-spy.js",
  "./adventures/45-the-day-it-rained-maple-syrup.js",
  "./adventures/46-my-homework-grew-wings.js",
  "./adventures/47-the-ballerina.js",
  "./adventures/48-the-locked-room.js",
  "./adventures/49-the-castle-made-of-ice-cream.js",
  "./adventures/50-the-funniest-day.js"
];
const campaigns=()=>modules.map(path=>{
 if(typeof module!=='undefined')return require(path);
 const id=Number(path.match(/\/(\d+)-/)[1]),adventure=root.AdventureModules?.[id];
 if(!adventure)throw Error('Adventure module not loaded: '+path);
 return adventure;
});
if(typeof module!=='undefined')module.exports=campaigns();
else {
 root.AdventureModulePaths=Object.freeze(modules);
 // Catalog evaluation occurs after the ordered loader has loaded every adventure.
 let loaded;
 Object.defineProperty(root,'AdventureDefinitions',{get:()=>loaded??(loaded=campaigns())});
}
})(typeof window!=='undefined'?window:globalThis);
