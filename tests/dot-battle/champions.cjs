// Same local jsdom setup as group.cjs. Simulate slow and out-of-order Firestore reads.
const assert = require("node:assert/strict");
const { JSDOM } = require("jsdom");
const read = (file) =>
  require("fs").readFileSync(__dirname + "/../../games/dot-battle/" + file, "utf8");
const w = new JSDOM(read("index.html"), { runScripts: "outside-only", url: "https://example.org/" })
  .window;
const q = (selector) => w.document.querySelector(selector);
const board = () => q("dialog[open] .rankings");
const flush = () => new Promise((resolve) => setImmediate(resolve));
w.HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};
w.HTMLDialogElement.prototype.close = function () {
  this.remove();
  this.dispatchEvent(new w.Event("close"));
};
let now = Date.parse("2026-03-08T07:59:30Z");
w.Date.now = () => now;
let score = 12, profileData = null;
const records = new Map();
const snapshot = data => ({ exists: () => !!data, data: () => data });
const doc = (id, score) => ({
  id,
  exists: () => true,
  data: () => ({ icon: 0, first: 0, last: 0, score }),
});
const reads = [];
const store = {
  collection: (...args) => args.at(-2),
  doc: (...args) => ({ id: "me", board: args[0], profile: args[1] === "dotProfiles" }),
  query: (x) => x,
  orderBy: () => {},
  limit: () => {},
  where: () => {},
  getDocsFromServer: async (id) => {
    reads.push(id);
    return { docs: [records.has(id) ? { id: "me", ...snapshot(records.get(id)) } : doc("me", score)] };
  },
  getDocFromServer: async ref => snapshot(ref.profile ? profileData : records.get(ref.board)),
  runTransaction: async (_, fn) => fn({
    get: ref => ref.profile ? snapshot(profileData) : records.has(ref.board)
      ? snapshot(records.get(ref.board)) : doc("me", score),
    set: (ref, data) => {
      if (ref.profile) profileData = data;
      else { records.set(ref.board, data); score = data.score; }
    },
  }),
  getCountFromServer: async () => ({ data: () => ({ count: 15 }) }),
  getFirestore: () => ({}),
};
w.GameFirebase = {
  config: { enabled: true },
  loadStore: async () => store,
  loadAuth: async () => [
    { initializeApp: () => ({}) },
    { getAuth: () => ({ currentUser: { uid: "me" }, authStateReady: async () => {} }) },
  ],
};
function reload() {
  w.eval(read("patterns.js") + "\n" + read("champions.js") + "\nwindow.api=champions");
  q("main").replaceChildren();
  w.api.menu(q("main"), () => [1, 20]);
  q(".champions").click();
}
async function test() {
  reload();
  assert.equal(board().querySelectorAll("li:empty").length, 10);
  await flush();
  assert.equal(q('dialog[open] .range button:first-child').getAttribute("aria-pressed"), "true");
  assert.equal(reads[0], "timed-20");
  assert.equal(new Set(reads).size, 8);
  for (const [range, boardId] of [[40, 50], [81, 99]]) {
    assert(reads.includes("timed-" + boardId));
    assert(reads.includes("unlimited-" + boardId));
    assert(!reads.some(id => id.endsWith("-" + range)));
  }
  q("dialog[open] .range button:last-child").click();
  await flush();
  assert.equal(reads.length, 8);
  q(".close").click();

  // Renamed ranges use their old boards and caches but new visible counts.
  for (const [range, boardId] of [[40, 50], [81, 99]]) {
    q("main").replaceChildren();
    w.api.menu(q("main"), () => [0, range]);
    q(".champions").click();
    assert.equal(q("dialog[open] small").textContent, "Up to " + range);
    assert.match(board().textContent, /12/);
    await flush();
    assert(w.localStorage.getItem("dot-battle:weekly:0:" + boardId));
    q(".close").click();
  }

  const normal = store.getDocsFromServer;
  const slow = Promise.withResolvers();
  store.getDocsFromServer = (id) => (id === "timed-20" ? slow.promise : normal(id));
  reload();
  assert.match(board().textContent, /12/);
  await flush();
  store.getDocsFromServer = normal;
  assert.equal(await w.api.submit(0, 20, 45), true);
  // Failed submissions retain their simple public message but log the Firebase code.
  const transaction = store.runTransaction, warn = w.console.warn;
  const warnings = [];
  w.console.warn = (...args) => warnings.push(args);
  store.runTransaction = async () => { throw Object.assign(new Error("private payload"), { code: "permission-denied" }); };
  assert.equal(await w.api.submit(1, 20, 46), false);
  assert.equal(warnings.length, 1);
  assert.match(warnings[0].join(" "), /permission-denied/);
  assert.doesNotMatch(warnings[0].join(" "), /private payload/);
  store.runTransaction = transaction;
  w.console.warn = warn;
  await flush();
  slow.resolve({ docs: [doc("me", 12)] });
  await flush();
  assert.match(board().textContent, /45/);
  q(".close").click();

  // A stalled or blocked provider must not discard a new score. Explicitly
  // reopening the board retries even if navigator.onLine never changes.
  store.getDocsFromServer = async () => { throw Error("offline"); };
  store.runTransaction = async () => { throw Object.assign(Error("offline"), { code: "unavailable" }); };
  reload();
  await flush();
  assert.match(q("dialog[open]").textContent, /unavailable on your current connection/);
  q(".close").click();
  assert.equal(await w.api.submit(0, 20, 100), false);
  w.api.result(q("main"), 0, 20, Promise.resolve(false));
  assert.equal(q("main .weekly"), null);
  const pendingKey = "dot-battle:pending:0:20";
  assert.equal(JSON.parse(w.localStorage.getItem(pendingKey)).score, 100);
  assert.equal(await w.api.submit(0, 20, 80), false);
  assert.equal(JSON.parse(w.localStorage.getItem(pendingKey)).score, 100);
  q(".champions").click();
  await flush();
  assert.match(q("dialog[open]").textContent, /unavailable on your current connection/);
  q(".close").click();
  assert.equal(JSON.parse(w.localStorage.getItem(pendingKey)).score, 100);

  // Recovery after reload commits the queued weekly best before reading rankings.
  store.runTransaction = transaction;
  store.getDocsFromServer = normal;
  reload();
  await flush();
  assert.match(board().textContent, /100/);
  assert.equal(records.get("timed-20").score, 100);
  assert.equal(w.localStorage.getItem(pendingKey), null);
  q(".close").click();

  // A slow provider is not an unavailable region: keep cached scores visible
  // even after a timeout, and a timed-out write must keep the result card.
  store.getDocsFromServer = async () => { throw Object.assign(Error("Slow"), {code:"deadline-exceeded"}); };
  q(".champions").click();
  await flush();
  assert.match(board().textContent, /100/);
  assert.match(q("dialog[open]").textContent, /Couldn’t refresh scores/);
  assert.doesNotMatch(q("dialog[open]").textContent, /unavailable on your current connection/);
  q(".close").click();
  store.getDocsFromServer = normal;
  store.runTransaction = async () => { throw Object.assign(Error("Slow"), {code:"deadline-exceeded"}); };
  q("main").insertAdjacentHTML("beforeend", '<button id="back">Main Menu</button>');
  const slowScore = w.api.submit(0, 20, 105);
  w.api.result(q("main"), 0, 20, slowScore);
  assert.equal(await slowScore, false);
  await flush();
  assert(q("main .weekly"));
  assert.match(q("main .weekly").textContent, /Your score is saved/);
  assert.equal(JSON.parse(w.localStorage.getItem(pendingKey)).score, 105);
  store.runTransaction = transaction;
  q(".champions").click();
  await flush();
  assert.match(board().textContent, /105/);
  assert.equal(w.localStorage.getItem(pendingKey), null);
  q(".close").click();
  q("#back").click();
  q("#back").remove();
  q("main .weekly").remove();

  // Profile edits update all boards and the saved ranking rows, not the scores.
  const openProfile = async () => { q("#profile").click(); await flush(); };
  const editStatus = () => q("dialog[open] .edit-status").textContent;
  await openProfile();
  assert.equal(editStatus(), "3 of 3 profile edits remaining this week.");
  q("dialog[open] .primary").click(); // unchanged
  assert.equal(profileData.edits, 0);
  await openProfile();
  q("dialog[open] .shuffle").click();
  q("dialog[open] .close").click(); // cancelled
  assert.equal(profileData.edits, 0);
  // Seed all eight board records, including one already using the first new name.
  for (const mode of ["timed", "unlimited"]) {
    for (const max of [10, 20, 50, 99]) {
      records.set(mode + "-" + max, {
        score: 45, first: profileData.first, last: profileData.last, icon: profileData.icon,
      });
    }
  }
  records.get("unlimited-99").first = (profileData.first + 1) % 24;
  for (let i = 0; i < 3; i++) {
    await openProfile();
    const select = q("dialog[open] select");
    select.selectedIndex = (profileData.first + 1) % 24;
    select.dispatchEvent(new w.Event("change"));
    q("dialog[open] .primary").click();
    await flush();
    assert.equal(profileData.edits, i + 1);
    assert.equal(records.size, 8);
    for (const record of records.values()) {
      assert.equal(record.score, 45);
      assert.equal(record.first, profileData.first);
    }
    const cache = JSON.parse(w.localStorage.getItem("dot-battle:weekly:0:20"));
    assert.equal(cache.rows.find(row => row.you).first, profileData.first);
  }
  await openProfile();
  assert.equal(editStatus(), "Weekly edit limit reached.");
  assert(q("dialog[open] .primary").disabled);
  q("dialog[open] .close").click();

  w.localStorage.setItem("dot-battle:pending:0:10", JSON.stringify({start: JSON.parse(w.localStorage.getItem("dot-battle:weekly:0:20")).start, score:999}));
  now += 60000;
  await openProfile();
  assert.equal(editStatus(), "3 of 3 profile edits remaining this week.");
  q("dialog[open] .close").click();
  const rank = Promise.withResolvers();
  store.getDocsFromServer = async () => ({
    docs: Array.from({ length: 10 }, (_, i) => doc("other" + i, 100 - i)),
  });
  store.getDocFromServer = () => rank.promise;
  reload();
  assert.doesNotMatch(board().textContent, /45/);
  await flush();
  assert.equal(w.localStorage.getItem("dot-battle:pending:0:10"), null);
  assert.notEqual(records.get("timed-10").score, 999);
  assert.match(board().textContent, /100/);
  rank.resolve(doc("me", 30));
  await flush();
  assert.match(board().textContent, /#16/);
  q(".close").click();

  // The result preview waits for submission, even if the leaderboard was empty.
  // Use rank eight to cover the extra personal row below the first five.
  const resultBoard = () => q("main .rankings");
  const gate = Promise.withResolvers();
  let resultReads = 0;
  w.localStorage.removeItem("dot-battle:weekly:1:20");
  w.eval(read("champions.js") + "\nwindow.api=champions");
  store.runTransaction = async () => { await gate.promise; return 58; };
  store.getDocsFromServer = async () => {
    resultReads++;
    return { docs: [
      ...Array.from({ length: 7 }, (_, i) => doc("other" + i, 100 - i)),
      doc("me", 58), doc("other8", 50), doc("other9", 40),
    ] };
  };
  q("main").innerHTML = '<button id="back">Main Menu</button>';
  const submission = w.api.submit(1, 20, 58);
  w.api.result(q("main"), 1, 20, submission);
  assert.match(resultBoard().textContent, /Loading scores/);
  await flush();
  assert.equal(resultReads, 0);
  gate.resolve();
  assert.equal(await submission, true);
  await flush();
  assert.equal(resultReads, 1);
  assert(resultBoard().classList.contains("compact"));
  assert.equal(resultBoard().querySelectorAll("li").length, 6);
  assert.match(resultBoard().querySelector("li.you.outside").textContent, /#8.*58/);
  q("#back").click();

  // Cached ranks remain visible while a new submission is pending; a top-five
  // personal result replaces the old extra row rather than duplicating it.
  const next = Promise.withResolvers();
  store.runTransaction = async () => { await next.promise; return 110; };
  store.getDocsFromServer = async () => {
    resultReads++;
    return { docs: [doc("me", 110), ...Array.from({ length: 9 }, (_, i) => doc("other" + i, 100 - i))] };
  };
  q("main").innerHTML = '<button id="back">Main Menu</button>';
  const improvement = w.api.submit(1, 20, 110);
  w.api.result(q("main"), 1, 20, improvement);
  assert.match(resultBoard().querySelector("li.you.outside").textContent, /58/);
  await flush();
  assert.equal(resultReads, 1);
  next.resolve();
  assert.equal(await improvement, true);
  await flush();
  assert.equal(resultReads, 2);
  assert.equal(resultBoard().querySelectorAll("li").length, 5);
  assert.equal(resultBoard().querySelectorAll("li.you").length, 1);
  assert.equal(resultBoard().querySelector("li.outside"), null);
  assert.match(resultBoard().querySelector("li.you").textContent, /110/);
  q("main .weekly button").click();
  assert.equal(q('dialog[open] .range button:first-child').getAttribute("aria-pressed"), "true");
  q(".close").click();
  await flush();
  q("#back").click();
}
test().finally(() => w.close());
