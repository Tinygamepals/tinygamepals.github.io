const grid = document.querySelector('#game-grid');
const status = document.querySelector('#catalog-status');
const filters = document.querySelector('.filters');
const template = document.querySelector('#game-card');
const activityCategories = {
  'dot-battle': ['social'],
  'hanzi-practice': ['learning'],
  'legendary-adventurers': ['solo'],
  mafia: ['social'],
  'number-detective': ['social', 'solo']
};
const featuredOrder = ['legendary-adventurers', 'number-detective', 'dot-battle', 'hanzi-practice', 'mafia'];

function buildCard(game) {
  const card = template.content.firstElementChild.cloneNode(true);
  const isPractice = game.slug === 'hanzi-practice';
  card.dataset.game = game.slug;
  card.querySelector('a').href = `./games/${game.slug}/`;
  card.querySelector('.card-icon').textContent = game.emoji || '🎮';
  const title = card.querySelector('.card-title');
  title.textContent = game.title || game.slug;
  title.id = `game-${game.slug}`;
  card.querySelector('a').setAttribute('aria-labelledby', title.id);
  card.querySelector('.card-description').textContent = game.description || '';
  card.querySelector('.card-action').textContent = isPractice ? 'Open practice' : 'Play game';
  return card;
}

function showStatus(message) {
  status.textContent = message;
  status.hidden = !message;
}

function filterGames(event) {
  const button = event.target.closest('button[data-category]');
  if (!button) return;
  for (const option of filters.querySelectorAll('button')) {
    option.setAttribute('aria-pressed', String(option === button));
  }
  const selectedCategory = button.dataset.category;
  for (const card of grid.children) {
    const categories = Object.hasOwn(activityCategories, card.dataset.game) ? activityCategories[card.dataset.game] : [];
    card.hidden = selectedCategory !== 'all' && !categories.includes(selectedCategory);
  }
}

async function loadGames() {
  showStatus('Loading games…');
  try {
    const response = await fetch('./games.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error('Game catalog unavailable');
    const games = await response.json();
    const validGames = games.filter(game => typeof game?.slug === 'string' && /^[a-z0-9][a-z0-9-]*$/.test(game.slug));
    const rank = slug => featuredOrder.includes(slug) ? featuredOrder.indexOf(slug) : featuredOrder.length;
    validGames.sort((left, right) => rank(left.slug) - rank(right.slug));
    if (!validGames.length) {
      showStatus('No games are available right now.');
      return;
    }
    grid.replaceChildren(...validGames.map(buildCard));
    filters.hidden = false;
    showStatus('');
  } catch {
    showStatus('The games could not load. Refresh the page to try again.');
  }
}

filters.addEventListener('click', filterGames);
loadGames();
