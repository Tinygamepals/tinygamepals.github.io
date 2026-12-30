const grid = document.querySelector('#game-grid');
const status = document.querySelector('#catalog-status');
const filters = document.querySelector('.filters');
const template = document.querySelector('#game-card');
const categoryLabels = new Map([['all', 'All'], ['social', 'Social games'], ['solo', 'Solo games'], ['learning', 'Learning']]);
const categoryIcons = {social: '👥', solo: '♙', learning: '📖'};
const featuredOrder = ['legendary-adventurers', 'doodle-chicken', 'number-detective', 'dot-battle', 'hanzi-practice', 'mafia'];
const gameTags = new Map();

function buildCard(game) {
  const card = template.content.firstElementChild.cloneNode(true);
  card.dataset.game = game.slug;
  const link = card.querySelector('a');
  const base = './games/' + game.slug + '/';
  // A changed game needs fresh entry HTML before its fingerprinted assets can load.
  link.href = base + (game.build ? '?build=' + encodeURIComponent(game.build) : '');
  const image = card.querySelector('img');
  const fallback = card.querySelector('.card-icon');
  fallback.textContent = game.emoji || '🎮';
  image.addEventListener('error', () => { image.hidden = true; fallback.hidden = false; });
  // The deployment artifact provides a content fingerprint for each cover.
  image.src = base + game.coverImage + (game.coverVersion ? '?v=' + encodeURIComponent(game.coverVersion) : '');
  const title = card.querySelector('.card-title');
  title.textContent = game.title;
  title.id = 'game-' + game.slug;
  link.setAttribute('aria-labelledby', title.id);
  const description = card.querySelector('.card-description');
  description.textContent = game.description;
  description.id = 'description-' + game.slug;
  const badge = card.querySelector('.beta-badge');
  badge.hidden = game.status !== 'beta';
  badge.id = 'beta-' + game.slug;
  link.setAttribute('aria-describedby', description.id + (badge.hidden ? '' : ' ' + badge.id));
  gameTags.set(game.slug, game.tags);
  return card;
}

// Filters are derived from metadata, never from a game-specific category table.
function buildFilters(games) {
  const tags = new Set(games.flatMap(game => game.tags));
  const ordered = [...categoryLabels.keys()].filter(tag => tag !== 'all' && tags.delete(tag));
  const categories = ['all', ...ordered, ...[...tags].sort()];
  filters.replaceChildren(...categories.map(category => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.category = category;
    button.setAttribute('aria-pressed', String(category === 'all'));
    const label = categoryLabels.get(category) || category.replaceAll('-', ' ').replace(/^./, c => c.toUpperCase());
    button.setAttribute('aria-label', label);
    if (categoryIcons[category]) {
      const icon = document.createElement('span');
      icon.setAttribute('aria-hidden', 'true');
      icon.className = 'filter-icon';
      icon.textContent = categoryIcons[category];
      button.append(icon);
    }
    const text = document.createElement('span');
    text.textContent = label;
    if (category === 'social' || category === 'solo') {
      text.className = 'long-filter-label';
      const short = document.createElement('span');
      short.className = 'short-filter-label';
      short.textContent = category === 'social' ? 'Social' : 'Solo';
      button.append(short);
    }
    button.append(text);
    return button;
  }));
}

function showStatus(message) {
  status.textContent = message;
  status.hidden = !message;
}

filters.addEventListener('click', event => {
  const button = event.target.closest('button[data-category]');
  if (!button) return;
  for (const option of filters.querySelectorAll('button')) option.setAttribute('aria-pressed', String(option === button));
  const category = button.dataset.category;
  for (const card of grid.children) card.hidden = category !== 'all' && !gameTags.get(card.dataset.game).includes(category);
});

// Keep one snapshot per tab. A persistent copy survives offline launches.
const catalogKey = 'tinygamepals.catalog.v1';
const viewKey = 'tinygamepals.shelfView';

function save(store, key, value) {
  try { window[store].setItem(key, JSON.stringify(value)); }
  catch { /* Browsing still works when storage is blocked or full. */ }
}

function read(store, key) {
  try { return JSON.parse(window[store].getItem(key)); }
  catch { return null; }
}

function catalog(data) {
  if (!Array.isArray(data)) return null;
  const games = data.filter(game => typeof game?.slug === 'string' &&
    /^[a-z0-9][a-z0-9-]*$/.test(game.slug) && typeof game.title === 'string' &&
    Array.isArray(game.tags) && game.tags.every(tag => typeof tag === 'string'));
  if (!games.length) return null;
  const rank = slug => featuredOrder.includes(slug) ? featuredOrder.indexOf(slug) : featuredOrder.length;
  return games.sort((a,b) => rank(a.slug) - rank(b.slug) || a.slug.localeCompare(b.slug));
}

function currentCategory() {
  return filters.querySelector('[aria-pressed="true"]')?.dataset.category;
}

window.addEventListener('pagehide', () => {
  if (!filters.hidden) save('sessionStorage', viewKey, {category: currentCategory(), y: window.scrollY});
});

function renderGames(games) {
  const view = read('sessionStorage', viewKey);
  const category = currentCategory() || view?.category;
  grid.replaceChildren(...games.map(buildCard));
  buildFilters(games);
  filters.hidden = false;
  showStatus('');
  if (category && category !== 'all') {
    [...filters.children].find(button => button.dataset.category === category)?.click();
  }
  if (view?.y > 0) window.scrollTo(0, view.y);
}

async function loadGames() {
  const session = catalog(read('sessionStorage', catalogKey));
  if (session) {
    renderGames(session);
    return;
  }

  const saved = catalog(read('localStorage', catalogKey));
  if (saved) {
    // Returning before the first check completes must not trigger another check.
    save('sessionStorage', catalogKey, saved);
    renderGames(saved);
  } else showStatus('Loading games…');

  try {
    const response = await fetch('./games.json', {cache: 'no-cache'});
    if (!response.ok) throw new Error('Game catalog unavailable');
    const games = catalog(await response.json());
    if (!games) throw new Error('Invalid catalog');
    save('sessionStorage', catalogKey, games);
    save('localStorage', catalogKey, games);
    if (JSON.stringify(games) !== JSON.stringify(saved)) renderGames(games);
  } catch {
    if (!saved) showStatus('The games could not load. Refresh the page to try again.');
  }
}
loadGames();
