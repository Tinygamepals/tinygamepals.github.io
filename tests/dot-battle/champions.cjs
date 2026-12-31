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
let score = 12;
const doc = (id, score) => ({
  id,
  exists: () => true,
  data: () => ({ icon: 0, first: 0, last: 0, score }),
});
const reads = [];
const store = {
  collection: (...args) => args.at(-2),
  doc: () => ({ id: "me" }),
  query: (x) => x,
  orderBy: () => {},
  limit: () => {},
  where: () => {},
  getDocsFromServer: async (id) => {
    reads.push(id);
    return { docs: [doc("me", score)] };
  },
  runTransaction: async (_, fn) =>
    fn({ get: () => doc("me", score), set: (_, data) => (score = data.score) }),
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
  w.api.menu(q("main"), () => [0, 20]);
  q(".champions").click();
}
async function test() {
  reload();
  assert.equal(board().querySelectorAll("li:empty").length, 10);
  await flush();
  assert.equal(reads[0], "timed-20");
  assert.equal(new Set(reads).size, 8);
  q("dialog[open] .range button:last-child").click();
  await flush();
  assert.equal(reads.length, 8);
  q(".close").click();

  const normal = store.getDocsFromServer;
  const slow = Promise.withResolvers();
  store.getDocsFromServer = (id) => (id === "timed-20" ? slow.promise : normal(id));
  reload();
  assert.match(board().textContent, /12/);
  await flush();
  store.getDocsFromServer = normal;
  await w.api.submit(0, 20, 45);
  await flush();
  slow.resolve({ docs: [doc("me", 12)] });
  await flush();
  assert.match(board().textContent, /45/);
  q(".close").click();

  store.getDocsFromServer = async () => {
    throw Error("offline");
  };
  reload();
  await flush();
  assert.match(board().textContent, /45/);
  q(".close").click();

  now += 60000;
  const rank = Promise.withResolvers();
  store.getDocsFromServer = async () => ({
    docs: Array.from({ length: 10 }, (_, i) => doc("other" + i, 100 - i)),
  });
  store.getDocFromServer = () => rank.promise;
  reload();
  assert.doesNotMatch(board().textContent, /45/);
  await flush();
  assert.match(board().textContent, /100/);
  rank.resolve(doc("me", 30));
  await flush();
  assert.match(board().textContent, /#16/);
}
test().finally(() => w.close());
