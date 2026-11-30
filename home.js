const grid = document.querySelector('#game-grid');
const status = document.querySelector('#catalog-status');
const filters = document.querySelector('.filters');
const filterButtons = [...filters.querySelectorAll('button[data-category]')];
const categoryLabels = new Map(filterButtons.map(button => [button.dataset.category, button.textContent.trim()]));
const template = document.querySelector('#game-card');
const activityCategories = {
  'dot-battle': ['social'],
  'hanzi-practice': ['learning'],
  'legendary-adventurers': ['solo'],
  mafia: ['social'],
  'number-detective': ['social', 'solo']
};
const featuredOrder = ['legendary-adventurers', 'number-detective', 'dot-battle', 'hanzi-practice', 'mafia'];

function categoriesFor(slug) {
  return Object.hasOwn(activityCategories, slug) ? activityCategories[slug] : [];
}

function buildCard(game) {
  const card = template.content.firstElementChild.cloneNode(true);
  card.dataset.game = game.slug;
  card.querySelector('a').href = `./games/${game.slug}/`;
  card.querySelector('.card-icon').textContent = game.emoji || '🎮';
  const title = card.querySelector('.card-title');
  title.textContent = game.title || game.slug;
  title.id = `game-${game.slug}`;
  card.querySelector('a').setAttribute('aria-labelledby', title.id);
  card.querySelector('.card-description').textContent = game.description || '';
  const tags = card.querySelector('.card-tags');
  const categories = categoriesFor(game.slug);
  for (const category of categories) {
    const tag = document.createElement('span');
    tag.className = 'card-tag';
    tag.textContent = categoryLabels.get(category);
    tags.append(tag);
  }
  if (categories.length) {
    tags.id = `tags-${game.slug}`;
    card.querySelector('a').setAttribute('aria-describedby', tags.id);
  }
  return card;
}

function showStatus(message) {
  status.textContent = message;
  status.hidden = !message;
}

function filterGames(event) {
  const button = event.target.closest('button[data-category]');
  if (!button) return;
  for (const option of filterButtons) {
    option.setAttribute('aria-pressed', String(option === button));
  }
  const selectedCategory = button.dataset.category;
  for (const card of grid.children) {
    const categories = categoriesFor(card.dataset.game);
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
