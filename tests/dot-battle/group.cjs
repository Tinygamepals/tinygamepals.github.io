// npm install --prefix /tmp/dot-tests jsdom@31.3.0
// NODE_PATH=/tmp/dot-tests/node_modules node tests/dot-battle/group.cjs
const assert = require("node:assert/strict");
const { JSDOM } = require("jsdom");
const read = (file) =>
  require("fs").readFileSync(__dirname + "/../../games/dot-battle/" + file, "utf8");
const w = new JSDOM(read("group.html"), { runScripts: "outside-only", url: "https://example.org/" })
  .window;
let time = 0,
  frame, scoreFrame;
const orientation = { matches: false };
Object.defineProperty(w.navigator, 'userAgent', { value: 'iPhone' });
w.matchMedia = () => orientation;
w.performance.now = () => time;
w.requestAnimationFrame = (fn) => {
  if (fn.name === "frame") frame = fn;
  if (fn.name === "count") scoreFrame = fn;
};
w.scrollTo = () => {};
w.HTMLDialogElement.prototype.showModal = w.HTMLDialogElement.prototype.close = () => {};
w.Math.random = () => 0.4;
const q = (s) => w.document.querySelector(s);
const click = (s) => q(s).click();
const wait = (ms) => {
  time += ms;
  frame();
};
const history = (i) => JSON.parse(w.localStorage.getItem("dot-battle:group:" + (i ? "battle" : 0)));
const oldUnlimited = JSON.stringify([{winner: 2, scores: [1, 9]}]);
w.localStorage.setItem("dot-battle:group:1", oldUnlimited);
w.eval(
  ["patterns.js", "group.js", "battle.js"].map(read).join("\n") +
    "\nwindow.state = () => run; window.awards = timedRewards; window.rollPower = choosePower; window.bonusGap = bonusGap; window.recordCorrectAchievement = recordCorrectAchievement; window.observationWindow = observationWindow;",
);
// Solo Unlimited shrinks its speed intervals but never crosses the selected floor.
for (const [completed, expected] of [
  [0, 5000], [14, 5000], [15, 4500], [27, 4500], [28, 4000],
  [38, 4000], [39, 3500], [47, 3500], [48, 3000], [54, 3000],
  [55, 2500], [59, 2500], [60, 2000], [64, 2000], [65, 1500], [100, 1500],
]) {
  assert.equal(w.observationWindow(completed, 20, "unlimited"), expected);
}
for (const [range, initial, floor] of [[10, 4500, 1000], [20, 5000, 1500], [40, 6000, 2500], [81, 7000, 3500]]) {
  assert.equal(w.observationWindow(0, range, "unlimited"), initial);
  assert.equal(w.observationWindow(15, range, "unlimited"), initial - 500);
  assert.equal(w.observationWindow(64, range, "unlimited"), floor + 500);
  assert.equal(w.observationWindow(65, range, "unlimited"), floor);
  assert.equal(w.observationWindow(1000, range, "unlimited"), floor);
  // Timed and Collaboration do not speed up; Battle remains unchanged.
  assert.equal(w.observationWindow(0, range), initial);
  assert.equal(w.observationWindow(30, range), initial);
  assert.equal(w.observationWindow(1000, range), initial);
  assert.equal(w.observationWindow(14, range, "battle"), 5000);
  assert.equal(w.observationWindow(15, range, "battle"), 4500);
}

