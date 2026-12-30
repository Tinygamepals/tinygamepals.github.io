const $ = (id) => document.getElementById(id);
const screenNode = $("screen");
const modal = document.querySelector("dialog");
const modes = ["Timed", "Unlimited", "Group"];
const art = [
  `<g transform="rotate(14 100 80)">
 <rect x="83" y="8" width="34" height="21" rx="6" fill="#ff7959"/>
 <rect x="141" y="28" width="22" height="25" rx="5" transform="rotate(35 152 40)" fill="#ffa358"/>
 <circle cx="100" cy="86" r="61" fill="#ff8754"/>
 <circle cx="100" cy="83" r="50" fill="white"/>
 <path d="M100 83V40A43 43 0 0 1 143 83Z" fill="#ffb28a" stroke="none"/>
 <path d="M100 83L121 51M60 83h5m35 40v-5m-33-14 4-3"/>
 <circle cx="100" cy="83" r="7" fill="#29205b"/></g>`,
  [39, 27, 6]
    .map(
      (w, i) =>
        `<path d="M100 80C61 11 20 41 20 80S61 149 100 80 180 41 180 80 139 149 100 80" transform="rotate(-12 100 80)" stroke="${["#25164f", "#8c5aff", "#e4caff"][i]}" stroke-width="${w}" fill="none"/>`,
    )
    .join(""),
  ["#4ccaff", "#ff506b"]
    .map(
      (
        color,
        i,
      ) => `<g transform="translate(${i ? 135 : 65} ${i ? 98 : 69}) rotate(${i ? 10 : -12})">
 <rect x="-51" y="0" width="102" height="35" rx="16" fill="#7964cd"/>
 <ellipse rx="51" ry="22" fill="white"/>
 <rect x="-39" y="-22" width="78" height="34" rx="17" fill="${color}"/>
 <ellipse cy="-20" rx="38" ry="17" fill="${color}"/>
 <path d="M-23-22q6-6 19-6" stroke="white"/></g>`,
    )
    .join(""),
];
function menu() {
  run = null;
  $("allGames").hidden = false;
  $("pause").hidden = true;
  screenNode.innerHTML = `<h1><span>DOT</span> BATTLE</h1><section class="limits" aria-label="Solo settings">
  <div id="rangeLabel">Count up to</div>
  <div class="range" role="group" aria-labelledby="rangeLabel">${[10, 20, 50, 100].map((n) => `<button aria-pressed="${max === n}">${n}</button>`).join("")}</div>
  </section><nav>${modes
    .map((name, i) => {
      const tag = i === 2 ? "a" : "button";
      return `<${tag} ${i === 2 ? 'href="group.html"' : ""} style="--light:${["#fff188", "#96fff1", "#ffcfdd"][i]};--base:${["#ffbf38", "#39dfc9", "#ff87ab"][i]}">
 <svg viewBox="0 0 200 160" aria-hidden="true" stroke="#25164f" stroke-width="6" stroke-linecap="round">
 ${art[i]}<path fill="white" stroke-width="3" d="M28 15q2 15 14 16-12 2-14 16-2-14-14-16 12-1 14-16M168 7q1 10 10 11-9 1-10 11-1-10-10-11 9-1 10-11"/></svg>
 <b>${name}</b><span>${["30-second sprint", "3 lives · 5s per puzzle", "2–4 players"][i]}${i === 2 ? "" : `<small></small>`}</span><em>Play ›</em></${tag}>`;
    })
    .join("")}</nav>`;
  const ranges = screenNode.querySelectorAll(".range button");
  function selectRange(limit) {
    max = limit;
    ranges.forEach((btn) =>
      btn.setAttribute("aria-pressed", String(Number(btn.textContent) === max)),
    );
    screenNode.querySelectorAll("nav small").forEach((label, i) => {
      label.textContent = "Best · " + (best(i) || "—");
    });
  }
  ranges.forEach(
    (btn) => (btn.onclick = () => selectRange(Number(btn.textContent))),
  );
  selectRange(max);
  screenNode.querySelectorAll("nav button").forEach((btn, i) => {
    btn.onclick = () => {
      mode = i;
      start();
    };
  });
  window.scrollTo(0, 0);
}
let mode,
  max = 20,
  run;
