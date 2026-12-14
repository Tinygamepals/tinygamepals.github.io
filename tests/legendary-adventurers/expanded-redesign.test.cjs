'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const C = require('../../games/legendary-adventurers/adventure-catalog.js');
const G = require('../../games/legendary-adventurers/generator.js');
const E = require('../../games/legendary-adventurers/engine.js');
const B = require('../../games/legendary-adventurers/board-engine.js');
const EP = require('../../games/legendary-adventurers/escape-puzzles.js');
const VP = require('../../games/legendary-adventurers/variety-puzzles.js');
const PA = require('../../games/legendary-adventurers/planning-activities.js');
const MA = require('../../games/legendary-adventurers/mechanical-activities.js');
const GA = require('../../games/legendary-adventurers/gear-activities.js');
const IA = require('../../games/legendary-adventurers/image-activities.js');
const TP = require('../../games/legendary-adventurers/tiling-puzzles.js');
const WP = require('../../games/legendary-adventurers/word-puzzles.js');
const H = require('../../games/legendary-adventurers/hint-policy.js');
const Store = require('../../games/legendary-adventurers/progress.js');
const SyncRules = require('../../games/legendary-adventurers/sync-rules.js');
const ProdConfig = require('../../games/legendary-adventurers/cloud-progress-config.js');
const Feedback = require('../../games/legendary-adventurers/puzzle-feedback.js');
const Audit = require('../../scripts/audit_adventurer_diversity.cjs');

const adv = id => C.visibleCampaigns.find(c => c.id === id);
const room = id => C.rooms.find(r => r.id === id);
const runtime = (id, sid, mode = 'explorer', seed = 'expanded-check') => {
  const c = adv(id);
  const s = c.scenes.find(q => q.id === sid);
  return G.puzzle(s, { seed, sceneId: `${id}:${sid}`, mode, adventure: c });
};

test('seven-adventure redesign catalog contract, 30/177 totals, 46 rooms, catalogRevision 3, and listening isolation hold', () => {
  assert(C.validate());
  assert.equal(C.visibleCampaigns.length, 30);
  assert.equal(C.visibleCampaigns.reduce((n, c) => n + c.scenes.length, 0), 177);
  assert.equal(C.rooms.length, 46);
  assert.equal(ProdConfig.catalogRevision, 3);
  assert.equal(new Set(C.visibleCampaigns.map(c => c.icon)).size, 30);

  const spec = [
    { id: 42, title: 'The Garden That Grew Overnight', subtitle: 'Stop a gardening machine before it grows an entire forest.', guide: 'Detective Whiskers', rating: 'Legendary 🔥🔥', scenes: ['kingdom-split', 'kingdom-split-followup-1', 'seed-rescue-route', 'kingdom-split-followup-2'] },
    { id: 33, title: "The Airship That Wouldn't Land", subtitle: 'Untangle the signals before two airships run out of patience.', guide: 'Mango the monkey', rating: 'Legendary 🔥🔥', scenes: ['tower-network', 'tower-network-followup-1', 'airship-platform-supports', 'tower-network-followup-2', 'airship-docking-schedule'] },
    { id: 39, title: 'The Lighthouse That Shone Backward', subtitle: 'Guide a lost supply ship through the fog.', guide: 'Professor Pickles', rating: 'Expert 🔥', scenes: ['crystal-reactor', 'crystal-reactor-followup-1', 'lighthouse-storage-chart', 'crystal-reactor-followup-2'] },
    { id: 17, title: 'The Library of Lost Dreams', subtitle: 'Put runaway dreams back into their own books.', guide: 'Bookmark the sleepy owl', rating: 'Expert 🔥', scenes: ['lock', 'pages', 'key', 'spell', 'ending'] },
    { id: 19, title: 'The Crooked Fountain', subtitle: 'Rescue a runaway toothbrush from a very silly fountain.', guide: 'Professor Pickles', rating: 'Explorer', scenes: ['rune-floor', 'rune-floor-followup-1', 'rune-floor-followup-2'] },
    { id: 9, title: 'The Moon Boot Mystery', subtitle: 'Find a missing moon boot before the rocket leaves.', guide: 'Nia the astronaut mouse', rating: 'Explorer', scenes: ['mailbags', 'cargo', 'snacks', 'friend', 'launch'] },
    { id: 11, title: 'The Runaway Penguin Sled', subtitle: 'Catch a runaway parcel sled before the snow café opens.', guide: 'Pip the penguin postmaster', rating: 'Explorer', scenes: ['stamps', 'packing', 'cocoa', 'sign', 'welcome'] },
  ];

  for (const exp of spec) {
    const c = adv(exp.id);
    assert.equal(c.version, 2, `adventure ${exp.id} must be v2`);
    assert.equal(c.title, exp.title);
    assert.equal(c.subtitle, exp.subtitle);
    assert.equal(c.guide, exp.guide);
    assert.equal(c.rating, exp.rating);
    assert.deepEqual(c.scenes.map(s => s.id), exp.scenes);
    for (const s of c.scenes) {
      const pe = runtime(exp.id, s.id, 'explorer');
      assert(H.hints(pe).length >= 2, `${exp.id}:${s.id} must have >= 2 hints`);
      if (exp.id !== 17 || !['lock', 'pages'].includes(s.id)) {
        assert.deepEqual(pe, runtime(exp.id, s.id, 'challenge'), `${exp.id}:${s.id} mode parity`);
      }
    }
  }

  for (const c of C.visibleCampaigns) {
    if (c.id === 44) continue;
    for (const s of c.scenes) {
      for (const mode of ['explorer', 'challenge']) {
        const p = runtime(c.id, s.id, mode);
        assert(!p.listening, `${c.id}:${s.id} must not use listening`);
        assert(!p.audioClues, `${c.id}:${s.id} must not use audioClues`);
      }
    }
  }
});

