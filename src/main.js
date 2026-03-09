import './styles/main.css';
import EditorManager from './components/editor.js';
import PreviewManager from './components/preview.js';
import ConsolePanel from './components/console-panel.js';
import Sidebar from './components/sidebar.js';
import LessonView from './components/lesson-view.js';
import Toolbar from './components/toolbar.js';
import KeyboardHelp from './components/keyboard-help.js';
import { getLessonById, getFirstLesson, getNextLesson, getPreviousLesson } from './lessons/index.js';
import {
  getProgress,
  markCompleted,
  saveCode,
  getSavedCode,
  getPreferences,
  updatePreferences,
  getBossProgress,
  markBossCompleted,
  recordGameWin,
  recordLearningDay,
} from './utils/storage.js';
import {
  getXpForLesson,
  getModuleFinalLessonId,
  getNewlyUnlockedModuleBadge,
  isModuleCompleted,
} from './utils/gamification.js';
import { validate } from './utils/validator.js';

class App {
  constructor() {
    this.currentLesson = null;
    this.darkMode = false;
    this.gameMode = false;
    this.uiMode = 'pro';
    this.checkAttempts = 0;
  }

  init() {
    const prefs = getPreferences();
    this.darkMode = prefs.darkMode;
    this.gameMode = prefs.gameMode;
    this.uiMode = prefs.uiMode;
    this._applyModeAttributes();

    // Initialize preview
    this.preview = new PreviewManager(document.getElementById('preview-frame'));
    const debouncedPreview = this.preview.createDebouncedUpdate();

    // Initialize console panel
    this.console = new ConsolePanel(document.getElementById('console-panel'));

    // Initialize editor with live preview callback
    this.editor = new EditorManager(
      document.getElementById('editor-container'),
      () => {
        const { html, css, js } = this.editor.getAllContent();
        debouncedPreview(html, css, js);
        // Auto-save code
        if (this.currentLesson) {
          saveCode(this.currentLesson.id, { html, css, js });
        }
      }
    );
    this.editor.darkMode = this.darkMode;
    this.editor.init();

    // Initialize lesson view
    this.lessonView = new LessonView(
      {
        header: document.getElementById('lesson-header'),
        theory: document.getElementById('lesson-theory'),
        instructions: document.getElementById('lesson-instructions'),
        hints: document.getElementById('lesson-hints'),
        feedback: document.getElementById('lesson-validation-feedback'),
      },
      (lessonId) => this.loadLesson(lessonId)
    );
    this.lessonView.onApplySolution = (solution) => {
      this.editor.setAllContent(solution);
      const { html, css, js } = this.editor.getAllContent();
      this.preview.update(html, css, js);
    };

    // Initialize sidebar
    this.sidebar = new Sidebar(
      document.getElementById('module-list'),
      document.getElementById('overall-progress'),
      (lessonId) => this.loadLesson(lessonId)
    );
    this.sidebar.render();

    // Initialize toolbar
    this.toolbar = new Toolbar(
      document.getElementById('editor-tabs'),
      document.getElementById('toolbar-actions'),
      {
        onTabChange: (tab) => this.editor.showTab(tab),
        onThemeToggle: () => this.toggleTheme(),
        onGameModeToggle: () => this.toggleGameMode(),
        onUIModeToggle: () => this.toggleUIMode(),
        onReset: () => this.resetLesson(),
        onCheck: () => this.checkSolution(),
      }
    );

    // Initialize keyboard help
    this.keyboardHelp = new KeyboardHelp();
    this._bindKeyboardShortcuts();

    // Load first lesson
    this.loadLesson(getFirstLesson().id);
  }

