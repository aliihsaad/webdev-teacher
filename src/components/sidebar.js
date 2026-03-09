import { getAllLessons, getModules } from '../lessons/index.js';
import {
  getDailyQuests,
  getGameProfile,
  getLearningStreak,
  getBossProgress,
  getPreferences,
  getProgress,
  getTodayGameStats,
  downloadExport,
  triggerImport,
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

    // Search & filter state
    this.searchQuery = '';
    this.filterMode = 'all'; // 'all' | 'completed' | 'incomplete'
    this._initSearch();
  }

  _initSearch() {
    const searchEl = document.getElementById('sidebar-search');
    if (!searchEl) return;

    searchEl.innerHTML = `
      <div class="search-container">
        <input type="text" id="sidebar-search-input" class="search-input"
          placeholder="Search lessons... (Ctrl+K)" autocomplete="off" />
        <div class="filter-chips">
          <button class="filter-chip active" data-filter="all">All</button>
          <button class="filter-chip" data-filter="completed">✓ Done</button>
          <button class="filter-chip" data-filter="incomplete">○ Todo</button>
        </div>
      </div>
    `;

    const input = document.getElementById('sidebar-search-input');
    input.addEventListener('input', (e) => {
      this.searchQuery = e.target.value.trim().toLowerCase();
      this.render();
    });

    searchEl.addEventListener('click', (e) => {
      const chip = e.target.closest('.filter-chip');
      if (chip) {
        this.filterMode = chip.dataset.filter;
        searchEl.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        this.render();
      }
    });
  }

  _filterLessons(lessons, progress) {
    let filtered = lessons;

    // Apply text search
    if (this.searchQuery) {
      filtered = filtered.filter(l =>
        l.title.toLowerCase().includes(this.searchQuery) ||
        l.description.toLowerCase().includes(this.searchQuery) ||
        l.module.toLowerCase().includes(this.searchQuery)
      );
    }

    // Apply completion filter
    if (this.filterMode === 'completed') {
      filtered = filtered.filter(l => progress[l.id]);
    } else if (this.filterMode === 'incomplete') {
      filtered = filtered.filter(l => !progress[l.id]);
    }

    return filtered;
  }

  _highlightMatch(text) {
    if (!this.searchQuery) return text;
    const regex = new RegExp(`(${this.searchQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<mark class="search-highlight">$1</mark>');
  }

  render() {
    const modules = getModules();
    const progress = getProgress();
    const lessons = getAllLessons();
    const filteredLessons = this._filterLessons(lessons, progress);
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
      const moduleLessons = filteredLessons.filter(l => l.module === mod.id);

      // Skip module if no lessons match
      if (moduleLessons.length === 0 && (this.searchQuery || this.filterMode !== 'all')) {
        return '';
      }

      const allModuleLessons = lessons.filter(l => l.module === mod.id);
      const completed = allModuleLessons.filter(l => progress[l.id]).length;
      const total = allModuleLessons.length;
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
            <span class="lesson-title">${this._highlightMatch(l.title)}</span>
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
      <div class="data-actions">
        <button class="data-btn" id="export-btn" title="Download your progress as a JSON file">Export</button>
        <button class="data-btn" id="import-btn" title="Import progress from a JSON file">Import</button>
      </div>
    `;

    // Bind export/import
    document.getElementById('export-btn')?.addEventListener('click', () => {
      downloadExport();
      this._showToast('Progress exported!');
    });
    document.getElementById('import-btn')?.addEventListener('click', () => {
      if (!confirm('This will overwrite your current progress. Continue?')) return;
      triggerImport((result) => {
        if (result.success) {
          this._showToast('Progress imported! Reloading...');
          setTimeout(() => window.location.reload(), 800);
        } else {
          this._showToast(result.error || 'Import failed.', true);
        }
      });
    });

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

  _showToast(message, isError = false) {
    const existing = document.querySelector('.sidebar-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `sidebar-toast ${isError ? 'toast-error' : 'toast-success'}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('visible'));
    setTimeout(() => {
      toast.classList.remove('visible');
      toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    }, 2500);
  }
}

export default Sidebar;