test('ID 42 Garden: partition kept, moon-seed-shop optimum 4, unique exact-20 pumpkin route, Legendary 5x4 tile-fit', () => {
  // Ch 1 unchanged 5x4 partition
  const part = room('kingdom-split');
  assert.deepEqual([part.data.width, part.data.height], [5, 4]);
  assert.equal(B.solve(part).examples.length, 120);

  // Ch 2 moon-seed-shop resource_optimization (internal schema keys sparks/moons/eggs, UI resourceNames copy)
  const shop = room('moon-seed-shop');
  const sceneShop = adv(42).scenes[1];
  const queue = [{ state: B.initial(shop), steps: 0 }];
  const seen = new Set();
  let bestSeeds = 0;
  while (queue.length) {
    const cur = queue.shift();
    const k = JSON.stringify(cur);
    if (seen.has(k)) continue;
    seen.add(k);
    bestSeeds = Math.max(bestSeeds, cur.state.eggs);
    for (let i = 0; i < 3; i++) {
      const nxt = B.apply(shop, cur.state, { kind: 'trade', index: i });
      if (JSON.stringify(nxt) !== JSON.stringify(cur.state)) queue.push({ state: nxt, steps: cur.steps + 1 });
    }
  }
  assert.equal(bestSeeds, 4);
  assert.equal(B.solve(shop).optimum, 4);
  assert(B.validate(shop, { sparks: 4, moons: 0, eggs: 4 }));
  assert(B.validate(shop, { sparks: 1, moons: 2, eggs: 4 }));
  assert(!B.validate(shop, { sparks: 0, moons: 0, eggs: 3 }));
  assert.equal(sceneShop.widgetCopy.resourceNames.spark, 'sparks');
  assert.equal(sceneShop.widgetCopy.resourceNames.moon, 'moon tokens');
  assert.equal(sceneShop.widgetCopy.resourceNames.egg, 'moon seeds');
  assert.equal(sceneShop.widgetCopy.eggName, 'moon seed');

  // Ch 3 seed-rescue-route: 20 monotone paths, unique exact cost 20, visible running sum
  const route = runtime(42, 'seed-rescue-route');
  assert.equal(route.type, 'score-path');
  assert.equal(route.budget, 20);
  assert.notEqual(route.hideRunningSum, true);
  assert.equal(route.width,4);assert.equal(route.height,4);
  const paths = [];
  function walk(at, path, cost) {
    if (at === 15) { paths.push({ path, cost }); return; }
    const x = at % 4, y = Math.floor(at / 4);
    if (x < 3) walk(at + 1, [...path, at + 1], cost + route.grid[at + 1].value);
    if (y < 3) walk(at + 4, [...path, at + 4], cost + route.grid[at + 4].value);
  }
  walk(0, [0], 0);
  assert.equal(paths.length, 20);
  const exact20 = paths.filter(p => p.cost === 20);
  assert.deepEqual(exact20.map(p => p.path), [[0, 4, 5, 9, 10, 11, 15]]);
  assert.deepEqual(VP.budgetRoute(route), [0, 4, 5, 9, 10, 11, 15]);
  assert(E.validate(route, [0, 4, 5, 9, 10, 11, 15]));
  assert(!E.validate(route, [0, 4, 8, 9, 10, 11, 15]));

  // Ch 4 kingdom-split-followup-2: Legendary 5x4 tile-fit, 5 tetrominoes, >= 4 distinct families
  const fit = runtime(42, 'kingdom-split-followup-2');
  assert.equal(fit.type, 'tile-fit');
  assert.equal(fit.width, 5);
  assert.equal(fit.height, 4);
  assert.equal(fit.pieces.length, 5);
  assert(fit.pieces.every(p => p.shape.length === 4));
  const canon = shape => JSON.stringify([0, 1, 2, 3].map(r => TP.variants(shape, r)).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)))[0]);
  assert(new Set(fit.pieces.map(p => canon(p.shape))).size >= 4);
  const sols = TP.solve(fit, { limit: 4 }).solutions;
  assert(sols.length >= 1);
  assert(E.validate(fit, sols[0]));
  assert(!E.validate(fit, Array(20).fill(fit.pieces[0].id)));
});

