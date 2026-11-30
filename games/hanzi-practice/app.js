const form = document.querySelector('form');
const input = document.querySelector('#characters');
const printButton = document.querySelector('#print');
const status = document.querySelector('#status');
const worksheets = document.querySelector('#worksheets');
const bundled = new Set(['走', '山', '水']);
const dataCache = new Map();

function cell(strokes, { step, trace = false } = {}) {
  const shapes = strokes.slice(0, step ?? strokes.length).map((path, index) => {
    const tone = trace ? 'trace' : step && index !== step - 1 ? 'previous' : 'current';
    return `<path class="${tone}" d="${path}"/>`;
  }).join('');

  return `<div class="example"><svg viewBox="0 0 100 100" aria-hidden="true">
    <rect class="border" x=".5" y=".5" width="99" height="99"/>
    <path class="guides" d="M50 1V99 M1 50H99"/>
    <g transform="translate(8 85) scale(.082 -.082)">${shapes}</g>
  </svg>${step ? `<div class="step">${step}</div>` : ''}</div>`;
}

function worksheet(character, strokes) {
  return `<section class="sheet" aria-label="${character}字练习">
    <header>${cell(strokes)}<div><h2>${character}字练习</h2>
    <p>共 ${strokes.length} 画${character === '走' ? ' ｜ zǒu' : ''}</p></div></header>
    <h3>笔顺</h3>
    <p class="hint">${character === '走' ? '横 → 竖 → 横 → 竖 → 横 → 撇 → 捺' : '跟着每格的深色笔画写。'}</p>
    <div class="strokes" style="--stroke-count:${Math.min(7, strokes.length)}">
      ${strokes.map((_, index) => cell(strokes, { step: index + 1 })).join('')}
    </div>
    <h3>描一描</h3>
    <div class="practice">${cell(strokes, { trace: true }).repeat(4)}</div>
    <h3>自己写</h3>
    <div class="practice">${cell([]).repeat(12)}</div>
  </section>`;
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
  dataCache.set(character, strokes);
  return strokes;
}

let activeRequest;

async function generate() {
  activeRequest?.abort();
  const request = new AbortController();
  activeRequest = request;
  const characters = [...new Set(Array.from(input.value).filter(char => /\p{Unified_Ideograph}|〇/u.test(char)))];
  printButton.disabled = true;
  worksheets.replaceChildren();

  if (!characters.length) {
    status.textContent = '请输入至少一个汉字。';
    return;
  }

  status.textContent = '正在生成字帖…';
  const results = await Promise.allSettled(characters.map(character => loadStrokes(character, request.signal)));
  if (request.signal.aborted) return;

  const missing = [];
  const failed = [];
  const pages = [];
  results.forEach((result, index) => {
    const character = characters[index];
    if (result.status === 'rejected') failed.push(character);
    else if (!result.value) missing.push(character);
    else pages.push(worksheet(character, result.value));
  });

  worksheets.innerHTML = pages.join('');
  printButton.disabled = pages.length === 0;
  status.textContent = [
    pages.length ? `已生成 ${pages.length} 页字帖。` : '',
    missing.length ? `字库暂无这些字的笔顺：${missing.join('、')}。` : '',
    failed.length ? `暂时无法加载：${failed.join('、')}。请重试。` : ''
  ].join(' ');
}

form.addEventListener('submit', event => {
  event.preventDefault();
  generate();
});
printButton.addEventListener('click', () => window.print());
generate();
