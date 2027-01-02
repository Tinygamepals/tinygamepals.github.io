// Group uses the same puzzle clock, keypad and reward engine as solo.
window.GroupBattle = (() => {
  let count = 2, readyEvents;
  const memory = [];

  function settings() {
    return `Players<div id="count"><div class="range" role="group" aria-label="Players">
      ${[2, 3, 4].map((n) => `<button value="${n}">${n}</button>`).join("")}
    </div></div>`;
  }

  function menu(build) {
    readyEvents?.abort();
    if (build) $("allGames").search = "?build=" + encodeURIComponent(build);
    const options = $("count").querySelectorAll("button");
    function select(n) {
      count = n;
      options.forEach((btn) => btn.setAttribute("aria-pressed", Number(btn.value) === count));
    }
    options.forEach((btn) => (btn.onclick = () => select(Number(btn.value))));
    select(count);
  }

  // Both mirrored HUDs show the same scores in stable player-number order.
  function scoreboard() {
    return `<div class="battle-scores" role="group" aria-label="Player scores">
      ${Array.from({ length: count }, (_, i) => `<div class="battle-score" data-score-player="${i + 1}">
        <span>P${i + 1}</span><strong>0</strong>
      </div>`).join("")}
    </div>`;
  }

  function table() {
    return `<section id="table" data-count="${count}">
      ${Array.from({ length: count }, (_, i) => `
        <div class="seat" id="seat${i + 1}">
          <div class="station">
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
    r.players = Array.from({ length: count }, (_, i) => {
      const p = { id: i + 1, score: 0 };
      if (mode) Object.assign(p, { frozenThrough: 0, snowballMs: 0 });
      else p.achievements = { answered: 0, wrong: 0, answerMs: 0, lightning: 0, collected: 0, animals: new Set() };
      const button = $("p" + p.id);
      button.onpointerdown = (e) => {
        if (e.button === 0) buzz(p);
      };
      button.onclick = (e) => {
        if (!e.detail) buzz(p); // Keyboard and assistive activation
      };
      return p;
    });
  }

  // The entire ready screen starts on click, after pointerdown has finished.
  // The first tap must never become a buzz, and Pause remains independent.
  function ready(r, begin) {
    readyEvents?.abort();
    readyEvents = new AbortController();
    $("field").innerHTML = `<button type="button" class="ready-panel">
      <span class="ready-title">Get Ready!</span>
      <span class="ready-copy">Find your spot and tap anywhere to start!</span>
    </button>`;
    document.addEventListener("click", event => {
      if (r.phase !== "ready" || r.paused != null ||
          event.target.closest?.("dialog, #pause, #pauseOpposite")) return;
      event.preventDefault();
      event.stopPropagation();
      begin();
      if (r.phase !== "ready") readyEvents.abort();
    }, { capture: true, signal: readyEvents.signal });
  }

  // Credit only the player who actually answers; Timed gameplay still uses the shared score.
  function recordContribution(r, correct, points, lucky) {
    const p = r.active, a = p.achievements;
    // Measure the full active puzzle-to-submit time, not just a quick buzz.
    const typingMs = performance.now() - r.answerStarted;
    const answerMs = r.observationMs + typingMs;
    a.answered++;
    a.answerMs += answerMs;
    if (correct) {
      if (answerMs < 1000) a.lightning++;
      p.score += points + (lucky ? 10 : 0);
      if (r.offer) a.collected++;
      if (r.emoji) a.animals.add(r.emoji);
      if (lucky) a.lucky = true;
      if (r.remaining < 1000) a.lastSecond = true;
      if (typingMs >= 10000) a.speedySnail = true;
      if (r.quickBuzz) a.buzzNinja = true;
      if (a.previousCorrect === false) a.comeback = true;
    } else a.wrong++;
    a.previousCorrect = correct;
  }

  function playerCandidates(p, players) {
    const a = p.achievements, animals = a.animals;
    const awards = [];
    const add = (eligible, name, points) => { if (eligible) awards.push([name, points, p.id]); };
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
    add(a.lightning >= 3, "⚡ Lightning Legend", 15);
    add(a.speedySnail, "🐌 Speedy Snail", 10);
    add(a.comeback, "🦸 Comeback Hero", 5);
    add(a.buzzNinja, "🥷 Buzz Ninja", 5);
    add(a.answered >= 5, "🐝 Busy Bee", 5);
    return awards;
  }

  function playerRewards(players) {
    const average = p => p.achievements.answered
      ? p.achievements.answerMs / p.achievements.answered : Infinity;
    const compare = (a, b) => b.score - a.score ||
      a.achievements.wrong - b.achievements.wrong ||
      b.achievements.answered - a.achievements.answered ||
      (average(a) - average(b) || 0);
    // Every game has exactly one Best Teammate, including a fully tied game.
    const ranked = [...players].sort(compare);
    const leaders = ranked.filter(p => compare(p, ranked[0]) === 0);
    const winner = leaders.length === 1 ? leaders[0] : leaders[pick(leaders.length)];
    const awards = [["🏆 Best Teammate", 15, winner.id]];
    const order = [...players];
    for (let i = order.length - 1; i > 0; i--) {
      const j = pick(i + 1);
      [order[i], order[j]] = [order[j], order[i]];
    }
    const candidates = new Map(players.map(p => [p.id, playerCandidates(p, players)]));
    const used = new Set();
    function pass(first) {
      for (const p of order) {
        if (awards.length === 4) break;
        // The guaranteed award already counts as the winner's first turn.
        if (first && p === winner) continue;
        const available = candidates.get(p.id).filter(([name]) => !used.has(name));
        if (!available.length) continue;
        const top = Math.max(...available.map(([, points]) => points));
        const tied = available.filter(([, points]) => points === top);
        const award = tied[pick(tied.length)];
        awards.push(award);
        used.add(award[0]);
      }
    }
    pass(true);
    while (awards.length < 4) {
      const before = awards.length;
      pass(false);
      if (awards.length === before) break;
    }
    // Sort for display after allocation: winner first, then player numbers.
    return awards.sort((a, b) =>
      (a[2] === winner.id ? 0 : a[2]) - (b[2] === winner.id ? 0 : b[2]));
  }

  // Wrong-answer and Snowball freezes run independently: neither may cancel the other.
  const isFrozen = (r, p) => r.round <= p.frozenThrough || p.snowballMs > 0;
  const available = r => r.players.filter(p => !isFrozen(r, p));
  function snowball(r) {
    const opponents = r.players.filter(p => p !== r.active);
    const target = opponents[pick(opponents.length)];
    target.snowballMs = 5000;
    return target.id;
  }
  // Follow the feedback clock (including pauses) and measure the actual seat geometry.
  // The effect is cosmetic: snowball() has already applied the full freeze.
  function animateSnowball(r, now) {
    const { target, duration } = r.snowballFlight;
    const table = $("table"), button = $("p" + target);
    const player = r.players.find(p => p.id === target);
    let ball = table.querySelector(".snowball-flight");
    if (!ball) {
      ball = document.createElement("div");
      ball.className = "snowball-flight";
      ball.setAttribute("aria-hidden", "true");
      table.append(ball);
      button.classList.add("snowball-flight-target");
      button.textContent = "";
      button.setAttribute("aria-label", `Player ${target}, Snowball target`);
    }
    const elapsed = duration - (r.next - now);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const impact = reduced || elapsed >= 520;
    if (impact && !button.classList.contains("frozen-buzzer")) {
      button.classList.remove("snowball-flight-target");
      button.classList.add("frozen-buzzer");
      button.textContent = `❄️ ${freezeLabel(r, player)}`;
      button.setAttribute("aria-label", `Player ${target} frozen: ${freezeLabel(r, player, true)}`);
    }
    ball.hidden = reduced || elapsed < 120 || elapsed >= 790;
    if (ball.hidden) return;
    const progress = Math.min(1, Math.max(0, (elapsed - 120) / 400));
    const bounds = table.getBoundingClientRect();
    const source = $("field").getBoundingClientRect(), destination = button.getBoundingClientRect();
    const x = source.left + source.width / 2, y = source.top + source.height / 2;
    ball.style.left = `${x + (destination.left + destination.width / 2 - x) * progress - bounds.left}px`;
    ball.style.top = `${y + (destination.top + destination.height / 2 - y) * progress - bounds.top}px`;
    if (impact) {
      const burst = (elapsed - 520) / 270;
      ball.classList.add("snowball-impact");
      ball.textContent = "❄️";
      ball.style.scale = String(1 + burst * 0.6);
      ball.style.opacity = String(1 - burst);
    } else ball.style.scale = String(0.7 + progress * 0.3);
  }
  function tickFreezes(r, elapsed) {
    let changed = false;
    for (const p of r.players) {
      const before = seconds(p.snowballMs);
      p.snowballMs = Math.max(0, p.snowballMs - elapsed);
      if (seconds(p.snowballMs) !== before) changed = true;
    }
    return changed;
  }
  // Keep frozen buzzers compact, but retain explicit units for screen readers.
  function freezeLabel(r, p, spoken = false) {
    const rounds = Math.max(0, p.frozenThrough - r.round + 1);
    const roundLabel = spoken ? `${rounds} ${rounds === 1 ? "round" : "rounds"}` : String(rounds);
    return [rounds ? roundLabel : "",
      p.snowballMs ? seconds(p.snowballMs) + "s" : ""].filter(Boolean).join(" · ");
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

    // In the stacked layout, share the buzzer's outer inset with the keypad for every seat.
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
    if (mode) {
      const highest = Math.max(...r.players.map(p => p.score));
      for (const cell of document.querySelectorAll(".battle-score")) {
        const p = r.players[Number(cell.dataset.scorePlayer) - 1];
        const score = cell.querySelector("strong");
        if (Number(score.textContent) !== p.score) score.textContent = p.score;
        cell.classList.toggle("leader", highest > 0 && p.score === highest);
      }
    }
    document.querySelector(".pad").hidden = !entering;
    // Feedback returns to the shared puzzle position; its content still faces the active seat.
    if (!entering) {
      $("table").classList.remove("responding");
      $("middle").style.translate = "";
      $("middle").style.height = "";
    }
    $("middle").classList.toggle("feedback", r.phase === "feedback");
    if (r.phase !== "feedback") $("table").querySelector(".snowball-flight")?.remove();
    $("turn").textContent = entering ? `Player ${r.active.id} • Your turn` : "";
    for (const p of r.players) {
      const button = $("p" + p.id);
      const seat = $("seat" + p.id);
      seat.classList.toggle("active", p === r.active);
      const frozen = mode && isFrozen(r, p);
      const showFreeze = frozen && r.phase === "count";
      button.disabled = frozen || r.phase !== "count";
      button.classList.toggle("ready-buzzer", r.phase === "ready");
      button.classList.remove("snowball-flight-target");
      button.classList.toggle("frozen-buzzer", Boolean(showFreeze));
      button.setAttribute("aria-label", `Player ${p.id} ${showFreeze ? "frozen: " + freezeLabel(r, p, true) : "buzz"}`);
      button.innerHTML = showFreeze ? `❄️ ${freezeLabel(r, p)}` : buzzLabel(r.offer, count !== 2);
    }
    if (entering && !$("table").classList.contains("responding")) alignAnswer();
  }

  // The old Unlimited scores use different rules; leave them intact and keep Battle records separate.
  const historyKey = i => "dot-battle:group:" + (i ? "battle" : 0);
  const winnerLabel = winners => winners.length === 1 ? "Player " + winners[0] : "Players " + winners.join(" & ");

  function history(i) {
    if (memory[i]) return memory[i];
    try {
      const rows = JSON.parse(localStorage.getItem(historyKey(i)));
      if (Array.isArray(rows)) return rows;
    } catch {}
    return [];
  }

  function record(r, score, awards) {
    const result = { count, max, timestamp: Date.now() };
    if (mode) {
      result.scores = r.players.map(p => p.score);
      const highest = Math.max(...result.scores);
      result.winners = r.players.filter(p => p.score === highest).map(p => p.id);
    } else result.score = score;
    memory[mode] = [result, ...history(mode)].slice(0, 5);
    try {
      localStorage.setItem(historyKey(mode), JSON.stringify(memory[mode]));
    } catch { return { ...result, awards, storageFailed: true }; }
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
      // Historical games retain their original count range.
      details.textContent = game.count + " players · Up to " + game.max;
      row.append(details);
      const value = document.createElement("span");
      value.textContent = i ? "🏆 " + winnerLabel(game.winners) : game.score;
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
  return { settings, menu, scoreboard, table, setup, ready, controls, isFrozen, available, snowball, animateSnowball, tickFreezes, winnerLabel, recordContribution, playerRewards, record, recentGames };
})();
