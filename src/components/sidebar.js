import { getAllLessons, getModules } from '../lessons/index.js';
import {
  getDailyQuests,
  getGameProfile,
  getLearningStreak,
  getBossProgress,
  getPreferences,
  getProgress,
  getTodayGameStats,
} from '../utils/storage.js';
import { getBossChallenges, getGamificationState } from '../utils/gamification.js';

const DIFFICULTY_LABELS = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };

class Sidebar {
  constructor(moduleListEl, progressEl, onLessonSelect) {
    this.moduleListEl = moduleListEl;
    this.progressEl = progressEl;
    this.onLessonSelect = onLessonSelect;
    this.activeLesson = null;
    this._bound = false;
  }

  render() {
    const modules = getModules();
    const progress = getProgress();
    const lessons = getAllLessons();
    const totalCompleted = lessons.filter(l => progress[l.id]).length;
    const gameProfile = getGameProfile();
    const gamification = getGamificationState(progress, gameProfile.bonusXp);
    const streak = getLearningStreak();
    const streakDaysLabel = `${streak.current} day${streak.current === 1 ? '' : 's'} streak`;
    const preferences = getPreferences();
    const gameMode = preferences.gameMode;
    const quests = gameMode ? getDailyQuests(getTodayGameStats()) : [];
    const bossChallenges = gameMode ? getBossChallenges(progress, getBossProgress()) : [];

    this.moduleListEl.innerHTML = modules.map(mod => {
      const moduleLessons = lessons.filter(l => l.module === mod.id);
      const completed = moduleLessons.filter(l => progress[l.id]).length;
      const total = moduleLessons.length;
      const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

      // Group lessons by difficulty
      const grouped = { beginner: [], intermediate: [], advanced: [] };
      moduleLessons.forEach(l => {
        const diff = l.difficulty || 'beginner';
        if (grouped[diff]) grouped[diff].push(l);
      });

      let lessonListHtml = '';
      for (const [diff, diffLessons] of Object.entries(grouped)) {
        if (diffLessons.length === 0) continue;
        lessonListHtml += `<li class="difficulty-divider difficulty-divider-${diff}">${DIFFICULTY_LABELS[diff]}</li>`;
        lessonListHtml += diffLessons.map(l => `
          <li class="lesson-item ${progress[l.id] ? 'completed' : ''} ${this.activeLesson === l.id ? 'active' : ''}"
              data-lesson="${l.id}">
            <span class="lesson-check">${progress[l.id] ? '&#10003;' : '&#9675;'}</span>
            <span class="difficulty-dot difficulty-${diff}" title="${DIFFICULTY_LABELS[diff]}"></span>
            <span class="lesson-title">${l.title}</span>
          </li>
        `).join('');
      }

      return `
        <div class="module-group" data-module="${mod.id}">
          <div class="module-header">
            <span class="module-icon">${mod.icon}</span>
            <span class="module-name">${mod.label}</span>
            <span class="module-progress">${pct}%</span>
          </div>
          <ul class="lesson-list">
            ${lessonListHtml}
          </ul>
        </div>
      `;
    }).join('');

    // Overall progress
    const totalPct = lessons.length > 0 ? Math.round((totalCompleted / lessons.length) * 100) : 0;
    this.progressEl.innerHTML = `
      <div class="progress-label">
        <span>Overall Progress</span>
        <span>${totalCompleted}/${lessons.length}</span>
      </div>
      <div class="progress-bar-container">
        <div class="progress-bar-fill" style="width: ${totalPct}%"></div>
      </div>
      <div class="xp-row">
        <span class="xp-pill">${gamification.xp} XP</span>
        <span class="xp-meta">${gamification.completedCount} lessons done</span>
      </div>
      ${gameProfile.bonusXp > 0 ? `<div class="xp-bonus">Combo Bonus +${gameProfile.bonusXp} XP</div>` : ''}
      <div class="streak-row">
        <span class="streak-pill">${streakDaysLabel}</span>
        <span class="streak-meta">Best ${streak.best}</span>
      </div>
      <div class="badge-list">
        ${gamification.badges.length > 0
          ? gamification.badges.map((badge) => `<span class="badge-item">${badge.icon} ${badge.label}</span>`).join('')
          : '<span class="badge-empty">No badges yet</span>'}
      </div>
      ${gameMode ? `
      <div class="quest-panel">
        <div class="quest-title">Daily Quests</div>
        <div class="quest-list">
          ${quests.map((quest) => `
            <div class="quest-item ${quest.completed ? 'done' : ''}">
              <span class="quest-mark">${quest.completed ? '&#10003;' : '&#9675;'}</span>
              <span class="quest-name">${quest.label}</span>
              <span class="quest-progress">${quest.progressText}</span>
            </div>
          `).join('')}
        </div>
        <div class="combo-row">
          <span class="combo-pill">Combo x${gameProfile.combo > 0 ? gameProfile.combo : 1}</span>
          <span class="combo-meta">Best x${gameProfile.bestCombo > 0 ? gameProfile.bestCombo : 1}</span>
        </div>
      </div>
      <div class="quest-panel boss-panel">
        <div class="quest-title">Boss Challenges</div>
        <div class="quest-list">
          ${bossChallenges.map((boss) => `
            <div class="quest-item ${boss.completed ? 'done' : ''} ${!boss.unlocked ? 'locked' : ''}">
              <span class="quest-mark">${boss.completed ? '&#10003;' : (boss.unlocked ? '&#9675;' : '&#128274;')}</span>
              <span class="quest-name">${boss.label}</span>
              <span class="quest-progress">${boss.completed ? 'Done' : (boss.unlocked ? 'Ready' : 'Locked')}</span>
            </div>
          `).join('')}
        </div>
      </div>` : ''}
    `;

    // Bind click events (only once)
    if (!this._bound) {
      this._bound = true;
      this.moduleListEl.addEventListener('click', (e) => {
        const item = e.target.closest('.lesson-item');
        if (item) {
          this.activeLesson = item.dataset.lesson;
          this.onLessonSelect(item.dataset.lesson);
          this.render();
        }
      });
    }
  }
}

export default Sidebar;
