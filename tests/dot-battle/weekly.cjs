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
  monday.setUTCDate(monday.getUTCDate() - (monday.getUTCDay() + 6) % 7);
  const path = week => db + "/dotWeeks/" + week + "/boards/timed-20/scores/" + player.localId;
  async function write(who, score, expected, icon = 0, week = +monday) {
    const fields = {
      first: { integerValue: 0 }, last: { integerValue: 1 },
      icon: { integerValue: icon }, score: { integerValue: score },
    };
    const response = await fetch(path(week), {
      method: "PATCH", body: JSON.stringify({ fields }),
      headers: { Authorization: "Bearer " + who.idToken, "Content-Type": "application/json" },
    });
    assert.equal(response.status, expected, await response.text());
  }
  await write(player, 20, 200);
  await write(player, 20, 403, 1);
  await write(player, 19, 403);
  await write(other, 22, 403);
  await write(player, 22, 403, 12);
  await write(player, 22, 403, 1, +monday - 604800000);
  await write(player, 22, 200, 1);
  const read = await fetch(path(+monday), { headers: { Authorization: "Bearer " + other.idToken } });
  assert.equal((await read.json()).fields.icon.integerValue, "1");
}
test().catch(error => { console.error(error); process.exitCode = 1; });
