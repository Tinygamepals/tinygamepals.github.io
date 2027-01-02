const $ = (id) => document.getElementById(id);
const screenNode = $("screen");
const modal = document.querySelector("dialog");
const group = window.GroupBattle;
const timedSeconds = 60;
const modes = group ? ["Collaboration", "Battle"] : ["Timed", "Unlimited", "Group"];
const battleRounds = 20;
const isBattle = () => Boolean(group && mode === 1);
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

// Match Legendary Adventurers' device classification; narrow desktop windows are not phones.
function classifyDevice(n,s,media){const ua=n.userAgent||'',apple=/iPad/.test(ua)||(/MacIntel|Macintosh/.test(n.platform+' '+ua)&&n.maxTouchPoints>1);if(/iPhone|iPod/.test(ua))return'phone';if(apple)return'tablet';if(/Android/.test(ua)&&!/Mobile/.test(ua))return'tablet';if(n.userAgentData?.mobile||/Mobile/.test(ua))return'phone';if(/Macintosh|Windows NT|X11/.test(ua))return'desktop';if(media('(pointer: coarse)').matches&&Math.min(s.width||Infinity,s.height||Infinity)<600)return'phone';return'desktop';}
const orientationQuery = window.matchMedia?.("(orientation: landscape)");
const phone = orientationQuery && classifyDevice(navigator, window.screen, window.matchMedia.bind(window)) === "phone";
let rotationNotice, rotationPaused = null;
function syncOrientation() {
  if (!phone) return;
  const type = window.screen.orientation?.type;
  const landscape = /^(portrait|landscape)-/.test(type || "") ? type.startsWith("landscape") : orientationQuery.matches;
  if (run && landscape) {
    if (rotationPaused !== null) return;
    rotationPaused = performance.now();
    if (!rotationNotice) {
      rotationNotice = document.createElement("dialog");
      rotationNotice.setAttribute("aria-labelledby", "rotateTitle");
      rotationNotice.innerHTML = '<div aria-hidden="true" style="font-size:40px">📱</div><h2 id="rotateTitle">Rotate your device</h2><p>Turn your phone upright to keep playing.</p><button class="primary">Main Menu</button>';
      rotationNotice.oncancel = e => e.preventDefault();
      rotationNotice.querySelector("button").onclick = () => {
        if (modal.open) modal.close();
        menu();
      };
      document.body.append(rotationNotice);
    }
    rotationNotice.showModal();
  } else if (rotationPaused !== null) {
    // A manual pause already accounts for the entire overlapping interval.
    const now = performance.now();
    if (run && run.paused == null) {
      if (run.phase === "count") run.last = now;
      if (run.phase === "feedback") run.next += now - rotationPaused;
      if (group && !mode && run.phase === "input") run.answerStarted += now - rotationPaused;
    }
    rotationPaused = null;
    rotationNotice.close();
  }
}
if (phone) {
  window.addEventListener("resize", syncOrientation);
  window.addEventListener("orientationchange", syncOrientation);
  window.screen.orientation?.addEventListener?.("change", syncOrientation);
  orientationQuery.addEventListener?.("change", syncOrientation);
}