test('ID 33 Airship: 17-cube unique platform supports, 7-station cycle (31->B), unique two-leg shuttle B+E', () => {
  // Ch 3 airship-platform-supports: 4^7 search
  const sup = room('airship-platform-supports');
  const d = sup.data;
  const occ = [];
  d.footprint.forEach((r, y) => r.forEach((v, x) => { if (v) occ.push([x, y]); }));
  assert.equal(occ.length, 7);
  const found = [];
  for (let mask = 0; mask < (1 << 14); mask++) {
    const h = d.footprint.map(r => r.map(() => 0));
    let sum = 0;
    occ.forEach(([x, y], i) => {
      const v = 1 + ((mask >> (i * 2)) & 3);
      h[y][x] = v;
      sum += v;
    });
    if (sum !== d.cubeCount) continue;
    const frontOk = d.front.every((m, x) => Math.max(...h.map(r => r[x])) === m);
    const sideOk = d.side.every((m, y) => Math.max(...h[y]) === m);
    if (frontOk && sideOk) found.push(h);
  }
  assert.deepEqual(found, [[[1, 3, 3], [1, 0, 2], [0, 3, 4]]]);
  assert(B.validate(sup, { heights: found[0], total: 17 }));

  // Ch 4 airship-landing-sign: 7 stations A,B,C,B,D,C,B, 38 moves, -8, +6 -> B
  const sign = room('airship-landing-sign');
  assert.deepEqual(sign.data.cycle, ['A', 'B', 'C', 'B', 'D', 'C', 'B']);
  assert.equal(sign.data.moves, 38);
  assert.deepEqual(sign.data.offsets, [-8, 6]);
  assert.equal(sign.data.cycle[(38 - 8 + 6) % 7], 'B');
  assert.equal(B.solve(sign).examples[0].station, 'B');
  assert(B.validate(sign, { station: 'B' }));
  assert(!B.validate(sign, { station: 'C' }));

  // Ch 5 airship-docking-schedule: unique B+E
  const sched = runtime(33, 'airship-docking-schedule');
  assert.deepEqual(PA.transferChoices(sched), [['B', 'E']]);
  assert(PA.validate(sched, { version: 1, choices: ['B', 'E'], history: [] }));
  for (const [a, b] of [['A', 'D'], ['A', 'E'], ['B', 'D'], ['C', 'D'], ['C', 'E'], ['B', 'F'], ['C', 'F']]) {
    assert(!PA.validate(sched, { version: 1, choices: [a, b], history: [] }), `${a}+${b} must fail`);
  }
});

test('ID 39 Lighthouse: unique right-edge reflection and LENSES coordinate decode', () => {
  const mir = room('lighthouse-mirror');
  assert.deepEqual(mir.data.grid, ['.AD', 'B..', 'CDA']);
  const cells = mir.data.grid.flatMap(row => [...row].reverse());
  assert.deepEqual(cells, ['D', 'A', '.', '.', '.', 'B', 'A', 'D', 'C']);
  assert(B.validate(mir, { cells }));
  assert(!B.validate(mir, { cells: ['.', 'A', 'D', 'B', '.', '.', 'C', 'D', 'A'] }));

  const chart = room('lighthouse-storage-chart');
  const sol = B.solve(chart).examples[0];
  assert.deepEqual(sol.taps, [5, 6, 10, 11, 15, 14]);
  const letters = sol.taps.map(i => chart.data.grid[Math.floor(i / 4)][i % 4]).join('');
  assert.equal(letters, 'LENSES');
  assert(B.validate(chart, sol));
  assert(!B.validate(chart, { taps: [5, 6, 10, 11, 15, 13] }));
});