// Alternation is based on actual grid coordinates, not the order of visible shapes.
const field = w.document.createElement("div");
const layout = { full: 3, span: 3, gaps: new Set([4]) };
function facing(shape, board = layout, group = true) {
  w.drawShapes(field, board, board.full * board.span - (board.gaps?.size || 0), shape, "red", "🐸", [], group);
  return Array.from(field.firstChild.children, node =>
    node.hasAttribute("transform") ? "↓" : "↑",
  ).join("");
}
assert.equal(facing("heart"), "↑↓↑↑↑↑↓↑");
assert.equal(facing("heart", { ...layout, vertical: true }), "↑↑↑↓↓↑↑↑");
const wide = { full: 3, span: 4 };
assert.equal(facing("heart", wide), "↑↑↑↑↓↓↓↓↑↑↑↑");
assert.equal(facing("heart", { ...wide, vertical: true }), "↑↑↑↑↓↓↓↓↑↑↑↑");
w.Math.random = () => 0.6;
assert.equal(facing("heart"), "↓↑↓↓↓↓↑↓");
assert.equal(facing("emoji", wide), "↓↓↓↓↑↑↑↑↓↓↓↓");
assert.equal(facing("star"), "↑↑↑↑↑↑↑↑");
assert.equal(facing("circle"), "↑↑↑↑↑↑↑↑");
assert.equal(facing("heart", layout, false), "↑↑↑↑↑↑↑↑");
// Preserve the calibrated offsets and pivots on both alternating axes.
for (const [shape, emoji, grid, dy] of [
  ["heart", null, true, -1],
  ["emoji", "🧁", true, 2],
  ["emoji", "🐸", false, 0],
  ["emoji", "🐥", false, 1],
  ["emoji", "👻", false, 1],
]) {
  for (const cols of [3, 4]) {
    const board = { full: 3, span: cols };
    const n = 3 * cols;
    w.drawShapes(field, board, n, shape, "red", emoji, [], false);
    const upright = field.firstChild;
    w.drawShapes(field, board, n, shape, "red", emoji, [], true);
    assert.equal(field.firstChild.getAttribute("viewBox"), upright.getAttribute("viewBox"));
    for (let i = 0; i < n; i++) {
      const node = field.firstChild.children[i];
      const col = i % cols, row = Math.floor(i / cols);
      if ((cols === 3 ? col : row) % 2 !== 0) {
        assert(!node.hasAttribute("transform"));
        assert.equal(node.outerHTML, upright.children[i].outerHTML);
        continue;
      }
      if (dy) assert.equal(node.getAttribute("transform"), `translate(0 ${dy})`);
      const rotated = dy ? node.firstElementChild : node;
      assert.equal(rotated.getAttribute("transform"),
        grid ? `rotate(180 ${24 + col * 24} ${22 + row * 24})` : "rotate(180)");
      assert.equal(rotated.firstElementChild.outerHTML, upright.children[i].outerHTML);
      if (!grid) {
        assert.equal(rotated.style.transformBox, "fill-box");
        assert.equal(rotated.style.transformOrigin, "center center");
      }
    }
  }
}
w.Math.random = () => 0.4;

// Each new family joins the rotation on its specified question, not before.
w.Math.random = () => 0.999;
// Border gaps are a separate family from regular layouts and interior gaps.
for (const [n, missing] of [[7, 2], [9, 3]]) {
  const board = w.createLayout(n, 20, 25);
  assert.deepEqual(board, w.gapLayout(n, 7, true));
  assert.notDeepEqual(board, w.createLayout(n, 20, 24));
  assert.equal(board.gaps.size, missing);
}
for (const random of [0.01, 0.37, 0.999]) {
  w.Math.random = () => random;
  for (const [n, missing] of [[7, 2], [9, 3]]) {
    const { full: rows, span: cols, gaps } = w.gapLayout(n, 6, true);
    const cells = Array.from(gaps);
    assert.equal(cells.length, missing);
    for (let i = 0; i < cells.length; i++) {
      const row = Math.floor(cells[i] / cols), col = cells[i] % cols;
      assert(row === 0 || row === rows - 1 || col === 0 || col === cols - 1);
      for (const other of cells.slice(i + 1)) {
        const dr = Math.abs(row - Math.floor(other / cols));
        const dc = Math.abs(col - other % cols);
        assert(dr + dc > 1);
      }
    }
  }
}
w.Math.random = () => 0.999;
for (const [question, kind, n] of [
  [35, "Z", 10], [45, "I", 14], [55, "alternating", 8],
]) {
  const expected = w.structuredLayout(n, 7, kind);
  assert(expected);
  assert.deepEqual(w.createLayout(n, 20, question), expected);
  assert.notDeepEqual(w.createLayout(n, 20, question - 1), expected);
}
// Z is exactly two edges and a diagonal; no closed border.
assert.equal(w.structuredLayout(7, 6, "Z"), null);
assert.equal(w.structuredLayout(14, 6, "Z"), null);
for (const [side, n] of [[4, 10], [5, 13]]) {
  const board = w.structuredLayout(n, 6, "Z");
  assert.equal(board.full, side);
  assert.equal(board.span, side);
  for (let row = 0; row < side; row++) {
    for (let col = 0; col < side; col++) {
      const occupied = col === side - 1 - row || row === 0 || row === side - 1;
      assert.equal(!board.gaps.has(row * side + col), occupied);
    }
  }
  w.drawShapes(field, board, n, "emoji", "red", "🐸", [], true);
  assert.equal(field.firstChild.children.length, n);
}
assert.equal(w.structuredLayout(19, 8, "Z").full, 7);
assert.equal(w.structuredLayout(5, 6, "T"), null);
assert.equal(w.structuredLayout(5, 6, "X"), null);
// Both later families require at least four layers, including after rotation.
assert.equal(w.structuredLayout(7, 6, "I"), null);
assert.equal(w.structuredLayout(5, 6, "alternating"), null);
assert.equal(w.structuredLayout(8, 6, "I").full, 4);
assert.equal(w.structuredLayout(8, 6, "alternating").full, 4);
// I has two full edges and a middle rectangle exactly two cells narrower.
const iBoard = w.structuredLayout(14, 6, "I");
assert.equal(iBoard.full, 5);
assert.equal(iBoard.span, 4);
for (let row = 0; row < iBoard.full; row++) {
  for (let col = 0; col < iBoard.span; col++) {
    assert.equal(!iBoard.gaps.has(row * iBoard.span + col),
      row === 0 || row === iBoard.full - 1 || (col > 0 && col < iBoard.span - 1));
  }
}
// Alternating lines can differ by more than two and extend past four layers.
const alternating = w.structuredLayout(29, 8, "alternating");
const lengths = Array.from({ length: alternating.full }, (_, row) =>
  alternating.span - Array.from(alternating.gaps).filter(cell =>
    Math.floor(cell / alternating.span) === row).length);
