(function(root){'use strict';
// The single catalog order serves both Node and the browser; localAsset paths are fingerprinted in Pages.
const localAsset=path=>path;
const modules=[
  localAsset("./adventures/1-survival-island.js"),
  localAsset("./adventures/19-the-crooked-fountain.js"),
  localAsset("./adventures/20-the-ghost-who-crashed-the-party.js"),
  localAsset("./adventures/3-haunted-castle.js"),
  localAsset("./adventures/22-beta-and-the-delivery-disaster.js"),
  localAsset("./adventures/24-the-upside-down-palace.js"),
  localAsset("./adventures/5-the-candy-kingdom.js"),
  localAsset("./adventures/43-the-gingerbread-army.js"),
  localAsset("./adventures/6-the-cursed-carnival.js"),
  localAsset("./adventures/7-the-mystery-mansion.js"),
  localAsset("./adventures/27-the-town-where-time-went-crazy.js"),
  localAsset("./adventures/8-the-school-of-forbidden-magic.js"),
  localAsset("./adventures/9-the-moonbase-mail-run.js"),
  localAsset("./adventures/10-the-firefly-forest.js"),
  localAsset("./adventures/31-the-snowflake-letter.js"),
  localAsset("./adventures/11-the-penguin-post-office.js"),
  localAsset("./adventures/33-the-lantern-towers.js"),
  localAsset("./adventures/12-the-island-that-disappears.js"),
  localAsset("./adventures/34-the-stone-bridge.js"),
  localAsset("./adventures/15-the-clockwork-city.js"),
  localAsset("./adventures/38-the-naughty-baby-dragons.js"),
  localAsset("./adventures/16-the-coral-express.js"),
  localAsset("./adventures/39-the-crystal-lighthouse.js"),
  localAsset("./adventures/40-the-singing-window.js"),
  localAsset("./adventures/17-the-library-of-lost-dreams.js"),
  localAsset("./adventures/18-the-starlight-observatory.js"),
  localAsset("./adventures/42-the-lantern-gardens.js"),
  localAsset("./adventures/44-oops-im-a-spy.js"),
  localAsset("./adventures/45-the-day-it-rained-maple-syrup.js"),
  localAsset("./adventures/46-my-homework-grew-wings.js"),
  localAsset("./adventures/47-the-ballerina.js"),
  localAsset("./adventures/48-the-locked-room.js"),
  localAsset("./adventures/49-the-castle-made-of-ice-cream.js"),
  localAsset("./adventures/50-the-funniest-day.js")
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
