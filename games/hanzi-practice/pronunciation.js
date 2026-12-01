function whiteEgretReading(word) {
  const phrase = word.match(/^一行白[鹭鷺](上青天)?$/u);
  if (!phrase) return null;

  // Web Speech has no portable phoneme override. 航 fixes the reading of 行 in this line.
  return {
    pinyin: phrase[1] ? 'yì háng bái lù shàng qīng tiān' : 'yì háng bái lù',
    spoken: word.replace('行', '航')
  };
}

function createPronunciationPractice(readEntries, saveRun) {
  const listEditor = document.querySelector('#word-list');
  const input = listEditor.querySelector('textarea');
  const historyPanel = document.querySelector('#practice-history');
  const controls = document.querySelector('#audio-controls');
  const dictation = document.querySelector('#dictation');
  const recognition = document.querySelector('#recognition');
  const message = document.querySelector('#audio-status');
  const instructions = document.querySelector('#dictation-instructions');
  const progress = document.querySelector('#dictation-progress');
  const next = document.querySelector('#dictation-next');
  const repeat = document.querySelector('#dictation-repeat');
  const edit = document.querySelector('#dictation-edit');
  const checkAnswers = document.querySelector('#check-answers');
  const review = document.querySelector('#dictation-review');
  const answers = document.querySelector('#dictation-answers');
  const copyMissed = document.querySelector('#copy-missed');
  const copyStatus = document.querySelector('#copy-status');
  const missedWords = document.querySelector('#missed-words');
  const missed = new Set();
  let copyVersion = 0;
  const dictatedWords = [];
  const playAll = document.querySelector('#read-all');
  const stop = document.querySelector('#stop-reading');
  const wordButtons = document.querySelector('#word-buttons');
  const synthesis = window.speechSynthesis;
  const segmenter = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter('zh-CN', { granularity: 'word' })
    : null;
  let remaining = [];
  let currentWord;
  let dictationTotal = 0;
  let utterance;

  function stopSpeaking() {
    if (!utterance) return;
    utterance = undefined;
    synthesis.cancel();
    stop.disabled = true;
  }

  function speak(words, index = 0) {
    stopSpeaking();
    if (!words[index]) return;
    if (!synthesis || !window.SpeechSynthesisUtterance) {
      message.textContent = 'This browser does not support spoken pronunciation.';
      return;
    }

    const voices = synthesis.getVoices();
    const mandarin = voices.filter(voice => /^(?:zh|cmn)(?:[-_](?:hans|hant))?(?:[-_](?:cn|sg|tw))?$/i.test(voice.lang));
    const voice = mandarin.find(option => /[-_]cn$/i.test(option.lang)) ?? mandarin[0];
    if (voices.length && !voice) {
      message.textContent = 'Add a Mandarin Chinese voice in your device settings to hear the words.';
      return;
    }

    message.textContent = '';
    const word = words[index];
    const spoken = whiteEgretReading(word)?.spoken ?? word;
    const speech = new SpeechSynthesisUtterance(`${spoken}。`);
    speech.lang = voice?.lang ?? 'zh-CN';
    if (voice) speech.voice = voice;
    speech.rate = 0.34;
    utterance = speech;
    speech.onend = () => {
      if (utterance !== speech) return;
      utterance = undefined;
      if (index + 1 < words.length) speak(words, index + 1);
      else stop.disabled = true;
    };
    speech.onerror = () => {
      if (utterance !== speech) return;
      utterance = undefined;
      stop.disabled = true;
      message.textContent = 'Could not play the word. Check that a Mandarin voice is available on your device.';
    };
    try {
      synthesis.speak(speech);
      if (!recognition.hidden) stop.disabled = false;
    } catch {
      speech.onerror();
    }
  }

  function phraseReading(word, parts, vocabulary) {
    const lookup = term => (practiceVocabulary.get(term) ?? vocabulary?.get(term))?.[0];
    const whole = lookup(word);
    if (whole) return whole;

    const syllables = parts.flatMap(part => {
      const reading = lookup(part);
      return reading ? [reading] : Array.from(part, lookup);
    });
    return syllables.every(Boolean) ? syllables.join(' ') : '';
  }

  function resetCopy() {
    copyVersion += 1;
    copyStatus.textContent = '';
    missedWords.value = '';
    missedWords.hidden = true;
    copyMissed.disabled = !missed.size;
  }

  function resetAnswers() {
    dictatedWords.length = 0;
    answers.replaceChildren();
    review.hidden = true;
    missed.clear();
    resetCopy();
    checkAnswers.hidden = true;
    checkAnswers.setAttribute('aria-expanded', 'false');
    checkAnswers.textContent = 'Check answers';
  }

  function update() {
    stopSpeaking();
    remaining = [];
    currentWord = undefined;
    dictationTotal = 0;
    resetAnswers();
    listEditor.hidden = false;
    historyPanel.hidden = false;
    instructions.hidden = false;
    progress.textContent = '';
    message.textContent = '';
    next.textContent = 'Start dictation';
    repeat.disabled = true;
    edit.hidden = true;
    stop.disabled = true;

    const words = readEntries();
    message.textContent = input.validationMessage;
    next.disabled = !words.length;
    playAll.disabled = !words.length;
    wordButtons.replaceChildren();
    if (recognition.hidden) return;
    const missingPinyin = [];
    wordButtons.replaceChildren(...words.map(word => {
      const button = document.createElement('button');
      button.type = 'button';
      button.lang = 'zh-CN';
      const pinyin = document.createElement('span');
      pinyin.className = 'word-pinyin';
      pinyin.lang = 'zh-Latn';
      pinyin.setAttribute('aria-hidden', 'true');
      const parts = segmenter
        ? Array.from(segmenter.segment(word), item => item.segment)
        : Array.from(word);
      const contextReading = whiteEgretReading(word);
      pinyin.textContent = contextReading?.pinyin ?? phraseReading(word, parts);
      if (!contextReading && !practiceVocabulary.has(word)) missingPinyin.push({ word, parts, label: pinyin });
      button.append(pinyin, document.createTextNode(word));
      button.addEventListener('click', () => {
        saveRun('recognition', words);
        speak([word]);
      });
      return button;
    }));
    if (missingPinyin.length) {
      const terms = missingPinyin.flatMap(({ word, parts }) => [word, ...parts]);
      loadVocabulary(terms).then(vocabulary => {
        for (const { word, parts, label } of missingPinyin) {
          label.textContent = phraseReading(word, parts, vocabulary);
        }
      }).catch(() => {});
    }
  }

  function show(activity) {
    controls.hidden = activity === 'worksheets';
    dictation.hidden = activity !== 'dictation';
    recognition.hidden = activity !== 'recognition';
    update();
  }

  next.addEventListener('click', () => {
    if (!currentWord) {
      const words = readEntries();
      remaining = [...new Set(words)];
      dictationTotal = remaining.length;
      if (!dictationTotal) return;
      saveRun('dictation', words);
      resetAnswers();
      listEditor.hidden = true;
      historyPanel.hidden = true;
      instructions.hidden = false;
      edit.hidden = false;
    } else if (!remaining.length) {
      stopSpeaking();
      instructions.hidden = true;
      progress.textContent = '🎉 Congrats! You finished the dictation!';
      message.textContent = '';
      currentWord = undefined;
      repeat.disabled = true;
      next.textContent = 'Start again';
      checkAnswers.hidden = false;
      return;
    }

    const index = Math.floor(Math.random() * remaining.length);
    [currentWord] = remaining.splice(index, 1);
    dictatedWords.push(currentWord);
    progress.textContent = `Word ${dictatedWords.length} of ${dictationTotal}`;
    next.textContent = remaining.length ? 'Next word' : 'Finish';
    repeat.disabled = false;
    speak([currentWord]);
  });

  checkAnswers.addEventListener('click', () => {
    const show = review.hidden;
    if (show && !answers.childElementCount) {
      answers.replaceChildren(...dictatedWords.map(word => {
        const item = document.createElement('li');
        const mark = document.createElement('button');
        mark.type = 'button';
        mark.textContent = word;
        mark.setAttribute('aria-pressed', 'false');
        mark.addEventListener('click', () => {
          if (missed.has(word)) missed.delete(word);
          else missed.add(word);
          mark.setAttribute('aria-pressed', String(missed.has(word)));
          resetCopy();
        });
        item.append(mark);
        return item;
      }));
    }
    review.hidden = !show;
    checkAnswers.setAttribute('aria-expanded', String(show));
    checkAnswers.textContent = show ? 'Hide answers' : 'Check answers';
  });
  copyMissed.addEventListener('click', async () => {
    const text = dictatedWords.filter(word => missed.has(word)).join(' ');
    if (!text) return;
    const version = ++copyVersion;
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(text);
      if (version === copyVersion) copyStatus.textContent = 'Missed words copied.';
    } catch {
      if (version !== copyVersion || review.hidden) return;
      missedWords.value = text;
      missedWords.hidden = false;
      missedWords.focus();
      missedWords.select();
      copyStatus.textContent = 'Select and copy these missed words.';
    }
  });
  repeat.addEventListener('click', () => speak([currentWord]));
  edit.addEventListener('click', () => {
    update();
    input.focus();
  });
  playAll.addEventListener('click', () => {
    const words = readEntries();
    saveRun('recognition', words);
    speak(words);
  });
  stop.addEventListener('click', stopSpeaking);
  window.addEventListener('pagehide', stopSpeaking);
  return { show, update };
}
