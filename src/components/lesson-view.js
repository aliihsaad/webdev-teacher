import { getNextLesson } from '../lessons/index.js';

class LessonView {
  constructor(elements, onNextLesson) {
    this.els = elements;
    this.onNextLesson = onNextLesson;
    this.onApplySolution = null; // callback to apply solution to editor
    this.currentLesson = null;
    this.hintsRevealed = 0;
    this.failedAttempts = 0;
    this.solutionViewed = false;
  }

  load(lesson) {
    this.currentLesson = lesson;
    this.hintsRevealed = 0;
    this.failedAttempts = 0;
    this.solutionViewed = false;

    const diffLabel = (lesson.difficulty || 'beginner').charAt(0).toUpperCase() + (lesson.difficulty || 'beginner').slice(1);
    this.els.header.innerHTML = `
      <div class="lesson-badges">
        <span class="lesson-badge">${lesson.module.toUpperCase()}</span>
        <span class="lesson-badge difficulty-badge-${lesson.difficulty || 'beginner'}">${diffLabel}</span>
      </div>
      <h2>${lesson.title}</h2>
      <p class="lesson-desc">${lesson.description}</p>
    `;

    this.els.theory.innerHTML = `<div class="theory-content">${lesson.theory}</div>`;

    this.els.instructions.innerHTML = `
      <h3>Challenge</h3>
      <ol class="instructions-list">
        ${lesson.instructions.map(i => `<li>${i}</li>`).join('')}
      </ol>
    `;

    this.els.hints.innerHTML = lesson.hints.length > 0
      ? `
        <p class="hint-intro">Need help? Hints get stronger from clue to near-solution.</p>
        <button class="hint-btn" id="show-hint-btn">Show ${this._getHintStepLabel(0)} (${lesson.hints.length} available)</button>
        <div id="hints-list"></div>
      `
      : '';

    this.els.feedback.innerHTML = '';

    const hintBtn = document.getElementById('show-hint-btn');
    if (hintBtn) {
      hintBtn.addEventListener('click', () => this._revealNextHint());
    }
  }

  _revealNextHint() {
    if (!this.currentLesson || this.hintsRevealed >= this.currentLesson.hints.length) return;
    const list = document.getElementById('hints-list');
    const hint = this._buildHint(this.hintsRevealed);
    const div = document.createElement('div');
    div.className = `hint-item hint-level-${hint.level}`;
    div.innerHTML = `
      <div class="hint-level">${hint.title}</div>
      <div class="hint-content">${hint.content}</div>
    `;
    list.appendChild(div);
    this.hintsRevealed++;

    const btn = document.getElementById('show-hint-btn');
    const remaining = this.currentLesson.hints.length - this.hintsRevealed;
    btn.textContent = remaining > 0
      ? `Show ${this._getHintStepLabel(this.hintsRevealed)} (${remaining} remaining)`
      : 'No more hints';
    btn.disabled = remaining === 0;
  }

  _getHintStepLabel(index) {
    if (index <= 0) return 'Level 1 Hint';
    if (index === 1) return 'Level 2 Hint';
    return 'Level 3 Hint';
  }

  _buildHint(index) {
    const rawHint = this.currentLesson.hints[index];
    const defaultLevel = Math.min(index + 1, 3);
    const fallbackTitle = this._getHintStepLabel(index);

    if (typeof rawHint === 'string') {
      return {
        title: fallbackTitle,
        content: rawHint,
        level: defaultLevel,
      };
    }

    return {
      title: rawHint?.title || fallbackTitle,
      content: rawHint?.content || '',
      level: rawHint?.level || defaultLevel,
    };
  }

  getHintsRevealed() {
    return this.hintsRevealed;
  }

  showFeedback(passed, messages, meta = {}) {
    const nextLesson = this.currentLesson ? getNextLesson(this.currentLesson.id) : null;

    if (passed) {
      const xpLine = meta.xpEarned
        ? `<p class="feedback-xp">+${meta.xpEarned} XP earned</p>`
        : '<p class="feedback-note">Lesson already completed. Keep experimenting.</p>';
      const streakLine = meta.streak
        ? `<p class="feedback-streak">${this._formatStreakMessage(meta.streak)}</p>`
        : '';
      const gameLine = meta.game
        ? `<p class="feedback-game">${this._formatGameSummary(meta.game)}</p>`
        : '';
      const questLine = meta.game?.completedNow?.length
        ? `<p class="feedback-quest">Quest unlocked: ${meta.game.completedNow.map((quest) => quest.label).join(', ')}</p>`
        : '';
      const bossLine = meta.bossCompleted
        ? `<p class="feedback-boss">${this._formatBossMessage(meta.bossCompleted)}</p>`
        : '';
      const badgeLine = meta.badgeUnlocked
        ? `<p class="feedback-badge">Badge unlocked: ${meta.badgeUnlocked.icon} ${meta.badgeUnlocked.label}</p>`
        : '';

      this.els.feedback.innerHTML = `
        <div class="feedback success">
          <p class="feedback-title">All checks passed! Great job!</p>
          ${xpLine}
          ${streakLine}
          ${gameLine}
          ${questLine}
          ${bossLine}
          ${badgeLine}
          ${nextLesson ? `<button class="next-lesson-btn" id="next-lesson-btn">Next Lesson &rarr;</button>` : '<p style="margin-top:0.5rem">You completed all lessons!</p>'}
        </div>
      `;
      const nextBtn = document.getElementById('next-lesson-btn');
      if (nextBtn && this.onNextLesson) {
        nextBtn.addEventListener('click', () => this.onNextLesson(nextLesson.id));
      }
    } else {
      this.failedAttempts++;
      const hasSolution = this.currentLesson?.solution;
      const showSolutionBtn = this.failedAttempts >= 2 && hasSolution && !this.solutionViewed;

      this.els.feedback.innerHTML = `
        <div class="feedback error">
          <p>Not quite yet. Check these:</p>
          <ul>${messages.map(m => `<li>${m}</li>`).join('')}</ul>
          ${showSolutionBtn ? `
            <button class="solution-reveal-btn" id="show-solution-btn">
              Show Solution <span class="solution-penalty">(no XP for this lesson)</span>
            </button>
          ` : ''}
          ${this.solutionViewed ? '<p class="solution-viewed-note">Solution was viewed — XP will not be awarded.</p>' : ''}
        </div>
      `;

      if (showSolutionBtn) {
        document.getElementById('show-solution-btn')?.addEventListener('click', () => this._showSolutionModal());
      }
    }
  }