test('ID 17 Library: Bookmark lock story in both modes, 8-page positions, unique 26^3 owl, torn-page clock + riddle, 4-swap reversal', () => {
  for (const mode of ['explorer', 'challenge']) {
    const lock = runtime(17, 'lock', mode, 'story-check');
    assert(lock.story.includes('Bookmark'), `lock ${mode} missing Bookmark`);
    const pages = runtime(17, 'pages', mode, 'story-check');
    assert.equal(pages.recallMode, 'positions');
    assert.equal(pages.items.length, 8);
    assert.equal(pages.items.filter(n => Number(n) < 10).length, 3);
    assert.equal(pages.items.filter(n => Number(n) >= 10).length, 5);
    assert.match(pages.story, /^Eight dream pages/);
  }

  // key: 26^3 brute-force uniqueness for owl, zero clue overlap with WP.pack[11], distinct digitPattern across all WP.pack
  const key = runtime(17, 'key');
  assert.equal(key.type, 'word-detective');
  assert.equal(key.answer, 'owl');
  const packOwlClues = new Set(WP.pack[11].clues.map(c => c.guess));
  for (const c of key.clues) assert(!packOwlClues.has(c.guess), `overlap with WP.pack[11]: ${c.guess}`);
  const keyPat = JSON.stringify(Audit.digitPattern(key.clues));
  for (const entry of WP.pack) {
    assert.notEqual(JSON.stringify(Audit.digitPattern(entry.clues)), keyPat);
  }
  assert(key.clues.some(c => c.exact === 0 && c.misplaced === 0));
  const az = 'abcdefghijklmnopqrstuvwxyz';
  const allMatches = [];
  for (let a = 0; a < 26; a++) {
    for (let b = 0; b < 26; b++) {
      for (let d = 0; d < 26; d++) {
        const w = az[a] + az[b] + az[d];
        if (WP.fits(w, key.clues)) allMatches.push(w);
      }
    }
  }
  assert.deepEqual(allMatches, ['owl']);
  assert(WP.validate(key, 'owl'));
  assert(!WP.validate(key, 'wlo'));

  // spell: fragment-assembly clock + 2 decoys
  const spell = runtime(17, 'spell');
  assert.equal(spell.type, 'fragment-assembly');
  assert.equal(spell.pieces.length, 6);
  assert.equal(spell.solutionPieces.length, 4);
  assert.equal(spell.answer, 'clock');
  let st = IA.initial(spell);
  st = IA.reduce(spell, st, { kind: 'answer', value: 'clock' });
  assert(!IA.validate(spell, st));
  for (let i = 0; i < 4; i++) {
    const pid = spell.solutionPieces[i];
    st = IA.reduce(spell, st, { kind: 'select', id: pid });
    while (st.turns[pid]) st = IA.reduce(spell, st, { kind: 'rotate' });
    st = IA.reduce(spell, st, { kind: 'place', index: i });
  }
  assert(IA.validate(spell, st));
  for (const wrong of ['mirror', 'glove', 'book']) {
    assert(!IA.validate(spell, { ...st, text: wrong }));
  }
  assert(!IA.validate(spell, { ...st, cells: ['d1', 'p2', 'p3', 'p4'] }));

  // ending: reverse_swaps forward & backward proof (1-based swap indices in board-puzzles schema)
  const end = room('dream-character-seats');
  const seq = [...end.data.final];
  for (const [i, j] of [...end.data.swaps].reverse()) {
    [seq[i - 1], seq[j - 1]] = [seq[j - 1], seq[i - 1]];
  }
  const check = [...seq];
  for (const [i, j] of end.data.swaps) {
    [check[i - 1], check[j - 1]] = [check[j - 1], check[i - 1]];
  }
  assert.deepEqual(check, end.data.final);
  assert.deepEqual(B.solve(end).examples[0].order, seq);
  assert(B.validate(end, { order: seq }));
  assert(!B.validate(end, { order: end.data.final }));
});

