const form = document.querySelector('form');
const input = document.querySelector('#characters');
const printButton = document.querySelector('#print');
const pdfLink = document.querySelector('#worksheet-pdf');
const standaloneWorksheet = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const status = document.querySelector('#status');
const worksheets = document.querySelector('#worksheets');
const activity = document.querySelector('#activity');
const worksheetControls = document.querySelector('#worksheet-controls');
const worksheetMode = document.querySelector('#worksheet-mode');
const bundled = new Set(['走', '山', '水']);
const dataCache = new Map();
const entryBlankCount = 10;
const traceCopyCount = 5;
const maxEntries = 50;
const maxStrokeBoxes = 14;

function updateWorksheetMode() {
  worksheets.dataset.mode = worksheetMode.value;
}

function cell(strokes, { step, fallbackCharacter } = {}) {
  const shapes = strokes.slice(0, step ?? strokes.length).map((path, index) => {
    const tone = step && index !== step - 1 ? 'previous' : 'current';
    return `<path class="${tone}" d="${path}"/>`;
  }).join('');

  return `<div class="example"><svg viewBox="0 0 100 100" aria-hidden="true">
    <rect class="border" x=".5" y=".5" width="99" height="99"/>
    <path class="guides" d="M50 1V99 M1 50H99"/>
    <g transform="translate(8 85) scale(.082 -.082)">${shapes}</g>
    ${fallbackCharacter && !shapes
      ? `<text class="current" lang="zh-CN" x="50" y="50" font-size="72" text-anchor="middle" dominant-baseline="central">${fallbackCharacter}</text>`
      : ''}
  </svg>${step ? `<div class="step">${step}</div>` : ''}</div>`;
}

function practiceLabel(term, vocabulary, word = term) {
  const entry = contextVocabulary.get(`${word}:${term}`) ?? practiceVocabulary.get(term) ?? vocabulary.get(term);
  const details = entry?.join(' · ').replace(/[&<>]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[char]);
  return `<p class="row-label"><strong lang="zh-CN">${term}</strong>${details ? ` (${details})` : ''}</p>`;
}

function characterPractice(character, strokes, vocabulary, word) {
  const steps = Array.from({ length: Math.min(strokes.length, maxStrokeBoxes) }, (_, index) => index + 1);
  if (strokes.length > maxStrokeBoxes) steps[maxStrokeBoxes - 1] = strokes.length;
  const tracing = steps.map(step => cell(strokes, { step })).join('');
  const copies = cell(strokes, { fallbackCharacter: character }).repeat(traceCopyCount);
  const blankBoxes = character === word ? cell([]).repeat(entryBlankCount - traceCopyCount) : '';
  return `<div class="character-practice">
    ${practiceLabel(character, vocabulary, word)}
    <div class="practice-row">
      ${tracing ? `<div class="strokes box-group">${tracing}</div>` : ''}
      <div class="character-traces box-group">${copies}</div>
      ${blankBoxes ? `<div class="character-blanks box-group">${blankBoxes}</div>` : ''}
    </div>
  </div>`;
}

function worksheet(characters, strokeData, vocabulary) {
  const word = characters.join('');
  const lines = characters.map(character => characterPractice(character, strokeData.get(character) ?? [], vocabulary, word));
  if (characters.length > 1) {
    const repetitions = [];
    for (let remaining = entryBlankCount; remaining > 0; remaining -= characters.length) {
      const count = Math.min(remaining, characters.length);
      repetitions.push(`<div class="repetition box-group">${cell([]).repeat(count)}</div>`);
    }
    lines.push(`<div class="word-practice">
      ${practiceLabel(word, vocabulary)}
      <div class="practice-row">${repetitions.join('')}</div>
    </div>`);
  }

  return `<section class="sheet" aria-label="Practice writing ${word}">${lines.join('')}</section>`;
}

function readEntries() {
  const entries = input.value.match(/[\p{Unified_Ideograph}〇]+/gu) ?? [];
  input.setCustomValidity(entries.length > maxEntries ? `Enter no more than ${maxEntries} characters or words.` : '');
  return entries.length <= maxEntries ? entries : [];
}

async function loadStrokes(character, signal) {
  if (dataCache.has(character)) return dataCache.get(character);

  const filename = `${encodeURIComponent(character)}.json`;
  const url = bundled.has(character)
    ? `./data/${filename}`
    : `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/${filename}`;
  // Computed local data URLs are revalidated; literal asset URLs are fingerprinted at build time.
  const response = await fetch(url, { signal, ...(bundled.has(character) ? { cache: 'no-cache' } : {}) });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error('Could not load stroke data');

  const { strokes } = await response.json();
  if (!Array.isArray(strokes) || !strokes.length ||
      !strokes.every(path => typeof path === 'string' && /^[a-z0-9.,+\s-]+$/i.test(path))) {
    throw new Error('Invalid stroke data');
  }
  dataCache.set(character, strokes);
  return strokes;
}

