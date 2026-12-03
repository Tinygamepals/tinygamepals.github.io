function scanReadingOrder(lines, imageWidth) {
  const slopes = lines.flatMap(({ box }) => {
    if (!box) return [];
    const [left, right] = box;
    const width = right[0] - left[0];
    return width > imageWidth / 4 ? [(right[1] - left[1]) / width] : [];
  }).sort((a, b) => a - b);
  const slope = slopes[Math.floor(slopes.length / 2)] ?? 0;
  const positioned = lines.filter(line => line.box).map(({ box, text, mean }) => {
    const [left, , , bottom] = box;
    const y = box.reduce((sum, [x, y]) => sum + y - slope * x, 0) / box.length;
    return { box, text, mean, x: left[0], y, height: bottom[1] - left[1] };
  }).sort((a, b) => a.y - b.y);
  const heights = positioned.map(line => line.height).sort((a, b) => a - b);
  const tolerance = (heights[Math.floor(heights.length / 2)] ?? 0) * 0.6;
  const rows = [];
  for (const line of positioned) {
    const row = rows.at(-1);
    if (!row || line.y - row[0].y > tolerance) rows.push([line]);
    else row.push(line);
  }
  return [
    ...rows.map(row => row.sort((a, b) => a.x - b.x)),
    ...lines.filter(line => !line.box).map(line => [line]),
  ];
}

const hanRun = /[\p{Unified_Ideograph}〇]+/gu;
const hanCharacter = /^[\p{Unified_Ideograph}〇]$/u;

function scannedGaps(box, pixels, imageWidth, imageHeight) {
  if (!box) return [];
  const [topLeft, topRight, bottomRight, bottomLeft] = box;
  const width = Math.max(1, Math.round(topRight[0] - topLeft[0]));
  const height = (bottomLeft[1] - topLeft[1] + bottomRight[1] - topRight[1]) / 2;
  const gaps = [];
  let firstInk = -1;
  let lastInk = -1;

  // Project dark ink onto the horizontal axis of the OCR box, following the slant of the text.
  for (let column = 0; column < width; column += 1) {
    const fraction = column / width;
    const x = Math.floor((topLeft[0] + column) * pixels.width / imageWidth);
    const top = topLeft[1] + (topRight[1] - topLeft[1]) * fraction;
    const bottom = bottomLeft[1] + (bottomRight[1] - bottomLeft[1]) * fraction;
    let ink = 0;
    for (let y = Math.max(0, Math.ceil((top + 2) * pixels.height / imageHeight));
      y < Math.min(pixels.height, (bottom - 2) * pixels.height / imageHeight); y += 1) {
      const offset = (y * pixels.width + x) * 4;
      if (Math.max(pixels.data[offset], pixels.data[offset + 1], pixels.data[offset + 2]) < 100) ink += 1;
      if (ink >= 2) break;
    }
    if (ink < 2) continue;
    if (firstInk < 0) firstInk = column;
    const gapWidth = column - lastInk - 1;
    if (lastInk >= 0 && gapWidth >= height * 0.27) {
      gaps.push({ center: (lastInk + column) / 2, width: gapWidth / height });
    }
    lastInk = column;
  }

  return gaps.map(({ center, width }) => ({ position: (center - firstInk) / (lastInk - firstInk + 1), width }));
}

function analyzeScannedRows(result, pixels) {
  return scanReadingOrder(result.texts, result.resizedImageWidth).map(row => row.map(fragment => {
    const length = Array.from(fragment.text).length;
    const measured = scannedGaps(fragment.box, pixels, result.resizedImageWidth, result.resizedImageHeight);
    const gaps = measured.filter(gap => gap.width >= 0.55).map(gap => gap.position);
    const ratio = gaps.length / Math.max(1, length - 1);
    const layout = gaps.length >= 3 && ratio >= 0.7 ? 'characters'
      : gaps.length >= 3 && ratio >= 0.25 ? 'groups' : 'text';
    return { ...fragment, length, gaps, layout, measured };
  }));
}