test('ID 19 Fountain: 6->6 gear train (2 ccw) and 4/2-edge water sync (1,3 & 2,4)', () => {
  const g = runtime(19, 'rune-floor-followup-1');
  assert.equal(g.type, 'gear-train');
  assert.equal(g.countTeeth, true);
  assert.deepEqual(GA.expected(g), { turns: 2, direction: 'counterclockwise' });
  assert(GA.validate(g, { version: 1, turns: '2', direction: 'counterclockwise', counts: { A: '6', B: '6' }, history: [] }));
  assert(!GA.validate(g, { version: 1, turns: '2', direction: 'clockwise', counts: { A: '6', B: '6' }, history: [] }));
  assert(!GA.validate(g, { version: 1, turns: '2', direction: 'counterclockwise', counts: { A: '6', B: '8' }, history: [] }));

  const w = runtime(19, 'rune-floor-followup-2');
  assert.equal(w.type, 'water-sync');
  assert.equal(w.engineLabel, 'Fountain');
  assert.deepEqual(w.pipes.map(p => p.path.length - 1), [4, 2]);
  assert.deepEqual(MA.arrivals(w, { A: 1, B: 3 }), { A: 5, B: 5 });
  assert(MA.validate(w, { A: 1, B: 3 }));
  assert(MA.validate(w, { A: 2, B: 4 }));
  assert(!MA.validate(w, { A: 1, B: 2, C: 3 }));
});

test('ID 9 Moon Boot: 4-corner fold/unfold, unique set deduction D, non-Beta shortest robot route', () => {
  const fold = room('moon-boot-fold');
  assert.deepEqual(B.foldCells(fold), [0, 3, 12, 15]);
  assert(B.validate(fold, { selected: [0, 3, 12, 15] }));
  assert(!B.validate(fold, { selected: [0, 3, 12] }));

  const rec = room('moon-cargo-records');
  assert.equal(B.solve(rec).examples[0].choice, 'D');
  assert(B.validate(rec, { choice: 'D' }));
  for (const fake of ['A', 'B', 'C']) assert(!B.validate(rec, { choice: fake }));

  const rob = room('moon-boot-robot');
  assert.equal(B.needsTurnCount(rob), false);
  const shortest = B.robotShortest(rob);
  assert.equal(shortest.length, 11);
  assert(B.validate(rob, { commands: shortest }));
  assert(!B.validate(rob, { commands: shortest + 'LLLL' }));
  const msg = Feedback.board(rob, { state: { commands: 'F' }, turns: '' });
  assert(!/Beta/i.test(msg));
  assert(msg.includes('destination'));
});

test('ID 11 Penguin Sled: maxWeighings=2 balance, unique sled switches, unique 3-stone fixed-direction domino optimum', () => {
  const stamps = runtime(11, 'stamps');
  assert.equal(stamps.type, 'escape-balance');
  assert.equal(stamps.boxes, 6);
  assert.equal(stamps.heavy, 4);
  assert.equal(EP.maxWeighings(stamps), 2);
  // Two valid weighings prove box 4
  const trials = [
    { left: [1, 2], right: [3, 4], result: 'right' },
    { left: [3], right: [4], result: 'right' },
  ];
  assert(EP.validTrials(stamps, trials));
  assert(EP.validate(stamps, { left: [], right: [], trials, tool: 'left', guess: '4' }));
  // Third weighing is blocked by maxWeighings: 2
  const three = [...trials, { left: [1], right: [2], result: 'even' }];
  assert(!EP.validTrials(stamps, three));
  assert(!EP.validate(stamps, { left: [], right: [], trials: three, tool: 'left', guess: '4' }));
  const atCap = EP.balanceAct(stamps, { left: [1], right: [2], trials, tool: 'left', guess: '' }, { kind: 'weigh' });
  assert.equal(atCap.trials.length, 2);
  // Existing 8-box / 3-weighing puzzle remains 3
  assert.equal(EP.maxWeighings(runtime(7, 'cupcakes')), 3);

  // Cocoa railway switches
  const cocoa = runtime(11, 'cocoa');
  assert.equal(cocoa.type, 'railway-switches');
  assert.equal(cocoa.vehicleLabel, 'sled');
  assert.deepEqual(MA.railwaySolutions(cocoa), [{ S1: 'right', S2: 'left', S3: 'crossed' }]);
  assert(MA.validate(cocoa, { S1: 'right', S2: 'left', S3: 'crossed' }));
  assert(!MA.validate(cocoa, cocoa.initial));

  // Ice bridge domino chain: four fixed pieces, longest valid route uses three
  const bridge = room('ice-bridge-chain');
  const d = bridge.data;
  const chains = [];
  function dfs(tip, used) {
    if (tip === d.end && used.length) chains.push([...used]);
    d.stones.forEach(([a, b], idx) => {
      if (!used.includes(idx) && a === tip) {
        dfs(b, [...used, idx]);
      }
    });
  }
  dfs(d.start, []);
  const best = Math.max(...chains.map(c => c.length));
  assert.equal(d.stones.length, 4);
  assert.equal(best, 3);
  assert.deepEqual(chains.filter(c=>c.length===best),[[0,1,2]]);
  for (const chain of chains) assert.equal(B.validate(bridge, { chain }), chain.length === best);
  assert.equal(B.solve(bridge).optimum, best);
});

