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
  $("menuHeader").hidden = false;
  screenNode.innerHTML = `<h1><span>DOT</span> BATTLE</h1><section class="limits" aria-label="Solo settings">
  <div id="rangeLabel">Count up to</div>
  <div class="range" role="group" aria-labelledby="rangeLabel">${[10, 20, 50, 99].map((n) => `<button value="${n}">${n === 99 ? "&lt;100" : n}</button>`).join("")}</div>
  </section><nav>${modes
    .map((name, i) => {
      const tag = i === 2 ? "a" : "button";
      return `<${tag} ${i === 2 ? 'href="group.html"' : ""} style="--light:${["#fff188", "#96fff1", "#ffcfdd"][i]};--base:${["#ffbf38", "#39dfc9", "#ff87ab"][i]}">
 <svg viewBox="0 0 200 160" aria-hidden="true" stroke="#25164f" stroke-width="6" stroke-linecap="round">
 ${art[i]}<path fill="white" stroke-width="3" d="M28 15q2 15 14 16-12 2-14 16-2-14-14-16 12-1 14-16M168 7q1 10 10 11-9 1-10 11-1-10-10-11 9-1 10-11"/></svg>
 <b>${name}</b><span>${["30s to count", "3 lives · Buzz for up to 5×", "2–4 players"][i]}</span><em>Play ›</em></${tag}>`;
    })
    .join("")}</nav>`;
  const build = new URLSearchParams(location.search).get("build");
  if (build)
    screenNode.querySelector("nav a").search =
      "?build=" + encodeURIComponent(build);
  const ranges = screenNode.querySelectorAll(".range button");
  function selectRange(limit) {
    max = limit;
    ranges.forEach((btn) =>
      btn.setAttribute("aria-pressed", String(Number(btn.value) === max)),
    );
  }
  ranges.forEach((btn) => (btn.onclick = () => selectRange(Number(btn.value))));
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
// Keep existing personal bests for the highest range.
const key = (selected = mode) =>
  `dot-battle:${selected}:${max === 99 ? 100 : max}`;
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
const powers = {
  freeze: ["❄️", "Freeze · 5s"],
  double: ["🔵", "Double Score · 5s"],
  frenzy: ["🎉", "Frenzy · 3 puzzles"],
  life: ["❤️", "+1 life"],
};
const bonusGap = () => 3 + pick(3);
function choosePower() {
  if (!mode) return ["freeze", "double", "frenzy"][pick(3)];
  if (run.lives < 3 && pick(5) === 0) return "life";
  return pick(2) ? "double" : "frenzy";
}

const seconds = (ms) => Math.ceil(ms / 1000);
function showPowers() {
  const { freeze, double, frenzy } = run;

  const badges = [];
  if (freeze) badges.push(`<span class="freeze">❄️ ${seconds(freeze)}s</span>`);
  if (double) badges.push(`<span class="double">2× ${seconds(double)}s</span>`);
  if (frenzy)
    badges.push(
      `<span class="frenzy" aria-label="Frenzy: ${frenzy} puzzles">🎉 ${frenzy}</span>`,
    );
  $("powers").innerHTML = badges.join("");
  $("clock")?.classList.toggle("frozen", freeze > 0);
  const board = $("field").classList;
  board.toggle("icy", freeze > 0);
  board.toggle("doubled", double > 0);
  board.toggle("wild", frenzy > 0);
}

