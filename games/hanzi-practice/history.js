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

  function show(mode) {
    if (activeMode !== mode) panel.open = false;
    activeMode = mode;
    const lists = listsFor(mode);
    empty.hidden = lists.length > 0;
    list.replaceChildren(...lists.map(({ words, order, missed, wrong: savedCount }) => {
      const item = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.lang = 'zh-CN';
      button.textContent = words;
      const completed = mode === 'dictation' && Array.isArray(order) && order.length && order.every(word => typeof word === 'string');
      const wrong = completed && Array.isArray(missed) ? order.filter(word => missed.includes(word)) : undefined;
      const wrongCount = wrong?.length ?? (Number.isInteger(savedCount) && savedCount >= 0 && savedCount <= order?.length ? savedCount : undefined);
      if (completed) {
        const badge = document.createElement('span');
        badge.className = 'dictation-result';
        badge.dataset.result = wrongCount === undefined ? 'pending' : wrongCount ? 'missed' : 'correct';
        badge.textContent = wrongCount ? String(wrongCount) : '✓';
        badge.lang = 'en';
        badge.setAttribute('role', 'img');
        const status = wrongCount === undefined ? 'Finished, awaiting results' : wrongCount ? `${wrongCount} wrong` : 'All correct';
        badge.setAttribute('aria-label', status);
        badge.title = status;
        button.prepend(badge, ' ');
      }
      button.addEventListener('click', () => {
        panel.open = false;
        if (completed) onReview(words, order, wrong, wrongCount);
        else onResume(words);
      });
      item.append(button);
      return item;
    }));
  }

  function save(mode, words, order, missed) {
    if (!words.length) return;
    const text = words.join(' ');
    const previous = listsFor(mode);
    if (previous[0]?.words === text && !order) return;
    const entry = { ...previous.find(list => list.words === text), words: text };
    if (order) {
      entry.order = [...order];
      entry.missed = missed;
      delete entry.wrong;
    }
    saved = { ...saved, [mode]: [entry, ...previous.filter(list => list.words !== text)].slice(0, limit) };
    try {
      localStorage.setItem(key, JSON.stringify(saved));
    } catch {
      // Keep the in-memory list for this visit.
    }
    if (mode === activeMode) show(mode);
  }

  return { show, save };
}
