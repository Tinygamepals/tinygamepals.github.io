const test=require('node:test'),assert=require('node:assert/strict');
const {classify,suites}=require('../../scripts/ci/repository-scope.cjs');
const active=(paths,modifiedPaths)=>{const scope=classify(paths,modifiedPaths);return Object.keys(scope).filter(k=>scope[k]);};
test('individual games do not trigger unrelated suites',()=>{
 assert.deepEqual(active(['games/legendary-adventurers/engine.js']),['adventurers','pagesBuild']);
 assert.deepEqual(active(['games/mafia/game.js']),['mafia','pagesBuild']);
 assert.deepEqual(active(['tests/letter-detective/test_browser.py']),['detective']);
 assert.deepEqual(active(['games/hanzi-practice/app.js']),['hanzi','pagesBuild']);
 assert.deepEqual(active(['games/doodle-chicken/assets/main.js']),['doodle','pagesBuild']);
 assert.deepEqual(active(['games/block-detectives/game.js']),['pagesBuild','blockDetectives']);
 assert.deepEqual(active(['tests/block-detectives/engine.test.cjs']),['blockDetectives']);
});
test('shelf and shared dependencies trigger their consumers',()=>{
 assert.deepEqual(active(['home.js']),['detective','shelf','pagesBuild']);
 assert.deepEqual(active(['games/mafia/game.json']),['shelf','pagesBuild']);
 const entry='games/legendary-adventurers/index.html';
 assert.deepEqual(active([entry,'games/legendary-adventurers/adventures/51-new-adventure.js'],[entry]),['adventurers','pagesBuild']);
 assert.deepEqual(active([entry]),['adventurers','shelf','pagesBuild']); // Added, removed, renamed or unknown status.
 assert.deepEqual(active([entry,'games/legendary-adventurers/game.json'],[entry]),['adventurers','shelf','pagesBuild']);
 assert.deepEqual(active(['games/dot-battle/index.html'],['games/dot-battle/index.html']),['pagesBuild','dotBattle']);
 assert.deepEqual(active(['tests/mafia/requirements.txt']),['detective','mafia','hanzi']);
 assert.deepEqual(active(['games/mafia/game.js','games/legendary-adventurers/engine.js']),['adventurers','mafia','pagesBuild']);
});
test('unpublished documentation does not trigger suites; unknown and CI changes trigger every suite',()=>{
 assert.deepEqual(active(['docs/UI_DESIGN_SPEC.md']),[]);
 assert.deepEqual(active(['games/dot-battle/POWER_UPS.md']),[]);
 assert.deepEqual(active(['AGENTS.md','games/dot-battle/AGENTS.md','scripts/check_guidance.py']),[]);
 assert.deepEqual(active(['games/dot-battle/patterns.js','games/dot-battle/POWER_UPS.md']),['pagesBuild','dotBattle']);
 assert.deepEqual(active(['.github/workflows/adventurers-tests.yml']),suites);
 assert.deepEqual(active(['shared/new.js']),suites);
});
test('Pages runs for public and build changes, not game tests',()=>{
 assert.deepEqual(active(['tests/legendary-adventurers/catalog.test.cjs']),['adventurers']);
 assert.deepEqual(active(['scripts/build_pages.py']),['pagesBuild']);
 assert.deepEqual(active(['tests/pages/test_fingerprints.py']),['pagesBuild']);
 assert.deepEqual(active(['games/legendary-adventurers/OUR_STORY.md']),['pagesBuild']);
});

test('game tests select only the owning suite, including nested Doodle tests',()=>{
 for(const [folder,suite] of Object.entries({
  'number-detective':'detective','letter-detective':'detective','hanzi-practice':'hanzi',
  'legendary-adventurers':'adventurers','mafia':'mafia','dot-battle':'dotBattle',
  'block-detectives':'blockDetectives'
 }))assert.deepEqual(active(['tests/'+folder+'/example.test.cjs']),[suite]);
 assert.deepEqual(active(['games/doodle-chicken/source/tests/game.browser.ts']),['doodle']);
});
test('Firebase clients share infrastructure but keep their own game rules',()=>{
 assert.deepEqual(active(['games/dot-battle/champions.js','tests/dot-battle/weekly.cjs']),['pagesBuild','dotBattle']);
 assert.deepEqual(active(['games/dot-battle/source/firestore.rules']),['dotBattle']);
 assert.deepEqual(active(['games/legendary-adventurers/source/firestore.rules']),['adventurers']);
 assert.deepEqual(active(['firebase/shared.rules']),['adventurers','dotBattle']);
 assert.deepEqual(active(['firebase/client.js']),['adventurers','pagesBuild','dotBattle']);
});