assert(lengths.every((length, row) => row < 2 || length === lengths[row - 2]));
assert(lengths.length > 4);
assert(Math.abs(lengths[0] - lengths[1]) > 2);
// Every count and stage remains within the selected grid cap and has exactly n symbols.
for (const random of [0.01, 0.37, 0.999]) {
  w.Math.random = () => random;
  for (const [max, limit] of [[10, 6], [20, 7], [40, 8], [81, 9]]) {
    for (const question of [1, 10, 15, 24, 25, 35, 45, 55]) {
      for (let n = 1; n <= max; n++) {
        const board = w.createLayout(n, max, question);
        assert.equal(board.full * board.span + board.rem - (board.gaps?.size || 0), n);
        assert(board.full + (board.rem ? 1 : 0) <= limit);
        assert(board.span + (board.stagger ? 1 : 0) <= limit);
      }
    }
  }
}
w.Math.random = () => 0.999;
assert.equal(w.createLayout(14, 20, 1).span, 7);
w.Math.random = () => 0.4;

// Timed bonuses share one engine across Solo and Group.
const bonus = (overrides, teamOnly = false) => Array.from(w.awards({
  score: 0, right: 0, wrong: 0, bestFiveStreak: 0, collected: 0,
  types: new Set(), animals: [], bananas: [], ...overrides,
}, teamOnly), ([name, points]) => [name, points]);
for (const [n, name, points] of [
  [1, "⚡ Streak Rookie", 10], [5, "⚡ Streak Rookie", 10],
  [6, "🔥 Streak Apprentice", 15], [12, "🔥 Streak Apprentice", 15],
  [13, "🥷 Streak Assassin", 25], [20, "🥷 Streak Assassin", 25],
  [21, "🚀 Streak Master", 35], [29, "🚀 Streak Master", 35],
  [30, "👑 Streak God", 50],
]) {
  assert.deepEqual(bonus({bestFiveStreak: n}), [[name, points]]);
}
assert.deepEqual(bonus({right: 5}), [["🛡️ Got Them All", 40]]);
assert.deepEqual(bonus({right: 5, wrong: 1}), [["🎯 All but One", 20]]);
assert.deepEqual(bonus({right: 5, wrong: 2}), [["🏹 All but Two", 5]]);
assert.deepEqual(bonus({wrong: 4}), []);
assert.deepEqual(bonus({wrong: 5}), [["💣 Boom Boom!", 20]]);
for (const right of [10, 20, 30, 40]) {
  assert(!bonus({right, wrong: 3}).some(([name]) => name.includes("Counter")));
}
assert.deepEqual(bonus({collected: 3}), [["🍌 Tasty Banana", 10]]);
assert.deepEqual(bonus({collected: 3, types: new Set(["freeze", "double", "frenzy"])}), [["🌈 All Three Bananas", 15]]);
assert.deepEqual(bonus({collected: 8}), [["😋 Delicious Banana", 20]]);
assert.deepEqual(bonus({score: 17}), [["🦄 Lucky Seven", 7]]);
assert(!bonus({right: 7, score: 20}).some(([n]) => n.includes("Lucky Seven")));
assert.deepEqual(bonus({score: 17, slow: 5}), [["🐢 Slow and Steady", 10], ["🦄 Lucky Seven", 7]]);
assert.deepEqual(bonus({score: 15}), [["🖐️ Multiple of Five", 10]]);
assert.deepEqual(bonus({score: 20}), [["🔟 Multiple of Ten", 20]]);
assert.deepEqual(bonus({score: 100}), [["💯 Right on a Hundred", 40]]);
assert.deepEqual(bonus({score: 1211}), [["🎰 Triple Digits", 50]]);
assert.deepEqual(bonus({firstCorrect: 8, lastCorrect: 8}), [["🔁 First & Last Number", 25]]);
assert.deepEqual(bonus({firstCorrect: 8}), []);
assert.deepEqual(bonus({animals: ["🐸", "🐸", "🐥"]}), [["🐸 Frog Finder", 5]]);
assert.deepEqual(bonus({animals: ["🐸", "🐥"]}), [["🐥🐸 Frenzy Friends", 15]]);
assert.deepEqual(bonus({bananas: ["freeze", "frenzy", "freeze", "freeze"]}), []);
for (const [power, name] of [["freeze", "❄️ Triple Freeze"], ["frenzy", "🌈 Triple Frenzy"], ["double", "✨ Triple Double"]]) {
  assert.deepEqual(bonus({bananas: [power, power, power]}, true), [[name, 30]]);
}
const achievement = {animals: []};
w.recordCorrectAchievement(achievement, {n: 6, emoji: "🐸", remaining: 501});
assert(!achievement.lastSecond);
w.recordCorrectAchievement(achievement, {n: 6, emoji: "🐥", remaining: 500});
assert(achievement.lastSecond);
assert.equal(achievement.firstCorrect, achievement.lastCorrect);
assert.deepEqual(achievement.animals, ["🐸", "🐥"]);
w.Math.random = () => 0;
assert.equal(w.bonusGap(), 1);
w.Math.random = () => 0.999;
assert.equal(w.bonusGap(), 7);
w.Math.random = () => 0.4;