  _showSolutionModal() {
    this.solutionViewed = true;
    const solution = this.currentLesson.solution;

    // Build code preview for each tab that has content
    const tabs = [];
    if (solution.html) tabs.push({ label: 'HTML', code: solution.html });
    if (solution.css) tabs.push({ label: 'CSS', code: solution.css });
    if (solution.js) tabs.push({ label: 'JS', code: solution.js });

    const overlay = document.createElement('div');
    overlay.className = 'solution-overlay';
    overlay.innerHTML = `
      <div class="solution-panel">
        <div class="solution-header">
          <h3>Solution</h3>
          <span class="solution-warning">⚠ XP will not be awarded for this lesson</span>
          <button class="solution-close-btn" aria-label="Close">&times;</button>
        </div>
        <div class="solution-tabs">
          ${tabs.map((t, i) => `<button class="solution-tab ${i === 0 ? 'active' : ''}" data-idx="${i}">${t.label}</button>`).join('')}
        </div>
        <div class="solution-code-area">
          ${tabs.map((t, i) => `<pre class="solution-code-block ${i === 0 ? 'active' : ''}" data-idx="${i}"><code>${this._escapeHtml(t.code)}</code></pre>`).join('')}
        </div>
        <div class="solution-actions">
          <button class="btn btn-secondary" id="solution-close-action">Close</button>
          <button class="btn btn-primary" id="solution-apply-btn">Apply to Editor</button>
        </div>
      </div>
    `;

    // Tab switching
    overlay.querySelectorAll('.solution-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        overlay.querySelectorAll('.solution-tab').forEach(t => t.classList.remove('active'));
        overlay.querySelectorAll('.solution-code-block').forEach(b => b.classList.remove('active'));
        tab.classList.add('active');
        overlay.querySelector(`.solution-code-block[data-idx="${tab.dataset.idx}"]`)?.classList.add('active');
      });
    });

    // Close
    const closeModal = () => {
      overlay.classList.remove('visible');
      overlay.addEventListener('transitionend', () => overlay.remove(), { once: true });
    };
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay || e.target.closest('.solution-close-btn')) closeModal();
    });
    overlay.querySelector('#solution-close-action')?.addEventListener('click', closeModal);

    // Apply solution
    overlay.querySelector('#solution-apply-btn')?.addEventListener('click', () => {
      if (this.onApplySolution && this.currentLesson?.solution) {
        this.onApplySolution(this.currentLesson.solution);
      }
      closeModal();
    });

    // Escape key
    const onEsc = (e) => {
      if (e.key === 'Escape') { closeModal(); document.removeEventListener('keydown', onEsc); }
    };
    document.addEventListener('keydown', onEsc);

    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('visible'));

    // Re-render feedback to update state
    this.showFeedback(false, []);
  }

  _escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  _formatGameSummary(game) {
    const perks = [];
    if (game.firstTry) perks.push('first try');
    if (!game.usedHints) perks.push('no hints');
    const perksLine = perks.length > 0 ? perks.join(' + ') : 'keep going';
    const multiplier = Number.isFinite(game.comboMultiplier) ? `x${game.comboMultiplier.toFixed(1)}` : 'x1.0';
    const bonusLine = game.comboBonusXp > 0 ? ` +${game.comboBonusXp} combo XP` : '';
    return `Game mode: ${perksLine}. Combo ${multiplier}${bonusLine}. Daily quests ${game.totalCompletedQuests}/${game.totalQuests}.`;
  }

  _formatBossMessage(moduleId) {
    return `Boss challenge cleared for ${String(moduleId).toUpperCase()} module.`;
  }

  _formatStreakMessage(streak) {
    const dayLabel = `${streak.current} day${streak.current === 1 ? '' : 's'}`;

    if (streak.extended) {
      return `Streak extended: ${dayLabel}`;
    }

    if (streak.updated) {
      return `Current streak: ${dayLabel}`;
    }

    return `Streak maintained: ${dayLabel}`;
  }
}

export default LessonView;
