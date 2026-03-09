const STORAGE_KEY = 'webdev-teacher-progress';
const CODE_KEY = 'webdev-teacher-code';
const STREAK_KEY = 'webdev-teacher-streak';
const PREFERENCES_KEY = 'webdev-teacher-preferences';
const GAME_STATS_KEY = 'webdev-teacher-game-stats';
const GAME_PROFILE_KEY = 'webdev-teacher-game-profile';
const BOSS_KEY = 'webdev-teacher-boss';

function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function toUtcDayTimestamp(dateKey) {
  const [year, month, day] = String(dateKey).split('-').map(Number);
  if (!year || !month || !day) return null;
  return Date.UTC(year, month - 1, day);
}

function normalizeStreak(raw) {
  const current = Number.isFinite(raw?.current) && raw.current > 0
    ? Math.floor(raw.current)
    : 0;
  const best = Number.isFinite(raw?.best) && raw.best > 0
    ? Math.floor(raw.best)
    : 0;
  const lastDate = typeof raw?.lastDate === 'string' ? raw.lastDate : null;

  return {
    current,
    best: Math.max(best, current),
    lastDate,
  };
}

function normalizePreferences(raw) {
  const validUIModes = ['pro', 'playful'];
  const uiMode = validUIModes.includes(raw?.uiMode) ? raw.uiMode : 'pro';

  return {
    darkMode: !!raw?.darkMode,
    gameMode: !!raw?.gameMode,
    uiMode,
  };
}

function normalizeGameStats(raw, dateKey = getLocalDateKey()) {
  const shouldReset = raw?.date !== dateKey;
  const safe = shouldReset ? {} : (raw || {});

  return {
    date: dateKey,
    lessonsCompleted: Number.isFinite(safe.lessonsCompleted) ? Math.max(0, Math.floor(safe.lessonsCompleted)) : 0,
    noHintWins: Number.isFinite(safe.noHintWins) ? Math.max(0, Math.floor(safe.noHintWins)) : 0,
    firstTryWins: Number.isFinite(safe.firstTryWins) ? Math.max(0, Math.floor(safe.firstTryWins)) : 0,
  };
}

function normalizeGameProfile(raw) {
  const combo = Number.isFinite(raw?.combo) ? Math.max(0, Math.floor(raw.combo)) : 0;
  const bestCombo = Number.isFinite(raw?.bestCombo) ? Math.max(0, Math.floor(raw.bestCombo)) : 0;
  const bonusXp = Number.isFinite(raw?.bonusXp) ? Math.max(0, Math.floor(raw.bonusXp)) : 0;

  return {
    combo,
    bestCombo: Math.max(bestCombo, combo),
    bonusXp,
  };
}

function normalizeBoss(raw) {
  if (!raw || typeof raw !== 'object') return {};

  const cleaned = {};
  for (const [moduleId, completed] of Object.entries(raw)) {
    if (completed) cleaned[moduleId] = true;
  }
  return cleaned;
}

function evaluateDailyQuests(stats) {
  return [
    { id: 'lesson-1', label: 'Complete 1 lesson', value: stats.lessonsCompleted, target: 1 },
    { id: 'lesson-3', label: 'Complete 3 lessons', value: stats.lessonsCompleted, target: 3 },
    { id: 'no-hint-1', label: 'Win without hints', value: stats.noHintWins, target: 1 },
    { id: 'first-try-2', label: 'First try x2', value: stats.firstTryWins, target: 2 },
  ].map((quest) => ({
    ...quest,
    completed: quest.value >= quest.target,
    progressText: `${Math.min(quest.value, quest.target)}/${quest.target}`,
  }));
}

export function getProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

