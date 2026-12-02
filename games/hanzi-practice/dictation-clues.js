const dictationCompounds = new Map([
  ['卜', ['萝卜', '占卜']], ['上', ['上学', '上山']], ['下', ['下雨', '下山']],
  ['口', ['门口', '开口']], ['目', ['目光', '目标']], ['中', ['中国', '中间']],
  ['山', ['上山', '高山']], ['左', ['左手', '左边']], ['右', ['右手', '右边']],
  ['十', ['十个', '十分']], ['个', ['一个', '几个']], ['小', ['小河', '小鸟']],
  ['大', ['大人', '大树']], ['手', ['小手', '手心']], ['五', ['五个', '五月']],
  ['在', ['现在', '正在']], ['不', ['不是', '不够']], ['只', ['一只', '只有']],
  ['女', ['女孩', '女生']], ['公', ['公园', '公共']], ['巴', ['尾巴', '下巴']],
  ['头', ['头发', '点头']], ['子', ['孩子', '本子']], ['生', ['生日', '学生']],
  ['白', ['白云', '白天']], ['立', ['立正', '站立']], ['二', ['二月', '第二']],
  ['三', ['三角', '三天']], ['四', ['四月', '四季']], ['六', ['六月', '六个']],
  ['七', ['七月', '七天']], ['八', ['八月', '八个']], ['九', ['九月', '九个']],
  ['去', ['过去', '回去']], ['门', ['开门', '门口']], ['共', ['一共', '共同']],
  ['加', ['加法', '加油']], ['比', ['比赛', '比较']], ['走', ['走路', '走开']],
  ['水', ['喝水', '水果']], ['力', ['力气', '用力']], ['气', ['天气', '空气']],
  ['浅', ['深浅', '浅水']], ['深', ['深夜', '深浅']],
]);

const dictationSentences = new Map([
  ['喜欢', '我喜欢看书。'], ['快乐', '祝你生日快乐！'], ['关心', '我关心我的朋友。'],
  ['带着', '她带着书包去学校。'], ['力气', '我有力气搬这本书。'], ['父亲', '我的父亲在做饭。'],
  ['那些', '那些花真漂亮。'], ['重量', '这个盒子的重量是多少？'],
  ['怎样', '你知道怎样走到学校吗？'], ['不够', '这些纸不够用。'], ['中国', '我住在中国。'],
  ['时候', '我有空的时候会画画。'], ['需要', '小花需要阳光。'], ['着急', '别着急，慢慢来。'],
  ['疼痛', '他腿上的疼痛减轻了。'], ['停下', '看到红灯要停下。'], ['工具', '锤子是一种工具。'],
  ['森林', '小鸟住在森林里。'], ['肚子', '我的肚子饿了。'], ['食物', '我们给小狗准备了食物。'],
  ['奇怪', '我听到一个奇怪的声音。'], ['受骗', '他差点儿受骗了。'], ['愿意', '我愿意帮你。'],
  ['做事', '做事要认真。'], ['小河', '村子旁边有一条小河。'], ['突然', '天空突然下起雨来。'],
  ['危险', '在马路上玩很危险。'], ['走路', '我走路去学校。'], ['银行', '妈妈去银行取钱。'],
  ['上山', '我们一起上山看日出。'], ['老虎', '那只老虎正在睡觉。'],
]);

async function loadDictationCompounds(words) {
  const wanted = new Set(words.filter(word => Array.from(word).length === 1 && !dictationCompounds.has(word)));
  const examples = new Map();
  if (!wanted.size) return examples;

  // Favor short compounds made of familiar characters. A clue can be omitted if none are found.
  for (const entry of await loadDictionary()) {
    const term = entry.simplified;
    const parts = Array.from(term);
    if (parts.length !== 2) continue;
    for (const character of parts) {
      if (!wanted.has(character) || parts[0] === parts[1]) continue;
      const other = parts.find(part => part !== character);
      if (!practiceVocabulary.has(other) || !dictionaryMeaning(entry)) continue;
      const matches = examples.get(character) ?? new Set();
      matches.add(term);
      examples.set(character, matches);
      if (matches.size === 2) wanted.delete(character);
    }
    if (!wanted.size) break;
  }
  return examples;
}

function maskDictationAnswer(text, word) {
  const answer = new Set(word);
  return Array.from(text, character => answer.has(character) ? '[　]' : character).join('');
}
