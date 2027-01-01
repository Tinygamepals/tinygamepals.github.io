// npm install --prefix /tmp/dot-tests jsdom@31.3.0
// NODE_PATH=/tmp/dot-tests/node_modules node tests/dot-battle/group.cjs
const assert = require("node:assert/strict");
const { JSDOM } = require("jsdom");
const read = (file) =>
  require("fs").readFileSync(__dirname + "/../../games/dot-battle/" + file, "utf8");
const w = new JSDOM(read("group.html"), { runScripts: "outside-only", url: "https://example.org/" })
  .window;
let time = 0,
  frame;
const orientation = { matches: false };
Object.defineProperty(w.navigator, 'userAgent', { value: 'iPhone' });
w.matchMedia = () => orientation;
w.performance.now = () => time;
w.requestAnimationFrame = (fn) => {
  if (fn.name === "frame") frame = fn;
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
const history = (i) => JSON.parse(w.localStorage.getItem("dot-battle:group:" + i));
w.eval(
  ["patterns.js", "group.js", "battle.js"].map(read).join("\n") +
    "\nwindow.state = () => run; window.awards = timedRewards;",
);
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

// Timed bonuses share one engine across Solo and Group.
const bonus = (overrides, teamOnly = false) => Array.from(w.awards({
  score: 0, right: 0, wrong: 0, bestFiveStreak: 0, collected: 0,
  types: new Set(), animals: new Set(), ...overrides,
}, teamOnly), ([name, points]) => [name, points]);
for (const [n, name, points] of [
  [1, "⚡ Streak Rookie", 10], [3, "⚡ Streak Rookie", 10],
  [4, "🔥 Streak Apprentice", 15], [6, "🔥 Streak Apprentice", 15],
  [7, "🥷 Streak Assassin", 25], [9, "🥷 Streak Assassin", 25],
  [10, "🚀 Streak Master", 35], [15, "🚀 Streak Master", 35],
  [16, "👑 Streak God", 50],
]) {
  assert.deepEqual(bonus({bestFiveStreak: n}), [[name, points]]);
}
assert.deepEqual(bonus({right: 5}), [["🛡️ Got Them All", 20]]);
assert.deepEqual(bonus({right: 5, wrong: 1}), [["🎯 All but One", 10]]);
assert.deepEqual(bonus({right: 5, wrong: 2}), [["🏹 All but Two", 5]]);
for (const [right, name, points] of [
  [10, "🌟 Super Counter", 5], [20, "🧠 Mega Counter", 10],
  [30, "🤖 Ultra Counter", 20], [40, "🤯 Unbelievable Counter", 30],
]) {
  assert(bonus({right, wrong: 3}).some(([n, p]) => n === name && p === points));
}
assert.deepEqual(bonus({collected: 3}), [["🍌 Tasty Banana", 10]]);
assert.deepEqual(bonus({collected: 3, types: new Set(["freeze", "double", "frenzy"])}), [["🌈 Banana Mix", 15]]);
assert.deepEqual(bonus({collected: 8}), [["😋 Delicious Banana", 20]]);
assert.deepEqual(bonus({score: 17}), [["🦄 Lucky Seven", 7]]);
assert(!bonus({right: 7, score: 20}).some(([n]) => n.includes("Lucky Seven")));
assert.deepEqual(bonus({score: 17, slow: 5}), [["🐢 Slow and Steady", 10]]);

// Group uses only four team categories, then awards personal achievements in shuffled passes.
assert.deepEqual(bonus({
  bestFiveStreak: 7, right: 30, wrong: 0, collected: 3, score: 77,
  animals: new Set(["🐸", "🐥"]), lastSecond: true,
}, true), [["🥷 Streak Assassin", 25], ["🛡️ Got Them All", 20], ["🤖 Ultra Counter", 20]]);
assert.deepEqual(bonus({score: 7, animals: new Set(["🐸"]), lastSecond: true}, true), []);
const player = (id, score, extra = {}) => ({
  id, score, achievements: { answered: 0, collected: 0, animals: new Set(), ...extra },
});
const rewards = players => Array.from(w.GroupBattle.playerRewards(players), a => Array.from(a));
const candidates = [
  player(1, 17, {copycat: true, animals: new Set(["🐸"])}),
  player(2, 7, {lucky: true, animals: new Set(["🐸"])}),
];
w.Math.random = () => 0.99;
assert.deepEqual(rewards(candidates), [
  ["🦜 Copycat", 15, 1], ["🍀 Lucky Duck", 10, 2], ["🏆 Super Teammate", 15, 1],
]);
w.Math.random = () => 0;
assert.deepEqual(rewards(candidates), [
  ["🍀 Lucky Duck", 10, 2], ["🏆 Super Teammate", 15, 1], ["🦄 Lucky Seven", 7, 2],
]);
assert.deepEqual(rewards([player(1, 0), player(2, 0)]), []);
assert(rewards([player(1, 6, {collected: 3}), player(2, 2), player(3, 1)])
  .some(([name, points, id]) => name === "🍌 Banana Super Lover" && points === 15 && id === 1));
assert(!rewards([player(1, 6, {collected: 3}), player(2, 2, {collected: 1})])
  .some(([name]) => name === "🍌 Banana Super Lover"));
assert(!rewards([player(1, 6, {collected: 2}), player(2, 2)])
  .some(([name]) => name === "🍌 Banana Super Lover"));
const shared = rewards([player(1, 0, {answered: 5}), player(2, 0, {answered: 5})]);
assert.equal(shared.length, 1);
assert.equal(shared[0][0], "🐝 Busy Bee");
w.Math.random = () => 0.4;

function answer(correct = true, penalty) {
  const r = w.state();
  assert.equal(r.phase, "input");
  assert.equal(q("#turn").textContent, `Player ${r.active.id} • Your turn`);
  if (q(".team-hud")) {
    assert.equal(q(".opposite"), null);
    assert(q(".team-hud .track > #powers"));
    assert(q(".team-hud .track > #powersOpposite"));
  } else {
    assert.equal(q(".opposite").children.length, 1);
    assert.equal(q(".opposite").firstElementChild, q("#powersOpposite"));
  }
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
  wait(1500);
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
    assert.equal(button.textContent.includes("Buzz!"), count === 2);
    assert.equal(Boolean(button.querySelector(".speed")), Boolean(w.state().speedLeft));
  }
}
for (const count of [2, 3, 4, 2, 3, 4]) {
  click('#count button[value="' + count + '"]');
  click("nav button");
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
  assert(playerRows.some(row => row.textContent.includes("Super TeammatePlayer 1")));
  assert(playerRows.some(row => row.textContent.includes("Speedy SnailPlayer " + count)));
  assert(playerRows.some(row => row.textContent.includes("Buzz NinjaPlayer " + count)));
  click("#continue");
  assert.equal(history(0)[0].score, 35);
  assert.equal(q(".final-score").textContent, "Score35");
  assert(q(".math-fact"));
  assert.equal(q(".recent-games h2").textContent, "Recent Games");
  assert.equal(q(".recent-games > p").textContent, "Timed");
  assert.equal(q(".recent-games li > span:first-child").textContent, count + " players · Up to 20");
  assert.equal(q(".recent-games li > span:last-child").textContent, "35");
  assert.equal(w.document.querySelectorAll(".recent-games li").length, history(0).length);
  assert.equal(q("#history"), null);
  click("#back");
  click("nav button:nth-child(2)");
  checkNumbers(count);
  const battle = w.state();
  assert.equal(q(".team-hud"), null);
  assert.equal(q("#seat1 .timer").textContent, "5s");
  const [a, b] = battle.players;
  battle.offer = "double";
  press(1);
  answer();
  battle.offer = "frenzy";
  press(2);
  answer();
  assert.equal(a.score, 2);
  assert.equal(b.score, 4);
  assert.match(q("#seat1 .tally").textContent, /^2 ·/);
  assert.match(q("#seat2 .tally").textContent, /^4 ·/);
  assert.equal(battle.frenzy, 3);
  press(1);
  answer(false, "−2");
  assert.equal(a.lives, 2);
  assert(q("#seat1 .coin"));
  assert.equal(w.document.querySelectorAll("#seat1 .hearts .lost").length, 1);
  assert.equal(a.score, 0);
  assert.equal(b.multiplier, 2);
  assert.equal(battle.frenzy, 0);
  battle.offer = "life";
  press(1);
  answer();
  assert.equal(a.lives, 3);
  assert.equal(b.lives, 3);
  // Even the highest scorer loses when out of hearts.
  a.score = 100;
  for (let i = 1; i < count; i++) {
    while (battle.players[i - 1].lives) {
      press(i);
      answer(false, battle.double ? "−2" : "");
    }
    if (i < count - 1) {
      assert(q("#p" + i).disabled);
      press(i);
      assert.equal(battle.phase, "count");
      time += battle.remaining;
      press(count);
      const chosen = battle.active;
      assert(chosen.id > i);
      assert.equal(battle.buzzed, false);
      assert.equal(chosen.multiplier, 1);
      answer();
    }
  }
  const result = history(1)[0];
  assert.equal(result.winner, count);
  assert.equal(result.count, count);
  assert.equal(result.max, 20);
  assert(result.timestamp);
  assert.deepEqual(
    result.scores,
    Array.from(battle.players, (p) => p.score),
  );
  assert.equal(q(".final-score.winner .winner-details > div").textContent, "🏆 Player " + count);
  assert.equal(q(".result-scores").textContent, result.scores.join(" : "));
  assert(q(".math-fact"));
  assert.equal(q(".recent-games > p").textContent, "Unlimited");
  const latest = q(".recent-games li");
  assert.equal(latest.children[0].textContent, count + " players · Up to 20");
  assert.equal(latest.children[1].textContent, "🏆 Player " + count);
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
assert.equal(w.localStorage.length, 2);
// Phone rotation suspends the same round and all observation countdowns.
click("nav button");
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
w.close();