  loadLesson(lessonId) {
    const lesson = getLessonById(lessonId);
    if (!lesson) return;
    this.currentLesson = lesson;
    this.checkAttempts = 0;

    // Update lesson view
    this.lessonView.load(lesson);

    // Check for saved code, otherwise use starting code
    const saved = getSavedCode(lessonId);
    const code = saved || lesson.startingCode;

    // Update editor contents
    this.editor.setAllContent(code);
    this.editor.showTab(lesson.enabledTabs?.[0] || 'html');

    // Update toolbar tabs
    this.toolbar.activeTab = lesson.enabledTabs?.[0] || 'html';
    this._renderToolbar(lesson.enabledTabs || ['html', 'css', 'js']);

    // Update sidebar active state
    this.sidebar.activeLesson = lessonId;
    this.sidebar.render();

    // Trigger initial preview
    const { html, css, js } = this.editor.getAllContent();
    this.preview.update(html, css, js);

    // Clear console for new lesson
    this.console.clear();
  }

  resetLesson() {
    if (!this.currentLesson) return;
    this.checkAttempts = 0;
    this.editor.setAllContent(this.currentLesson.startingCode);
    this.lessonView.load(this.currentLesson);
    const { html, css, js } = this.editor.getAllContent();
    this.preview.update(html, css, js);
    saveCode(this.currentLesson.id, this.currentLesson.startingCode);
    this.console.clear();
  }

  checkSolution() {
    if (!this.currentLesson) return;
    this.checkAttempts++;
    const code = this.editor.getAllContent();
    const result = validate(code, this.currentLesson.validation);

    if (result.passed) {
      const progressBefore = getProgress();
      const wasCompleted = !!progressBefore[this.currentLesson.id];
      let streak = null;
      let gameSummary = null;
      let bossCompleted = null;
      const firstTry = this.checkAttempts === 1;
      const usedHints = this.lessonView.getHintsRevealed() > 0;
      const viewedSolution = this.lessonView.solutionViewed;
      let xpEarned = wasCompleted || viewedSolution ? 0 : getXpForLesson(this.currentLesson);

      if (!wasCompleted) {
        markCompleted(this.currentLesson.id);
        streak = recordLearningDay();
        if (this.gameMode) {
          const gameResult = recordGameWin({
            firstTry,
            usedHints,
            baseXp: getXpForLesson(this.currentLesson),
          });
          xpEarned += gameResult.comboBonusXp;
          const totalCompletedQuests = gameResult.quests.filter((quest) => quest.completed).length;
          gameSummary = {
            firstTry,
            usedHints,
            completedNow: gameResult.completedNow,
            totalCompletedQuests,
            totalQuests: gameResult.quests.length,
            combo: gameResult.combo,
            bestCombo: gameResult.bestCombo,
            comboMultiplier: gameResult.comboMultiplier,
            comboBonusXp: gameResult.comboBonusXp,
          };
        }
      }

      const progressAfter = wasCompleted ? progressBefore : getProgress();
      const badgeUnlocked = wasCompleted
        ? null
        : getNewlyUnlockedModuleBadge(this.currentLesson.module, progressBefore, progressAfter);

      if (this.gameMode) {
        const bossProgress = getBossProgress();
        const moduleIsComplete = isModuleCompleted(this.currentLesson.module, progressAfter);
        const isModuleFinalLesson = getModuleFinalLessonId(this.currentLesson.module) === this.currentLesson.id;
        const canBeatBoss = moduleIsComplete && isModuleFinalLesson && firstTry && !usedHints;

        if (canBeatBoss && !bossProgress[this.currentLesson.module]) {
          markBossCompleted(this.currentLesson.module);
          bossCompleted = this.currentLesson.module;
        }
      }

      this.lessonView.showFeedback(result.passed, result.messages, {
        xpEarned,
        badgeUnlocked,
        streak,
        game: gameSummary,
        bossCompleted,
      });
      this.sidebar.render();

      if (this.gameMode && !wasCompleted) {
        this._playCelebration();
      }
    } else {
      this.lessonView.showFeedback(result.passed, result.messages);
    }

    // Scroll feedback into view
    const feedback = document.getElementById('lesson-validation-feedback');
    if (feedback) {
      feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  toggleTheme() {
    this.darkMode = !this.darkMode;
    updatePreferences({ darkMode: this.darkMode });
    this._applyModeAttributes();
    this.editor.setTheme(this.darkMode);
    this._renderToolbar();
  }

  toggleGameMode() {
    this.gameMode = !this.gameMode;
    updatePreferences({ gameMode: this.gameMode });
    this._applyModeAttributes();
    this.sidebar.render();
    this._renderToolbar();
  }

  toggleUIMode() {
    this.uiMode = this.uiMode === 'pro' ? 'playful' : 'pro';
    updatePreferences({ uiMode: this.uiMode });
    this._applyModeAttributes();
    this._renderToolbar();
  }

  _applyModeAttributes() {
    document.documentElement.setAttribute('data-theme', this.darkMode ? 'dark' : 'light');
    document.documentElement.setAttribute('data-ui-mode', this.uiMode);
    document.documentElement.setAttribute('data-game-mode', this.gameMode ? 'on' : 'off');
  }

  _renderToolbar(enabledTabs = null) {
    const tabs = enabledTabs || this.currentLesson?.enabledTabs || ['html', 'css', 'js'];
    this.toolbar.render(tabs, {
      darkMode: this.darkMode,
      gameMode: this.gameMode,
      uiMode: this.uiMode,
    });
  }

  _bindKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      // Ctrl+Enter → Check solution
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        this.checkSolution();
        return;
      }

      // Ctrl+Shift+R → Reset lesson
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toUpperCase() === 'R') {
        e.preventDefault();
        this.resetLesson();
        return;
      }

