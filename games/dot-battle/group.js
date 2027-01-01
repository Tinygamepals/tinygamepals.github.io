// Group uses the same puzzle clock, keypad and reward engine as solo.
window.GroupBattle = (() => {
  let count = 2;
  const memory = [];

  function settings() {
    return `Players<div id="count"><div class="range" role="group" aria-label="Players">
      ${[2, 3, 4].map((n) => `<button value="${n}">${n}</button>`).join("")}
    </div></div>`;
  }

  function menu(build) {
    if (build) $("allGames").search = "?build=" + encodeURIComponent(build);
    const options = $("count").querySelectorAll("button");
    function select(n) {
      count = n;
      options.forEach((btn) => btn.setAttribute("aria-pressed", Number(btn.value) === count));
    }
    options.forEach((btn) => (btn.onclick = () => select(Number(btn.value))));
    select(count);
  }

  function table() {
    return `<section id="table" data-count="${count}">
      ${Array.from({ length: count }, (_, i) => `
        <div class="seat" id="seat${i + 1}">
          <div class="station">
            ${mode ? '<div class="readout"><span class="tally points"></span><span class="timer"></span></div>' : ""}
            <button class="primary buzzer" id="p${i + 1}" data-player="${i + 1}" aria-label="Player ${i + 1} buzz"></button>
          </div>
        </div>`).join("")}
      <div id="middle"></div>
    </section>`;
  }

  function setup(r) {
    const arena = document.querySelector(".arena");
    $("middle").append(arena, document.querySelector(".pad"));
    arena.insertAdjacentHTML("afterbegin",
      '<div class="status"><span id="turn" role="status"></span></div>');
    // Unlimited keeps its mirrored puzzle indicators; Timed mirrors the HUD bars.
    if (mode) {
      arena.firstElementChild.append($("powers"));
      arena.insertAdjacentHTML("beforeend",
        '<div class="status opposite" aria-hidden="true"><div id="powersOpposite" hidden></div></div>');
    }
    r.players = Array.from({ length: count }, (_, i) => {
      const p = { id: i + 1, lives: 3, score: 0, multiplier: 1 };
      if (!mode) p.achievements = { answered: 0, collected: 0, animals: new Set() };
      const button = $("p" + p.id);
      p.timer = $("seat" + p.id).querySelector(".timer");
      button.onpointerdown = (e) => {
        if (e.button === 0 && p.lives) buzz(p);
      };
      button.onclick = (e) => {
        if (!e.detail && p.lives) buzz(p); // Keyboard and assistive activation
      };
      return p;
    });
  }

  // Credit only the player who actually answers; Timed gameplay still uses the shared score.
  function recordContribution(r, correct, points, lucky) {
    const p = r.active, a = p.achievements;
    a.answered++;
    if (correct) {
      p.score += points + (lucky ? 10 : 0);
      if (r.offer) a.collected++;
      if (r.emoji) a.animals.add(r.emoji);
      if (lucky) a.lucky = true;
      if (r.remaining < 1000) a.lastSecond = true;
      if (performance.now() - r.answerStarted >= 10000) a.speedySnail = true;
      if (r.quickBuzz) a.buzzNinja = true;
      if (a.previousCorrect === false) a.comeback = true;
      if (a.previousCorrect && a.previousAnswer === r.n) a.copycat = true;
      a.previousAnswer = r.n;
    }
    a.previousCorrect = correct;
  }

  function playerCandidates(p, highest, players) {
    const a = p.achievements, animals = a.animals;
    const awards = [];
    const add = (eligible, name, points) => { if (eligible) awards.push([name, points, p.id]); };
    add(p.score > 0 && p.score === highest, "🏆 Super Teammate", 15);
    add(animals.has("🐸"), "🐸 Frog Friend", 5);
    add(animals.has("🐥"), "🐥 Chick Champion", 5);
    add(animals.has("🐸") && animals.has("🐥"), "🐥🐸 Frenzy Friends", 10);
    add(a.lastSecond, "😮 Just in Time!", 10);
    add(String(p.score).includes("7"), "🦄 Lucky Seven", 7);
    // Banana Super Lover requires exclusive collection, not just the most bananas.
    add(a.collected >= 3 && players.every(other => other === p || other.achievements.collected === 0), "🍌 Banana Super Lover", 15);
    add(a.lucky, "🍀 Lucky Duck", 10);
    add(animals.has("🧁"), "🧁 Cupcake Monster", 5);
    add(animals.has("👻"), "👻 Ghostbuster", 5);
    add(a.copycat, "🦜 Copycat", 15);
    add(a.speedySnail, "🐌 Speedy Snail", 10);
    add(a.comeback, "🦸 Comeback Hero", 5);
    add(a.buzzNinja, "🥷 Buzz Ninja", 5);
    add(a.answered >= 5, "🐝 Busy Bee", 5);
    return awards;
  }

  function playerRewards(players) {
    const highest = Math.max(...players.map(p => p.score));
    const order = players.map(p => playerCandidates(p, highest, players));
    // Shuffle once, then visit each player once per pass. Never reserve an
    // award type or prefer a fixed award among equal-point candidates.
    for (let i = order.length - 1; i > 0; i--) {
      const j = pick(i + 1);
      [order[i], order[j]] = [order[j], order[i]];
    }
    const awards = [], used = new Set();
    while (awards.length < 3) {
      const before = awards.length;
      for (const candidates of order) {
        const available = candidates.filter(([name]) => !used.has(name));
        if (!available.length) continue;
        const top = Math.max(...available.map(([, points]) => points));
        const tied = available.filter(([, points]) => points === top);
        const award = tied[pick(tied.length)];
        awards.push(award);
        used.add(award[0]);
        if (awards.length === 3) break;
      }
      if (awards.length === before) break;
    }
    return awards;
  }

  const survivors = (r) => r.players.filter((p) => p.lives);
  function randomSurvivor(r) {
    const alive = survivors(r);
    return alive[pick(alive.length)];
  }

  function clock(text) {
    for (const {timer} of run.players) {
      if (timer.textContent !== text) timer.textContent = text;
    }
  }

  // Measure "top" along the answering player's viewing direction.
  function alignAnswer() {
    const table = $("table"), middle = $("middle"), field = $("field");
    const pad = middle.querySelector(".pad");
    table.classList.remove("responding");
    pad.hidden = true;
    middle.style.translate = "";
    middle.style.height = "";
    const puzzle = field.getBoundingClientRect();
    table.classList.add("responding");
    pad.hidden = false;

    const angle = parseFloat(getComputedStyle(middle).getPropertyValue("--angle")) * Math.PI / 180;
    if (!Number.isFinite(angle)) return;
    const x = -Math.sin(angle), y = Math.cos(angle);
    const depth = Math.abs(x) * puzzle.width + Math.abs(y) * puzzle.height;
    const puzzleTop = x * (puzzle.left + puzzle.width / 2) +
      y * (puzzle.top + puzzle.height / 2) - depth / 2;
    const bounds = table.getBoundingClientRect();
    const minPanelHeight = 270;

    // On two-player phones, share the buzzer's outer inset with the keypad.
    // The answer field absorbs the remaining space between the two anchors.
    const edgeGap = parseFloat(getComputedStyle(table).getPropertyValue("--buzz-edge-gap"));
    if (Number.isFinite(edgeGap) && Math.abs(y) > 0.99) {
      const keypadEnd = (y > 0 ? bounds.bottom : -bounds.top) - edgeGap;
      const promptHeight = middle.querySelector(".status").offsetHeight;
      const available = Math.max(0, bounds.height - edgeGap);
      // If the screen is unusually short, keep the keys usable before aligning the field.
      const height = Math.min(available, Math.max(minPanelHeight, keypadEnd - puzzleTop + promptHeight));
      middle.style.height = `${height}px`;
      const keypad = pad.getBoundingClientRect();
      const keypadBottom = y > 0 ? keypad.bottom : -keypad.top;
      middle.style.translate = `0px ${y * (keypadEnd - keypadBottom)}px`;
      return;
    }

    const requiredShift = () => {
      const answer = field.getBoundingClientRect();
      const height = parseFloat(getComputedStyle(field).height) || field.offsetHeight;
      return puzzleTop - (x * (answer.left + answer.width / 2) +
        y * (answer.top + answer.height / 2) - height / 2);
    };
    let panel = middle.getBoundingClientRect();
    let shift = requiredShift();

    // Shorten only the answer panel if aligning its top would clip the keypad.
    // Keep room for four 44px key rows, the turn prompt and the answer.
    const maxShift = x * (x >= 0 ? bounds.right - panel.right : bounds.left - panel.left) +
      y * (y >= 0 ? bounds.bottom - panel.bottom : bounds.top - panel.top);
    if (shift > maxShift) {
      const preferred = parseFloat(getComputedStyle(middle).height);
      const minimum = Math.min(preferred, minPanelHeight);
      const height = Math.max(minimum, preferred - (shift - maxShift));
      middle.style.height = `${height}px`;
      panel = middle.getBoundingClientRect();
      shift = requiredShift();
    }

    // A diagonal panel can reach the screen edge on a compact tablet.
    const clampX = value => Math.max(bounds.left - panel.left, Math.min(value, bounds.right - panel.right));
    const clampY = value => Math.max(bounds.top - panel.top, Math.min(value, bounds.bottom - panel.bottom));
    // For corners, slide along the border if one axis has less room.
    const top = clampY(y * shift);
    const left = clampX(Math.abs(x) > 0.5 ? (shift - y * top) / x : 0);
    const vertical = Math.abs(y) > 0.5 ? clampY((shift - x * left) / y) : 0;
    middle.style.translate = `${left}px ${vertical}px`;
  }

  window.addEventListener("resize", () => {
    if ($("table")?.classList.contains("responding")) alignAnswer();
  });

  function controls(r) {
    const entering = r.phase === "input";
    document.querySelector(".pad").hidden = !entering;
    // Feedback returns to the shared puzzle position; only answer entry rotates.
    if (!entering) {
      $("table").classList.remove("responding");
      $("middle").style.translate = "";
      $("middle").style.height = "";
    }
    $("middle").classList.toggle("feedback", r.phase === "feedback");
    $("turn").textContent = entering ? `Player ${r.active.id} • Your turn` : "";
    for (const p of r.players) {
      const button = $("p" + p.id);
      const seat = $("seat" + p.id);
      seat.classList.toggle("active", p === r.active);
      button.disabled = !p.lives || r.phase !== "count";
      if (mode) {
        const hearts = `<span class="hearts" role="img" aria-label="${p.lives} lives left">${heartIcons(p.lives)}</span>`;
        seat.querySelector(".tally").innerHTML = p.lives ? `<span class="coin" aria-hidden="true"></span>${p.score} · ${p.multiplier}× ${hearts}` : "Out";
      }
      const offer = r.offer === "life" && p.lives === 3 ? null : r.offer;
      button.innerHTML = count === 2 ? buzzLabel(offer) : offer ? banana(offer) : "";
    }
    if (entering && !$("table").classList.contains("responding")) alignAnswer();
  }

  function history(i) {
    if (memory[i]) return memory[i];
    try {
      const rows = JSON.parse(localStorage.getItem("dot-battle:group:" + i));
      if (Array.isArray(rows)) return rows;
    } catch {}
    return [];
  }

  function record(r, score, awards) {
    const result = { count, max, timestamp: Date.now() };
    if (mode) {
      result.winner = survivors(r)[0].id;
      result.scores = r.players.map((p) => p.score);
    } else result.score = score;
    memory[mode] = [result, ...history(mode)].slice(0, 5);
    try {
      localStorage.setItem("dot-battle:group:" + mode, JSON.stringify(memory[mode]));
    } catch {}
    return { ...result, awards };
  }

  // Recent games use the Solo leaderboard's card and rows, but stay local and chronological.
  function recentGames(screen, i) {
    const card = document.createElement("article");
    card.className = "weekly recent-games";
    card.innerHTML = `<h2>Recent Games</h2><p>${modes[i]}</p>
      <section class="rankings"><ol aria-label="Recent games"></ol></section>`;
    const list = card.querySelector("ol");
    for (const game of history(i).slice(0, 5)) {
      const row = document.createElement("li");
      const details = document.createElement("span");
      details.textContent = game.count + " players · " +
        (game.max === 99 ? "<100" : "Up to " + game.max);
      row.append(details);
      const value = document.createElement("span");
      value.textContent = i ? "🏆 Player " + game.winner : game.score;
      row.append(value);
      if (i) {
        const scores = document.createElement("div");
        scores.className = "recent-scores";
        scores.textContent = game.scores.join(" : ");
        row.append(scores);
      }
      list.append(row);
    }
    screen.append(card);
  }
  return { settings, menu, table, setup, controls, clock, survivors, randomSurvivor, recordContribution, playerRewards, record, recentGames };
})();
