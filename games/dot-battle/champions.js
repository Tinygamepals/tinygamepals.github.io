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
  const ranges = [10, 20, 40, 81];
  // Renamed ranges retain their existing board IDs and cached rankings.
  const boardRange = max => ({ 40: 50, 81: 99 }[max] ?? max);
  const storageKey = "dot-battle:player";
  const random = () => ({ first: pick(first.length), last: pick(last.length), icon: pick(icons.length) });
  const name = p => first[p.first] + " " + last[p.last];
  const identity = ({ first, last, icon }) => ({ first, last, icon });
  const sameIdentity = (a, b) => a.first === b.first && a.last === b.last && a.icon === b.icon;
  const editsLeft = (profile, start) => 3 - (profile?.week === start ? profile.edits : 0);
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
  const unavailableMessage = "Weekly Champions is unavailable on your current connection.";
  const profileUnavailable = "Profile editing is unavailable on your current connection.";
  let blocked = false, generation = 0, retryTimer = null, retryCount = 0;
  const offline = () => window.navigator.onLine === false || !window.GameFirebase?.config.enabled;
  const unavailable = () => blocked || offline();
  const retryDelays = [5000, 15000, 60000];
  function cancelRetry() {
    if (retryTimer !== null) clearTimeout(retryTimer);
    retryTimer = null;
  }
  function restartConnection() {
    // Explicit leaderboard opens are a new opportunity, even without a browser online event.
    cancelRetry(); retryCount = 0; blocked = false; generation++;
  }
  function recovered() { blocked = false; generation++; }
  function scheduleRetry() {
    if (offline() || document.hidden || retryTimer !== null || retryCount >= retryDelays.length) return;
    retryTimer = setTimeout(() => {
      retryTimer = null;
      if (offline() || document.hidden) return;
      retryCount++; blocked = false; generation++;
      void flushPending();
    }, retryDelays[retryCount]);
  }
  // A blocked SDK or service must not keep the game or its optional dialogs waiting.
  function bounded(work) {
    if (unavailable()) return Promise.reject(Object.assign(Error("Unavailable"), { code: "unavailable" }));
    let timer;
    const attempt = generation;
    return Promise.race([Promise.resolve().then(work), new Promise((_, reject) => {
      timer = setTimeout(() => reject(Object.assign(Error("Request timed out"), { code: "deadline-exceeded" })), 12000);
    })]).catch(error => {
      const code = error?.code?.split("/").at(-1);
      // A deadline only means the request was slow. It is not evidence that
      // Firebase is unreachable, so keep the leaderboard and cached rows usable.
      if (attempt === generation && (!code || ["unavailable", "network-request-failed"].includes(code))) blocked = true;
      throw error;
    }).finally(() => clearTimeout(timer));
  }
  // Retry pending scores on reconnect/return, without polling during a prolonged outage.
  function resume() { restartConnection(); void flushPending(); }
  window.addEventListener("online", resume);
  window.addEventListener("offline", cancelRetry);
  window.addEventListener("pagehide", cancelRetry);
  document.addEventListener("visibilitychange", () => { if (document.hidden) cancelRetry(); else resume(); });
  function unavailableDialog(title, message) {
    const dialog = popup(title);
    const note = document.createElement("p");
    note.textContent = message;
    dialog.append(note);
    dialog.showModal();
  }
  function edit(refresh) {
    restartConnection();
    if (unavailable()) return unavailableDialog("My Profile", profileUnavailable);
    const dialog = popup("My Profile");
    let draft = { ...player }, remaining = 0, loading = true, saving = false, loaded = false;
    dialog.insertAdjacentHTML("beforeend", `
      <div class="portrait"></div><div class="avatars"></div>
      <div class="words"><select aria-label="First word"></select>
      <select aria-label="Second word"></select></div>
      <button class="shuffle">🎲 Surprise Me!</button>
      <p class="edit-status" aria-live="polite">Loading profile…</p>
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
    const shuffle = dialog.querySelector(".shuffle");
    const submit = dialog.querySelector(".primary");
    const status = dialog.querySelector(".edit-status");
    const quota = () => remaining ? `${remaining} of 3 profile edits remaining this week.` : "Weekly edit limit reached.";
    function controls() {
      const locked = loading || saving || !loaded || !remaining;
      [...selects, ...buttons, shuffle, submit].forEach(control => control.disabled = locked);
      dialog.querySelector(".close").disabled = saving;
    }
    shuffle.onclick = () => { draft = random(); paint(); };
    dialog.addEventListener("cancel", event => { if (saving) event.preventDefault(); });
    submit.onclick = async () => {
      if (loading || saving || !loaded || !remaining) return;
      if (sameIdentity(draft, player)) return dialog.close();
      saving = true;
      controls();
      try {
        const result = await bounded(() => editProfile(draft));
        recovered();
        save(identity(result.profile));
        refresh();
        remaining = editsLeft(result.profile, week().start);
        if (result.changed) renameCachedRows(result.profile, result.profile.week);
        if (result.limited) {
          draft = { ...player };
          paint();
          status.textContent = quota();
        } else dialog.close();
      } catch {
        status.textContent = unavailable() ? profileUnavailable : "Could not save profile. Try again.";
      } finally {
        saving = false;
        controls();
      }
    };
    paint();
    controls();
    dialog.showModal();
    // Fetch the owner's quota rather than trusting local storage or a stale tab.
    bounded(readProfile).then(profile => {
      recovered();
      if (!dialog.open) return;
      if (profile) {
        save(identity(profile));
        refresh();
      }
      draft = { ...player };
      remaining = editsLeft(profile, week().start);
      loaded = true;
      paint();
      status.textContent = quota();
    }).catch(() => {
      status.textContent = unavailable() ? profileUnavailable : "Could not load profile. Try again.";
    }).finally(() => { loading = false; controls(); });
  }

  // Same Sunday date key as pacificWeek() in Firestore rules, including DST.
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
    const start = today - new Date(today).getUTCDay() * 86400000;
    // At 00:00 UTC it is still Saturday in California, before any Sunday DST change.
    const sunday = start + 7 * 86400000;
    return { start, reset: sunday + (24 - parts(sunday).hour) * 3600000 };
  }

  async function connect() {
    const { config, loadAuth, loadStore } = window.GameFirebase;
    if (!config.enabled) throw new Error("Local leaderboard requires emulators");
    const [[app, auth], f] = await Promise.all([loadAuth(), loadStore()]);
    const options = config.emulator ? { ...config.firebase, projectId: "demo-weekly" } : config.firebase;
    const instance = app.getApps?.().find(a => a.name === "dot-battle") || app.initializeApp(options, "dot-battle");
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
  function ready() {
    return connection ||= bounded(connect).catch(error => {
      connection = null;
      throw error;
    });
  }
  async function signedIn() {
    const { client, auth, db, f } = await ready();
    if (unavailable()) throw Object.assign(Error("Unavailable"), { code: "unavailable" });
    if (!client.currentUser) {
      await (signingIn ||= auth.signInAnonymously(client).finally(() => { signingIn = null; }));
    }
    if (unavailable()) throw Object.assign(Error("Unavailable"), { code: "unavailable" });
    const uid = client.currentUser.uid;
    return { db, f, uid, profileRef: f.doc(db, "dotProfiles", uid) };
  }
  function scoreCollection({ db, f }, start, mode, max) {
    // The board ID is the Monday inside this Sunday–Saturday week.
    return f.collection(db, "dotWeeks", String(start + 86400000), "boards",
      modes[mode].toLowerCase() + "-" + boardRange(max), "scores");
  }
  async function scores(start, mode, max) {
    const session = await signedIn();
    const ref = scoreCollection(session, start, mode, max);
    return { ...session, ref, mine: session.f.doc(ref, session.uid) };
  }
  async function readProfile() {
    const { f, profileRef } = await signedIn();
    const doc = await f.getDocFromServer(profileRef);
    return doc.exists() ? doc.data() : null;
  }
  // One transaction consumes a Sunday-week edit and rewrites every existing
  // current-week record, without changing any score or another player's identity.
  async function editProfile(draft) {
    const session = await signedIn();
    const { db, f, uid, profileRef } = session;
    const { start } = week();
    const refs = modes.flatMap((_, mode) => ranges.map(max =>
      f.doc(scoreCollection(session, start, mode, max), uid)));
    return f.runTransaction(db, async tx => {
      const saved = await tx.get(profileRef);
      const previous = saved.exists() ? saved.data() : null;
      if (previous && sameIdentity(previous, draft)) return { profile: previous };
      const left = editsLeft(previous, start);
      if (!left) return { profile: previous, limited: true };
      const records = await Promise.all(refs.map(ref => tx.get(ref)));
      const profile = { ...identity(draft), week: start, edits: 4 - left };
      tx.set(profileRef, profile);
      records.forEach((record, i) => {
        if (record.exists() && !sameIdentity(record.data(), profile)) {
          tx.set(refs[i], { ...record.data(), ...identity(profile) });
        }
      });
      return { profile, changed: true };
    });
  }
  // Share one top-ten request between the full board and the results preview.
  const boards = new Map();
  let currentWeek;
  function cachedBoard(start, mode, max) {
    if (currentWeek !== start) {
      boards.clear();
      currentWeek = start;
    }
    const key = `dot-battle:weekly:${mode}:${boardRange(max)}`;
    if (!boards.has(key)) {
      // Saved rows are for display only. Only the server can establish a weekly best.
      const cache = { key, start, mode, max, best: 0, views: new Set() };
      try {
        const saved = JSON.parse(localStorage.getItem(key));
        if (saved?.start === start && Array.isArray(saved.rows) &&
            saved.rows.every(row => icons[row?.icon] && first[row.first] && last[row.last])) {
          cache.rows = saved.rows;
        } else if (saved) localStorage.removeItem(key);
      } catch {}
      boards.set(key, cache);
    }
    return boards.get(key);
  }

  function publish(cache, rows, checkingRank) {
    cache.best = Math.max(cache.best, rows.find(row => row.you)?.score ?? 0);
    // Keep the saved personal rank visible while the new one is being counted.
    const previous = checkingRank && cache.rows?.find(row => row.outside);
    if (previous) rows = [...rows, previous];
    storeRows(cache, rows);
  }

  function storeRows(cache, rows) {
    if (JSON.stringify(cache.rows) === JSON.stringify(rows)) return;
    cache.rows = rows;
    try {
      localStorage.setItem(cache.key, JSON.stringify({ start: cache.start, rows }));
    } catch {}
    cache.views.forEach(render => render(rows));
  }

  function renameCachedRows(profile, start) {
    for (let mode = 0; mode < modes.length; mode++) {
      for (const max of ranges) {
        const cache = cachedBoard(start, mode, max);
        cache.pending = null;
        cache.fresh = false;
        if (cache.rows) storeRows(cache, cache.rows.map(row =>
          row.you ? { ...row, ...identity(profile) } : row));
        if (cache.views.size) loadRows(cache).catch(() => {});
      }
    }
  }

  // Keep only the highest unsent result per week and board. Never publish an
  // all-time best or an expired pending score into a new weekly competition.
  const unsaved = new Map();
  const pendingKey = cache => "dot-battle:pending:" + cache.mode + ":" + boardRange(cache.max);
  function pendingScore(cache) {
    if (cache.start !== week().start) return 0;
    const key = pendingKey(cache), fallback = unsaved.get(key);
    let score = fallback?.start === cache.start ? fallback.score : 0;
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (saved?.start === cache.start && Number.isInteger(saved.score) && saved.score > 0 && saved.score <= 1000000)
        score = Math.max(score, saved.score);
      else if (saved && saved.start < cache.start) localStorage.removeItem(key);
    } catch {}
    return score;
  }
  function remember(cache, score) {
    const key = pendingKey(cache), entry = { start: cache.start, score: Math.max(score, pendingScore(cache)) };
    try { localStorage.setItem(key, JSON.stringify(entry)); unsaved.delete(key); }
    catch { unsaved.set(key, entry); }
  }
  function acknowledge(cache) {
    const key = pendingKey(cache), fallback = unsaved.get(key);
    if (fallback?.start === cache.start && fallback.score <= cache.best) unsaved.delete(key);
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (saved?.start === cache.start && saved.score <= cache.best) localStorage.removeItem(key);
    } catch {}
  }
  function flushBoard(cache) {
    if (cache.sending) return cache.sending;
    if (!pendingScore(cache)) return Promise.resolve(true);
    if (unavailable()) { scheduleRetry(); return Promise.resolve(false); }
    cache.sending = (async () => {
      while (cache.start === week().start && pendingScore(cache) > cache.best) {
        if (unavailable() || !await post(cache, pendingScore(cache))) return false;
      }
      acknowledge(cache);
      return true;
    })().finally(() => {
      cache.sending = null;
      if (pendingScore(cache) > cache.best) scheduleRetry();
    });
    return cache.sending;
  }
  async function flushPending() {
    if (offline()) return;
    const { start } = week();
    for (let mode = 0; mode < modes.length; mode++) for (const max of ranges) {
      if (unavailable()) return;
      const cache = cachedBoard(start, mode, max);
      if (pendingScore(cache)) await flushBoard(cache);
    }
  }
  function submit(mode, max, score) {
    const cache = cachedBoard(week().start, mode, max);
    if (score > cache.best && Number.isInteger(score) && score <= 1000000) remember(cache, score);
    return flushBoard(cache);
  }
  async function post(cache, score) {
    const { start, mode, max } = cache, profile = player;
    if (start !== week().start || unavailable()) return false;
    let phase = "connect";
    try {
      const best = await bounded(async () => {
        const { db, f, mine, profileRef } = await scores(start, mode, max);
        if (start !== week().start) throw Error("Week changed");
        return f.runTransaction(db, async tx => {
          phase = "read";
          const [previous, saved] = await Promise.all([tx.get(mine), tx.get(profileRef)]);
          phase = "commit";
          if (previous.exists() && score <= previous.data().score) return previous.data().score;
          // New records always use the server profile, not a possibly stale local name.
          const current = saved.exists() ? saved.data() : { ...profile, week: start, edits: 0 };
          if (!saved.exists()) tx.set(profileRef, current);
          tx.set(mine, { score, ...identity(current) });
          return score;
        });
      });
      recovered(); retryCount = 0;
      if (best > cache.best) {
        cache.best = best;
        // Ignore any read started before the transaction completed.
        cache.pending = null;
        cache.fresh = false;
        if (cache.views.size && !cache.waitingForWrite && pendingScore(cache) <= cache.best) loadRows(cache).catch(() => {});
      }
      return true;
    } catch (error) {
      // Keep the child-facing message simple, but retain actionable Firebase diagnostics.
      // Do not log player identifiers, profile details, scores or raw error payloads.
      console.warn("Dot Battle score submission failed:", phase, error?.code || error?.name || "unknown");
      return false;
    }
  }

  async function rankings({ start, mode, max }, show) {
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
      show(rows, true);
      const own = await f.getDocFromServer(mine);
      if (!own.exists()) return show(rows);
      const higher = f.query(ref, f.where("score", ">", own.data().score));
      const count = await f.getCountFromServer(higher);
      return show([...rows, { ...own.data(), rank: count.data().count + 1, you: true, outside: true }]);
    }
    show(rows);
  }

  function loadRows(cache, refresh = false) {
    if (unavailable()) return Promise.reject(Object.assign(Error("Unavailable"), { code: "unavailable" }));
    if (cache.pending) return cache.pending;
    if (cache.fresh && !refresh) return Promise.resolve();
    const request = bounded(() => rankings(cache, (rows, checkingRank) => {
      if (cache.pending !== request || cache.start !== week().start) return;
      recovered();
      publish(cache, rows, checkingRank);
      acknowledge(cache);
      cache.fresh = true;
    })).finally(() => {
      if (cache.pending === request) cache.pending = null;
      else return cache.pending; // Follow the replacement read after a new best.
    });
    cache.pending = request;
    return request;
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

  function refreshBoard(cache, refresh) {
    return pendingScore(cache)
      ? flushBoard(cache).then(posted => {
          if (!posted && unavailable()) throw Error("Score pending");
          return loadRows(cache, refresh);
        })
      : loadRows(cache, refresh);
  }
  function board(host, mode, max, submission, compact = false, refresh = true) {
    let stop, request;
    function load() {
      stop?.();
      const { start, reset } = week();
      const hours = Math.ceil((reset - Date.now()) / 3600000);
      const remaining = hours > 48 ? Math.min(7, Math.ceil(hours / 24)) + " days" :
        hours > 1 ? hours + " hours" : "under an hour";
      const cache = cachedBoard(start, mode, max);
      host.innerHTML = `<div class="rankings" aria-live="polite"></div>
        <small>🕒 Resets in ${remaining}</small>`;
      const target = host.firstElementChild;
      const slots = compact ? 5 : 10;
      target.classList.toggle("compact", compact);
      target.style.setProperty("--slots", slots);
      let note;
      function setNote(message) {
        note?.remove();
        note = document.createElement("small");
        note.setAttribute("role", "status");
        note.textContent = message;
        host.append(note);
      }
      function render(rows) {
        note?.remove();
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
        const scroll = target.firstElementChild?.scrollTop ?? 0;
        target.replaceChildren(list);
        list.scrollTop = scroll;
      }
      const initial = cache.rows;
      render(initial ?? []);
      const status = document.createElement("div");
      status.className = "ranking-status";
      if (!initial) {
        status.textContent = "Loading scores…";
        target.append(status);
      }
      cache.views.add(render);
      function showUnavailable() {
        if (!target.isConnected) return;
        if (compact) { host.closest(".weekly")?.remove(); stop?.(); return; }
        stop?.();
        const note = document.createElement("p");
        note.textContent = unavailableMessage;
        host.replaceChildren(note);
      }
      function showLoadError() {
        if (!target.isConnected) return;
        if (cache.rows) {
          status.remove();
          setNote("Couldn’t refresh scores. Try again later.");
        } else {
          status.textContent = "Couldn’t load scores. Try again later.";
          target.append(status);
        }
        if (pendingScore(cache) > cache.best) setNote((cache.rows ? "Couldn’t refresh scores. " : "") + "Your score is saved. It will post when connected.");
      }
      // Keep saved rows visible, but wait for the score write before fetching
      // the result preview so it cannot initially publish pre-submission ranks.
      const waitsForWrite = Boolean(compact && submission || pendingScore(cache));
      if (waitsForWrite) cache.waitingForWrite = (cache.waitingForWrite || 0) + 1;
      request = compact && submission
        ? submission.then(posted => {
            if (!posted && unavailable()) { showUnavailable(); return; }
            return target.isConnected ? loadRows(cache, refresh) : undefined;
          })
        : refreshBoard(cache, refresh);
      request.then(() => {
        if (target.isConnected && pendingScore(cache) > cache.best) setNote("Your score is saved. It will post when connected.");
      }, () => { if (unavailable()) showUnavailable(); else showLoadError(); }).finally(() => {
        if (waitsForWrite) cache.waitingForWrite--;
      });
      const timer = setTimeout(() => {
        if (host.isConnected) load();
      }, reset - Date.now() + 100);
      stop = () => {
        cache.views.delete(render);
        clearTimeout(timer);
      };
    }
    load();
    return { stop: () => stop(), request: () => request };
  }

  function open(mode, max, pending) {
    restartConnection();
    if (unavailable()) return unavailableDialog("🏆 Weekly Champions", unavailableMessage);
    const originalMode = mode;
    // Always open the first tab, independent of the gameplay mode.
    mode = 0;
    const dialog = popup("🏆 Weekly Champions");
    dialog.insertAdjacentHTML("beforeend", `
      <div class="range" aria-label="Mode" role="group"></div>
      <small>Up to ${max}</small>
      <section></section>`);
    const tabs = dialog.querySelector(".range");
    let view;
    function refresh(opening = false) {
      view?.stop();
      [...tabs.children].forEach((b, i) => b.setAttribute("aria-pressed", mode === i));
      view = board(dialog.querySelector("section"), mode, max,
        mode === originalMode ? pending : undefined, false, opening);
    }
    modes.forEach((text, i) => {
      const button = document.createElement("button");
      button.textContent = text;
      button.onclick = () => { mode = i; refresh(); };
      tabs.append(button);
    });
    dialog.addEventListener("close", () => view?.stop());
    dialog.showModal();
    refresh(true);
    // Give the visible board first priority, then warm the remaining tabs.
    const { start } = week();
    refreshBoard(cachedBoard(start, 1 - mode, max), true).catch(() => {});
    function preload() {
      if (unavailable() || week().start !== start) return;
      modes.forEach((_, i) => {
        for (const n of ranges) {
          if (n !== max) refreshBoard(cachedBoard(start, i, n)).catch(() => {});
        }
      });
    }
    view.request()?.then(preload, () => {});
    void flushPending();
  }

  function menu(screen, selection) {
    if (window.GameFirebase?.config.enabled && !unavailable()) {
      ready().catch(() => {});
      void flushPending();
    }
    const profile = document.getElementById("profile");
    const refresh = () => {
      const box = document.createElement("span");
      box.className = "player-name";
      box.textContent = name(player);
      profile.replaceChildren(avatar(player.icon), box);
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
    if (unavailable()) return;
    const card = document.createElement("article");
    card.className = "weekly";
    card.innerHTML = `<h2>🏆 Weekly Champions</h2>
      <p>${modes[mode]} · Up to ${max}</p>
      <section></section><button>View all rankings ›</button>`;
    card.querySelector("button").onclick = () => open(mode, max, submission);
    screen.append(card);
    const { stop } = board(card.querySelector("section"), mode, max, submission, true);
    screen.querySelectorAll("#again, #back").forEach(b => b.addEventListener("click", stop));
  }
  return { menu, result, submit };
})();