      // Ctrl+→ → Next lesson
      if ((e.ctrlKey || e.metaKey) && e.key === 'ArrowRight') {
        e.preventDefault();
        if (this.currentLesson) {
          const next = getNextLesson(this.currentLesson.id);
          if (next) this.loadLesson(next.id);
        }
        return;
      }

      // Ctrl+← → Previous lesson
      if ((e.ctrlKey || e.metaKey) && e.key === 'ArrowLeft') {
        e.preventDefault();
        if (this.currentLesson) {
          const prev = getPreviousLesson(this.currentLesson.id);
          if (prev) this.loadLesson(prev.id);
        }
        return;
      }

      // Ctrl+K → Focus search (will be wired in Enhancement 3)
      if ((e.ctrlKey || e.metaKey) && e.key.toUpperCase() === 'K') {
        e.preventDefault();
        const searchInput = document.getElementById('sidebar-search-input');
        if (searchInput) searchInput.focus();
        return;
      }

      // ? → Toggle keyboard help (only when not typing in an input/editor)
      if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = document.activeElement?.tagName;
        const isEditing = tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.closest('.cm-editor');
        if (!isEditing) {
          e.preventDefault();
          this.keyboardHelp.toggle();
          return;
        }
      }

      // Esc → Close overlays
      if (e.key === 'Escape') {
        if (this.keyboardHelp.visible) {
          this.keyboardHelp.hide();
        }
      }
    });
  }

  _playCelebration() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const feedback = document.getElementById('lesson-validation-feedback');
    if (!feedback) return;

    feedback.classList.remove('game-win-pop');
    void feedback.offsetWidth;
    feedback.classList.add('game-win-pop');
    setTimeout(() => feedback.classList.remove('game-win-pop'), 700);

    const rect = feedback.getBoundingClientRect();
    const burst = document.createElement('div');
    burst.className = 'celebration-burst';
    burst.style.left = `${rect.left + rect.width / 2}px`;
    burst.style.top = `${rect.top + Math.min(rect.height, 70)}px`;

    for (let i = 0; i < 12; i++) {
      const dot = document.createElement('span');
      dot.style.setProperty('--i', `${i}`);
      burst.appendChild(dot);
    }

    document.body.appendChild(burst);
    setTimeout(() => burst.remove(), 900);
  }
}

// Bootstrap
const app = new App();
app.init();