export function markCompleted(lessonId) {
  const progress = getProgress();
  progress[lessonId] = true;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function isCompleted(lessonId) {
  return !!getProgress()[lessonId];
}

export function getSavedCode(lessonId) {
  try {
    const all = JSON.parse(localStorage.getItem(CODE_KEY)) || {};
    return all[lessonId] || null;
  } catch {
    return null;
  }
}

export function saveCode(lessonId, code) {
  try {
    const all = JSON.parse(localStorage.getItem(CODE_KEY)) || {};
    all[lessonId] = code;
    localStorage.setItem(CODE_KEY, JSON.stringify(all));
  } catch {
    // ignore storage errors
  }
}

export function getPreferences() {
  try {
    const data = JSON.parse(localStorage.getItem(PREFERENCES_KEY)) || {};
    return normalizePreferences(data);
  } catch {
    return normalizePreferences({});
  }
}

export function updatePreferences(nextPartial) {
  const current = getPreferences();
  const next = normalizePreferences({ ...current, ...nextPartial });
  localStorage.setItem(PREFERENCES_KEY, JSON.stringify(next));
  return next;
}

export function getTodayGameStats(date = new Date()) {
  const todayKey = getLocalDateKey(date);

  try {
    const raw = JSON.parse(localStorage.getItem(GAME_STATS_KEY)) || {};
    const normalized = normalizeGameStats(raw, todayKey);
    if (normalized.date !== raw.date) {
      localStorage.setItem(GAME_STATS_KEY, JSON.stringify(normalized));
    }
    return normalized;
  } catch {
    return normalizeGameStats({}, todayKey);
  }
}

export function getDailyQuests(stats = null) {
  const effectiveStats = stats || getTodayGameStats();
  return evaluateDailyQuests(effectiveStats);
}

function getComboMultiplier(combo) {
  if (combo <= 1) return 1;
  return 1 + Math.min(1.5, (combo - 1) * 0.2);
}

export function getGameProfile() {
  try {
    const raw = JSON.parse(localStorage.getItem(GAME_PROFILE_KEY)) || {};
    return normalizeGameProfile(raw);
  } catch {
    return normalizeGameProfile({});
  }
}

export function getBossProgress() {
  try {
    const raw = JSON.parse(localStorage.getItem(BOSS_KEY)) || {};
    return normalizeBoss(raw);
  } catch {
    return {};
  }
}

export function markBossCompleted(moduleId) {
  if (!moduleId) return getBossProgress();
  const current = getBossProgress();
  current[moduleId] = true;
  localStorage.setItem(BOSS_KEY, JSON.stringify(current));
  return current;
}

export function recordGameWin({ usedHints, firstTry, baseXp = 10 }, date = new Date()) {
  const before = getTodayGameStats(date);
  const beforeQuests = evaluateDailyQuests(before);
  const profileBefore = getGameProfile();

  const after = {
    ...before,
    lessonsCompleted: before.lessonsCompleted + 1,
    noHintWins: before.noHintWins + (usedHints ? 0 : 1),
    firstTryWins: before.firstTryWins + (firstTry ? 1 : 0),
  };
  localStorage.setItem(GAME_STATS_KEY, JSON.stringify(after));

  const afterQuests = evaluateDailyQuests(after);
  const completedNow = afterQuests.filter((quest) => {
    const beforeQuest = beforeQuests.find((item) => item.id === quest.id);
    return quest.completed && !beforeQuest?.completed;
  });

  const nextCombo = firstTry ? profileBefore.combo + 1 : 0;
  const comboMultiplier = getComboMultiplier(nextCombo);
  const comboBonusXp = firstTry
    ? Math.round(baseXp * (comboMultiplier - 1))
    : 0;

  const profileAfter = {
    combo: nextCombo,
    bestCombo: Math.max(profileBefore.bestCombo, nextCombo),
    bonusXp: profileBefore.bonusXp + comboBonusXp,
  };
  localStorage.setItem(GAME_PROFILE_KEY, JSON.stringify(profileAfter));

  return {
    stats: after,
    quests: afterQuests,
    completedNow,
    combo: profileAfter.combo,
    bestCombo: profileAfter.bestCombo,
    comboMultiplier,
    comboBonusXp,
    bonusXpTotal: profileAfter.bonusXp,
  };
}

export function getLearningStreak() {
  try {
    const data = JSON.parse(localStorage.getItem(STREAK_KEY)) || {};
    return normalizeStreak(data);
  } catch {
    return normalizeStreak({});
  }
}

export function recordLearningDay(date = new Date()) {
  const streak = getLearningStreak();
  const todayKey = getLocalDateKey(date);

  // A learning action was already recorded for today.
  if (streak.lastDate === todayKey) {
    return {
      ...streak,
      updated: false,
      extended: false,
    };
  }

  let nextCurrent = 1;
  if (streak.lastDate) {
    const previousDay = toUtcDayTimestamp(streak.lastDate);
    const currentDay = toUtcDayTimestamp(todayKey);
    const diffDays = previousDay !== null && currentDay !== null
      ? Math.round((currentDay - previousDay) / (24 * 60 * 60 * 1000))
      : null;

    if (diffDays === 1) {
      nextCurrent = streak.current + 1;
    }
  }

  const next = {
    current: nextCurrent,
    best: Math.max(streak.best, nextCurrent),
    lastDate: todayKey,
  };

  localStorage.setItem(STREAK_KEY, JSON.stringify(next));

  return {
    ...next,
    updated: true,
    extended: nextCurrent > streak.current && streak.lastDate !== null,
  };
}

export function resetProgress() {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(CODE_KEY);
  localStorage.removeItem(STREAK_KEY);
  localStorage.removeItem(GAME_STATS_KEY);
  localStorage.removeItem(GAME_PROFILE_KEY);
  localStorage.removeItem(BOSS_KEY);
}

const ALL_KEYS = [STORAGE_KEY, CODE_KEY, STREAK_KEY, PREFERENCES_KEY, GAME_STATS_KEY, GAME_PROFILE_KEY, BOSS_KEY];

export function exportAllData() {
  const data = { _meta: { version: 1, exportedAt: new Date().toISOString() } };
  for (const key of ALL_KEYS) {
    try {
      const raw = localStorage.getItem(key);
      data[key] = raw ? JSON.parse(raw) : null;
    } catch {
      data[key] = null;
    }
  }
  return data;
}

export function importAllData(json) {
  if (!json || typeof json !== 'object') {
    return { success: false, error: 'Invalid data format.' };
  }
  if (!json._meta?.version) {
    return { success: false, error: 'Missing version metadata. This may not be a valid export.' };
  }

  for (const key of ALL_KEYS) {
    if (key in json && json[key] !== null) {
      try {
        localStorage.setItem(key, JSON.stringify(json[key]));
      } catch {
        // ignore storage errors
      }
    }
  }

  return { success: true };
}

export function downloadExport() {
  const data = exportAllData();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `webdev-teacher-backup-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function triggerImport(onComplete) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json';
  input.addEventListener('change', () => {
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const json = JSON.parse(reader.result);
        const result = importAllData(json);
        onComplete(result);
      } catch {
        onComplete({ success: false, error: 'Could not parse JSON file.' });
      }
    };
    reader.readAsText(file);
  });
  input.click();
}
