const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('../../games/legendary-adventurers/adventure-catalog.js');
const G = require('../../games/legendary-adventurers/generator.js');
const P = require('../../games/legendary-adventurers/progress.js');

const findScene = (wid, sid) => C.campaigns.find(c => c.id === wid).scenes.find(s => s.id === sid);

test('final catalog retirement keeps 30 adventures, 177 stars, and 6 classics with retired IDs absent', () => {
  assert.equal(C.visibleCampaigns.length, 30);
  assert.equal(C.visibleCampaigns.reduce((n, c) => n + c.scenes.length, 0), 177);
  for (const id of [2, 4, 13, 14, 21, 23, 28, 37]) assert(!C.visibleCampaigns.some(c => c.id === id), `retired #${id} must be absent`);
  for (const id of [1, 3, 5, 6, 7, 8]) {
    const c = C.visibleCampaigns.find(x => x.id === id);
    assert(c && c.version === (id===1?3:2), `classic #${id} must match its current version`);
  }
});

test('jug prompts use natural prose without parenthesized capacities', () => {
  for (const [wid, sid] of [[8, 'jug'], [43, 'goblin-market-followup-1'], [38, 'dragon-bath-jugs'], [45, 'syrup-barrels']]) {
    const prompt = findScene(wid, sid).puzzle.prompt;
    assert(!/\(\d+\s*L\)/i.test(prompt), `${wid}:${sid} should not contain parenthesized capacities`);
  }
  assert.equal(
    findScene(8, 'jug').puzzle.prompt,
    'Jug A holds 5 liters, and jug B holds 3 liters. Your goal is to get exactly 4 liters in jug A.\n\nYou may fill either jug, empty it, or pour water from one jug into the other. When pouring, continue until one jug is empty or the other is full.'
  );
});

test('8:silent uses deterministic letter-charades across T, Y, X, M, K and scoped stateVersion reset preserves earned credit', () => {
  const adv = C.campaigns.find(c => c.id === 8);
  const scene = findScene(8, 'silent');
  assert.equal(scene.puzzle.type, 'letter-charades');
  assert.equal(scene.stateVersion, 3);
  assert.equal(scene.students, 5);
  assert.equal(scene.ability, 'Crystal');
  assert.deepEqual(scene.spells, ['Crystal Levitation', 'Shattering Curse']);
  const seen = new Set();
  for (let i = 0; i < 60; i++) {
    const p = G.puzzle(scene, { seed: 'silent-seed-' + i, sceneId: 'silent', mode: 'explorer', adventure: adv });
    seen.add(p.letter);
  }
  assert.deepEqual([...seen].sort(), ['K', 'M', 'T', 'X', 'Y']);

  // Scoped stateVersion reset clears stale scene-local state while preserving completed credit.
  const saved = P.fresh();
  saved.adventures[8] = {
    version: adv.version || 1,
    seed: 'keep-seed',
    currentScene: 'phoenix',
    completedScenes: ['silent'],
    puzzles: { silent: { stateVersion: 2, performanceDone: true } }
  };
  const normalized = P.normalize(saved);
  assert.deepEqual(normalized.adventures[8].completedScenes, ['silent']);
  assert.deepEqual(normalized.adventures[8].puzzles,{});
});

test('Golden Mask hides six objects including four required discoveries',()=>{
 const p=findScene(8,'wizard').puzzle;
 assert.equal(p.displayMode,'single');
 assert.deepEqual(p.objects.map(o=>o.id),['mask','footprints','feather','passage','cookies','records']);
 assert.equal(p.reference,undefined);
 const table=p.objects.find(o=>o.id==='records').table;
 assert.deepEqual(p.requiredEvidence,['mask','feather','passage','records']);
 assert.deepEqual(table.headers,['Teacher','Symbol','Feather','Key']);
 assert.deepEqual(table.rows,[['Quill','☾','Gold','Silver'],['Moss','☾','Leaf','Silver'],['Ember','●','Gold','Silver'],['Mist','☾','Gold','Bronze']]);
 assert.deepEqual(table.rows.filter(r=>r[1]==='☾'&&r[2]==='Gold'&&r[3]==='Silver').map(r=>r[0]),['Quill']);
});

test('all base word-memory item lists stay capped at 10 items or fewer', () => {
  for (const c of C.visibleCampaigns) {
    for (const s of c.scenes) {
      if (s.puzzle && s.puzzle.type === 'memory' && Array.isArray(s.puzzle.items)) {
        assert(s.puzzle.items.length <= 10, `${c.id}:${s.id} memory has ${s.puzzle.items.length} items`);
      }
    }
  }
});
