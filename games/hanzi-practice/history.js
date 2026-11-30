function createPracticeHistory(onResume) {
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
    return Array.isArray(lists) ? lists.filter(entry => typeof entry === 'string').slice(0, limit) : [];
  }

  function show(mode) {
    if (activeMode !== mode) panel.open = false;
    activeMode = mode;
    const lists = listsFor(mode);
    empty.hidden = lists.length > 0;
    list.replaceChildren(...lists.map(words => {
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
      return item;
    }));
  }

  function save(mode, words) {
    if (!words.length) return;
    const entry = words.join(' ');
    const previous = listsFor(mode);
    if (previous[0] === entry) return;
    saved = { ...saved, [mode]: [entry, ...previous.filter(list => list !== entry)].slice(0, limit) };
    try {
      localStorage.setItem(key, JSON.stringify(saved));
    } catch {
      // Keep the in-memory list for this visit.
    }
    if (mode === activeMode) show(mode);
  }

  return { show, save };
}