function start() {
  $("allGames").hidden = true;
  $("menuHeader").hidden = true;
  window.scrollTo(0, 0);
  screenNode.innerHTML = `<div class="stats">
 <div class="points"><div><span class="coin" aria-hidden="true"></span><span id="score" aria-live="polite">0</span></div>
 <div class="record">BEST ${best()}</div></div>
 ${mode ? '<div id="lives" role="img"><span>♥</span><span>♥</span><span>♥</span></div>' : '<span id="clock" role="timer"></span>'}
 <button id="pause" aria-label="Pause">Ⅱ</button>
 </div>
 <div class="track"><div id="timeLeft"></div></div>
 <div class="arena"><div id="powers"></div>
 <div class="field" id="field" aria-live="polite"></div></div>
 <button class="primary" id="answer">Buzz!</button>
 <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "⌫", 0, "Submit"].map((k) => `<button ${k === "Submit" ? 'id="submit"' : k === "⌫" ? 'aria-label="Backspace"' : ""}>${k}</button>`).join("")}</div>`;
  $("pause").onclick = pause;
  run = {
    score: 0,
    lives: 3,
    right: 0,
    wrong: 0,
    multiplier: 1,
    remaining: 30000,
    untilBonus: bonusGap(),
    freeze: 0,
    double: 0,
    frenzy: 0,
  };
  $("answer").onclick = () => {
    const now = performance.now();
    if (advance(now) && run.phase === "count") promptAnswer(true);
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
  r.reward = "";
  $("lives")?.querySelector(".restored")?.classList.remove("restored");
  if (--r.untilBonus === 0) {
    r.offer = choosePower();
    r.untilBonus = bonusGap();
  }
  // Keep the board still when the last timed badge expires mid-count.
  $("powers").hidden = !(r.freeze || r.double || r.frenzy);
  showPowers();
  let n = 1 + pick(max);
  if (n === r.n) n = (n % max) + 1;
  r.n = n;
  drawShapes(
    $("field"),
    createLayout(n),
    n,
    r.frenzy ? "emoji" : ["circle", "star", "heart"][pick(3)],
    "rainbow",
    r.frenzy ? ["🐥", "🐸", "👻", "🧁"][pick(4)] : null,
    ["#7849d5", "#ff595d", "#1685db", "#05ac87", "#ee911e"],
  );
  controls();
  if (mode) r.remaining = 5000;
  r.last = performance.now();
  showClock(r.remaining);
}
function showClock(ms) {
  $("timeLeft").style.transform = `scaleX(${ms / (mode ? 5000 : 30000)})`;
  if (mode) return;
  const text = "0:" + String(Math.ceil(ms / 1000)).padStart(2, "0");
  if ($("clock").textContent !== text) $("clock").textContent = text;
  $("clock").classList.toggle("urgent", ms < 5000);
}
function promptAnswer(buzzed) {
  // Only observation uses the clock. Input and feedback consume no time.

  run.phase = "input";
  run.buzzed = buzzed;
  if (!buzzed) run.multiplier = 1;
  showClock(run.remaining);
  controls();
}
function controls() {
  const entering = run.phase === "input";
  const buzzer = $("answer");
  buzzer.disabled = run.phase !== "count";
  if (run.offer) {
    const [icon, label] = powers[run.offer];
    buzzer.innerHTML = entering
      ? `Correct answer wins ${icon} ${label}`
      : `Buzz! <span class="prize">🍌 Win ${icon} ${label}</span>`;
  } else {
    buzzer.textContent = entering
      ? "Take your time"
      : run.phase === "feedback"
        ? run.reward || "Next up…"
        : "Buzz!";
  }
  const score = $("score");
  if (Number(score.textContent) !== run.score) {
    score.textContent = run.score;
    score.classList.remove("pop");
    void score.offsetWidth;
    score.classList.add("pop");
  }
  if (mode) {
    $("lives").setAttribute("aria-label", run.lives + " lives left");
    document
      .querySelectorAll("#lives span")
      .forEach((heart, i) => heart.classList.toggle("lost", i >= run.lives));
  }
  document
    .querySelectorAll(".pad button")
    .forEach((btn) => (btn.disabled = !entering));
  $("submit").disabled = !entering || !run.value;
  if (entering) $("field").textContent = run.value || "How many?";
}
function input(k) {
  if (!advance() || run.phase !== "input") return;
  if (k === "Submit") {
    if (run.value) resolve();
    return;
  }
  if (k === "⌫") run.value = run.value.slice(0, -1);
  // Difficulty limits the puzzle, never the player’s two-digit guess.
  else if (run.value.length < 2 && (run.value || k !== "0")) run.value += k;
  controls();
}
const streakNames = [
  "",
  "Correct!",
  "Nice!",
  "Awesome!",
  "Amazing!",
  "Legendary!",
];
function resolve() {
  const r = run;
  r.phase = "feedback";
  const correct = Number(r.value) === r.n;
  r.multiplier =
    mode && correct && r.buzzed ? Math.min(5, r.multiplier + 1) : 1;
  const points = r.multiplier * (r.double ? 2 : 1);
  if (correct) {
    r.right++;
    r.score += points;
  } else {
    r.wrong++;
    if (mode) r.lives--;
    const penalty = r.double ? 2 : mode ? 0 : 1;
    r.score = Math.max(0, r.score - penalty);
    if (r.double) r.reward = "Double Score · −2";
  }
  // Resolve this puzzle before awarding or refreshing the next puzzle's powers.
  if (r.frenzy) r.frenzy--;
  const won = correct && r.offer;
  if (won) {
    r.reward = streakNames[r.multiplier] + " +" + points;
    if (won === "life") {
      r.lives = Math.min(3, r.lives + 1);
      $("lives").children[r.lives - 1].classList.add("restored");
    } else if (r.offer === "frenzy") r.frenzy = 3;
    else r[r.offer] = 5000;
  }
  r.offer = null;
  showPowers();
  if (!r.lives) return finish();
  if (won) {
    const [icon, label] = powers[won];
    $("field").innerHTML =
      `<div class="won ${won}"><strong>✦ ${icon} You won! ✦</strong>${label}</div>`;
  } else if (points > 1 && correct) {
    $("field").innerHTML =
      `<div class="celebrate">⚡ ${streakNames[r.multiplier]} <strong>+${points}</strong></div>`;
  } else $("field").textContent = correct ? "Correct! +1" : "It was " + r.n;
  r.next =
    performance.now() +
    (won ? 1200 : r.reward || r.multiplier > 1 ? 900 : correct ? 380 : 750);
  controls();
}
// Check deadlines on clicks too, so a late buzz cannot earn a bonus between frames.
function advance(now = performance.now()) {
  if (!run || run.paused != null) return false;
  if (run.phase === "feedback") {
    if (now >= run.next) puzzle();
  } else if (run.phase === "count") {
    // Count only visible puzzle time, even if a frame crosses Freeze expiry.
    const elapsed = Math.min(now - run.last, run.remaining + run.freeze);
    run.last = now;
    run.remaining -= Math.max(0, elapsed - run.freeze);
    if (run.freeze || run.double) {
      const freeze = seconds(run.freeze),
        double = seconds(run.double);
      run.freeze = Math.max(0, run.freeze - elapsed);
      run.double = Math.max(0, run.double - elapsed);
      if (freeze !== seconds(run.freeze) || double !== seconds(run.double))
        showPowers();
    }
    if (run.remaining <= 0) {
      if (!mode) {
        finish();
        return false;
      }
      promptAnswer(false);
    } else showClock(run.remaining);
  }
  return true;
}
function finish() {
  const r = run,
    old = best();
  run = null;
  $("menuHeader").hidden = false;
  records[key()] = Math.max(old, r.score);
  try {
    localStorage.setItem(key(), records[key()]);
  } catch {}
  screenNode.innerHTML = `<article>${modes[mode]} · Up to ${max}<h2>${r.score > old ? "★ New best!" : mode ? "Out of lives" : "Time’s up!"}</h2>
 <b>Score ${r.score}</b><p>Personal best · ${best()}</p>
 <p>${r.right} correct · ${r.wrong} wrong</p>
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
modal.oncancel = (e) => e.preventDefault();
$("resume").onclick = () => {
  const delta = performance.now() - run.paused;
  if (run.phase === "count") run.last = performance.now();
  if (run.phase === "feedback") run.next += delta;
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