let activeRequest;
let pdfVersion = 0;
let pdfFile;

function resetWorksheetPdf() {
  pdfVersion += 1;
  pdfFile = undefined;
  if (pdfLink.hasAttribute('href')) URL.revokeObjectURL(pdfLink.href);
  pdfLink.removeAttribute('href');
  pdfLink.hidden = true;
}

async function generate(saveRun = false) {
  const items = readEntries();
  if (!input.reportValidity()) return;
  activeRequest?.abort();
  const request = new AbortController();
  activeRequest = request;
  const characters = [...new Set(items.flatMap(item => Array.from(item)))];
  printButton.disabled = true;
  resetWorksheetPdf();
  worksheets.replaceChildren();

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
  const definitions = vocabulary ?? new Map();
  worksheets.innerHTML = entries.map(entry => worksheet(entry, strokeData, definitions)).join('');
  if (saveRun) practiceHistory.save('worksheets', items);
  const unknown = [...new Set([...items, ...characters])].filter(term => !practiceVocabulary.has(term) && !vocabulary?.has(term));
  printButton.disabled = false;
  status.textContent = [
    `Generated ${items.length} ${items.length === 1 ? "worksheet" : "worksheets"}.`,
    missing.length ? `Stroke data is unavailable for ${missing.join(', ')}.` : '',
    failed.length ? `Could not load ${failed.join(', ')}. Please try again.` : '',
    unknown.length ? `Pinyin or English meanings unavailable for ${unknown.join(', ')}.` : ''
  ].join(' ');
}

const practiceHistory = createPracticeHistory(words => {
  input.value = words;
  input.focus();
  if (activity.value === 'worksheets') generate(true);
  else pronunciation.update({ selectedList: activity.value === 'dictation' ? words : undefined });
}, (words, order, missed, wrongCount) => {
  input.value = words;
  pronunciation.restoreReview(words, order, missed, wrongCount);
});
const pronunciation = createPronunciationPractice(readEntries, practiceHistory.save);

function updateActivity() {
  activeRequest?.abort();
  resetWorksheetPdf();
  const isWorksheet = activity.value === 'worksheets';
  worksheets.hidden = !isWorksheet;
  worksheetControls.hidden = !isWorksheet;
  status.textContent = '';
  practiceHistory.show(activity.value);
  pronunciation.show(activity.value);
  if (isWorksheet) generate();
}

form.addEventListener('submit', event => {
  event.preventDefault();
  if (activity.value === 'worksheets') generate(true);
});
document.querySelector('#clear-characters').addEventListener('click', () => {
  input.value = '';
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.focus();
});
input.addEventListener('input', () => pronunciation.update({ reset: true }));
activity.addEventListener('change', updateActivity);
worksheetMode.addEventListener('change', () => {
  updateWorksheetMode();
  resetWorksheetPdf();
  if (worksheets.childElementCount) printButton.disabled = false;
});
printButton.addEventListener('click', async () => {
  if (!standaloneWorksheet) {
    window.print();
    return;
  }
  resetWorksheetPdf();
  const version = pdfVersion;
  printButton.disabled = true;
  status.textContent = 'Preparing printable PDF…';
  try {
    const { makeWorksheetPdf } = await import('./worksheet-pdf.js');
    if (version !== pdfVersion) return;
    const blob = await makeWorksheetPdf(worksheets);
    if (version !== pdfVersion) return;
    pdfFile = new File([blob], pdfLink.download, { type: 'application/pdf' });
    pdfLink.href = URL.createObjectURL(blob);
    pdfLink.hidden = false;
    pdfLink.focus();
    status.textContent = 'Open the worksheet PDF and choose Print from the Share menu.';
  } catch {
    if (version === pdfVersion) status.textContent = 'Could not prepare the worksheet PDF. Try again or open this page in Safari to print.';
  } finally {
    if (version === pdfVersion) printButton.disabled = false;
  }
});
pdfLink.addEventListener('click', async event => {
  if (!pdfFile || !navigator.canShare?.({ files: [pdfFile] })) return;
  event.preventDefault();
  try {
    await navigator.share({ files: [pdfFile] });
  } catch (error) {
    if (error.name === 'AbortError') return;
    pdfFile = undefined;
    status.textContent = 'Tap Open worksheet PDF again to download the file.';
  }
});
initializeWordScan(input, maxEntries);
updateWorksheetMode();
updateActivity();
