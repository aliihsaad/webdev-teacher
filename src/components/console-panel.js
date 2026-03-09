class ConsolePanel {
    constructor(containerEl) {
        this.container = containerEl;
        this.messages = [];
        this._render();
        this._listenForMessages();
    }

    _render() {
        this.container.innerHTML = `
      <div class="console-header">
        <span class="console-title">Console</span>
        <span class="console-count" id="console-count"></span>
        <button class="console-clear-btn" id="console-clear-btn" title="Clear console">Clear</button>
      </div>
      <div class="console-output" id="console-output"></div>
    `;

        this.outputEl = document.getElementById('console-output');
        document.getElementById('console-clear-btn').addEventListener('click', () => this.clear());
    }

    _listenForMessages() {
        window.addEventListener('message', (e) => {
            if (e.data?.type === 'console') {
                this.addMessage(e.data.level, e.data.args);
            }
        });
    }

    addMessage(level, args) {
        const entry = document.createElement('div');
        entry.className = `console-entry console-${level}`;

        const levelIcon = { log: '›', warn: '⚠', error: '✕', info: 'ℹ' }[level] || '›';

        const formatted = args.map(arg => {
            if (typeof arg === 'object') {
                try { return JSON.stringify(arg, null, 2); } catch { return String(arg); }
            }
            return String(arg);
        }).join(' ');

        entry.innerHTML = `<span class="console-icon">${levelIcon}</span><span class="console-text">${this._escapeHtml(formatted)}</span>`;
        this.outputEl.appendChild(entry);
        this.messages.push({ level, args });

        // Update count
        const countEl = document.getElementById('console-count');
        if (countEl) countEl.textContent = `(${this.messages.length})`;

        // Auto-scroll
        this.outputEl.scrollTop = this.outputEl.scrollHeight;
    }

    clear() {
        this.messages = [];
        this.outputEl.innerHTML = '';
        const countEl = document.getElementById('console-count');
        if (countEl) countEl.textContent = '';
    }

    _escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }
}

export default ConsolePanel;