const key = (selected = mode) => `dot-battle:${selected}:${max}`;
const records = {};
function best(selected = mode) {
  try {
    return Math.max(
      records[key(selected)] || 0,
      Number(localStorage.getItem(key(selected))) || 0,
    );
  } catch {
    return records[key(selected)] || 0;
  }
}
function start() {
  $("allGames").hidden = true;
  $("pause").hidden = false;
  window.scrollTo(0, 0);
  screenNode.innerHTML = `<div class="stats"><span>${modes[mode]}</span><span id="score"></span><span id="clock"></span></div>
 <div class="field" id="field" aria-live="polite"></div>
 <button class="primary" id="answer">Answer</button>
 <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "⌫", 0, "Submit"].map((k) => `<button ${k === "Submit" ? 'id="submit"' : k === "⌫" ? 'aria-label="Backspace"' : ""}>${k}</button>`).join("")}</div>`;
  run = { score: 0, lives: 3, right: 0, wrong: 0, timeouts: 0 };
  $("answer").onclick = () => {
    if (!advance() || run.phase !== "count") return;
    run.phase = "input";
    controls();
  };
  document
    .querySelectorAll(".pad button")
    .forEach((btn) => (btn.onclick = () => input(btn.textContent)));
  puzzle();
  advance();
}
function puzzle() {
  const r = run;
  r.phase = "count";
  r.value = "";
  let n = 1 + pick(max);
  if (n === r.n) n = (n % max) + 1;
  r.n = n;
  drawShapes(
    $("field"),
    createLayout(n),
    n,
    ["circle", "star", "heart"][pick(3)],
    "rainbow",
    null,
    ["#7849d5", "#ff595d", "#1685db", "#05ac87", "#ee911e"],
  );
  controls();
  if (mode || !r.end) r.end = performance.now() + (mode ? 5000 : 30000);
}
function controls() {
  const entering = run.phase === "input";
  $("answer").disabled = run.phase !== "count";
  $("score").textContent =
    "Score " + run.score + (mode ? "  " + "♥".repeat(run.lives) : "");
  document
    .querySelectorAll(".pad button")
    .forEach((btn) => (btn.disabled = !entering));
  $("submit").disabled = !entering || !run.value;
  if (entering) $("field").textContent = run.value || "How many?";
}
function input(k) {
  if (!advance() || run.phase !== "input") return;
  if (k === "Submit") {
    if (run.value) resolve(false);
    return;
  }
  if (k === "⌫") run.value = run.value.slice(0, -1);
  else if (Number(run.value + k) > 0 && Number(run.value + k) <= max)
    run.value += k;
  controls();
}
function resolve(timeout) {
  const r = run;
  r.phase = "feedback";
  const correct = !timeout && Number(r.value) === r.n;
  if (correct) {
    r.right++;
    r.score++;
  } else {
    if (timeout) r.timeouts++;
    else r.wrong++;
    if (mode) r.lives--;
    else r.score = Math.max(0, r.score - 1);
  }
  if (!r.lives) return finish();
  $("field").textContent = correct
    ? "Correct! +1"
    : (timeout ? "Time’s up! " : "") + "It was " + r.n;
  r.next = performance.now() + (correct ? 380 : 750);
  controls();
}
// Check the deadline on input as well as frames, even after a slow render.
function advance() {
  if (!run || run.paused != null) return false;
  const now = performance.now();
  if (!mode && now >= run.end) {
    finish();
    return false;
  }
  if (run.phase === "feedback") {
    if (now >= run.next) puzzle();
  } else if (mode && now >= run.end) {
    resolve(true);
    return false;
  }
  const clockText =
    mode && run.phase === "feedback"
      ? "—"
      : (Math.ceil((run.end - performance.now()) / 100) / 10).toFixed(1) + "s";
  if ($("clock").textContent !== clockText) $("clock").textContent = clockText;
  return true;
}
function finish() {
  const r = run,
    old = best();
  run = null;
  $("pause").hidden = true;
  records[key()] = Math.max(old, r.score);
  try {
    localStorage.setItem(key(), records[key()]);
  } catch {}
  screenNode.innerHTML = `<article>${modes[mode]} · Up to ${max}<h2>${r.score > old ? "★ New best!" : mode ? "Out of lives" : "Time’s up!"}</h2>
 <b>Score ${r.score}</b><p>Personal best · ${best()}</p>
 <p>${r.right} correct · ${r.wrong} wrong${mode ? " · " + r.timeouts + " timed out" : ""}</p>
 ${mode ? "Last count · " + r.n + "<br>" : ""}
 <button id="again" class="primary">Play Again</button><button id="back">Main Menu</button></article>`;
  $("again").onclick = start;
  $("back").onclick = menu;
}
function pause() {
  if (!advance()) return;
  run.paused = performance.now();
  modal.showModal();
}
$("pause").onclick = pause;
modal.oncancel = (e) => e.preventDefault();
$("resume").onclick = () => {
  const delta = performance.now() - run.paused;
  run.end += delta;
  if (run.next) run.next += delta;
  run.paused = null;
  modal.close();
};
$("leave").onclick = () => {
  modal.close();
  menu();
};
document.addEventListener("visibilitychange", () => {
  if (document.hidden) pause();
});
function frame() {
  if (run) advance();
  requestAnimationFrame(frame);
}
menu();
frame();
