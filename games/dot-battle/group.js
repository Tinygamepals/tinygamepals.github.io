// Group uses the same puzzle clock, keypad and reward engine as solo.
window.GroupBattle = (() => {
  let count = 4;
  const memory = [];

  function settings() {
    return `Players<div id="count"><div class="range" role="group" aria-label="Players">
      ${[2, 3, 4].map((n) => `<button value="${n}">${n}</button>`).join("")}
    </div></div>`;
  }

  function menu(build) {
    if (build) $("allGames").search = "?build=" + encodeURIComponent(build);
    $("history").onclick = () => {
      historyTab(mode ?? 0);
      $("recent").showModal();
    };
    const options = $("count").querySelectorAll("button");
    function select(n) {
      count = n;
      options.forEach((btn) => btn.setAttribute("aria-pressed", Number(btn.value) === count));
    }
    options.forEach((btn) => (btn.onclick = () => select(Number(btn.value))));
    select(count);
  }

  function table() {
    return `<section id="table">
      ${Array.from({ length: count }, (_, i) => `<button class="seat" id="p${i + 1}"></button>`).join("")}
      <div id="middle"><div id="turn" role="status"></div></div>
    </section>`;
  }

  function setup(r) {
    $("middle").append(document.querySelector(".arena"), document.querySelector(".pad"));
    r.players = Array.from({ length: count }, (_, i) => {
      const p = { id: i + 1, lives: 3, score: 0, multiplier: 1 };
      const button = $("p" + p.id);
      button.onpointerdown = (e) => {
        if (e.button === 0 && p.lives) buzz(p);
      };
      button.onclick = (e) => {
        if (!e.detail && p.lives) buzz(p); // Keyboard and assistive activation
      };
      return p;
    });
  }

  const survivors = (r) => r.players.filter((p) => p.lives);
  function randomSurvivor(r) {
    const alive = survivors(r);
    return alive[pick(alive.length)];
  }

  function controls(r) {
    const entering = r.phase === "input";
    document.querySelector(".pad").hidden = !entering;
    $("turn").textContent = entering
      ? `Player ${r.active.id} · Your turn!`
      : r.active
        ? `Player ${r.active.id} ${r.reward}`
        : "First to buzz answers!";
    for (const p of r.players) {
      const button = $("p" + p.id);
      button.disabled = !p.lives || r.phase !== "count";
      button.classList.toggle("active", p === r.active);
      const stats = mode ? ` · ★ ${p.score} · ${p.multiplier}×` : "";
      const hearts = mode
        ? `<span class="hearts">${"♥".repeat(p.lives)}${"♡".repeat(3 - p.lives)}</span>`
        : "";
      const offer = r.offer && (r.offer !== "life" || p.lives < 3) ? banana(r.offer) : "";
      const action = !p.lives
        ? "Out"
        : button.disabled
          ? p === r.active
            ? "★"
            : "…"
          : `Buzz! ${r.speedLeft ? "⚡" + nextMultiplier() + "×" : ""}${offer}`;
      button.innerHTML = `<span>P${p.id}${stats}</span>${hearts}<strong>${action}</strong>`;
    }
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

  function summary(result) {
    return (
      `<h2>🏆 Player ${result.winner} wins!</h2>` +
      result.scores.map((score, i) => `<p>Player ${i + 1} · ★ ${score}</p>`).join("")
    );
  }

  function historyTab(i) {
    const dialog = $("recent");
    dialog.innerHTML = `<h2>Recent games</h2><div class="range">
      ${modes
        .slice(0, 2)
        .map((name, j) => `<button aria-pressed="${i === j}">${name}</button>`)
        .join("")}
      </div><div id="games"></div><button id="close">Close</button>`;
    dialog.querySelectorAll(".range button").forEach((btn, j) => (btn.onclick = () => historyTab(j)));
    $("close").onclick = () => dialog.close();
    for (const game of history(i)) {
      const row = document.createElement("p");
      const result = i
        ? `🏆 P${game.winner} · ` + game.scores.map((n, j) => `P${j + 1} ${n}`).join(" · ")
        : "Team ★ " + game.score;
      row.textContent =
        result +
        "\n" +
        game.count +
        " players · " +
        (game.max === 99 ? "<100" : "Up to " + game.max) +
        " · " +
        new Date(game.timestamp).toLocaleString([], { dateStyle: "short", timeStyle: "short" });
      $("games").append(row);
    }
    if (!$("games").children.length) $("games").textContent = "No games yet";
  }
  return { settings, menu, table, setup, controls, survivors, randomSurvivor, record, summary };
})();
