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
    list.replaceChildren(...lists.map(({ words, order }) => {
      const item = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.lang = 'zh-CN';
      button.textContent = words;
      button.addEventListener('click', () => {
        panel.open = false;
        onResume(words);
      });
      item.append(button);
      if (mode === 'dictation' && Array.isArray(order) && order.length && order.every(word => typeof word === 'string')) {
        const review = document.createElement('button');
        review.type = 'button';
        review.textContent = 'Check answers';
        review.addEventListener('click', () => {
          panel.open = false;
          onReview(words, order);
        });
        item.append(' ', review);
      }
      return item;
    }));
  }

  function save(mode, words, order) {
    if (!words.length) return;
    const text = words.join(' ');
    const previous = listsFor(mode);
    if (previous[0]?.words === text && !order) return;
    const entry = { ...previous.find(list => list.words === text), words: text };
    if (order) entry.order = [...order];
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
