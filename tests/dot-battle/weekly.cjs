// Local emulators only. No Firebase credentials or SDK dependencies required.
const assert = require("node:assert/strict");
const auth = "http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo";
const db = "http://127.0.0.1:8080/v1/projects/demo-weekly/databases/(default)/documents";
async function signup() {
  const response = await fetch(auth, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ returnSecureToken: true }),
  });
  assert.equal(response.status, 200);
  return response.json();
}
async function test() {
  const player = await signup(), other = await signup();
  const date = new Date().toLocaleDateString("en-CA", { timeZone: "America/Los_Angeles" });
  const monday = new Date(date + "T00:00:00Z");
  monday.setUTCDate(monday.getUTCDate() - monday.getUTCDay() + 1);
  const start = +monday - 86400000;
  const profilePath = db + "/dotProfiles/" + player.localId;
  const path = (week = +monday, board = "timed-20") =>
    db + "/dotWeeks/" + week + "/boards/" + board + "/scores/" + player.localId;
  const headers = who => ({ Authorization: "Bearer " + who.idToken, "Content-Type": "application/json" });
  const fields = data => Object.fromEntries(Object.entries(data).map(([key, value]) =>
    [key, { integerValue: value }]));
  async function write(url, who, data, expected) {
    const response = await fetch(url, {
      method: "PATCH", body: JSON.stringify({ fields: fields(data) }), headers: headers(who),
    });
    assert.equal(response.status, expected, await response.text());
  }
  async function read(url, who, expected = 200) {
    const response = await fetch(url, { headers: headers(who) });
    assert.equal(response.status, expected);
    return response.json();
  }
  const identity = icon => ({ first: 0, last: 1, icon });
  const profile = (icon, edits, week = start) => ({ ...identity(icon), week, edits });
  const score = (points, icon = 0) => ({ score: points, ...identity(icon) });
  const documentName = url => "projects/demo-weekly/databases/(default)/documents" + url.slice(db.length);
  const update = (url, data) => ({ update: { name: documentName(url), fields: fields(data) } });
  const commitWrites = async (who, writes, expected) => {
    const response = await fetch(db + ":commit", {
      method: "POST", headers: headers(who), body: JSON.stringify({ writes }),
    });
    assert.equal(response.status, expected, await response.text());
  };
  // Match the web client's first-score transaction: no existing cloud profile.
  await read(profilePath, player, 404);
  await commitWrites(player, [update(profilePath, profile(0, 0)), update(path(), score(20))], 200);
  await read(profilePath, other, 403);
  // A later score uses the already saved profile; the SDK verifies its read version.
  const saved = await read(profilePath, player);
  await commitWrites(player, [
    update(path(+monday, "unlimited-50"), score(30)),
    { verify: documentName(profilePath), currentDocument: { updateTime: saved.updateTime } },
  ], 200);
  // Existing players can have a leaderboard record dating from before cloud profiles.
  const legacy = await signup();
  const legacyProfile = db + "/dotProfiles/" + legacy.localId;
  const legacyScore = path(+monday, "unlimited-50").replace(player.localId, legacy.localId);
  await write(legacyScore, { idToken: "owner" }, score(15), 200);
  await read(legacyProfile, legacy, 404);
  await commitWrites(legacy, [update(legacyProfile, profile(0, 0)), update(legacyScore, score(25))], 200);
  assert.equal((await read(legacyScore, legacy)).fields.score.integerValue, "25");
  await write(path(), player, score(20, 1), 403);
  await write(path(), player, score(19), 403);
  await write(path(), other, score(22), 403);
  await write(path(), player, score(22, 12), 403);
  await write(path(+monday - 604800000), player, score(22), 403);
  await write(path(), player, score(22), 200);
  // The profile edit and the two score identity rewrites can commit atomically.
  const commit = async (icon, edits, expected) => {
    const writes = [
      [profilePath, profile(icon, edits)],
      [path(), score(22, icon)],
      [path(+monday, "unlimited-50"), score(30, icon)],
    ].map(([url, data]) => update(url, data));
    await commitWrites(player, writes, expected);
  };
  await commit(1, 1, 200);
  await commit(2, 2, 200);
  await commit(3, 3, 200);
  await commit(4, 4, 403);
  await write(profilePath, player, profile(4, 0), 403);
  await write(profilePath, player, profile(3, 3), 403);
  await write(profilePath, other, profile(4, 1), 403);
  await write(path(), player, score(23, 4), 403);
  const current = await read(path(), other);
  assert.equal(current.fields.icon.integerValue, "3");
  assert.equal(current.fields.score.integerValue, "22");
  const second = await read(path(+monday, "unlimited-50"), other);
  assert.equal(second.fields.icon.integerValue, "3");
  assert.equal(second.fields.score.integerValue, "30");
  // The emulator's admin token seeds the prior week without changing production data.
  await write(profilePath, { idToken: "owner" }, profile(3, 3, start - 604800000), 200);
  await commit(4, 1, 200);
}
test().catch(error => { console.error(error); process.exitCode = 1; });