function menu() {
  if (screenNode.children.length) document.dispatchEvent(new Event("game-menu-ready"));
  run = null;
  syncOrientation();
  $("allGames").hidden = false;
  $("menuHeader").hidden = false;
  screenNode.innerHTML = `<h1><span>DOT</span> BATTLE${group ? '<span class="group-title">GROUP</span>' : ""}</h1><section class="limits" aria-label="Settings">
  ${group ? group.settings() : ""}
  <div id="rangeLabel">Count up to</div>
  <div class="range" role="group" aria-labelledby="rangeLabel">${[10, 20, 40, 81].map((n) => `<button value="${n}">${n}</button>`).join("")}</div>
  </section><nav>${(group ? modes.slice(0, 2) : modes)
    .map((name, i) => {
      const tag = i === 2 ? "a" : "button";
      return `<${tag} ${i === 2 ? 'href="group.html"' : ""} style="--light:${["#fff188", "#96fff1", "#ffcfdd"][i]};--base:${["#ffbf38", "#39dfc9", "#ff87ab"][i]}">
 <svg viewBox="0 0 200 160" aria-hidden="true" stroke="#25164f" stroke-width="6" stroke-linecap="round">
 ${art[group && i === 1 ? 2 : i]}<path fill="white" stroke-width="3" d="M28 15q2 15 14 16-12 2-14 16-2-14-14-16 12-1 14-16M168 7q1 10 10 11-9 1-10 11-1-10-10-11 9-1 10-11"/></svg>
 <b>${name}</b><span>${group ? ["One team · Shared score", "20 puzzles · Top score"][i] : [`${timedSeconds}s to count`, "3 lives · Buzz for up to 5×", "2–4 players"][i]}</span><em>Play ›</em></${tag}>`;
    })
    .join("")}</nav>`;
  const build = document.querySelector("script[data-build]")?.dataset.build || new URLSearchParams(location.search).get("build");
  if (build && !group)
    screenNode.querySelector("nav a").search =
      "?build=" + encodeURIComponent(build);
  const ranges = screenNode.querySelectorAll(".limits > .range button");
  function selectRange(limit) {
    max = limit;
    ranges.forEach((btn) =>
      btn.setAttribute("aria-pressed", String(Number(btn.value) === max)),
    );
  }
  ranges.forEach((btn) => (btn.onclick = () => selectRange(Number(btn.value))));
  selectRange(max);
  if (group) group.menu(build);
  else champions.menu(screenNode, () => [mode ?? 0, max]);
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
// Renamed ranges keep their original personal-best storage IDs.
const key = (selected = mode) =>
  `dot-battle:${selected}:${({ 40: 50, 81: 100 }[max] ?? max)}`;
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
// One banana silhouette with distinct markings, outside the countable shapes.
const powers = {
  freeze: [
    "Freeze · 5s",
    "#81eaff",
    "#1687cb",
    '<path fill="white" d="M10 24 14 13 21 18 31 16 35 22 46 23 43 31 39 28 34 35 30 27 24 30 19 24Z"/><path stroke="#137abb" stroke-width="3" stroke-linecap="round" d="M30 32v20m-9-15 18 10m-18 0 18-10"/>',
  ],
  snowball: [
    "Snowball Banana · Freeze an opponent for 5s",
    "#ffe053",
    "#f79714",
    '<circle cx="32" cy="25" r="14" fill="#ffffff"/><path fill="#b5e2ff" d="M18 25Q32 38 46 25A14 14 0 0 1 18 25Z"/><circle cx="32" cy="25" r="14" fill="none" stroke="#342058" stroke-width="2.5"/>',
  ],
  double: [
    "Double Score · 8s",
    "#ffe053",
    "#f79714",
    '<path stroke="#1762e7" stroke-width="7" d="M19 27l-5 14m17-9-4 18m16-19-2 18"/>',
  ],
  frenzy: [
    "Frenzy · 3 puzzles",
    "#ff7191",
    "#834acc",
    '<path fill="#ffa32c" d="M15 23Q19 27 24 28L28 51Q22 51 18 47Z"/><path fill="#ffe857" d="M24 28L33 30 36 50 28 51Z"/><path fill="#47efbc" d="M33 30L42 29 44 47 36 50Z"/><path fill="#59bcff" d="M42 29L50 26 51 40 44 47Z"/><path fill="white" d="M23 28l3 7 7 2-7 3-3 7-2-7-7-3 7-2Z"/>',
  ],
  life: [
    "Extra life",
    "#ffd856",
    "#fc9528",
    '<path fill="#ef215e" stroke="white" stroke-width="2" d="M32 52C6 34 25 23 32 33 39 23 58 34 32 52Z"/>',
  ],
};
function banana(power) {
  const [label, fill, shade, mark] = powers[power];
  return `<svg class="banana" viewBox="0 0 64 64" role="img" aria-label="${label}">
    <path fill="${fill}" stroke="#342058" stroke-width="3" stroke-linejoin="round" d="M6 14 13 10 18 20Q37 38 56 19L61 22C55 60 12 67 7 29L9 22Z"/>
    <path fill="${shade}" d="M10 29Q29 65 58 25C50 56 13 62 10 29"/>
    <path fill="#45306b" d="M6 14 13 10 15 15 8 19ZM56 19 61 22 59 27 54 23Z"/>
    ${mark}
    ${power === "snowball" ? "" : '<path fill="white" d="M45 2 48 10 56 13 48 16 45 24 42 16 34 13 42 10Z"/>'}
  </svg>`;
}
// Wider random gaps allow back-to-back offers without changing their average frequency.
const bonusGap = () => 1 + pick(7);
const questionStage = () => Math.floor((isBattle() ? run.round - 1 : run.right + run.wrong) / 15);
// Timed and Collaboration keep the same early-buzz window throughout the game.
// Only Solo Unlimited accelerates at shrinking intervals; Battle keeps its own schedule.
function observationWindow(completed, range, kind = "timed") {
  const initial = { 10: 4500, 20: 5000, 40: 6000, 81: 7000 }[range];
  if (kind === "timed") return initial;
  const minimum = { 10: 1000, 20: 1500, 40: 2500, 81: 3500 }[range];
  if (kind === "battle") return Math.max(minimum, 5000 - Math.floor(completed / 15) * 500);
  const stage = [15, 28, 39, 48, 55, 60, 65, 70].filter(after => completed >= after).length;
  return Math.max(minimum, initial - stage * 500);
}
function choosePower() {
  if (isBattle()) {
    // More opponents means more Snowball offers; split the remaining odds equally.
    const snowballOdds = (run.players.length - 1) * 20;
    const roll = pick(100);
    return roll < snowballOdds ? "snowball" : roll < (100 + snowballOdds) / 2 ? "double" : "frenzy";
  }
  if (!mode) return ["freeze", "double", "frenzy"][pick(3)];
  // Keep each other power at 40%. Unused life odds give a normal puzzle.
  const roll = pick(100);
  if (roll < 20) {
    const injured = run.lives < 3;
    return injured && roll < 10 + 3 * questionStage() ? "life" : null;
  }
  return roll < 60 ? "double" : "frenzy";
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
  const html = badges.join("");
  // Visible badges must not reserve puzzle space after the last effect expires.
  for (const id of group ? ["powers", "powersOpposite"] : ["powers"]) {
    $(id).innerHTML = html;
    $(id).hidden = !badges.length;
  }
  for (const {clock} of run.displays) clock?.classList.toggle("frozen", freeze > 0);
  const board = $("field").classList;
  board.toggle("icy", freeze > 0);
  board.toggle("doubled", double > 0);
  board.toggle("wild", frenzy > 0);
}

function heartIcons(lives) {
  return [1, 2, 3].map(n => n <= lives ? "<span>♥</span>" : '<span class="lost">♥</span>').join("");
}

function start() {
  $("allGames").hidden = true;
  $("menuHeader").hidden = true;
  window.scrollTo(0, 0);
  const team = Boolean(group);
  function scoreboard(suffix = "") {
    return `<div class="stats">
      ${isBattle() ? group.scoreboard() : `<div class="points">
        <div><span class="coin" aria-hidden="true"></span><span id="score${suffix}" aria-live="polite">0</span></div>
        ${team ? "" : `<div class="record">BEST ${best()}</div>`}</div>
        ${mode ? `<div id="lives" role="img">${heartIcons(3)}</div>`
          : `<span id="clock${suffix}" role="timer"></span>`}`}
      <button id="pause${suffix}" aria-label="Pause">Ⅱ</button>
    </div>
    <div class="track"><div class="track-fill"><div id="timeLeft${suffix}"></div></div>
      ${!group || team ? `<div id="powers${suffix}"${suffix ? ' aria-hidden="true"' : ""} hidden></div>` : ""}</div>`;
  }
  const header = team ? ["", "Opposite"].map(suffix =>
    `<div class="team-hud"><div>${scoreboard(suffix)}</div></div>`).join("") : scoreboard();
  screenNode.innerHTML = `${header}
 <div class="arena">
 <div class="field" id="field" aria-live="polite"></div></div>
 ${group ? group.table() : '<button class="primary" id="answer">Buzz!</button>'}
 <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "⌫", 0, "Submit"].map((k) => `<button ${k === "Submit" ? 'id="submit"' : k === "⌫" ? 'aria-label="Backspace"' : ""}>${k}</button>`).join("")}</div>`;
  run = {
    displays: (team ? ["", "Opposite"] : [""]).map(suffix => ({
      score: $("score" + suffix),
      clock: $("clock" + suffix),
      bar: $("timeLeft" + suffix),
      pause: $("pause" + suffix),
    })),
    score: 0,
    round: 0,
    lives: 3,
    right: 0,
    wrong: 0,
    multiplier: 1,
    fiveStreak: 0,
    bestFiveStreak: 0,
    collected: 0,
    types: new Set(),
    animals: [],
    bananas: [],
    slow: 0,
    lastSecond: false,
    duration: timedSeconds * 1000,
    remaining: timedSeconds * 1000,
    untilBonus: bonusGap(),
    freeze: 0,
    double: 0,
    frenzy: 0,
  };
  for (const display of run.displays) display.pause.onclick = pause;
  if (group) group.setup(run);
  else $("answer").onclick = () => buzz();
  document
    .querySelectorAll(".pad button")
    .forEach((btn) => (btn.onclick = () => input(btn.textContent)));
  if (group) {
    // Set up the shared board without starting its clock or revealing a puzzle.
    const prepared = run;
    run.phase = "ready";
    group.ready(run, () => {
      if (run !== prepared || run.phase !== "ready" || !advance()) return;
      puzzle();
    });
    showClock(run.remaining);
    controls();
  } else puzzle();
  syncOrientation();
  advance();
}
function buzz(player) {
  if (run?.phase !== "count" || !advance() || run.phase !== "count") return;
  if (isBattle() && group.isFrozen(run, player)) return;
  promptAnswer(mode === 1 || run.speedLeft > 0, player);
}
function puzzle() {
  const r = run;
  r.phase = "count";
  if (group) r.active = null;
  if (group && !mode) r.observationMs = 0;
  r.snowballFlight = null;
  if (isBattle()) r.round++;
  const buzzWindow = observationWindow(
    isBattle() ? r.round - 1 : r.right + r.wrong,
    max,
    isBattle() ? "battle" : mode ? "unlimited" : "timed",
  );
  r.speedLeft = mode && !isBattle() ? 0 : buzzWindow;
  r.value = "";
  $("lives")?.querySelector(".restored")?.classList.remove("restored");
  if (--r.untilBonus === 0) {
    r.offer = choosePower();
    r.untilBonus = bonusGap();
  }
  showPowers();
  let n = 1 + pick(max);
  if (n === r.n) n = (n % max) + 1;
  r.n = n;
  const emoji = r.frenzy ? ["🐥", "🐸", "👻", "🧁"][pick(4)] : null;
  if (!mode) r.emoji = emoji;
  drawShapes(
    $("field"),
    createLayout(n, max, isBattle() ? r.round : r.right + r.wrong + 1),
    n,
    r.frenzy ? "emoji" : ["circle", "star", "heart"][pick(3)],
    "rainbow",
    emoji,
    ["#7849d5", "#ff595d", "#1685db", "#05ac87", "#ee911e"],
    Boolean(group),
  );
  controls();
  if (mode) {
    r.duration = isBattle() && !group.available(r).length ? 3000 : buzzWindow;
    r.remaining = r.duration;
  }
  r.last = performance.now();
  showClock(r.remaining);
}
function showClock(ms) {
  const progress = `scaleX(${isBattle() ? run.round / battleRounds : ms / run.duration})`;
  for (const {bar} of run.displays) bar.style.transform = progress;
  // Battle shows round progress only through the bar, leaving the HUD for player scores.
  if (mode) return;
  const left = Math.ceil(ms / 1000);
  const text = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0");
  for (const {clock} of run.displays) {
    if (clock.textContent !== text) clock.textContent = text;
    clock.classList.toggle("urgent", ms < 5000);
  }
}
function promptAnswer(buzzed, player) {
  if (group) {
    run.active = player;
  }
  // Only observation uses the clock. Input and feedback consume no time.

  run.phase = "input";
  run.buzzed = buzzed;
  if (group && !mode) {
    run.answerStarted = performance.now();
    const buzzWindow = observationWindow(run.right + run.wrong, max);
    run.quickBuzz = buzzed && buzzWindow - run.speedLeft <= 1000;
  }
  if (!buzzed) run.multiplier = 1;
  showClock(run.remaining);
  controls();
}
function nextMultiplier(player = run) {
  return Math.min(5, player.multiplier + 1);
}
function controls() {
  const entering = run.phase === "input";
  if (group) group.controls(run);
  else soloBuzzer(entering);
  if (!group || !mode) updateScore();
  document
    .querySelectorAll(".pad button")
    .forEach((btn) => (btn.disabled = !entering));
  $("submit").disabled = !entering || !run.value;
  if (entering) $("field").textContent = run.value || "How many?";
}
function buzzLabel(offer, compact = false) {
  const speed = run.speedLeft ? `<span class="speed">⚡${nextMultiplier()}×</span>` : "";
  return `${compact ? '<span class="wide-buzz-label">Buzz!</span>' : "Buzz! "}${speed}${offer ? banana(offer) : ""}`;
}
function soloBuzzer(entering) {
  const buzzer = $("answer");
  buzzer.dataset.phase = run.phase;
  buzzer.disabled = run.phase !== "count";
  if (run.phase === "count") {
    buzzer.innerHTML = buzzLabel(run.offer);
  } else {
    // Keep the same transition hint for every Solo feedback result.
    buzzer.textContent = entering ? "Take your time" : "Next up…";
  }
}
function updateScore() {
  for (const {score} of run.displays) {
    if (Number(score.textContent) === run.score) continue;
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
function missFeedback(count, penalty) {
  const suffix = penalty ? ` · <strong>${penalty}</strong>` : "";
  return `<div class="miss"><span aria-hidden="true">💣</span> <div>It was ${count}${suffix}</div></div>`;
}
function resolve() {
  const r = run;
  const player = r;
  let penalty = "";
  const doubled = r.double > 0;
  r.phase = "feedback";
  const correct = Number(r.value) === r.n;
  player.multiplier = correct && r.buzzed ? nextMultiplier(player) : 1;
  if (!mode) {
    // Count consecutive 5× answers before applying Double Score or Lucky Buzz.
    r.fiveStreak = player.multiplier === 5 ? r.fiveStreak + 1 : 0;
    r.bestFiveStreak = Math.max(r.bestFiveStreak, r.fiveStreak);
  }
  const lucky = (!mode || isBattle()) && correct && pick(100) < 10;
  const points = player.multiplier * (doubled ? 2 : 1);
  if (correct) {
    r.right++;
    (isBattle() ? r.active : player).score += points + (lucky ? 10 : 0);
    if (!mode) {
      if (!r.buzzed) r.slow++;
      recordCorrectAchievement(r, r);
      if (r.offer) {
        r.collected++;
        r.types.add(r.offer);
        r.bananas.push(r.offer);
      }
    }
  } else {
    r.wrong++;
    if (isBattle()) {
      r.active.frozenThrough = r.round + 2;
      penalty = "❄️ 2";
    } else if (mode) {
      player.lives--;
      if (doubled) {
        player.score = Math.max(0, player.score - 2);
        penalty = "−2";
      }
    } else {
      const secondsLost = doubled ? 6 : 3;
      r.remaining = Math.max(0, r.remaining - secondsLost * 1000);
      penalty = `−${secondsLost}s`;
      showClock(r.remaining);
    }
    // Apply the active Double Score penalty before clearing every ongoing effect.
    r.freeze = r.double = r.frenzy = 0;
  }
  if (group && !mode) group.recordContribution(r, correct, points, lucky);
  // Resolve this puzzle before awarding or refreshing the next puzzle's powers.
  if (r.frenzy) r.frenzy--;
  const won = correct && r.offer;
  let snowballTarget;
  if (won) {
    if (won === "snowball") snowballTarget = group.snowball(r);
    else if (won === "life") {
      player.lives = Math.min(3, player.lives + 1);
      $("lives")?.children[player.lives - 1].classList.add("restored");
    } else if (r.offer === "frenzy") r.frenzy = 3;
    else r[won] = won === "double" ? 8000 : 5000;
  }
  r.offer = null;
  showPowers();
  // Save at the final answer, but let normal feedback finish first.
  if (isBattle() ? r.round === battleRounds : mode ? !player.lives : !r.remaining) {
    r.result = recordResult(r);
    for (const {pause} of r.displays) pause.disabled = true;
  }
  let feedback;
  if (lucky) {
    // Show both rewards on the board so a banana never hides the lucky hit.
    feedback = `<div class="lucky">
      <div class="charms"><span aria-hidden="true">🍀</span>${won ? banana(won) : ""}</div>
      <div>Lucky Buzz! <strong>+10</strong></div></div>`;
  } else if (won) {
    feedback = `<div class="won ${won}">${banana(won)}<strong>+${points}</strong></div>`;
  } else if (points > 1 && correct) {
    feedback =
      `<div class="celebrate">⚡ ${streakNames[player.multiplier]} <strong>+${points}</strong></div>`;
  } else if (correct) feedback = "Correct! +1";
  else feedback = missFeedback(r.n, penalty);
  if (snowballTarget) feedback += `<span class="snowball-announcement">Player ${snowballTarget} frozen!</span>`;
  // Only Group needs an inner layer to face the answering player without moving the board.
  $("field").innerHTML = group ? `<div class="feedback-content">${feedback}</div>` : feedback;
  const extended = correct ? won || player.multiplier > 1 : !mode || doubled;
  const duration = lucky ? 1300 : extended ? 900 : correct ? 380 : 750;
  const now = performance.now();
  r.next = now + duration;
  if (snowballTarget) r.snowballFlight = { target: snowballTarget, duration };
  controls();
  if (r.snowballFlight) group.animateSnowball(r, now);
}
// Check deadlines on clicks too, so a late buzz cannot earn a bonus between frames.
function advance(now = performance.now()) {
  if (!run || run.paused != null || rotationPaused !== null) return false;
  if (run.phase === "feedback") {
    if (now >= run.next) {
      if (run.result) {
        finish();
        return false;
      }
      puzzle();
    } else if (run.snowballFlight) group.animateSnowball(run, now);
  } else if (run.phase === "count") {
    // Count only visible puzzle time, even if a frame crosses Freeze expiry.
    const elapsed = Math.min(now - run.last, run.remaining + run.freeze);
    run.last = now;
    // Include actual observation time (even during Freeze), not paused time.
    if (group && !mode) run.observationMs += elapsed;
    if (run.speedLeft) {
      run.speedLeft = Math.max(0, run.speedLeft - elapsed);
      if (!run.speedLeft) controls();
    }
    if (isBattle() && group.tickFreezes(run, elapsed)) controls();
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
      if (isBattle()) {
        const available = group.available(run);
        if (!available.length) {
          // Skipped puzzles count, and consume one Frenzy round, but award no points.
          run.offer = null;
          if (run.frenzy) run.frenzy--;
          if (run.round === battleRounds) { finish(); return false; }
          puzzle();
          return true;
        }
        promptAnswer(false, available[pick(available.length)]);
      } else promptAnswer(false);
    } else showClock(run.remaining);
  }
  return true;
}
const mathFacts = [
  ["🐙", "An octopus has 8 arms. That’s 4 pairs of mittens. Good luck getting them all on!"],
  ["🧦", "A spider needs 8 socks. If the dryer eats one, it has 7 warm feet and 1 chilly foot."],
  ["🐔", "3 chickens have 6 legs. That’s 6 tiny roller skates. Watch out for the eggs!"],
  ["🍕", "Cut a pizza in half, then cut each half in half. Now you have 4 slices and still just 1 pizza."],
  ["🦄", "A unicorn has 1 horn. Line up 10 unicorns and you get 10 horns. That’s a very pointy parade!"],
  ["🐶", "5 dogs have 20 paws. That’s 20 muddy paws to wash before they jump on the couch!"],
  ["🧀", "A square cracker has 4 corners. Nibble one corner off in a straight line and now it has 5!"],
  ["🍪", "Double 3 cookies and you get 6. Double 0 cookies and you still need a snack."],
  ["🐰", "4 rabbits have 8 ears. That’s a lot of ears for pretending they didn’t hear bedtime."],
  ["🦖", "A T. rex has 2 fingers on each hand. Its high five is really a high two!"],
  ["👽", "3 aliens with 3 eyes each have 9 eyes. Imagine playing hide-and-seek with them!"],
  ["🍌", "Share 7 bananas equally between 2 monkeys. Each gets 3 whole bananas. The last one is a banana split!"],
  ["🐷", "Count 5 toes on each foot. Wiggle both feet and you’re counting by fives. 5, 10!"],
  ["🦆", "6 ducks have 12 feet. If you see only 11 feet, who’s standing on one leg?"],
  ["🤖", "A robot that hiccups twice a minute makes 10 hiccups in 5 minutes. Hic, hic!"],
  ["🐛", "A caterpillar doubles its snack every day. 1 leaf, 2, 4, 8, 16… Hide the lettuce!"],
];
let lastFact;
// Both modes share the result card, including the rotating math fact.
function resultSummary({ score, newBest, winners, scores }) {
  let index = pick(mathFacts.length);
  if (index === lastFact) index = (index + 1) % mathFacts.length;
  lastFact = index;
  const [icon, fact] = mathFacts[index];
  return `<h2>${newBest ? "★ New best!" : "Well done!"}</h2>
    ${winners
      ? `<div class="final-score winner"><span>${winners.length === 1 ? "Winner" : "Tie"}</span><div class="winner-details">
          <div>🏆 ${group.winnerLabel(winners)}</div><div class="result-scores">${scores.join(" : ")}</div>
        </div></div>`
      : `<div class="final-score"><span>Score</span><output>${score}</output></div>`}
    <section class="math-fact"><span aria-hidden="true">${icon}</span>
      <div><h3>Fun math fact</h3><p>${fact}</p></div>
    </section>`;
}
function saveBest(score) {
  records[key()] = Math.max(best(), score);
  try {
    localStorage.setItem(key(), records[key()]);
    return true;
  } catch { return false; }
}
// Record only correctly answered puzzles; the final half-second is game-clock time.
function recordCorrectAchievement(a, r) {
  if (a.firstCorrect == null) a.firstCorrect = r.n;
  else a.lastCorrect = r.n;
  if (r.emoji) a.animals.push(r.emoji);
  if (r.remaining > 0 && r.remaining <= 500) a.lastSecond = true;
}

// Shared personal qualifications for Solo and Collaboration; animal awards are exclusive.
function animalReward(a, chickName, frogName) {
  const chicks = a.animals.filter(emoji => emoji === "🐥").length;
  const frogs = a.animals.filter(emoji => emoji === "🐸").length;
  if (chicks > frogs) return [chickName, 5];
  if (frogs > chicks) return [frogName, 5];
  if (chicks) return ["🐥🐸 Frenzy Friends", 15];
}

function numberRewards(a, score) {
  const awards = [];
  // Multiples use only the highest tier, and zero gameplay points cannot earn them.
  if (score > 0) {
    if (score % 100 === 0) awards.push(["💯 Right on a Hundred", 40]);
    else if (score % 10 === 0) awards.push(["🔟 Multiple of Ten", 20]);
    else if (score % 5 === 0) awards.push(["🖐️ Multiple of Five", 10]);
    const digits = String(score).split("");
    if (digits.some(d => digits.filter(other => other === d).length >= 3)) {
      awards.push(["🎰 Triple Digits", 50]);
    }
    if (digits.includes("7")) awards.push(["🦄 Lucky Seven", 7]);
  }
  if (a.firstCorrect != null && a.firstCorrect === a.lastCorrect) {
    awards.push(["🔁 First & Last Number", 25]);
  }
  return awards;
}

function tripleBananaRewards(bananas) {
  // Only collected bananas count: ordinary puzzles and uncollected offers do not break a run.
  return [
    ["freeze", "❄️ Triple Freeze"],
    ["frenzy", "🌈 Triple Frenzy"],
    ["double", "✨ Triple Double"],
  ].filter(([type]) => bananas.some((power, i) =>
    power === type && bananas[i + 1] === type && bananas[i + 2] === type
  )).map(([, name]) => [name, 30]);
}

function timedRewards(r, teamOnly = false) {
  const awards = [];
  function tier(value, levels) {
    const match = levels.find(([minimum]) => value >= minimum);
    if (match) awards.push(match.slice(1));
  }
  // Reward only the highest tier of consecutive 5× answers.
  tier(r.bestFiveStreak, [
    [30, "👑 Streak God", 50], [21, "🚀 Streak Master", 35],
    [13, "🥷 Streak Assassin", 25], [6, "🔥 Streak Apprentice", 15],
    [1, "⚡ Streak Rookie", 10],
  ]);
  if (r.right >= 5 && r.wrong <= 2) {
    awards.push([["🛡️ Got Them All", 40], ["🎯 All but One", 20], ["🏹 All but Two", 5]][r.wrong]);
  }
  if (!teamOnly) {
    const animal = animalReward(r, "🐥 Chick Finder", "🐸 Frog Finder");
    if (animal) awards.push(animal);
  }
  if (r.collected >= 8) awards.push(["😋 Delicious Banana", 20]);
  else if (r.types.size === 3) awards.push(["🌈 All Three Bananas", 15]);
  else if (r.collected >= 3) awards.push(["🍌 Tasty Banana", 10]);
  awards.push(...tripleBananaRewards(r.bananas));
  // Group recognises personal achievements separately; keep only two team awards.
  if (teamOnly) return awards.sort((a, b) => b[1] - a[1]).slice(0, 2);
  if (r.lastSecond) awards.push(["😮 Just in Time!", 10]);
  if (r.slow >= 5) awards.push(["🐢 Slow and Steady", 10]);
  // Every independent achievement competes for the same five slots.
  awards.push(...numberRewards(r, r.score));
  // Boom Boom is a consolation award for at least five mistakes.
  if (r.wrong >= 5) awards.push(["💣 Boom Boom!", 20]);
  return awards.sort((a, b) => b[1] - a[1]).slice(0, 5);
}

function showBonus(awards, done) {
  const total = awards.reduce((sum, [, points]) => sum + points, 0);
  const grouped = Boolean(group && total);
  // Give each reveal room to finish before the final count-up and action.
  const firstReveal = 300, revealStep = 400, awardDuration = 380;
  const rows = awards.map(([name, points, playerId], i) => {
    // The first individual group is Best Teammate; show the crown beside its name.
    const previousPlayer = awards[i - 1]?.[2];
    const heading = grouped && playerId && playerId !== previousPlayer
      ? `<h3 class="award-heading">Player ${playerId}${previousPlayer ? "" : " 👑"}</h3>` : "";
    return `${heading}<div class="award${playerId ? " player-award" : ""}" style="animation-delay:${firstReveal + i * revealStep}ms"><span>${name}</span><b>+${points}</b></div>`;
  }).join("");
  screenNode.innerHTML = `<article class="bonus${grouped ? " group-bonus" : ""}">
    ${total ? "<strong>Time’s up!</strong><h2>⭐ Bonus ⭐</h2>" : "<h2>Time’s up!</h2>"}
    ${rows}
    ${total ? `<p>Total bonus <b class="bonus-total">+${total}</b></p>` : ""}
    <button class="primary" id="continue">See Score</button></article>`;
  const button = $("continue");
  button.onclick = done;
  const totalDelay = firstReveal + (awards.length - 1) * revealStep + awardDuration + 400;
  if (animateNumber(screenNode.querySelector(".bonus-total"), 0, total, {
    delay: totalDelay, prefix: "+", hold: 300,
    onDone: () => {
      button.style.visibility = "";
      button.disabled = false;
    },
  })) {
    button.style.visibility = "hidden";
    button.disabled = true;
  }
}

// Both end cards count up over the same duration without altering recorded scores.
function animateNumber(output, base, score, { delay = 0, prefix = "", hold = 0, onDone } = {}) {
  if (!output || !(score > base) || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;
  const duration = 650;
  const render = value => { output.textContent = prefix + value; };
  if (delay) output.style.visibility = "hidden";
  else render(base);
  let start = performance.now() + delay;
  let waiting = delay > 0;
  function count(now) {
    if (!output.isConnected) return;
    if (now >= start) {
      // Start at +0 on the first visible frame, even if that frame arrived late.
      if (waiting) {
        start = now;
        waiting = false;
      }
      output.style.visibility = "";
      const progress = Math.min(1, (now - start) / duration);
      render(base + Math.floor((score - base) * progress));
    }
    if (now < start + duration + hold) requestAnimationFrame(count);
    else onDone?.();
  }
  requestAnimationFrame(count);
  return true;
}

function recordResult(r) {
  const awards = mode ? [] : timedRewards(r, Boolean(group));
  if (group && !mode) awards.push(...group.playerRewards(r.players));
  const score = awards.reduce((sum, [, points]) => sum + points, r.score);
  if (group) return group.record(r, score, awards);
  const newBest = score > best();
  const storageFailed = newBest && !saveBest(score);
  return { awards, score, newBest, storageFailed, submission: champions.submit(mode, max, score) };
}
function finish() {
  const r = run;
  run = null;
  const result = r.result || recordResult(r);
  if (!mode) showBonus(result.awards, () => showResult(result, r.score));
  else showResult(result);
}
function showResult(result, base = result.score) {
  // End cards use their own safe-area spacing instead of the menu header.
  $("menuHeader").hidden = true;
  const summary = resultSummary(result);
  // A device storage failure is actionable; cloud failures never pollute the score card.
  screenNode.innerHTML = `<article>${summary}
    ${result.storageFailed ? '<p role="status">This game could not be saved on this device.</p>' : ""}
    <button id="again" class="primary">Play Again</button><button id="back">Main Menu</button></article>`;
  animateNumber(screenNode.querySelector(".final-score output"), base, result.score);
  $("again").onclick = start;
  $("back").onclick = menu;
  if (group) group.recentGames(screenNode, mode);
  else champions.result(screenNode, mode, max, result.submission);
  window.scrollTo(0, 0);
}
function pause() {
  if (!advance() || run.result) return;
  run.paused = performance.now();
  modal.showModal();
}
modal.oncancel = (e) => e.preventDefault();
$("resume").onclick = () => {
  const delta = performance.now() - run.paused;
  if (run.phase === "count") run.last = performance.now();
  if (run.phase === "feedback") run.next += delta;
  if (group && !mode && run.phase === "input") run.answerStarted += delta;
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
