const champions = (() => {
  // Published scores store indexes, so keep these lists in order.
  const first = "Wobbly Dancing Sneaky Fluffy Sleepy Giggly Bouncy Jolly Dizzy Zippy Cheeky Captain Professor Tiny Mighty Squeaky Wiggle Sticky Fuzzy Silly Speedy Squishy Cosmic Disco".split(" ");
  const last = "Waffles Dumpling Pickle Pancake Noodles Potato Biscuit Taco Muffin McWiggle Pudding Jellybean Sprinkles Flippers Peanut Tater Totter Bubbles Socks Nugget Nibbles Giggles Paws Pants".split(" ");
  const icons = Array.from("🐸🐼🐵🦊🐥🐙🍉🍌🍓🥝🍍🍎");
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
      button.textContent = icon;
      button.onclick = () => { draft.icon = i; paint(); };
      dialog.querySelector(".avatars").append(button);
      return button;
    });
    selects.forEach((select, i) => {
      for (const word of [first, last][i]) select.add(new Option(word));
      select.onchange = () => { draft[i ? "last" : "first"] = select.selectedIndex; paint(); };
    });
    function paint() {
      dialog.querySelector(".portrait").textContent = icons[draft.icon] + " " + name(draft);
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
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
    if (local && new URLSearchParams(location.search).get("firebaseProfiles") !== "1")
      throw new Error("Local leaderboard requires emulators");
    const [app, auth, f] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js"),
      import("https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js"),
    ]);
    const instance = app.initializeApp({
      projectId: local ? "demo-weekly" : "tiny-game-pals",
      apiKey: "AIzaSyAB5S2yd9TpSvMfRgu6TmhoKwCcfuoMjzM",
      appId: "1:816164035449:web:e0ee479bc23e25afd06da8",
    }, "dot-battle");
    const client = auth.getAuth(instance);
    const db = f.getFirestore(instance);
    if (local) {
      auth.connectAuthEmulator(client, "http://127.0.0.1:9099", { disableWarnings: true });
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
  async function submit(mode, max, score) {
    const { start } = week();
    const profile = player;
    if (!score) return true;
    try {
      const { db, f, mine } = await scores(start, mode, max);
      await f.runTransaction(db, async tx => {
        const previous = await tx.get(mine);
        if (!previous.exists() || score > previous.data().score)
          tx.set(mine, { score, ...profile });
      });
      return true;
    } catch { return false; }
  }

  async function rankings(start, mode, max, limit) {
    const { f, ref, mine } = await scores(start, mode, max);
    const [top, own] = await Promise.all([
      f.getDocsFromServer(f.query(ref, f.orderBy("score", "desc"), f.limit(limit))),
      f.getDocFromServer(mine),
    ]);
    const rows = [];
    for (const doc of top.docs) {
      const data = doc.data();
      const lastRow = rows.at(-1);
      const rank = lastRow?.score === data.score ? lastRow.rank : rows.length + 1;
      rows.push({ ...data, rank, you: doc.id === mine.id });
    }
    if (own.exists() && !rows.some(row => row.you)) {
      const higher = f.query(ref, f.where("score", ">", own.data().score));
      const count = await f.getCountFromServer(higher);
      rows.push({ ...own.data(), rank: count.data().count + 1, you: true, outside: true });
    }
    return rows;
  }

  function rowView(row) {
    const item = document.createElement("li");
    if (row.you) item.className = "you";
    if (row.outside) item.classList.add("outside");
    const place = ["", "🥇", "🥈", "🥉"][row.rank] || "#" + row.rank;
    for (const text of [place, icons[row.icon], name(row) + (row.you ? " · You" : ""), row.score]) {
      const span = document.createElement("span");
      span.textContent = text;
      item.append(span);
    }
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
      host.innerHTML = `<div class="rankings" aria-live="polite">Loading scores…</div>
        <small>Resets Monday · Pacific time · ${remaining} left</small>`;
      const target = host.firstElementChild;
      async function display() {
        const posted = await submission;
        if (!target.isConnected) return;
        const rows = await rankings(start, mode, max, compact ? 5 : 10);
        if (!target.isConnected) return;
        const list = document.createElement("ol");
        list.append(...rows.map(rowView));
        target.replaceChildren(rows.length ? list : "No scores yet. Be the first!");
        if (posted === false) target.append(" Your score couldn’t be posted.");
      }
      const deadline = setTimeout(() => {
        if (target.isConnected) target.textContent = "Scores are taking a while…";
      }, 6000);
      display().catch(() => {
        target.textContent = "Weekly scores unavailable. ";
        const retry = document.createElement("button");
        retry.textContent = "Try again";
        retry.onclick = load;
        target.append(retry);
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
  }

  function menu(screen, selection) {
    const profile = document.createElement("button");
    profile.className = "player";
    const refresh = () => { profile.textContent = icons[player.icon] + " " + name(player) + " ✏️"; };
    profile.onclick = () => edit(refresh);
    refresh();
    screen.prepend(profile);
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
