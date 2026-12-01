const practiceVocabulary = new Map([
  ['卜', ['bǔ', 'to tell the future']], ['走', ['zǒu', 'to walk']], ['山', ['shān', 'mountain']], ['水', ['shuǐ', 'water']],
  ['上山', ['shàng shān', 'to go up a mountain']], ['打', ['dǎ', 'to hit']], ['老虎', ['lǎo hǔ', 'tiger']],
  ['山水', ['shān shuǐ', 'mountains and rivers']],
  ['力', ['lì', 'strength']], ['气', ['qì', 'air']], ['力气', ['lì qi', 'strength']],
  ['父', ['fù', 'father']], ['亲', ['qīn', 'close; dear']], ['父亲', ['fù qīn', 'father']],
  ['那', ['nà', 'that']], ['些', ['xiē', 'some']], ['那些', ['nà xiē', 'those']],
  ['重', ['zhòng', 'heavy']], ['量', ['liàng', 'amount']], ['重量', ['zhòng liàng', 'weight']],
  ['怎', ['zěn', 'how']], ['样', ['yàng', 'way; kind']], ['怎样', ['zěn yàng', 'how']],
  ['不', ['bù', 'not']], ['够', ['gòu', 'enough']], ['不够', ['bú gòu', 'not enough']],
  ['中', ['zhōng', 'middle']], ['国', ['guó', 'country']], ['中国', ['zhōng guó', 'China']],
  ['时', ['shí', 'time']], ['候', ['hòu', 'to wait']], ['时候', ['shí hou', 'time; when']],
  ['需', ['xū', 'to need']], ['要', ['yào', 'to want']], ['需要', ['xū yào', 'to need']],
  ['着', ['zháo / zhe', 'to catch; action marker']], ['急', ['jí', 'urgent; anxious']], ['着急', ['zháo jí', 'to be anxious']],
  ['疼', ['téng', 'to hurt']], ['痛', ['tòng', 'pain']], ['疼痛', ['téng tòng', 'pain; to ache']],
  ['停', ['tíng', 'to stop']], ['下', ['xià', 'down']], ['停下', ['tíng xià', 'to stop']],
  ['工', ['gōng', 'work']], ['具', ['jù', 'tool']], ['工具', ['gōng jù', 'tool']],
  ['森', ['sēn', 'dense woods']], ['林', ['lín', 'woods']], ['森林', ['sēn lín', 'forest']],
  ['肚', ['dù', 'belly']], ['子', ['zǐ', 'child']], ['肚子', ['dù zi', 'belly']],
  ['食', ['shí', 'food; to eat']], ['物', ['wù', 'thing']], ['食物', ['shí wù', 'food']],
  ['奇', ['qí', 'unusual']], ['怪', ['guài', 'strange']], ['奇怪', ['qí guài', 'strange']],
  ['受', ['shòu', 'to receive; to undergo']], ['骗', ['piàn', 'to trick']], ['受骗', ['shòu piàn', 'to be tricked']],
  ['愿', ['yuàn', 'to wish']], ['意', ['yì', 'meaning; intention']], ['愿意', ['yuàn yì', 'to be willing']],
  ['做', ['zuò', 'to do; to make']], ['事', ['shì', 'matter; task']], ['做事', ['zuò shì', 'to do things; to work']],
  ['小', ['xiǎo', 'small']], ['河', ['hé', 'river']], ['小河', ['xiǎo hé', 'small river']],
  ['突', ['tū', 'sudden']], ['然', ['rán', 'so; like that']], ['突然', ['tū rán', 'suddenly']],
  ['危', ['wēi', 'danger']], ['险', ['xiǎn', 'risk']], ['危险', ['wēi xiǎn', 'dangerous']],
  ['浅', ['qiǎn', 'shallow']], ['深', ['shēn', 'deep']],
  ['喜', ['xǐ', 'joy; to like']], ['欢', ['huān', 'joyful']], ['喜欢', ['xǐ huan', 'to like']],
  ['快', ['kuài', 'fast']], ['乐', ['lè', 'joy; happy']], ['快乐', ['kuài lè', 'happy']],
  ['关', ['guān', 'to close; to concern']], ['心', ['xīn', 'heart']], ['关心', ['guān xīn', 'to care about']],
  ['带', ['dài', 'to bring; to carry']], ['带着', ['dài zhe', 'carrying; with']]
]);

const contextVocabulary = new Map([
  ['着急:着', ['zháo', 'to be affected']],
  ['带着:着', ['zhe', 'marks an ongoing action']],
  ['肚子:子', ['zi', 'noun suffix']]
]);

function toneMarks(pinyin) {
  const marks = ['\u0304', '\u0301', '\u030c', '\u0300'];
  return pinyin.toLowerCase().replace(/([a-zü:]+)([1-5])/g, (_, letters, tone) => {
    const syllable = letters.replace(/u:|v/g, 'ü');
    let index = syllable.search(/[ae]/);
    if (index === -1) index = syllable.indexOf('ou');
    if (index === -1) index = Math.max(...Array.from(syllable.matchAll(/[iouü]/g), match => match.index));
    if (tone === '5' || index < 0) return syllable;
    return (syllable.slice(0, index + 1) + marks[Number(tone) - 1] + syllable.slice(index + 1)).normalize();
  });
}

let dictionaryRequest;

function dictionaryMeaning(entry) {
  return entry.english.find(gloss => !/^(?:variant of |old variant|surname |see |used in |CL:)/i.test(gloss));
}

function loadDictionary() {
  // CC-CEDICT, licensed CC BY-SA 4.0; see the dictionary attribution on the practice page.
  dictionaryRequest ??= fetch('https://cdn.jsdelivr.net/npm/cedict-json@1.3.20251213/cedict.json', {
    signal: AbortSignal.timeout(15000)
  }).then(response => {
    if (!response.ok) throw new Error('Could not load CC-CEDICT');
    return response.json();
  }).catch(error => {
    dictionaryRequest = null;
    throw error;
  });

  return dictionaryRequest;
}

async function loadVocabulary(items) {
  const needed = new Set(items.flatMap(item => [item, ...Array.from(item)]));
  for (const item of needed) if (practiceVocabulary.has(item)) needed.delete(item);
  if (!needed.size) return new Map();

  const vocabulary = new Map();
  for (const entry of await loadDictionary()) {
    const meaning = dictionaryMeaning(entry);
    if (!meaning) continue;
    for (const term of [entry.simplified, entry.traditional]) {
      if (needed.has(term) && !vocabulary.has(term)) {
        vocabulary.set(term, [toneMarks(entry.pinyin), meaning]);
      }
    }
  }
  return vocabulary;
}
