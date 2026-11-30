const form = document.querySelector('form');
const input = document.querySelector('#characters');
const printButton = document.querySelector('#print');
const status = document.querySelector('#status');
const worksheets = document.querySelector('#worksheets');
const pagination = document.querySelector('#pagination');
const previousPage = document.querySelector('#previous-page');
const nextPage = document.querySelector('#next-page');
const pageNumber = document.querySelector('#page-number');
let currentPage = 0;
const bundled = new Set(['走', '山', '水']);
const dataCache = new Map();
const practiceCount = 3;

function cell(strokes, { step } = {}) {
  const shapes = strokes.slice(0, step ?? strokes.length).map((path, index) => {
    const tone = step && index !== step - 1 ? 'previous' : 'current';
    return `<path class="${tone}" d="${path}"/>`;
  }).join('');

  return `<div class="example"><svg viewBox="0 0 100 100" aria-hidden="true">
    <rect class="border" x=".5" y=".5" width="99" height="99"/>
    <path class="guides" d="M50 1V99 M1 50H99"/>
    <g transform="translate(8 85) scale(.082 -.082)">${shapes}</g>
  </svg>${step ? `<div class="step">${step}</div>` : ''}</div>`;
}

function practiceLabel(term, vocabulary, word = term) {
  const entry = contextVocabulary.get(`${word}:${term}`) ?? practiceVocabulary.get(term) ?? vocabulary.get(term);
  const details = entry?.join(' · ').replace(/[&<>]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[char]);
  return `<p class="row-label"><strong lang="zh-CN">${term}</strong>${details ? ` (${details})` : ''}</p>`;
}

function characterPractice(character, strokes, vocabulary, word) {
  const tracing = strokes.map((_, index) => cell(strokes, { step: index + 1 })).join('');
  return `<div class="character-practice">
    ${practiceLabel(character, vocabulary, word)}
    <div class="practice-row">
      ${tracing ? `<div class="strokes box-group">${tracing}</div>` : ''}
      <div class="character-blanks box-group">${cell([]).repeat(practiceCount)}</div>
    </div>
  </div>`;
}

function worksheet(characters, strokeData, vocabulary) {
  const word = characters.join('');
  const lines = characters.map(character => characterPractice(character, strokeData.get(character) ?? [], vocabulary, word));
  if (characters.length > 1) {
    const wordBoxes = cell([]).repeat(characters.length);
    lines.push(`<div class="word-practice">
      ${practiceLabel(word, vocabulary)}
      <div class="practice-row">${`<div class="repetition box-group">${wordBoxes}</div>`.repeat(practiceCount)}</div>
    </div>`);
  }

  return `<section class="sheet" aria-label="Practice writing ${word}">${lines.join('')}</section>`;
}

function showPage(index) {
  const pages = Array.from(worksheets.children);
  pagination.hidden = pages.length < 2;
  if (!pages.length) return;
  currentPage = Math.min(Math.max(index, 0), pages.length - 1);
  pages.forEach((page, i) => page.classList.toggle('current-page', i === currentPage));
  previousPage.disabled = currentPage === 0;
  nextPage.disabled = currentPage === pages.length - 1;
  pageNumber.textContent = `Page ${currentPage + 1} of ${pages.length}`;
}

async function loadStrokes(character, signal) {
  if (dataCache.has(character)) return dataCache.get(character);

  const filename = `${encodeURIComponent(character)}.json`;
  const url = bundled.has(character)
    ? `./data/${filename}`
    : `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/${filename}`;
  const response = await fetch(url, { signal });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error('Could not load stroke data');

  const { strokes } = await response.json();
  if (!Array.isArray(strokes) || !strokes.length ||
      !strokes.every(path => typeof path === 'string' && /^[a-z0-9.,+\s-]+$/i.test(path))) {
    throw new Error('Invalid stroke data');
  }
  // Practice 快 with the vertical stroke between the two dots.
  const orderedStrokes = character === '快'
    ? [strokes[0], strokes[2], strokes[1], ...strokes.slice(3)]
    : strokes;
  dataCache.set(character, orderedStrokes);
  return orderedStrokes;
}

let activeRequest;

async function generate() {
  activeRequest?.abort();
  const request = new AbortController();
  activeRequest = request;
  const items = input.value.match(/[\p{Unified_Ideograph}〇]+/gu) ?? [];
  const characters = [...new Set(items.flatMap(item => Array.from(item)))];
  printButton.disabled = true;
  worksheets.replaceChildren();
  showPage(0);

  if (!characters.length) {
    status.textContent = 'Enter at least one Chinese character.';
    return;
  }

  status.textContent = 'Generating worksheets…';
  const vocabularyResult = loadVocabulary(items).catch(() => null);
  const [results, vocabulary] = await Promise.all([
    Promise.allSettled(characters.map(character => loadStrokes(character, request.signal))),
    vocabularyResult
  ]);
  if (request.signal.aborted) return;

  const missing = [];
  const failed = [];
  const strokeData = new Map();
  results.forEach((result, index) => {
    const character = characters[index];
    if (result.status === 'rejected') failed.push(character);
    else if (!result.value) missing.push(character);
    else strokeData.set(character, result.value);
  });

  const entries = items.map(item => Array.from(item));
  const widestRow = Math.max(
    ...entries.map(characters => characters.length * practiceCount),
    ...characters.map(character => (strokeData.get(character)?.length ?? 0) + practiceCount)
  );
  // A4 landscape with 10 mm margins leaves 277 mm across the page.
  // Reserve 4 mm for group spacing and up to 0.4 mm between adjoining boxes.
  const boxGap = Math.min(0.4, 40 / widestRow);
  const printCellSize = Math.min(16, (273 - boxGap * (widestRow - 1)) / widestRow);
  worksheets.style.setProperty('--print-box-gap', `${boxGap}mm`);
  worksheets.style.setProperty('--print-cell-size', `${printCellSize}mm`);
  const pages = [];
  for (let index = 0; index < entries.length; index += 2) {
    const sections = entries.slice(index, index + 2).map(entry => worksheet(entry, strokeData, vocabulary ?? new Map()));
    pages.push(`<div class="worksheet-page">${sections.join('')}</div>`);
  }
  worksheets.innerHTML = pages.join('');
  showPage(0);
  const unknown = [...new Set([...items, ...characters])].filter(term => !practiceVocabulary.has(term) && !vocabulary?.has(term));
  printButton.disabled = false;
  status.textContent = [
    `Generated ${items.length} ${items.length === 1 ? "worksheet" : "worksheets"}.`,
    missing.length ? `Stroke data is unavailable for ${missing.join(', ')}.` : '',
    failed.length ? `Could not load ${failed.join(', ')}. Please try again.` : '',
    unknown.length ? `Pinyin or English meanings unavailable for ${unknown.join(', ')}.` : ''
  ].join(' ');
}

form.addEventListener('submit', event => {
  event.preventDefault();
  generate();
});
previousPage.addEventListener('click', () => showPage(currentPage - 1));
nextPage.addEventListener('click', () => showPage(currentPage + 1));
printButton.addEventListener('click', () => window.print());
generate();
