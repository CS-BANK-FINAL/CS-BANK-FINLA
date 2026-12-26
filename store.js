(function (global) {
  const THEME_KEY = 'arabic_exam_theme';
  const MISTAKES_KEY = 'arabic_exam_mistakes_v1';
  const HISTORY_KEY = 'arabic_exam_history_v1';

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage errors
    }
  }

  let theme = 'light';
  try {
    theme = localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    theme = 'light';
  }

  let mistakes = readJson(MISTAKES_KEY, {});
  let examHistory = readJson(HISTORY_KEY, []);

  function applyTheme(nextTheme) {
    theme = nextTheme === 'dark' ? 'dark' : 'light';
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }

  function getTheme() {
    return theme;
  }

  function toggleTheme() {
    applyTheme(theme === 'light' ? 'dark' : 'light');
    return theme;
  }

  function getMistakes() {
    return mistakes;
  }

  function getMistakeCount() {
    return Object.keys(mistakes).length;
  }

  function recordWrong(questionId) {
    const existing = mistakes[questionId];
    mistakes[questionId] = {
      questionId,
      wrongCount: existing ? existing.wrongCount + 1 : 1,
      consecutiveCorrect: 0,
      lastMissedAt: Date.now(),
    };
    writeJson(MISTAKES_KEY, mistakes);
  }

  function recordWrongBatch(questionIds) {
    if (!questionIds || questionIds.length === 0) return;
    const now = Date.now();
    for (let i = 0; i < questionIds.length; i++) {
      const id = questionIds[i];
      const existing = mistakes[id];
      mistakes[id] = {
        questionId: id,
        wrongCount: existing ? existing.wrongCount + 1 : 1,
        consecutiveCorrect: 0,
        lastMissedAt: now,
      };
    }
    writeJson(MISTAKES_KEY, mistakes);
  }

  function recordMistakeCorrect(questionId) {
    const existing = mistakes[questionId];
    if (!existing) return 'progress';
    const nextStreak = existing.consecutiveCorrect + 1;
    if (nextStreak >= 2) {
      delete mistakes[questionId];
      writeJson(MISTAKES_KEY, mistakes);
      return 'mastered';
    }
    mistakes[questionId] = {
      ...existing,
      consecutiveCorrect: nextStreak,
    };
    writeJson(MISTAKES_KEY, mistakes);
    return 'progress';
  }

  function dismissMistake(questionId) {
    if (!mistakes[questionId]) return;
    delete mistakes[questionId];
    writeJson(MISTAKES_KEY, mistakes);
  }

  function clearMistakes() {
    mistakes = {};
    writeJson(MISTAKES_KEY, mistakes);
  }

  function getExamHistory() {
    return examHistory;
  }

  function addExamHistory(item) {
    examHistory = [
      {
        id: 'exam-' + Date.now(),
        date: Date.now(),
        total: item.total,
        correct: item.correct,
        percentage: item.percentage,
        timed: item.timed,
      },
      ...examHistory.slice(0, 19),
    ];
    writeJson(HISTORY_KEY, examHistory);
  }

  applyTheme(theme);

  global.APP_STORE = {
    getTheme,
    toggleTheme,
    getMistakes,
    getMistakeCount,
    recordWrong,
    recordWrongBatch,
    recordMistakeCorrect,
    dismissMistake,
    clearMistakes,
    getExamHistory,
    addExamHistory,
  };
})(window);
