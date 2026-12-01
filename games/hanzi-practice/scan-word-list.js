function scannedChineseEntries({ blocks, text }) {
  const segmenter = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter('zh-CN', { granularity: 'word' })
    : null;
  const hanRuns = /[\p{Unified_Ideograph}〇]+/gu;
  const lines = (blocks ?? []).flatMap(block => block.paragraphs.flatMap(paragraph => paragraph.lines));
  const candidates = lines.length ? lines.flatMap(line => {
    const symbols = line.words.flatMap(word => word.symbols);
    if (!symbols.length) return line.text.match(hanRuns) ?? [];

    const heights = symbols.filter(symbol => symbol.text.match(hanRuns))
      .map(({ bbox }) => bbox.y1 - bbox.y0).sort((a, b) => a - b);
    if (!heights.length) return [];

    // Chinese OCR often drops spaces. Use the gaps between printed glyphs to recover list entries.
    const gap = Math.max(2, heights[Math.floor(heights.length / 2)] * 0.5);
    let previousRight = -Infinity;
    let spacedText = '';
    for (const { text: glyph, bbox } of symbols) {
      if (bbox.x0 - previousRight > gap) spacedText += ' ';
      spacedText += glyph;
      previousRight = bbox.x1;
    }
    return spacedText.match(hanRuns) ?? [];
  }) : text.match(hanRuns) ?? [];

  return [...new Set(candidates.flatMap(entry => {
    if (!segmenter || Array.from(entry).length <= 3) return [entry];
    return Array.from(segmenter.segment(entry), ({ segment }) => segment);
  }))];
}

function initializeWordScan(input, maxEntries) {
  const source = 'https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/';
  const scanButton = document.querySelector('#scan-word-list');
  const fileInput = document.querySelector('#word-list-image');
  const message = document.querySelector('#scan-status');
  const results = document.querySelector('#scan-results');
  const options = document.querySelector('#scan-options');
  const rawText = document.querySelector('#scanned-text');
  const useButton = document.querySelector('#use-scanned-words');
  const count = document.querySelector('#scan-count');
  let libraryPromise;

  function loadLibrary() {
    libraryPromise ??= new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = source + 'tesseract.min.js';
      script.onload = () => resolve(window.Tesseract);
      script.onerror = () => {
        script.remove();
        reject(new Error('OCR library unavailable'));
      };
      document.head.append(script);
    }).catch(error => {
      libraryPromise = undefined;
      throw error;
    });
    return libraryPromise;
  }

  function updateSelection() {
    const selected = Array.from(options.querySelectorAll('input:checked'));
    useButton.disabled = !selected.length;
    count.textContent = `${selected.length} of ${maxEntries} selected`;
    for (const option of options.querySelectorAll('input:not(:checked)')) {
      option.disabled = selected.length >= maxEntries;
    }
    return selected.map(option => option.value);
  }

  async function scan(file) {
    scanButton.disabled = true;
    results.hidden = true;
    message.textContent = 'Loading the scanner…';
    let worker;
    try {
      const ocr = await loadLibrary();
      worker = await new Promise((resolve, reject) => {
        ocr.createWorker('chi_sim', 1, {
          workerPath: source + 'worker.min.js',
          corePath: 'https://cdn.jsdelivr.net/npm/tesseract.js-core@6.0.0',
          errorHandler: reject
        }).then(resolve, reject);
      });
      message.textContent = 'Reading the photo…';
      const { data } = await worker.recognize(file, {}, { text: true, blocks: true });
      const candidates = scannedChineseEntries(data);
      rawText.textContent = data.text.trim();
      options.replaceChildren(...candidates.map(word => {
        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.value = word;
        const caption = document.createElement('span');
        caption.lang = 'zh-CN';
        caption.textContent = word;
        label.append(checkbox, caption);
        return label;
      }));
      updateSelection();
      results.hidden = !candidates.length && !rawText.textContent;
      message.textContent = candidates.length
        ? 'Select the words you want to practice.'
        : 'No Chinese words found. Try another photo or enter the words yourself.';
    } catch {
      message.textContent = 'Could not scan this photo. Try a clear JPG or PNG and check your connection.';
    } finally {
      scanButton.disabled = false;
      if (worker) await worker.terminate();
    }
  }

  scanButton.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', () => {
    const [file] = fileInput.files;
    if (file) scan(file);
    fileInput.value = '';
  });
  options.addEventListener('change', updateSelection);
  useButton.addEventListener('click', () => {
    input.value = updateSelection().join(' ');
    input.dispatchEvent(new Event('input', { bubbles: true }));
    results.hidden = true;
    message.textContent = 'Selected words are in the practice box.';
    input.focus();
  });
}
