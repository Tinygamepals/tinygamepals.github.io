function createPracticeHistory(onResume, onReview) {
  const panel = document.querySelector('#practice-history');
  const list = document.querySelector('#history-lists');
  const empty = document.querySelector('#history-empty');
  const key = 'tiny-game-pals:hanzi-practice-history';
  const limit = 10;
  let saved = {};
  let activeMode;

  try {
    saved = JSON.parse(localStorage.getItem(key)) ?? {};
  } catch {
    // History still works for this visit when storage is unavailable.
  }

  function listsFor(mode) {
    const lists = saved[mode];
    if (!Array.isArray(lists)) return [];
    return lists.map(entry => typeof entry === 'string' ? { words: entry } : entry)
      .filter(entry => typeof entry?.words === 'string').slice(0, limit);
  }

  function createBadge(finished, wrong) {
    const badge = document.createElement('span');
    badge.className = 'dictation-badge';
    if (!finished) {
      badge.classList.add('dictation-badge--unfinished');
      badge.setAttribute('aria-label', 'Not finished');
      badge.title = 'Not finished';
      return badge;
    }
    if (typeof wrong === 'number' && Number.isInteger(wrong) && wrong >= 0) {
      if (wrong === 0) {
        badge.classList.add('dictation-badge--perfect');
        badge.textContent = '✓';
        badge.setAttribute('aria-label', 'Finished, all correct');
        badge.title = 'Finished: all correct';
      } else {
        badge.classList.add('dictation-badge--wrong');
        badge.textContent = String(wrong);
        badge.setAttribute('aria-label', `Finished, ${wrong} wrong`);
        badge.title = `Finished: ${wrong} wrong`;
      }
      return badge;
    }
    badge.classList.add('dictation-badge--finished');
    badge.textContent = '✓';
    badge.setAttribute('aria-label', 'Finished');
    badge.title = 'Finished';
    return badge;
  }

  function show(mode) {
    if (activeMode !== mode) panel.open = false;
    activeMode = mode;
    const lists = listsFor(mode);
    empty.hidden = lists.length > 0;
    list.replaceChildren(...lists.map(({ words, order, wrong }) => {
      const item = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      const finished = mode === 'dictation' && Array.isArray(order) && order.length > 0 && order.every(word => typeof word === 'string');
      if (mode === 'dictation') {
        button.className = 'history-dictation-entry';
        button.append(createBadge(finished, wrong));
      }
      const label = document.createElement('span');
      label.lang = 'zh-CN';
      label.textContent = words;
      button.append(label);
      button.addEventListener('click', () => {
        if (finished) {
          onReview(words, order, wrong);
          return;
        }
        onResume(words);
      });
      item.append(button);
      return item;
    }));
  }

  function save(mode, words, order) {
    const text =(Array.isArray(words) ? words.join(' ') : String( words || '')).trim().replace(/\s+/g, ' ');
    if (!text) return;
    const existing = listsFor(mode).find(entry => entry.words === text);
    const entry = { ...existing, words: text };
    if (order) {
      entry.order = [...order];
      delete entry.wrong;
    }
    saved = {
      ...saved,
      [mode]: [entry, ...listsFor(mode).filter(item => item.words !== text)].slice(0, limit)
    };
    try {
      localStorage.setItem(key, JSON.stringify(saved));
    } catch {
      // Keep recent lists in memory for this visit when storage is unavailable.
    }
    if (activeMode === mode) show(mode);
  }

  function saveResult(mode, words, wrong) {
    const text =(Array.isArray(words) ? words.join(' ') : String( words || '')).trim().replace(/\s+/g, ' ');
    if (!text) return;
    const lists = listsFor(mode);
    const index = lists.findIndex(item => item.words === text);
    if (index < 0) return;
    const updated = lists.map((item, i) => i === index ? { ...item, wrong } : item);
    saved = { ...saved, [mode]: updated };
    try {
      localStorage.setItem(key, JSON.stringify(saved));
    } catch {
      // Keep recent lists in memory for this visit when storage is unavailable.
    }
    if (activeMode === mode) show(mode);
  }

  return { show, save, saveResult };
}