test('version 2 bump & catalogRevision 3 reset only IDs 9,11,17,19,33,39,42 while preserving all other 23 adventures', () => {
  const updated = new Set([9, 11, 17, 19, 33, 39, 42]);
  const s = Store.fresh();
  for (const c of C.visibleCampaigns) {
    s.adventures[c.id] = {
      version: updated.has(c.id) ? 1 : (c.version || 1),
      seed: 'keep-' + c.id,
      currentScene: c.scenes[0].id,
      completedScenes: [c.scenes[0].id],
      puzzles: {},
    };
  }
  const normalized = Store.normalize(s);
  for (const c of C.visibleCampaigns) {
    if (updated.has(c.id)) {
      assert.equal(normalized.adventures[c.id].version, 2);
      assert.deepEqual(normalized.adventures[c.id].completedScenes, []);
    } else {
      assert.equal(normalized.adventures[c.id].version, c.version || 1);
      assert.deepEqual(normalized.adventures[c.id].completedScenes, [c.scenes[0].id]);
    }
  }

  // Cloud catalogRevision 2 -> 3 migration test
  const realCs = SyncRules.catalog(C.visibleCampaigns);
  const v2Cs = Object.fromEntries(
    Object.entries(realCs).map(([id, c]) => [id, { version: updated.has(Number(id)) ? 1 : c.version, scenes: c.scenes }])
  );
  const credits = Object.fromEntries(
    [1, 10, 15, 31, 34, 40, 46, 9, 11, 17, 19, 33, 39, 42].map(id => [id, [v2Cs[id].scenes[0]]])
  );
  const v2Remote = SyncRules.seed({ ...ProdConfig, catalogRevision: 2 }, 'demo-profile-a', v2Cs, credits);
  const merged = SyncRules.migrate(v2Remote, ProdConfig, 'demo-profile-a', realCs, () => 'epoch-' + Math.random());
  assert.equal(merged.catalogRevision, 3);
  for (const id of [1, 10, 15, 31, 34, 40, 46]) {
    assert.deepEqual(merged.adventures[id].completedScenes, [realCs[id].scenes[0]], `unchanged #${id} must keep cloud progress`);
  }
  for (const id of updated) {
    assert.equal(merged.adventures[id].version, 2);
    assert.deepEqual(merged.adventures[id].completedScenes, [], `redesigned #${id} must reset on v2 bump`);
  }
});


test('redesign copy polish connects the pump, covers balanced and unbalanced weighing outcomes, and labels parcel weights', () => {
  const fountain = C.visibleCampaigns.find(c => c.id === 19);
  assert.match(fountain.scenes.find(s => s.id === 'rune-floor').after, /toothbrush.*pump/);
  const stamps = runtime(11, 'stamps');
  const hints = H.hints(stamps).join(' ');
  assert.match(hints, /balances, compare the two parcels left off/);
  assert.match(hints, /heavier side/);
  for (let heavy = 1; heavy <= 6; heavy++) {
    const p = {...stamps, heavy};
    const left = [1, 2], right = [3, 4];
    const result = EP.resultFor(left, right, heavy);
    const candidates = result === 'even' ? [5, 6] : result === 'left' ? left : right;
    const l = [candidates[0]], r = [candidates[1]];
    const trials = [{left, right, result}, {left:l, right:r, result:EP.resultFor(l,r,heavy)}];
    assert(EP.validate(p, {left:[],right:[],trials,tool:'left',guess:String(heavy)}));
  }
  const sled = runtime(11, 'sign');
  for (const item of sled.items) assert.equal(item.label, item.weight + (item.weight === 1 ? ' weight unit' : ' weight units'));
});
