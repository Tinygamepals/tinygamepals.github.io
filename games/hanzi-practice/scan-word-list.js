function scanReadingOrder(lines, imageWidth) {
  const slopes = lines.flatMap(({ box }) => {
    if (!box) return [];
    const [left, right] = box;
    const width = right[0] - left[0];
    return width > imageWidth / 4 ? [(right[1] - left[1]) / width] : [];
  }).sort((a, b) => a - b);
  const slope = slopes[Math.floor(slopes.length / 2)] ?? 0;
  const positioned = lines.filter(line => line.box).map(({ box, text }) => {
    const [left, , , bottom] = box;
    const y = box.reduce((sum, [x, y]) => sum + y - slope * x, 0) / box.length;
    return { text, x: left[0], y, height: bottom[1] - left[1] };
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
    ...rows.map(row => row.sort((a, b) => a.x - b.x).map(line => line.text).join(' ')),
    ...lines.filter(line => !line.box).map(line => line.text),
  ];
}

const characterListHeading = /字(?:和|与|及)笔画|单字.*[:：0-9]/u;

function formatScannedText(lines, singleCharacters = false) {
  const segmenter = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter('zh-CN', { granularity: 'word' })
    : null;
  function spaceWords(entry) {
    if (!segmenter || Array.from(entry).length <= 3 || practiceVocabulary.has(entry)) return entry;
    const segments = Array.from(segmenter.segment(entry), ({ segment }) => segment);
    const words = [];
    for (let start = 0; start < segments.length;) {
      // Prefer a known vocabulary word where the segmenter split it, such as 带着.
      let end = Math.min(start + 4, segments.length);
      while (end > start + 1 && !practiceVocabulary.has(segments.slice(start, end).join(''))) end -= 1;
      words.push(segments.slice(start, end).join(''));
      start = end;
    }
    return words.join(' ');
  }

  return lines.map(line => {
    // Keep mixed-language headings intact. Space only the vocabulary lines.
    if (characterListHeading.test(line) || (!singleCharacters && /[a-z0-9]/i.test(line))) return line.trim();
    if (singleCharacters) {
      return (line.match(/[\p{Unified_Ideograph}〇]+/gu) ?? []).flatMap(word => Array.from(word)).join(' ');
    }
    const openCount = line.split('（').length;
    const closeCount = line.split('）').length;
    if (openCount > closeCount) {
      // Pencil circles can be recognized as extra opening parentheses.
      line = line.replace(/（([^（）]*)（([^（）]*)）/gu, '（$1$2）')
        .replace(/（(?=[^）]*$)/gu, '');
    }
    return line.trim().replace(/[\p{Unified_Ideograph}〇]+/gu, spaceWords);
  }).filter(Boolean).join('\n');
}

async function scanImagePixels(file) {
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
    return context.getImageData(0, 0, canvas.width, canvas.height);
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
    if (characterListHeading.test(line.text)) return score;
    const count = (line.text.match(/[\p{Unified_Ideograph}〇]/gu) ?? []).length;
    return score + count * line.mean;
  }, 0);
}

function initializeWordScan(input, maxEntries) {
  const modelAssets = 'https://cdn.jsdelivr.net/npm/@gutenye/ocr-models@1.4.2/assets/';
  const scanButton = document.querySelector('#scan-word-list');
  const fileInput = document.querySelector('#word-list-image');
  const message = document.querySelector('#scan-status');
  const results = document.querySelector('#scan-results');
  const review = document.querySelector('#scan-words');
  const useButton = document.querySelector('#use-scanned-words');
  const count = document.querySelector('#scan-count');
  let scannerPromise;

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

  function updateSelection() {
    const highlighted = review.value.slice(review.selectionStart, review.selectionEnd);
    const words = (highlighted || review.value).match(/[\p{Unified_Ideograph}〇]+/gu) ?? [];
    useButton.disabled = !words.length || words.length > maxEntries;
    count.textContent = `${words.length} of ${maxEntries} words`;
    return words;
  }

  async function scan(file) {
    scanButton.disabled = true;
    results.hidden = true;
    message.textContent = 'Loading the scanner…';
    try {
      const scanner = await loadScanner();
      message.textContent = 'Reading the photo…';
      const pixels = await scanImagePixels(file);
      const result = await scanner.detect(pixels);
      let lines = scanReadingOrder(result.texts, result.resizedImageWidth);
      const singleCharacters = lines.some(line => characterListHeading.test(line));
      if (singleCharacters) {
        const enhanced = await scanner.detect(contrastForPrintedCharacters(pixels));
        if (characterRecognitionScore(enhanced.texts) > characterRecognitionScore(result.texts)) {
          lines = scanReadingOrder(enhanced.texts, enhanced.resizedImageWidth);
        }
      }
      review.value = formatScannedText(lines, singleCharacters);
      review.setSelectionRange(0, 0);
      const words = updateSelection();
      results.hidden = !review.value;
      message.textContent = words.length
        ? 'Edit the list, or highlight just the words you want to use.'
        : 'No Chinese words found. Try another photo or enter the words yourself.';
    } catch {
      message.textContent = 'Could not scan this photo. Try a clear JPG or PNG and check your connection.';
    } finally {
      scanButton.disabled = false;
    }
  }

  scanButton.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', () => {
    const [file] = fileInput.files;
    if (file) scan(file);
    fileInput.value = '';
  });
  review.addEventListener('input', updateSelection);
  review.addEventListener('select', updateSelection);
  review.addEventListener('selectionchange', updateSelection);
  useButton.addEventListener('click', () => {
    const words = updateSelection();
    if (!words.length || words.length > maxEntries) return;
    input.value = words.join(' ');
    input.dispatchEvent(new Event('input', { bubbles: true }));
    results.hidden = true;
    message.textContent = 'The words are in the practice box.';
    input.focus();
  });
}
