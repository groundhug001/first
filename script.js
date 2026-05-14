const translateButton = document.getElementById('translateButton');
const englishInput = document.getElementById('englishInput');
const translationResult = document.getElementById('translationResult');
const rootAnalysis = document.getElementById('rootAnalysis');
const resultBox = document.getElementById('resultBox');

const translations = {
  hello: '你好',
  world: '世界',
  this: '這個',
  is: '是',
  a: '一個',
  simple: '簡單的',
  website: '網站',
  english: '英文',
  translation: '翻譯',
  root: '字根',
  analysis: '分析',
  how: '如何',
  are: '是',
  you: '你',
  good: '好',
  morning: '早安',
  happy: '快樂',
  action: '動作',
  play: '玩',
  read: '讀',
  write: '寫',
  free: '自由',
  learn: '學習',
  student: '學生',
  teacher: '老師',
  computer: '電腦',
  science: '科學',
  love: '愛',
  life: '生命',
  music: '音樂',
  story: '故事',
  travel: '旅行'
};

const rootDictionary = {
  act: '做',
  form: '形',
  press: '壓',
  port: '攜帶',
  spect: '看',
  struct: '構造',
  ject: '投擲',
  simil: '相似',
  phon: '聲音',
  graph: '寫',
  scrib: '寫',
  script: '寫',
  dict: '說',
  tele: '遠',
  bio: '生物',
  auto: '自己',
  micro: '小',
  photo: '光',
  geo: '地',
  meter: '測量',
  logy: '學科',
  port: '攜帶',
  aqua: '水',
  therm: '熱',
  geo: '地'
};

const prefixes = ['trans', 'super', 'inter', 'under', 'over', 'auto', 'anti', 'pre', 'mis', 'dis', 'non', 'un', 're', 'in', 'im', 'sub'];
const suffixes = ['ness', 'ment', 'tion', 'sion', 'ity', 'able', 'ible', 'ous', 'ive', 'less', 'ful', 'ly', 'ed', 'ing', 'es', 's'];

function normalizeWord(word) {
  return word.toLowerCase().replace(/[^a-z]/g, '');
}

function translateWord(word) {
  return translations[word] || null;
}

function findPrefix(word) {
  for (const prefix of prefixes) {
    if (word.startsWith(prefix) && word.length > prefix.length + 2) {
      return prefix;
    }
  }
  return '';
}

function findSuffix(word) {
  for (const suffix of suffixes) {
    if (word.endsWith(suffix) && word.length > suffix.length + 2) {
      return suffix;
    }
  }
  return '';
}

function analyzeWord(word) {
  const cleanWord = normalizeWord(word);
  if (!cleanWord) {
    return null;
  }

  const translation = translateWord(cleanWord);
  const prefix = findPrefix(cleanWord);
  const suffix = findSuffix(cleanWord);

  let root = cleanWord;
  if (prefix) {
    root = root.slice(prefix.length);
  }
  if (suffix && root.length > suffix.length) {
    root = root.slice(0, -suffix.length);
  }

  const rootTranslation = rootDictionary[root] || translateWord(root) || '';

  return {
    original: word,
    clean: cleanWord,
    translation: translation || null,
    prefix: prefix || null,
    suffix: suffix || null,
    root,
    rootTranslation: rootTranslation || null
  };
}

function translateText(text) {
  return text.replace(/\b([A-Za-z']+)\b/g, (match) => {
    const key = normalizeWord(match);
    const exact = translateWord(key);
    if (exact) {
      return exact;
    }

    const analysis = analyzeWord(match);
    return analysis && analysis.rootTranslation ? analysis.rootTranslation : match;
  });
}

function createAnalysisHtml(words) {
  const items = words.map((word) => {
    const analysis = analyzeWord(word);
    if (!analysis) {
      return '';
    }

    const translations = [];
    if (analysis.translation) {
      translations.push(`單字翻譯：${analysis.translation}`);
    }
    if (analysis.prefix) {
      translations.push(`前綴：${analysis.prefix}`);
    }
    if (analysis.suffix) {
      translations.push(`後綴：${analysis.suffix}`);
    }
    if (analysis.root) {
      translations.push(`字根：${analysis.root}${analysis.rootTranslation ? `（${analysis.rootTranslation}）` : ''}`);
    }
    if (!analysis.translation && !analysis.rootTranslation && !analysis.prefix && !analysis.suffix) {
      translations.push('無法判斷翻譯，請使用更常見的單字。');
    }

    return `<li><strong>${analysis.original}</strong><br>${translations.join('，')}</li>`;
  }).filter(Boolean);

  if (items.length === 0) {
    return '<p>請輸入英文文字以進行分析。</p>';
  }

  return `<ul>${items.join('')}</ul>`;
}

function displayResult() {
  const text = englishInput.value.trim();
  if (!text) {
    translationResult.innerHTML = '<p>請先輸入英文文字。</p>';
    rootAnalysis.innerHTML = '';
    return;
  }

  const translatedText = translateText(text);
  translationResult.innerHTML = `<h3>中文翻譯</h3><p>${translatedText}</p>`;

  const wordMatches = text.match(/\b([A-Za-z']+)\b/g) || [];
  rootAnalysis.innerHTML = `<h3>字根分析</h3>${createAnalysisHtml(wordMatches)}`;
  resultBox.querySelector('p').textContent = '已完成翻譯與字根分析。';
}

translateButton.addEventListener('click', displayResult);