// Group takes two team rewards, plus up to four individual awards.
assert.deepEqual(bonus({
  bestFiveStreak: 13, right: 30, wrong: 0, collected: 3, score: 77,
  animals: ["🐸", "🐥"], lastSecond: true,
}, true), [["🛡️ Got Them All", 40], ["🥷 Streak Assassin", 25]]);
assert.deepEqual(bonus({score: 7, animals: ["🐸"], lastSecond: true}, true), []);
const player = (id, score, extra = {}) => ({
  id, score, achievements: { answered: 0, wrong: 0, answerMs: 0, lightning: 0, collected: 0, animals: [], ...extra },
});
const rewards = players => Array.from(w.GroupBattle.playerRewards(players), a => Array.from(a));
const best = id => ["🏆 Best Teammate", 15, id];
assert.deepEqual(rewards([player(1, 1000, {firstCorrect: 6, lastCorrect: 6}), player(2, 0)]), [
  best(1), ["🎰 Triple Digits", 50, 1], ["💯 Right on a Hundred", 40, 1], ["🔁 First & Last Number", 25, 1],
]);
const candidates = [
  player(1, 17, {lightning: 3, animals: ["🐸"]}),
  player(2, 7, {lucky: true, animals: ["🐸"]}),
];
w.Math.random = () => 0.99;
assert.deepEqual(rewards(candidates), [
  best(1), ["⚡ Lightning Legend", 15, 1], ["🍀 Lucky Duck", 10, 2], ["🦄 Lucky Seven", 7, 2],
]);
w.Math.random = () => 0;
assert.deepEqual(rewards(candidates), [
  best(1), ["⚡ Lightning Legend", 15, 1], ["🍀 Lucky Duck", 10, 2], ["🦄 Lucky Seven", 7, 2],
]);
// Best Teammate is guaranteed and each tie-breaker is only used after the previous one.
assert.deepEqual(rewards([player(1, 0), player(2, 0)]), [best(1)]);
w.Math.random = () => 0.99;
assert.deepEqual(rewards([player(1, 0), player(2, 0)]), [best(2)]);
assert.deepEqual(rewards([player(1, 6, {wrong: 2}), player(2, 5)])[0], best(1));
assert.deepEqual(rewards([player(1, 6, {wrong: 2, answered: 4}), player(2, 6, {wrong: 1, answered: 2})])[0], best(2));
assert.deepEqual(rewards([player(1, 6, {answered: 2, answerMs: 100}), player(2, 6, {answered: 3, answerMs: 5000})])[0], best(2));
assert.deepEqual(rewards([player(1, 6, {answered: 3, answerMs: 1900}), player(2, 6, {answered: 3, answerMs: 1800})])[0], best(2));
// Cover four distinct players first, then display the winner, followed by numerical order.
assert.deepEqual(rewards([
  player(1, 4, {lucky: true}), player(2, 2, {speedySnail: true}),
  player(3, 12, {lightning: 3}), player(4, 3, {animals: ["🐸"]}),
]), [best(3), ["🍀 Lucky Duck", 10, 1], ["🐌 Speedy Snail", 10, 2], ["🐸 Frog Friend", 5, 4]]);
// Equal-value choices remain random when all four players can receive one award.
const tiedAwards = [
  player(1, 4, {lucky: true, speedySnail: true}), player(2, 2, {animals: ["👻"]}),
  player(3, 12), player(4, 3, {animals: ["🐸"]}),
];
w.Math.random = () => 0;
assert.equal(rewards(tiedAwards)[1][0], "🍀 Lucky Duck");
w.Math.random = () => 0.99;
assert.equal(rewards(tiedAwards)[1][0], "🐌 Speedy Snail");
// Strictly under one second includes the observation interval; wrong answers do not qualify.
const fast = player(1, 0);
const attempt = (correct, observationMs, typingMs) => w.GroupBattle.recordContribution({
  active: fast, observationMs, answerStarted: time - typingMs, remaining: 30000,
}, correct, 1, false);
attempt(true, 500, 499);
attempt(true, 500, 500);
attempt(false, 100, 100);
attempt(true, 100, 100);
assert.equal(fast.achievements.lightning, 2);
assert(!rewards([fast, player(2, 0)]).some(([name]) => name === "⚡ Lightning Legend"));
attempt(true, 200, 300);
assert.equal(fast.achievements.lightning, 3);
assert.equal(fast.achievements.wrong, 1);
assert.equal(fast.achievements.answered, 5);
assert.equal(fast.achievements.answerMs, 2899);
assert(rewards([fast, player(2, 0)]).some(([name]) => name === "⚡ Lightning Legend"));
assert(rewards([player(1, 6, {collected: 3}), player(2, 2), player(3, 1)])
  .some(([name, points, id]) => name === "🍌 Banana Super Lover" && points === 15 && id === 1));
