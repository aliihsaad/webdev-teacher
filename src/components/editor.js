import { EditorView, basicSetup } from 'codemirror';
import { EditorState } from '@codemirror/state';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';

const languageExtensions = {
  html: () => html(),
  css: () => css(),
  js: () => javascript(),
};

class EditorManager {
  constructor(containerEl, onChange) {
    this.container = containerEl;
    this.onChange = onChange;
    this.editors = {};
    this.activeTab = 'html';
    this.darkMode = false;
  }

  init() {
    for (const lang of ['html', 'css', 'js']) {
      this.editors[lang] = this._createEditor(lang, '');
    }
    this.showTab('html');
  }

  _createEditor(lang, doc) {
    // Wrap each editor in a container div so we can toggle visibility
    // (CodeMirror's CSS overrides inline display:none on .cm-editor)
    const wrapper = document.createElement('div');
    wrapper.className = 'editor-wrapper';
    wrapper.dataset.lang = lang;
    wrapper.style.display = 'none';
    wrapper.style.height = '100%';
    this.container.appendChild(wrapper);

    const extensions = [
      basicSetup,
      languageExtensions[lang](),
      EditorView.updateListener.of((update) => {
        if (update.docChanged && this.onChange) {
          this.onChange();
        }
      }),
      EditorView.theme({
        '&': { height: '100%' },
        '.cm-scroller': { overflow: 'auto' },
      }),
    ];
    if (this.darkMode) extensions.push(oneDark);

    const state = EditorState.create({ doc, extensions });
    const view = new EditorView({ state, parent: wrapper });
    return view;
  }

  showTab(lang) {
    const wrappers = this.container.querySelectorAll('.editor-wrapper');
    wrappers.forEach(w => {
      w.style.display = w.dataset.lang === lang ? '' : 'none';
    });
    this.activeTab = lang;
  }

  getContent(lang) {
    return this.editors[lang]?.state.doc.toString() || '';
  }

  getAllContent() {
    return {
      html: this.getContent('html'),
      css: this.getContent('css'),
      js: this.getContent('js'),
    };
  }

  setContent(lang, text) {
    const view = this.editors[lang];
    if (!view) return;
    view.dispatch({
      changes: { from: 0, to: view.state.doc.length, insert: text },
    });
  }

  setAllContent({ html: h, css: c, js: j }) {
    if (h !== undefined) this.setContent('html', h);
    if (c !== undefined) this.setContent('css', c);
    if (j !== undefined) this.setContent('js', j);
  }

  setTheme(dark) {
    this.darkMode = dark;
    const contents = this.getAllContent();
    const activeTab = this.activeTab;
    this.destroy();
    this.init();
    this.setAllContent(contents);
    this.showTab(activeTab);
  }

  destroy() {
    for (const view of Object.values(this.editors)) {
      view.destroy();
    }
    // Remove wrapper divs
    const wrappers = this.container.querySelectorAll('.editor-wrapper');
    wrappers.forEach(w => w.remove());
    this.editors = {};
  }
}

export default EditorManager;
