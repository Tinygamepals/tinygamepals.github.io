(function(root){'use strict';
// The Pages builder fingerprints literal localAsset() paths (including their children).
const localAsset=path=>path;
// Preserve the old deferred script order while requesting the scripts in parallel.
function load(path){
 const script=document.createElement('script');script.async=false;script.src=path;document.head.append(script);return script;
}
const registry=load(localAsset("./adventure-content.js?v=ballerina-1"));
const before=[
  localAsset("./mirror-activities.js"),
  localAsset("./planning-activities.js?v=periodic-contract"),
  localAsset("./planning-ui.js?v=145"),
  localAsset("./image-activities.js?v=fragment-rotation-equivalence"),
  localAsset("./image-ui.js?v=fragment-contract"),
  localAsset("./position-memory-ui.js?v=134"),
  localAsset("./jug-activities.js?v=88"),
  localAsset("./jug-ui.js?v=134"),
  localAsset("./mechanical-activities.js?v=water-sync-contract"),
  localAsset("./mechanical-ui.js?v=minimum-pipe-repair"),
  localAsset("./reflection-activities.js?v=119"),
  localAsset("./gear-activities.js?v=gear-mesh"),
  localAsset("./gear-ui.js?v=gear-mesh"),
  localAsset("./admin-accounts.js?v=120"),
  localAsset("./firebase-profile-config.js"),
  localAsset("./profiles.js?v=128"),
  localAsset("./firebase-profile-auth.js"),
  localAsset("./firebase-profiles.js"),
  localAsset("./firebase-profile-ui.js"),
  localAsset("./memory-rules.js?v=125"),
  localAsset("./solo-challenges.js?v=125"),
  localAsset("./tiling-puzzles.js?v=fit-tools-disabled"),
  localAsset("./arithmetic-puzzles.js?v=81"),
  localAsset("./layer-puzzles.js?v=121"),
  localAsset("./tower-puzzles.js?v=72"),
  localAsset("./word-puzzles.js?v=39"),
  localAsset("./escape-puzzles.js?v=145"),
  localAsset("./reasoning-puzzles.js?v=81"),
  localAsset("./variety-puzzles.js?v=budget-path"),
  localAsset("./inspection-activities.js?v=125"),
  localAsset("./engine.js?v=minimum-pipe-repair"),
  localAsset("./generator.js?v=adventure-difficulty"),
  localAsset("./board-puzzles.js?v=ballerina-1"),
  localAsset("./board-engine.js?v=side-photo-orientation"),
  localAsset("./board-registry.js?v=block-tiers"),
 ];
const after=[
  localAsset("./adventure-catalog.js?v=magic-periodic-contract"),
  localAsset("./hint-copy.js?v=hints-v4"),
  localAsset("./hint-policy.js?v=hints-v4"),
  localAsset("./adventure-ui.js?v=125"),
  localAsset("./puzzle-feedback.js?v=145"),
  localAsset("./controls.js?v=127"),
  localAsset("./isometric-cubes.js?v=130"),
  localAsset("./progress.js?v=moonstone-1"),
  localAsset("./speech.js?v=125"),
  localAsset("./listening-audio.js?v=115"),
  localAsset("./board-ui.js?v=graph-color-pills"),
  localAsset("./progress-tools.js?v=129"),
  localAsset("./escape-ui.js?v=145"),
  localAsset("./variety-ui.js?v=fit-tools-disabled"),
  localAsset("./activity-ui.js?v=magic-input"),
  localAsset("./inspection-ui.js?v=134"),
  localAsset("./firebase-progress.js"),
  localAsset("./puzzle-dom.js?v=124"),
  localAsset("./mirror-ui.js"),
  localAsset("./puzzle-facts-ui.js?v=timetable-question-above-table"),
  localAsset("./answer-ui.js?v=block-fraction-domino"),
  localAsset("./choice-ui.js?v=129"),
  localAsset("./sequence-ui.js?v=138"),
  localAsset("./maze-ui.js?v=134"),
  localAsset("./puzzle-ui.js?v=134"),
  localAsset("./puzzle-viewport.js?v=127"),
  localAsset("./responsive-layout.js?v=125"),
  localAsset("./catalog-worlds.js"),
  localAsset("./adventure-creator.js?v=3"),
  localAsset("./adventure-creator-ui.js?v=3"),
  localAsset("./adventure-follow-up-ui.js"),
  localAsset("./wand-ui.js?v=reward-colors"),
  localAsset("./app.js?v=ballerina-1-hints-v4"),
  localAsset("./profile-ui.js?v=128"),
  localAsset("./progress-ui.js?v=128"),
  localAsset("./our-story.js"),
 ];
before.forEach(load);
registry.addEventListener('load',()=>{
 [...root.AdventureModulePaths,...after].forEach(load);
});
})(window);
