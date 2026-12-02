let exampleCorpusRequest;

function loadExampleCorpus() {
  exampleCorpusRequest ??= fetch('./data/examples.json', { signal: AbortSignal.timeout(15000) })
    .then(response => {
      if (!response.ok) throw new Error('Could not load the example sentence corpus');
      return response.json();
    }).catch(error => {
      exampleCorpusRequest = undefined;
      throw error;
    });
  return exampleCorpusRequest;
}

function containsExampleWord(sentence, word, segmenter) {
  const start = sentence.indexOf(word);
  if (start < 0 || (sentence.replaceAll(word, '').match(/[\p{Unified_Ideograph}]/gu) ?? []).length < 2) {
    return false;
  }
  if (!segmenter) return true;

  const boundaries = new Set(Array.from(segmenter.segment(sentence), part => part.index));
  boundaries.add(sentence.length);
  for (let index = start; index >= 0; index = sentence.indexOf(word, index + 1)) {
    if (boundaries.has(index) && boundaries.has(index + word.length)) return true;
  }
  return false;
}

async function loadPracticeExamples(words) {
  const singles = new Set(words.filter(word => Array.from(word).length === 1));
  const phrases = [...new Set(words)].filter(word => !singles.has(word));
  const examples = new Map();
  if (!phrases.length && !singles.size) return examples;

  const [corpus, dictionary] = await Promise.all([
    loadExampleCorpus().catch(() => []),
    singles.size ? loadDictionary().catch(() => []) : [],
  ]);
  const segmenter = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter('zh-CN', { granularity: 'word' })
    : null;
  for (const phrase of phrases) {
    const match = corpus.find(([, sentence]) => containsExampleWord(sentence, phrase, segmenter));
    if (match) examples.set(phrase, [match[1]]);
  }

  if (!singles.size) return examples;
  const occurrences = new Map();
  for (const [, sentence] of corpus) {
    const characters = Array.from(sentence);
    for (let i = 1; i < characters.length; i += 1) {
      const left = characters[i - 1];
      const right = characters[i];
      if (left === right || (!singles.has(left) && !singles.has(right))) continue;
      const term = left + right;
      occurrences.set(term, (occurrences.get(term) ?? 0) + 1);
    }
  }

  const candidates = new Map();
  for (const entry of dictionary) {
    const term = entry.simplified;
    const count = occurrences.get(term);
    if (!count || !dictionaryMeaning(entry)) continue;
    for (const character of term) {
      if (!singles.has(character)) continue;
      const terms = candidates.get(character) ?? new Map();
      terms.set(term, count);
      candidates.set(character, terms);
    }
  }
  for (const [character, terms] of candidates) {
    examples.set(character, [...terms.keys()].sort((a, b) => terms.get(b) - terms.get(a)).slice(0, 2));
  }
  return examples;
}

function maskDictationAnswer(text, word) {
  const answer = new Set(word);
  return Array.from(text, character => answer.has(character) ? '[　]' : character).join('');
}
