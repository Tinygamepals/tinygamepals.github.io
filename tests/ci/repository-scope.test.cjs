const test=require('node:test'),assert=require('node:assert/strict');
const {classify,suites}=require('../../scripts/ci/repository-scope.cjs');
const active=paths=>Object.keys(classify(paths)).filter(k=>classify(paths)[k]);
test('individual games do not trigger unrelated suites',()=>{
 assert.deepEqual(active(['games/legendary-adventurers/engine.js']),['adventurers']);
 assert.deepEqual(active(['games/mafia/game.js']),['mafia']);
 assert.deepEqual(active(['tests/letter-detective/test_browser.py']),['detective']);
 assert.deepEqual(active(['games/hanzi-practice/app.js']),['hanzi']);
 assert.deepEqual(active(['games/doodle-chicken/assets/main.js']),['doodle']);
});
test('shelf and shared dependencies trigger their consumers',()=>{
 assert.deepEqual(active(['home.js']),['detective','shelf']);
 assert.deepEqual(active(['games/mafia/game.json']),['shelf']);
 assert.deepEqual(active(['games/mafia/index.html']),['mafia','shelf']);
 assert.deepEqual(active(['tests/mafia/requirements.txt']),['detective','mafia','hanzi']);
 assert.deepEqual(active(['games/mafia/game.js','games/legendary-adventurers/engine.js']),['adventurers','mafia']);
});
test('documentation is lightweight; unknown and CI changes trigger every suite',()=>{
 assert.deepEqual(active(['games/mafia/AGENTS.md','docs/UI_DESIGN_SPEC.md']),['guidance']);
 assert.deepEqual(active(['.github/workflows/adventurers-tests.yml']),suites);
 assert.deepEqual(active(['shared/new.js']),suites);
});
