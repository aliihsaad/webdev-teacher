class Toolbar {
  constructor(tabsEl, actionsEl, callbacks) {
    this.tabsEl = tabsEl;
    this.actionsEl = actionsEl;
    this.callbacks = callbacks;
    this.activeTab = 'html';
    this.uiState = {
      darkMode: false,
      gameMode: false,
      uiMode: 'pro',
    };
    this._tabsBound = false;
    this._actionsBound = false;
  }

  render(enabledTabs = ['html', 'css', 'js'], uiState = this.uiState) {
    this.enabledTabs = enabledTabs;
    this.uiState = { ...this.uiState, ...uiState };
    const uiModeLabel = this.uiState.uiMode === 'pro' ? 'Pro UI' : 'Playful UI';

    this.tabsEl.innerHTML = enabledTabs.map(tab => `
      <button class="editor-tab ${tab === this.activeTab ? 'active' : ''}" data-tab="${tab}">
        <span class="tab-dot ${tab}"></span>${tab.toUpperCase()}
      </button>
    `).join('');

    this.actionsEl.innerHTML = `
      <button class="btn btn-secondary" id="reset-btn" title="Reset to starting code (Ctrl+Shift+R)">Reset</button>
      <button class="btn btn-primary" id="check-btn" title="Check your solution (Ctrl+Enter)">Check</button>
      <button class="btn btn-toggle ${this.uiState.uiMode === 'playful' ? 'active' : ''}" id="ui-mode-btn" title="Switch between Pro and Playful UI">${uiModeLabel}</button>
      <button class="btn btn-toggle ${this.uiState.gameMode ? 'active' : ''}" id="game-mode-btn" title="Toggle game mode challenges and animations">Game</button>
      <button class="btn btn-icon ${this.uiState.darkMode ? 'active' : ''}" id="theme-btn" title="Toggle dark/light mode" aria-label="Toggle theme">&#9681;</button>
    `;

    // Rebind events each render (innerHTML destroys old elements)
    this.tabsEl.onclick = (e) => {
      const btn = e.target.closest('.editor-tab');
      if (btn) {
        this.activeTab = btn.dataset.tab;
        this.render(enabledTabs);
        this.callbacks.onTabChange(btn.dataset.tab);
      }
    };

    document.getElementById('reset-btn').onclick = this.callbacks.onReset;
    document.getElementById('check-btn').onclick = this.callbacks.onCheck;
    document.getElementById('theme-btn').onclick = this.callbacks.onThemeToggle;
    document.getElementById('game-mode-btn').onclick = this.callbacks.onGameModeToggle;
    document.getElementById('ui-mode-btn').onclick = this.callbacks.onUIModeToggle;
  }
}

export default Toolbar;
