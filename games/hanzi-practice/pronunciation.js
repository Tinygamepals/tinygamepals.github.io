function createPronunciationPractice(readEntries) {
  const listEditor = document.querySelector('#word-list');
  const input = listEditor.querySelector('textarea');
  const controls = document.querySelector('#audio-controls');
  const dictation = document.querySelector('#dictation');
  const recognition = document.querySelector('#recognition');
  const message = document.querySelector('#audio-status');
  const progress = document.querySelector('#dictation-progress');
  const next = document.querySelector('#dictation-next');
  const repeat = document.querySelector('#dictation-repeat');
  const edit = document.querySelector('#dictation-edit');
  const playAll = document.querySelector('#read-all');
  const stop = document.querySelector('#stop-reading');
  const wordButtons = document.querySelector('#word-buttons');
  const synthesis = window.speechSynthesis;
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
    const speech = new SpeechSynthesisUtterance(`${words[index]}。`);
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

  function update() {
    stopSpeaking();
    remaining = [];
    currentWord = undefined;
    dictationTotal = 0;
    listEditor.hidden = false;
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
      const reading = practiceVocabulary.get(word)?.[0];
      if (reading) pinyin.textContent = reading;
      else missingPinyin.push([word, pinyin]);
      button.append(pinyin, document.createTextNode(word));
      button.addEventListener('click', () => speak([word]));
      return button;
    }));
    if (missingPinyin.length) {
      loadVocabulary(missingPinyin.map(([word]) => word)).then(vocabulary => {
        for (const [word, label] of missingPinyin) {
          label.textContent = vocabulary.get(word)?.[0] ?? '';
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
      remaining = [...new Set(readEntries())];
      dictationTotal = remaining.length;
      if (!dictationTotal) return;
      listEditor.hidden = true;
      edit.hidden = false;
    } else if (!remaining.length) {
      stopSpeaking();
      progress.textContent = 'Dictation complete.';
      message.textContent = '';
      currentWord = undefined;
      repeat.disabled = true;
      next.textContent = 'Start again';
      return;
    }

    const index = Math.floor(Math.random() * remaining.length);
    [currentWord] = remaining.splice(index, 1);
    progress.textContent = `Word ${dictationTotal - remaining.length} of ${dictationTotal}`;
    next.textContent = remaining.length ? 'Next word' : 'Finish';
    repeat.disabled = false;
    speak([currentWord]);
  });

  repeat.addEventListener('click', () => speak([currentWord]));
  edit.addEventListener('click', () => {
    update();
    input.focus();
  });
  playAll.addEventListener('click', () => speak(readEntries()));
  stop.addEventListener('click', stopSpeaking);
  window.addEventListener('pagehide', stopSpeaking);
  return { show, update };
}