assert(!rewards([player(1, 6, {collected: 3}), player(2, 2, {collected: 1})])
  .some(([name]) => name === "🍌 Banana Super Lover"));
assert(!rewards([player(1, 6, {collected: 2}), player(2, 2)])
  .some(([name]) => name === "🍌 Banana Super Lover"));
const shared = rewards([player(1, 0, {answered: 5}), player(2, 0, {answered: 5})]);
assert.equal(shared.length, 2);
assert.equal(shared[0][0], "🏆 Best Teammate");
assert.equal(shared[1][0], "🐝 Busy Bee");
assert.notEqual(shared[0][2], shared[1][2]);
w.Math.random = () => 0.4;

function answer(correct = true, penalty) {
  const r = w.state();
  assert.equal(r.phase, "input");
  assert.equal(q("#turn").textContent, `Player ${r.active.id} • Your turn`);
  assert(q(".team-hud .track > #powers"));
  assert(q(".team-hud .track > #powersOpposite"));
  assert(q("#table.responding"));
  // Stand in for the measured answer offset; feedback must clear it.
  q("#middle").style.translate = "12px -8px";
  for (const d of String(correct ? r.n : r.n === 1 ? 2 : 1))
    click(".pad button:nth-child(" + (+d || 11) + ")");
  click("#submit");
  assert.equal(r.phase, "feedback");
  assert.equal(q("#turn").textContent, "");
  assert.equal(q("#turnOpposite"), null);
  for (const id of ["#powers", "#powersOpposite"]) {
    assert.equal(q(id).hidden, !(r.freeze || r.double || r.frenzy));
  }
  if (correct) assert(q("#field").textContent.includes("+"));
  else assert.equal(q("#field").textContent, `💣 It was ${r.n}${penalty ? " · " + penalty : ""}`);
  assert(q("#table:not(.responding) #seat" + r.active.id + ".active ~ #middle.feedback #field > .feedback-content"));
  assert.equal(q("#middle").style.translate, "");
  assert(q(".pad").hidden);
  if (r.snowballFlight) {
    const target = q("#p" + r.snowballFlight.target);
    assert(target.disabled);
    assert(target.classList.contains("snowball-flight-target"));
    assert(q(".snowball-flight"));
    wait(550);
    assert.equal(r.phase, "feedback");
    assert(target.classList.contains("frozen-buzzer"));
    assert(q(".snowball-impact"));
    wait(950);
    assert.equal(q(".snowball-flight"), null);
  } else wait(1500);
  assert(!q("#table.responding"));
  if (w.state()) {
    assert.equal(q("#turn").textContent, "");
    assert.equal(q(".feedback-content"), null);
    assert.equal(q("#powersOpposite").innerHTML, q("#powers").innerHTML);
    assert.equal(q("#powersOpposite").hidden, q("#powers").hidden);
  }
}
function press(i) {
  q("#p" + i).dispatchEvent(new w.MouseEvent("pointerdown", { button: 0 }));
}
assert.equal(q('#count [aria-pressed="true"]').value, "2");
function checkNumbers(count) {
  for (let id = 1; id <= count; id++) {
    const button = q("#p" + id);
    assert.equal(button.dataset.player, String(id));
    assert(button.textContent.includes("Buzz!"));
    // CSS hides this label in compact layouts; browser geometry checks verify visibility.
    assert.equal(Boolean(button.querySelector(".wide-buzz-label")), count !== 2);
    assert.equal(Boolean(button.querySelector(".speed")), Boolean(w.state().speedLeft));
  }
}
function begin(mode, count) {
  const r = w.state();
  assert.equal(r.phase, "ready");
  assert.equal(r.round, 0);
  assert.equal(r.n, undefined);
  assert.equal(q(".ready-title").textContent, "Get Ready!");
  assert.equal(q(".ready-copy").textContent, "Find your spot and tap anywhere to start!");
  assert.equal(q("#startGame"), null);
  assert(q(".pad").hidden);
  for (let id = 1; id <= count; id++) {
    assert(q("#p" + id).disabled);
    assert(q("#p" + id).classList.contains("ready-buzzer"));
  }
  wait(65000);
  press(1);
  assert.equal(r.phase, "ready");
  assert.equal(r.remaining, 60000);
  assert.equal(r.round, 0);
  assert.equal(r.active, undefined);
  assert.equal(q("#field svg"), null);
  click(mode ? ".ready-panel" : "#seat1");
  assert.equal(r.phase, "count");
  assert.equal(r.active, null);
  assert.equal(r.round, mode ? 1 : 0);
  assert(q("#field svg"));
  assert(q("#p1").classList.contains("ready-buzzer") === false);
}
for (const count of [2, 3, 4, 2, 3, 4]) {
  click('#count button[value="' + count + '"]');
  click("nav button");
  begin(0, count);
  checkNumbers(count);
  const team = w.state();
  assert.equal(team.players.length, count);
  assert.equal(w.document.querySelectorAll(".team-hud .coin").length, 2);
  assert.equal(q(".record"), null);
  assert.equal(q(".readout"), null);
  function checkDisplays(score, time) {
    for (const side of ["", "Opposite"]) {
      assert.equal(q("#score" + side).textContent, String(score));
      assert.equal(q("#clock" + side).textContent, time);
      const transform = q("#timeLeft" + side).style.transform;
      assert.equal(transform, q("#timeLeft").style.transform);
      const fraction = Number(transform.slice("scaleX(".length, -1));
      assert(Math.abs(fraction - team.remaining / team.duration) < 1e-6);
    }
  }
  checkDisplays(0, "1:00");
  click("#pauseOpposite");
  wait(1000);
  click("#resume");
  checkDisplays(0, "1:00");

  team.offer = "freeze";
  press(count);
  press(1);
  assert.equal(team.active.id, count);
  wait(90000);
  assert.equal(team.remaining, 60000);
  answer();
  assert.equal(team.players[count - 1].achievements.answerMs, 90000);
  assert.equal(w.document.querySelectorAll(".team-hud .frozen").length, 2);
  wait(4000);
  for (const id of ["#powers", "#powersOpposite"]) {
    assert.equal(q(id + " .freeze").textContent, "❄️ 1s");
  }
  assert.equal(team.remaining, 60000);
  team.offer = "double";
  click("#p1");
  answer();
  assert.equal(team.score, 5);
  assert.deepEqual(Array.from(team.bananas), ["freeze", "double"]);
  checkDisplays(5, "1:00");
  assert.equal(team.double, 8000);
  click("#p2");
  answer(false, "−6s");
  assert.equal(team.remaining, 54000);
  assert.equal(team.double, 0);
  checkDisplays(5, "0:54");
  wait(50000);
  checkDisplays(5, "0:04");
  assert.equal(w.document.querySelectorAll(".team-hud .urgent").length, 2);
  wait(4000);
  assert.equal(team.players[count - 1].score, 2);
  assert.equal(team.players[0].score, 3);
  assert.equal(team.players[count - 1].achievements.speedySnail, true);
  assert.equal(team.players[count - 1].achievements.buzzNinja, true);
  assert.equal(team.players[0].achievements.buzzNinja, undefined);
  const playerRows = Array.from(w.document.querySelectorAll(".player-award"));
  assert.equal(playerRows.length, 3);
  assert.deepEqual(Array.from(w.document.querySelectorAll(".award-heading"), heading => heading.textContent),
    ["Player 1 👑", "Player " + count]);
  assert(playerRows[0].textContent.includes("Best Teammate"));
  assert(playerRows[1].textContent.includes("Speedy Snail"));
  assert(playerRows[2].textContent.includes("Buzz Ninja"));
  assert.equal(q(".bonus .final-score"), null);
  assert.equal(q(".bonus-total").style.visibility, "hidden");
  assert.equal(q("#continue").style.visibility, "hidden");
  assert(q("#continue").disabled);
  const awardCount = w.document.querySelectorAll(".bonus .award").length;
  const totalDelay = 300 + (awardCount - 1) * 400 + 380 + 400;
  wait(totalDelay - 1);
  scoreFrame(time);
  assert.equal(q(".bonus-total").style.visibility, "hidden");
  wait(1);
  scoreFrame(time);
  assert.equal(q(".bonus-total").textContent, "+0");
  assert.equal(q(".bonus-total").style.visibility, "");
  wait(325);
  scoreFrame(time);
  assert.equal(q(".bonus-total").textContent, "+15");
  wait(325);
  scoreFrame(time);
  assert.equal(q(".bonus-total").textContent, "+30");
  assert(q("#continue").disabled);
  wait(300);
  scoreFrame(time);
  assert(!q("#continue").disabled);
  assert.equal(q("#continue").style.visibility, "");
  click("#continue");
  assert.equal(history(0)[0].score, 35);
  assert.equal(q(".final-score").textContent, "Score5");
  wait(325);
  scoreFrame(time);
  assert.equal(q(".final-score").textContent, "Score20");
  wait(325);
  scoreFrame(time);
  assert.equal(q(".final-score").textContent, "Score35");
  assert(q(".math-fact"));
  assert.equal(q(".recent-games h2").textContent, "Recent Games");
  assert.equal(q(".recent-games > p").textContent, "Collaboration");
  assert.equal(q(".recent-games li > span:first-child").textContent, count + " players · Up to 20");
  assert.equal(q(".recent-games li > span:last-child").textContent, "35");
  assert.equal(w.document.querySelectorAll(".recent-games li").length, history(0).length);
  assert.equal(q("#history"), null);
  click("#back");
  click("nav button:nth-child(2)");
  begin(1, count);
  checkNumbers(count);
  const battle = w.state();
  const snowballOdds = (count - 1) * 20, doubleEnd = (100 + snowballOdds) / 2;
  for (const [roll, power] of [[snowballOdds - 1, "snowball"], [snowballOdds, "double"],
    [doubleEnd - 1, "double"], [doubleEnd, "frenzy"]]) {
    w.Math.random = () => (roll + 0.5) / 100;
    assert.equal(w.rollPower(), power);
  }
  w.Math.random = () => 0.4;
  assert.equal(w.document.querySelectorAll(".team-hud").length, 2);
  assert.equal(q("#clock"), null);
  assert.equal(q("#clockOpposite"), null);
  assert.equal(q(".readout"), null);
  const scores = () => Array.from(w.document.querySelectorAll(".battle-scores"), hud =>
    Array.from(hud.querySelectorAll(".battle-score strong"), score => Number(score.textContent)));
  const expectedScores = () => Array.from({ length: 2 }, () => Array.from(battle.players, p => p.score));
  assert.deepEqual(scores(), expectedScores());
  assert.equal(w.document.querySelectorAll(".battle-score.leader").length, 0);
  assert.equal(q(".hearts"), null);
  const [a, b] = battle.players;
  battle.offer = "double";
  press(1);
  answer();
  battle.offer = "frenzy";
  press(2);
  answer();
  // Shared multiplier and Double Score, separate scores.
  assert.equal(a.score, 2);
  assert.equal(b.score, 6);
  assert.deepEqual(scores(), expectedScores());
  assert.deepEqual(Array.from(w.document.querySelectorAll(".battle-score.leader"),
    cell => cell.dataset.scorePlayer), ["2", "2"]);
  assert.equal(battle.multiplier, 3);
  assert.equal(battle.frenzy, 3);
  press(1);
  answer(false, "❄️ 2");
  assert.equal(a.score, 2);
  assert.equal(battle.multiplier, 1);
  assert.equal(battle.frenzy, 0);
  assert.equal(battle.double, 0);
  assert(q("#p1").disabled);
  assert.equal(q("#p1").textContent, "❄️ 2");
  assert.equal(q("#p1").getAttribute("aria-label"), "Player 1 frozen: 2 rounds");
  press(1);
  assert.equal(battle.phase, "count");
  // Snowball can target the already-frozen player, and both conditions must expire.
  battle.offer = "snowball";
  w.Math.random = () => 0.2;
  press(2);
  answer();
  w.Math.random = () => 0.4;
  assert.equal(battle.round, 5);
  assert.equal(a.snowballMs, 5000);
  assert.equal(q("#p1").textContent, "❄️ 1 · 5s");
  click("#pause");
  wait(10000);
  click("#resume");
  assert.equal(a.snowballMs, 5000);
  wait(1000);
  assert.equal(a.snowballMs, 4000);
  press(2);
  answer(false, "❄️ 2");
  assert.equal(battle.round, 6);
  assert(q("#p1").disabled);
  assert(q("#p1").textContent.includes("4s"));
  if (count === 2) {
    // Both frozen at the start: 3s skip, then thaw during the next viewing window.
    assert.equal(battle.remaining, 3000);
    wait(3000);
    assert.equal(battle.round, 7);
    assert.equal(a.snowballMs, 1000);
    wait(1000);
    assert(!q("#p1").disabled);
    assert(q("#p2").disabled);
    battle.offer = null;
    wait(2000);
    assert.equal(battle.active, a);
    assert.equal(battle.buzzed, false);
    answer();
  } else {
    wait(4000);
    assert(!q("#p1").disabled);
    battle.offer = null;
    press(1);
    answer();
  }
  // Lucky Buzz adds its +10 only to the answering player's score.
  const beforeLucky = a.score, otherScore = b.score;
  const luckyPoints = Math.min(5, battle.multiplier + 1) * (battle.double ? 2 : 1) + 10;
  battle.offer = null;
  w.Math.random = () => 0;
  press(1);
  w.Math.random = () => 0.05;
  answer();
  w.Math.random = () => 0.4;
  assert.equal(a.score, beforeLucky + luckyPoints);
  assert.equal(b.score, otherScore);
  while (w.state()) {
    assert(battle.round <= 20);
    const eligible = w.GroupBattle.available(battle);
    if (!eligible.length) { wait(battle.remaining); continue; }
    battle.offer = null;
    press(eligible[0].id);
    answer();
  }
  assert.equal(battle.round, 20);
  const result = history(1)[0];
  assert.deepEqual(result.winners, Array.from(battle.players.filter(p => p.score === Math.max(...result.scores)), p => p.id));
  assert.equal(result.count, count);
  assert.equal(result.max, 20);
  assert(result.timestamp);
  assert.deepEqual(
    result.scores,
    Array.from(battle.players, (p) => p.score),
  );
  assert.equal(q(".final-score.winner .winner-details > div").textContent, "🏆 " + w.GroupBattle.winnerLabel(result.winners));
  assert.equal(q(".result-scores").textContent, result.scores.join(" : "));
  assert(q(".math-fact"));
  assert.equal(q(".recent-games > p").textContent, "Battle");
  const latest = q(".recent-games li");
  assert.equal(latest.children[0].textContent, count + " players · Up to 20");
  assert.equal(latest.children[1].textContent, "🏆 " + w.GroupBattle.winnerLabel(result.winners));
  assert.equal(latest.children[2].textContent, result.scores.join(" : "));
  assert.equal(w.document.querySelectorAll(".recent-games li").length, history(1).length);
  assert.equal(q("#recent"), null);
  click("#back");
}
for (const i of [0, 1])
  assert.deepEqual(
    history(i).map((g) => g.count),
    [4, 3, 2, 4, 3],
  );
