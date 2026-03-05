import { getAllLessons, getModules } from '../lessons/index.js';

const DIFFICULTY_XP = { beginner: 10, intermediate: 20, advanced: 30 };

export function getDifficultyXp(difficulty) {
  return DIFFICULTY_XP[difficulty] || 10;
}

export function getXpForLesson(lesson) {
  return getDifficultyXp(lesson?.difficulty);
}

// Backward compat
export const XP_PER_LESSON = 10;

function isModuleComplete(moduleId, progress, lessons) {
  const moduleLessons = lessons.filter((lesson) => lesson.module === moduleId);
  return moduleLessons.length > 0 && moduleLessons.every((lesson) => progress[lesson.id]);
}

export function isModuleCompleted(moduleId, progress) {
  return isModuleComplete(moduleId, progress, getAllLessons());
}

export function getModuleFinalLessonId(moduleId) {
  const moduleLessons = getAllLessons().filter((lesson) => lesson.module === moduleId);
  const finalLesson = moduleLessons[moduleLessons.length - 1];
  return finalLesson?.id || null;
}

export function getGamificationState(progress, bonusXp = 0) {
  const lessons = getAllLessons();
  const completedLessons = lessons.filter((lesson) => progress[lesson.id]);
  const completedCount = completedLessons.length;

  // Sum XP per lesson difficulty instead of flat rate
  const lessonXp = completedLessons.reduce(
    (sum, lesson) => sum + getDifficultyXp(lesson.difficulty),
    0
  );

  // Module mastery badges
  const moduleBadges = getModules()
    .filter((module) => isModuleComplete(module.id, progress, lessons))
    .map((module) => ({
      id: `${module.id}-mastery`,
      label: `${module.label} Mastery`,
      icon: module.icon,
    }));

  // Difficulty-tier badges
  const difficultyBadges = [];
  const tiers = [
    { key: 'beginner', label: 'Beginner Master', icon: '\u{1F331}' },
    { key: 'intermediate', label: 'Intermediate Master', icon: '\u{1F525}' },
    { key: 'advanced', label: 'Advanced Master', icon: '\u{1F48E}' },
  ];
  for (const tier of tiers) {
    const tierLessons = lessons.filter(l => l.difficulty === tier.key);
    if (tierLessons.length > 0 && tierLessons.every(l => progress[l.id])) {
      difficultyBadges.push({
        id: `${tier.key}-complete`,
        label: tier.label,
        icon: tier.icon,
      });
    }
  }

  return {
    completedCount,
    xp: lessonXp + Math.max(0, bonusXp || 0),
    badges: [...moduleBadges, ...difficultyBadges],
  };
}

export function getBossChallenges(progress, bossProgress = {}) {
  const lessons = getAllLessons();

  return getModules().map((module) => {
    const moduleLessons = lessons.filter((lesson) => lesson.module === module.id);
    const finalLesson = moduleLessons[moduleLessons.length - 1];
    const unlocked = isModuleComplete(module.id, progress, lessons);
    const completed = !!bossProgress[module.id];

    return {
      moduleId: module.id,
      icon: module.icon,
      label: `${module.label} Boss`,
      unlocked,
      completed,
      finalLessonId: finalLesson?.id || null,
      description: finalLesson
        ? `Beat "${finalLesson.title}" on first try with no hints.`
        : 'No challenge available.',
    };
  });
}

export function getNewlyUnlockedModuleBadge(moduleId, progressBefore, progressAfter) {
  const lessons = getAllLessons();
  const module = getModules().find((item) => item.id === moduleId);
  if (!module) return null;

  const wasComplete = isModuleComplete(moduleId, progressBefore, lessons);
  const isCompleteNow = isModuleComplete(moduleId, progressAfter, lessons);

  if (!wasComplete && isCompleteNow) {
    return {
      id: `${module.id}-mastery`,
      label: `${module.label} Mastery`,
      icon: module.icon,
    };
  }

  return null;
}
