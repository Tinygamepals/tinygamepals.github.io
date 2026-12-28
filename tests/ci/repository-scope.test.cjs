const test=require('node:test'),assert=require('node:assert/strict');
const {classify,suites}=require('../../scripts/ci/repository-scope.cjs');
const active=(paths,status='modified')=>{const scope=classify(paths.map(filename=>({filename,status})));return Object.keys(scope).filter(k=>scope[k]);};
test('individual games do not trigger unrelated suites',()=>{
 assert.deepEqual(active(['games/legendary-adventurers/engine.js']),['adventurers','pagesBuild']);
 assert.deepEqual(active(['games/mafia/game.js']),['mafia','pagesBuild']);
 assert.deepEqual(active(['tests/letter-detective/test_browser.py']),['detective']);
 assert.deepEqual(active(['games/hanzi-practice/app.js']),['hanzi','pagesBuild']);
 assert.deepEqual(active(['games/doodle-chicken/assets/main.js']),['doodle','pagesBuild']);
});
test('shelf and shared dependencies trigger their consumers',()=>{
 assert.deepEqual(active(['home.js']),['detective','shelf','pagesBuild']);
 assert.deepEqual(active(['games/mafia/game.json']),['shelf','pagesBuild']);
 assert.deepEqual(active(['games/mafia/index.html']),['mafia','pagesBuild']);
 assert.deepEqual(active(['games/mafia/index.html'],'added'),['mafia','shelf','pagesBuild']);
 assert.deepEqual(active(['games/mafia/index.html'],'removed'),['mafia','shelf','pagesBuild']);
 assert.deepEqual(active(['tests/mafia/requirements.txt']),['detective','mafia','hanzi']);
 assert.deepEqual(active(['games/mafia/game.js','games/legendary-adventurers/engine.js']),['adventurers','mafia','pagesBuild']);
});
test('documentation is lightweight; unknown and CI changes trigger every suite',()=>{
 assert.deepEqual(active(['games/mafia/AGENTS.md','docs/UI_DESIGN_SPEC.md']),['guidance']);
 assert.deepEqual(active(['.github/workflows/adventurers-tests.yml']),suites);
 assert.deepEqual(active(['shared/new.js']),suites);
});
test('Pages builds cover public assets; fingerprint tests cover build changes',()=>{
 assert.deepEqual(active(['games/legendary-adventurers/adventures/51-story.js'],'added'),['adventurers','pagesBuild']);
 assert.deepEqual(active(['tests/legendary-adventurers/catalog.test.cjs']),['adventurers']);
 assert.deepEqual(active(['scripts/build_pages.py']),['pagesBuild','pagesTests']);
 assert.deepEqual(active(['tests/pages/test_fingerprints.py']),['pagesBuild','pagesTests']);
 assert.deepEqual(active(['games/legendary-adventurers/OUR_STORY.md']),['guidance','pagesBuild']);
});
