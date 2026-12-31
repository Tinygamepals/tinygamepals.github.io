const champions = (() => {
  // Published scores store indexes, so keep these lists in order.
  const first = "Wobbly Dancing Sneaky Fluffy Sleepy Giggly Bouncy Jolly Dizzy Zippy Cheeky Captain Professor Tiny Mighty Squeaky Wiggle Sticky Fuzzy Silly Speedy Squishy Cosmic Disco".split(" ");
  const last = "Waffles Dumpling Pickle Pancake Noodles Potato Biscuit Taco Muffin McWiggle Pudding Jellybean Sprinkles Flippers Peanut Tater Totter Bubbles Socks Nugget Nibbles Giggles Paws Pants".split(" ");
  // Same order as the portraits.svg strip and the stored avatar indexes.
  const icons = [
    ["Frog", "#36bffc"], ["Panda", "#ffad32"], ["Monkey", "#4dded2"],
    ["Fox", "#97a5ff"], ["Chick", "#ff85b1"], ["Octopus", "#36c5f8"],
    ["Watermelon", "#ffbc45"], ["Banana", "#ae86ff"], ["Strawberry", "#66e2b4"],
    ["Kiwi", "#ff9571"], ["Pineapple", "#fb87d8"], ["Apple", "#5dd8ff"],
  ];
  function avatar(index) {
    const tile = document.createElement("span");
    const [label, color] = icons[index];
    tile.className = "avatar";
    tile.setAttribute("role", "img");
    tile.setAttribute("aria-label", label);
    tile.style.setProperty("--tile", color);
    tile.style.setProperty("--offset", (100 * index / (icons.length - 1)) + "%");
    return tile;
  }
  const modes = ["Timed", "Unlimited"];
  const ranges = [10, 20, 50, 99];
  const label = n => n === 99 ? "<100" : String(n);
  const storageKey = "dot-battle:player";
  const random = () => ({ first: pick(first.length), last: pick(last.length), icon: pick(icons.length) });
  const name = p => first[p.first] + " " + last[p.last];
  let player;
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && [saved.first, saved.last, saved.icon].every(Number.isInteger) &&
        first[saved.first] && last[saved.last] && icons[saved.icon]) {
      player = { first: saved.first, last: saved.last, icon: saved.icon };
    }
  } catch {}
  function save(profile) {
    player = profile;
    try { localStorage.setItem(storageKey, JSON.stringify(player)); } catch {}
  }
  if (!player) save(random());

  function popup(title) {
    const dialog = document.createElement("dialog");
    dialog.className = "weekly";
    dialog.setAttribute("aria-label", title);
    dialog.innerHTML = `<button class="close" aria-label="Close">×</button><h2>${title}</h2>`;
    dialog.querySelector("button").onclick = () => dialog.close();
    document.body.append(dialog);
    dialog.onclose = () => dialog.remove();
    return dialog;
  }
  function edit(refresh) {
    const dialog = popup("My Profile");
    let draft = { ...player };
    dialog.insertAdjacentHTML("beforeend", `
      <div class="portrait"></div><div class="avatars"></div>
      <div class="words"><select aria-label="First word"></select>
      <select aria-label="Second word"></select></div>
      <button class="shuffle">🎲 Surprise Me!</button>
      <p>Your next weekly best will show this name and icon.</p>
      <button class="primary">Save</button>`);
    const selects = dialog.querySelectorAll("select");
    const buttons = icons.map((icon, i) => {
      const button = document.createElement("button");
      button.setAttribute("aria-label", icon[0]);
      button.append(avatar(i));
      button.onclick = () => { draft.icon = i; paint(); };
      dialog.querySelector(".avatars").append(button);
      return button;
    });
    selects.forEach((select, i) => {
      for (const word of [first, last][i]) select.add(new Option(word));
      select.onchange = () => { draft[i ? "last" : "first"] = select.selectedIndex; paint(); };
    });
    function paint() {
      dialog.querySelector(".portrait").replaceChildren(avatar(draft.icon), name(draft));
      buttons.forEach((b, i) => b.setAttribute("aria-pressed", i === draft.icon));
      selects[0].selectedIndex = draft.first;
      selects[1].selectedIndex = draft.last;
    }
    dialog.querySelector(".shuffle").onclick = () => { draft = random(); paint(); };
    dialog.querySelector(".primary").onclick = () => { save(draft); refresh(); dialog.close(); };
    paint();
    dialog.showModal();
  }

  // Same Monday date key as pacificWeek() in Firestore rules, including DST.
  const pacific = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles", year: "numeric", month: "numeric", day: "numeric",
    hour: "numeric", hourCycle: "h23",
  });
  function parts(date) {
    return Object.fromEntries(pacific.formatToParts(date).map(p => [p.type, Number(p.value)]));
  }
  function week(now = Date.now()) {
    const { year, month, day } = parts(now);
    const today = Date.UTC(year, month - 1, day);
    const start = today - ((new Date(today).getUTCDay() + 6) % 7) * 86400000;
    const monday = start + 7 * 86400000;
    const noonUTC = monday + 12 * 3600000;
    return { start, reset: noonUTC - parts(noonUTC).hour * 3600000 };
  }

  async function connect() {
    const { config, loadAuth, loadStore } = window.GameFirebase;
    if (!config.enabled) throw new Error("Local leaderboard requires emulators");
    const [[app, auth], f] = await Promise.all([loadAuth(), loadStore()]);
    const options = config.emulator ? { ...config.firebase, projectId: "demo-weekly" } : config.firebase;
    const instance = app.initializeApp(options, "dot-battle");
    const client = auth.getAuth(instance);
    const db = f.getFirestore(instance);
    if (config.emulator) {
      auth.connectAuthEmulator(client, config.emulator, { disableWarnings: true });
      f.connectFirestoreEmulator(db, "127.0.0.1", 8080);
    }
    await client.authStateReady();
    return { client, auth, db, f };
  }
  let connection, signingIn;
  async function scores(start, mode, max) {
    const { client, auth, db, f } = await (connection ||= connect().catch(error => {
      connection = null;
      throw error;
    }));
    if (!client.currentUser) {
      await (signingIn ||= auth.signInAnonymously(client).finally(() => { signingIn = null; }));
    }
    const uid = client.currentUser.uid;
    const ref = f.collection(db, "dotWeeks", String(start), "boards",
      modes[mode].toLowerCase() + "-" + max, "scores");
    return { db, f, ref, mine: f.doc(ref, uid) };
  }
  // Share one top-ten request between the full board and the results preview.
  const boards = new Map();
  function cachedBoard(start, mode, max) {
    const key = [start, mode, max].join(":");
    if (!boards.has(key)) boards.set(key, { best: 0 });
    return boards.get(key);
  }
  async function submit(mode, max, score) {
    const { start } = week();
    const profile = player;
    const cache = cachedBoard(start, mode, max);
    if (score <= cache.best) return true;
    try {
      const { db, f, mine } = await scores(start, mode, max);
      const best = await f.runTransaction(db, async tx => {
        const previous = await tx.get(mine);
        if (previous.exists() && score <= previous.data().score) return previous.data().score;
        tx.set(mine, { score, ...profile });
        return score;
      });
      if (best > cache.best) {
        cache.best = best;
        cache.rows = cache.pending = null;
      }
      return true;
    } catch { return false; }
  }

  async function rankings(start, mode, max) {
    const { f, ref, mine } = await scores(start, mode, max);
    const top = await f.getDocsFromServer(f.query(ref, f.orderBy("score", "desc"), f.limit(10)));
    const rows = [];
    for (const doc of top.docs) {
      const data = doc.data();
      const lastRow = rows.at(-1);
      const rank = lastRow?.score === data.score ? lastRow.rank : rows.length + 1;
      rows.push({ ...data, rank, you: doc.id === mine.id });
    }
    // Only a full top ten can leave a player's score outside the list.
    if (rows.length === 10 && !rows.some(row => row.you)) {
      const own = await f.getDocFromServer(mine);
      if (!own.exists()) return rows;
      const higher = f.query(ref, f.where("score", ">", own.data().score));
      const count = await f.getCountFromServer(higher);
      rows.push({ ...own.data(), rank: count.data().count + 1, you: true, outside: true });
    }
    return rows;
  }

  async function loadRows(cache, start, mode, max) {
    if (cache.rows) return cache.rows;
    if (!cache.pending) {
      const request = rankings(start, mode, max).then(rows => {
        // A better score may have invalidated this read while it was in flight.
        if (cache.pending !== request) return loadRows(cache, start, mode, max);
        cache.best = rows.find(row => row.you)?.score ?? 0;
        cache.rows = rows;
        return rows;
      }).finally(() => {
        if (cache.pending === request) cache.pending = null;
      });
      cache.pending = request;
    }
    return cache.pending;
  }

  function rowView(row) {
    const item = document.createElement("li");
    if (row.you) item.className = "you";
    if (row.outside) item.classList.add("outside");
    const place = ["", "🥇", "🥈", "🥉"][row.rank] || "#" + row.rank;
    function cell(text) {
      const span = document.createElement("span");
      span.textContent = text;
      return span;
    }
    item.append(cell(place), avatar(row.icon), cell(name(row) + (row.you ? " · You" : "")), cell(row.score));
    return item;
  }

  function board(host, mode, max, submission, compact = false) {
    let timer;
    function load() {
      clearTimeout(timer);
      const { start, reset } = week();
      const hours = Math.ceil((reset - Date.now()) / 3600000);
      const remaining = hours > 48 ? Math.ceil(hours / 24) + " days" :
        hours > 1 ? hours + " hours" : "under an hour";
      const cache = cachedBoard(start, mode, max);
      host.innerHTML = `<div class="rankings" aria-live="polite"></div>
        <small>🕒 Resets in ${remaining}</small>`;
      const target = host.firstElementChild;
      const slots = compact ? 5 : 10;
      target.style.setProperty("--slots", slots);
      function render(rows) {
        const visible = compact ? rows.slice(0, 5) : rows;
        if (compact) {
          const mine = rows.slice(5).find(row => row.you);
          if (mine) visible.push({ ...mine, outside: true });
        }
        const list = document.createElement("ol");
        list.append(...visible.map(rowView));
        for (let i = visible.length; i < slots; i++) {
          const blank = document.createElement("li");
          blank.setAttribute("aria-hidden", "true");
          list.append(blank);
        }
        target.replaceChildren(list);
      }
      const initial = cache.rows;
      render(initial ?? []);
      const status = document.createElement("div");
      status.className = "ranking-status";
      if (!initial) {
        status.textContent = "Loading scores…";
        target.append(status);
      }
      async function display() {
        const posted = submission ? await submission : undefined;
        if (!target.isConnected) return;
        const rows = await loadRows(cache, start, mode, max);
        if (!target.isConnected) return;
        if (rows !== initial) render(rows);
        if (posted === false) target.append(" Your score couldn’t be posted.");
      }
      const deadline = setTimeout(() => {
        if (status.isConnected) status.textContent = "Scores are taking a while…";
      }, 6000);
      display().catch(() => {
        status.textContent = "Weekly scores unavailable. ";
        const retry = document.createElement("button");
        retry.textContent = "Try again";
        retry.onclick = load;
        status.append(retry);
        target.append(status);
      }).finally(() => clearTimeout(deadline));
      timer = setTimeout(() => {
        if (host.isConnected) load();
      }, reset - Date.now() + 100);
    }
    load();
    return () => clearTimeout(timer);
  }

  function open(mode, max, pending) {
    const originalMode = mode, originalMax = max;
    const dialog = popup("🏆 Weekly Champions");
    dialog.insertAdjacentHTML("beforeend", `
      <div class="range" aria-label="Mode" role="group"></div>
      <div class="range" aria-label="Count up to" role="group"></div>
      <section></section>`);
    const [tabs, limits] = dialog.querySelectorAll(".range");
    let stop;
    function refresh() {
      stop?.();
      [...tabs.children].forEach((b, i) => b.setAttribute("aria-pressed", mode === i));
      [...limits.children].forEach((b, i) => b.setAttribute("aria-pressed", max === ranges[i]));
      stop = board(dialog.querySelector("section"), mode, max,
        mode === originalMode && max === originalMax ? pending : undefined);
    }
    function add(group, text, select) {
      const button = document.createElement("button");
      button.textContent = text;
      button.onclick = () => { select(); refresh(); };
      group.append(button);
    }
    modes.forEach((m, i) => add(tabs, m, () => { mode = i; }));
    ranges.forEach(n => add(limits, label(n), () => { max = n; }));
    dialog.addEventListener("close", () => stop?.());
    dialog.showModal();
    refresh();
    // Start the selected board first. Other tabs share these requests and retry on demand.
    const { start } = week();
    modes.forEach((_, i) => {
      for (const n of ranges) {
        if (i === mode && n === max) continue;
        const cache = cachedBoard(start, i, n);
        if (!cache.rows && !cache.pending) loadRows(cache, start, i, n).catch(() => {});
      }
    });
  }

  function menu(screen, selection) {
    const profile = document.getElementById("profile");
    const refresh = () => {
      const box = document.createElement("span");
      box.className = "player-name";
      box.textContent = name(player);
      profile.replaceChildren("Me:", avatar(player.icon), box, "✏️");
      profile.setAttribute("aria-label", "Edit profile for " + name(player));
    };
    profile.onclick = () => edit(refresh);
    refresh();
    const button = document.createElement("button");
    button.className = "champions";
    button.textContent = "🏆 Weekly Champions ›";
    button.onclick = () => open(...selection());
    screen.append(button);
  }
  function result(screen, mode, max, submission) {
    const card = document.createElement("article");
    card.className = "weekly";
    card.innerHTML = `<h2>🏆 Weekly Champions</h2>
      <p>${modes[mode]} · Up to ${max}</p>
      <section></section><button>View all rankings ›</button>`;
    card.querySelector("button").onclick = () => open(mode, max, submission);
    screen.append(card);
    const stop = board(card.querySelector("section"), mode, max, submission, true);
    screen.querySelectorAll("#again, #back").forEach(b => b.addEventListener("click", stop));
  }
  return { menu, result, submit };
})();