click("nav button");
click("#pause");
click("#leave");
assert.deepEqual(
  history(0).map((g) => g.count),
  [4, 3, 2, 4, 3],
);
assert.equal(w.localStorage.length, 3);
assert.equal(w.localStorage.getItem("dot-battle:group:1"), oldUnlimited);
// Phone rotation suspends the same round and all observation countdowns.
click("nav button");
begin(0, w.state().players.length);
const rotating = w.state();
rotating.double = 8000;
rotating.freeze = 5000;
const remaining = rotating.remaining;
orientation.matches = true;
w.dispatchEvent(new w.Event("orientationchange"));
assert(q("#rotateTitle"));
wait(10000);
click("#p1");
assert.equal(rotating.phase, "count");
assert.equal(rotating.remaining, remaining);
assert.equal(rotating.double, 8000);
assert.equal(rotating.freeze, 5000);
orientation.matches = false;
w.dispatchEvent(new w.Event("orientationchange"));
wait(1000);
assert.equal(rotating.double, 7000);
assert.equal(rotating.freeze, 4000);
assert.equal(rotating.remaining, remaining);
assert.equal(w.state(), rotating);
// The twentieth puzzle can be skipped and a tie still records all winners.
click("#pause");
click("#leave");
click("nav button:nth-child(2)");
begin(1, w.state().players.length);
const tied = w.state();
tied.round = 19;
for (const p of tied.players) p.frozenThrough = 20;
w.eval("puzzle()");
assert.equal(tied.round, 20);
assert.equal(tied.remaining, 3000);
wait(3000);
assert.equal(w.state(), null);
assert.equal(q(".final-score.winner > span").textContent, "Tie");
assert.deepEqual(history(1)[0].winners, Array.from(tied.players, p => p.id));
click("#again");
begin(1, tied.players.length);
click("#pause");
click("#leave");
// Renamed difficulties generate no more than their visible upper limit.
for (const [range, window] of [[40, 6000], [81, 7000]]) {
  click('.limits > .range button[value="' + range + '"]');
  assert.equal(q('.limits > .range button[value="' + range + '"]').textContent, String(range));
  click("nav button");
  w.Math.random = () => 0.999;
  begin(0, w.state().players.length);
  assert.equal(w.state().n, range);
  assert.equal(q("#field svg").children.length, range);
  assert.equal(w.state().speedLeft, window);
  w.state().right = 30;
  w.eval("puzzle()");
  assert.equal(w.state().speedLeft, window);
  click("#pause");
  click("#leave");
}
w.close();