function compactWordList({ text, measured, layout }) {
  if (layout === 'characters') return null;
  const match = /^(?:(\d+[.)、])\s*)?([\p{Unified_Ideograph}〇\s]+)$/u.exec(text.trim());
  if (!match) return null;
  const [, number, body] = match;
  if (!number && layout !== 'text') return null;
  const characters = Array.from(body.replace(/\s/gu, ''));
  const length = characters.length;
  if (length < 6) return null;

  // A Latin list marker takes less room than the same number of Han characters.
  const markerWidth = number ? number.length / 2 : 0;
  const expectedStart = markerWidth / (length + markerWidth);
  const positions = measured.filter(gap => !number || gap.width >= 0.42).map(gap => gap.position);
  const start = number ? positions.filter(position => Math.abs(position - expectedStart) < 0.4 / length)
    .sort((a, b) => Math.abs(a - expectedStart) - Math.abs(b - expectedStart))[0] : 0;
  if (start === undefined) return null;
  const breaks = [...new Set(positions.map(position => Math.round((position - start) * length / (1 - start))))]
    .filter(point => point > 0 && point < length);
  const aligned = breaks.filter(point => point % 2 === 0).length;
  // Only use narrower gaps when their repeated placement supports a word list.
  if (!number && (aligned < Math.floor((length - 1) / 2) * 0.75 || aligned < breaks.length * 0.85)) {
    const broadGaps = measured.filter(gap => gap.width >= 0.5).map(gap => gap.position * length);
    // Ink beyond the last recognized character can stretch the detected box.
    if (broadGaps.length < 6) return null;
    const steps = broadGaps.slice(1).map((gap, index) => gap - broadGaps[index])
      .filter(step => step >= 1.65 && step <= 2.25).sort((a, b) => a - b);
    if (steps.length < 4) return null;
    const period = steps[Math.floor(steps.length / 2)];
    if (Math.abs(broadGaps[0] - period) > 0.35) return null;
    const periodic = broadGaps.filter(position => {
      const stepsFromFirst = (position - broadGaps[0]) / period;
      return Math.abs(stepsFromFirst - Math.round(stepsFromFirst)) < 0.2;
    });
    if (periodic.length < broadGaps.length * 0.85) return null;
  }
  if (number && breaks.length < length * 0.35) return null;

  const boundaries = new Set(number ? breaks : Array.from({ length: Math.floor((length - 1) / 2) }, (_, i) => 2 * (i + 1)));
  return (number ? number + ' ' : '') + characters.map((character, index) =>
    boundaries.has(index) ? ' ' + character : character).join('');
}

function regularGroupSize({ text, length, gaps, layout }) {
  if (layout !== 'groups' || !Array.from(text).every(character => hanCharacter.test(character))) return null;
  const breaks = [...new Set(gaps.map(gap => Math.round(gap * length)))].filter(point => point > 0 && point < length);
  const size = breaks[0];
  if (!size || breaks.length < 4 || size < 2 || size > 4) return null;
  const aligned = breaks.filter(point => point % size === 0).length;
  return aligned >= breaks.length * 0.85 ? size : null;
}

function cleanScannedPunctuation(text) {
  // An unclosed opening mark inside an OCR line can come from a pencil circle.
  if (text.split(/[（(]/u).length <= text.split(/[）)]/u).length) return text;
  return text.replace(/（([^（）]*)（([^（）]*)）/gu, '（$1$2）')
    .replace(/（(?=[^）]*$)/gu, '');
}

function formatScannedText(rows) {
  const fragments = rows.flat();
  const groupSizes = fragments.map(regularGroupSize).filter(Boolean);
  const regularSize = groupSizes.length >= 2 && groupSizes.every(size => size === groupSizes[0])
    ? groupSizes[0] : null;

  function formatFragment(fragment) {
    const text = cleanScannedPunctuation(fragment.text.trim());
    const compact = compactWordList(fragment);
    if (compact || fragment.layout === 'text') return compact ?? text;
    if (fragment.layout === 'characters') {
      return text.replace(hanRun, run => Array.from(run).join(' '));
    }

    const size = regularGroupSize(fragment) ?? (/[（）]/u.test(text) ? regularSize : null);
    if (size) {
      return text.replace(hanRun, run => {
        const characters = Array.from(run);
        const groups = [];
        for (let index = 0; index < characters.length; index += size) {
          groups.push(characters.slice(index, index + size).join(''));
        }
        return groups.join(' ');
      });
    }

    const characters = Array.from(text);
    const boundaries = new Set(fragment.gaps.map(gap => Math.round(gap * characters.length)));
    return characters.map((character, index) => {
      const betweenHan = hanCharacter.test(character) && hanCharacter.test(characters[index - 1] ?? '');
      return boundaries.has(index) && betweenHan ? ' ' + character : character;
    }).join('');
  }

  return rows.map(row => (row.map(formatFragment).join(' ').match(hanRun) ?? []).join(' '))
    .filter(Boolean).join('\n');
}

