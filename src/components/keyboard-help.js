const SHORTCUTS = [
  { keys: ['Ctrl', 'Enter'], action: 'Check solution' },
  { keys: ['Ctrl', 'Shift', 'R'], action: 'Reset lesson' },
  { keys: ['Ctrl', '→'], action: 'Next lesson' },
  { keys: ['Ctrl', '←'], action: 'Previous lesson' },
  { keys: ['Ctrl', 'K'], action: 'Search lessons' },
  { keys: ['?'], action: 'Toggle this help' },
  { keys: ['Esc'], action: 'Close overlays' },
];

class KeyboardHelp {
  constructor() {
    this.overlay = null;
    this.visible = false;
  }

  toggle() {
    this.visible ? this.hide() : this.show();
  }

  show() {
    if (this.overlay) this.overlay.remove();

    this.overlay = document.createElement('div');
    this.overlay.className = 'kbd-help-overlay';
    this.overlay.innerHTML = `
      <div class="kbd-help-panel">
        <div class="kbd-help-header">
          <h3>Keyboard Shortcuts</h3>
          <button class="kbd-help-close" aria-label="Close">&times;</button>
        </div>
        <ul class="kbd-help-list">
          ${SHORTCUTS.map(s => `
            <li class="kbd-help-item">
              <span class="kbd-help-keys">${s.keys.map(k => `<kbd>${k}</kbd>`).join('<span class="kbd-plus">+</span>')}</span>
              <span class="kbd-help-action">${s.action}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    `;

    this.overlay.addEventListener('click', (e) => {
      if (e.target === this.overlay || e.target.closest('.kbd-help-close')) {
        this.hide();
      }
    });

    document.body.appendChild(this.overlay);
    this.visible = true;
    requestAnimationFrame(() => this.overlay.classList.add('visible'));
  }

  hide() {
    if (!this.overlay) return;
    this.overlay.classList.remove('visible');
    this.overlay.addEventListener('transitionend', () => {
      this.overlay?.remove();
      this.overlay = null;
    }, { once: true });
    this.visible = false;
  }
}

export default KeyboardHelp;