async function scanImageCanvas(file) {
  let url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    try {
      await image.decode();
    } catch (error) {
      if (!/\.(heic|heif)$/i.test(file.name) && !/^image\/hei[cf](?:-sequence)?$/i.test(file.type)) throw error;
      const { heicTo } = await import('https://cdn.jsdelivr.net/npm/heic-to@1.6.7/dist/heic-to.js');
      const decoded = await heicTo({ blob: file, type: 'image/png' });
      URL.revokeObjectURL(url);
      url = URL.createObjectURL(decoded);
      image.src = url;
      await image.decode();
    }
    const scale = Math.min(1, 1800 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext('2d');
    context.fillStyle = 'white';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function contrastForPrintedCharacters(pixels) {
  const data = new Uint8ClampedArray(pixels.data);
  for (let index = 0; index < data.length; index += 4) {
    const gray = 0.299 * data[index] + 0.587 * data[index + 1] + 0.114 * data[index + 2];
    const contrast = (gray - 90) * 4 + 128;
    data[index] = data[index + 1] = data[index + 2] = contrast;
  }
  return new ImageData(data, pixels.width, pixels.height);
}

function characterRecognitionScore(texts) {
  return texts.reduce((score, line) => {
    const count = (line.text.match(/[\p{Unified_Ideograph}〇]/gu) ?? []).length;
    return score + count * line.mean;
  }, 0);
}

async function detectChineseWords(rawText) {
  const lines = rawText.split('\n').map(line => Array.from(line.match(hanRun)?.join('') ?? ''));
  const candidates = new Set(lines.flatMap(characters =>
    characters.slice(1).map((character, index) => characters[index] + character)));
  const known = new Set([...candidates].filter(pair => practiceVocabulary.has(pair)));
  if (known.size < candidates.size) {
    for (const entry of await loadDictionary().catch(() => [])) {
      if (!dictionaryMeaning(entry)) continue;
      for (const term of [entry.simplified, entry.traditional]) {
        if (candidates.has(term)) known.add(term);
      }
    }
  }
  return lines.map(characters => {
    const words = [];
    for (let index = 0; index < characters.length; index += 1) {
      const pair = characters[index] + (characters[index + 1] ?? '');
      const isWord = known.has(pair);
      words.push(isWord ? pair : characters[index]);
      if (isWord) index += 1;
    }
    return words.join(' ');
  }).join('\n');
}

function initializeWordScan(input, maxEntries) {
  const modelAssets = 'https://cdn.jsdelivr.net/npm/@gutenye/ocr-models@1.4.2/assets/';
  const scanButton = document.querySelector('#scan-word-list');
  const fileInput = document.querySelector('#word-list-image');
  const message = document.querySelector('#scan-status');
  const results = document.querySelector('#scan-results');
  const preview = document.querySelector('#scan-preview');
  const review = document.querySelector('#scan-words');
  const splitButton = document.querySelector('#split-scan');
  const selectButton = document.querySelector('#select-scan');
  const picker = document.querySelector('#scan-picker');
  const chips = document.querySelector('#scan-chips');
  const keepButton = document.querySelector('#keep-scan-selection');
  const selectionCount = document.querySelector('#scan-selected-count');
  const undoButton = document.querySelector('#undo-scan');
  const useButton = document.querySelector('#use-scanned-words');
  const appendButton = document.querySelector('#append-scanned-words');
  const count = document.querySelector('#scan-count');
  let scannerPromise;
  const undoStack = [];
  let lastText = '';
  let revision = 0;
  let splitting = false;
  let chipRows = [];
  let selected = new Set();
  let drag;

  function loadScanner() {
    scannerPromise ??= (async () => {
      const ort = await import('onnxruntime-web');
      ort.env.wasm.wasmPaths = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.17.3/dist/';
      ort.env.wasm.numThreads = 1;
      const { default: Ocr } = await import('https://esm.sh/@gutenye/ocr-browser@1.4.9?bundle&external=onnxruntime-web&deps=js-clipper@1.0.1');
      return Ocr.create({
        models: {
          detectionPath: modelAssets + 'ch_PP-OCRv4_det_infer.onnx',
          recognitionPath: modelAssets + 'ch_PP-OCRv4_rec_infer.onnx',
          dictionaryPath: modelAssets + 'ppocr_keys_v1.txt',
        },
        onnxOptions: { executionProviders: ['wasm'] },
      });
    })().catch(error => {
      scannerPromise = undefined;
      throw error;
    });
    return scannerPromise;
  }

  function selectedText() {
    return review.value.slice(review.selectionStart, review.selectionEnd);
  }

  function updateSelection() {
    const highlighted = selectedText();
    const words = (highlighted || review.value).match(/[\p{Unified_Ideograph}〇]+/gu) ?? [];
    useButton.disabled = !words.length || words.length > maxEntries;
    const existingCount = (input.value.match(hanRun) ?? []).length;
    appendButton.disabled = !words.length || existingCount + words.length > maxEntries;
    count.textContent = `${words.length} of ${maxEntries} words`;
    selectButton.disabled = splitting || !(review.value.match(hanRun) ?? []).length;
    splitButton.disabled = splitting || !review.value.trim();
    undoButton.disabled = !undoStack.length;
    return words;
  }

  function setInput(text) {
    input.value = text;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function showReview(text) {
    review.value = lastText = text;
    revision += 1;
    review.setSelectionRange(0, 0);
    return updateSelection();
  }

  function recordEdit(text) {
    if (text === lastText) return;
    undoStack.push(lastText);
    if (undoStack.length > 100) undoStack.shift();
    lastText = text;
    revision += 1;
  }

  async function scan(file) {
    scanButton.disabled = true;
    hideReview();
    message.classList.add('is-scanning');
    message.textContent = 'Reading the photo…';
    try {
      const scanner = await loadScanner();
      const canvas = await scanImageCanvas(file);
      const pixels = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height);
      const result = await scanner.detect(pixels);
      let rows = analyzeScannedRows(result, pixels);
      if (rows.flat().some(line => line.layout === 'characters' && line.mean < 0.95)) {
        const enhanced = await scanner.detect(contrastForPrintedCharacters(pixels));
        if (characterRecognitionScore(enhanced.texts) > characterRecognitionScore(result.texts)) {
          rows = analyzeScannedRows(enhanced, pixels);
        }
      }
      undoStack.length = 0;
      const words = showReview(formatScannedText(rows));
      if (review.value) preview.src = canvas.toDataURL('image/jpeg', .8);
      results.hidden = !review.value;
      message.textContent = words.length
        ? 'Edit or select the words you want to use or append.'
        : 'No Chinese words found. Try another photo or enter the words yourself.';
    } catch {
      message.textContent = 'Could not scan this photo. Try a clear JPG or PNG and check your connection.';
    } finally {
      message.classList.remove('is-scanning');
      scanButton.disabled = false;
    }
  }

  scanButton.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', () => {
    const [file] = fileInput.files;
    if (file) scan(file);
    fileInput.value = '';
  });
  review.addEventListener('input', () => {
    recordEdit(review.value);
    updateSelection();
  });
  review.addEventListener('select', updateSelection);
  review.addEventListener('selectionchange', updateSelection);
  input.addEventListener('input', updateSelection);
  splitButton.addEventListener('click', async () => {
    const start = revision;
    splitting = true;
    updateSelection();
    try {
      const text = await detectChineseWords(review.value);
      if (start !== revision || results.hidden || !text) return;
      recordEdit(text);
      showReview(text);
    } finally {
      splitting = false;
      updateSelection();
    }
  });
  function updateChips() {
    for (const chip of chips.querySelectorAll('button')) {
      chip.setAttribute('aria-pressed', String(selected.has(Number(chip.dataset.index))));
    }
    selectionCount.textContent = `${selected.size} selected`;
    keepButton.disabled = !selected.size;
  }

  function closePicker() {
    picker.hidden = true;
    review.hidden = false;
    drag = undefined;
  }

  selectButton.addEventListener('click', () => {
    let index = 0;
    selected = new Set();
    chipRows = [];
    const content = document.createDocumentFragment();
    const lines = review.value.split('\n');
    lines.forEach((line, lineIndex) => {
      if (lineIndex) content.append('\n');
      const row = [];
      let offset = 0;
      for (const match of line.matchAll(hanRun)) {
        const [word] = match;
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.dataset.index = index;
        chip.textContent = word;
        content.append(line.slice(offset, match.index), chip);
        row.push({ word, index: index++ });
        offset = match.index + word.length;
      }
      content.append(line.slice(offset));
      chipRows.push(row);
    });
    const scrollbarWidth = Math.max(0, review.offsetWidth - review.clientWidth - 2);
    chips.style.setProperty('--scan-scrollbar', `${scrollbarWidth}px`);
    chips.replaceChildren(content);
    updateChips();
    review.hidden = true;
    picker.hidden = false;
    chips.querySelector('button')?.focus();
  });

  chips.addEventListener('pointerdown', event => {
    const chip = event.target.closest('button');
    if (!chip || !event.isPrimary || event.button !== 0) return;
    chip.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, start: Number(chip.dataset.index), before: new Set(selected), moved: false };
  });
  chips.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId || !event.buttons) return;
    const chip = document.elementFromPoint(event.clientX, event.clientY)?.closest('button');
    if (!chip || !chips.contains(chip)) return;
    const end = Number(chip.dataset.index);
    if (end === drag.start && !drag.moved) return;
    drag.moved = true;
    selected = new Set(drag.before);
    for (let i = Math.min(end, drag.start); i <= Math.max(end, drag.start); i += 1) selected.add(i);
    updateChips();
  });
  chips.addEventListener('pointercancel', () => { drag = undefined; });
  chips.addEventListener('click', event => {
    const chip = event.target.closest('button');
    if (!chip || (event.detail && drag?.moved)) return;
    const index = Number(chip.dataset.index);
    if (!selected.delete(index)) selected.add(index);
    updateChips();
  });

  keepButton.addEventListener('click', () => {
    const text = chipRows.map(row => row.filter(item => selected.has(item.index)).map(item => item.word).join(' '))
      .filter(Boolean).join('\n');
    recordEdit(text);
    showReview(text);
    closePicker();
    selectButton.focus();
  });
  document.querySelector('#cancel-scan-selection').addEventListener('click', () => {
    closePicker();
    selectButton.focus();
  });
  document.querySelector('#dedupe-scan').addEventListener('click', () => {
    const seen = new Set();
    const text = review.value.replace(/[ \t]*([\p{Unified_Ideograph}〇]+)/gu, (match, word) => {
      if (seen.has(word)) return '';
      seen.add(word);
      return match;
    });
    if (text === review.value) return;
    recordEdit(text);
    showReview(text);
  });
  undoButton.addEventListener('click', () => {
    if (undoStack.length) showReview(undoStack.pop());
  });
  document.querySelector('#dismiss-scan').addEventListener('click', () => {
    hideReview();
    message.textContent = '';
    scanButton.focus();
  });
  function transferWords(append) {
    const words = updateSelection();
    if ((append ? appendButton : useButton).disabled) return;
    const previous = append ? input.value.trimEnd() : '';
    setInput([previous, words.join(' ')].filter(Boolean).join(' '));
    if (append) {
      message.textContent = 'Words appended to the practice box.';
    } else {
      finishReview();
    }
  }

  useButton.addEventListener('click', () => transferWords(false));
  appendButton.addEventListener('click', () => transferWords(true));
  function hideReview() {
    closePicker();
    results.hidden = true;
    preview.removeAttribute('src');
  }

  function finishReview() {
    hideReview();
    message.textContent = '';
    input.focus();
  }

  document.querySelector('#finish-scan').addEventListener('click', finishReview);
}
