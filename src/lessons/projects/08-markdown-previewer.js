export default {
  id: 'proj-08',
  module: 'projects',
  difficulty: 'intermediate',
  title: 'Markdown Previewer',
  description:
    'Build a split-pane markdown editor with live preview that converts simple markdown syntax to HTML in real-time.',
  theory: `<p>Markdown is a lightweight markup language used everywhere -- from GitHub READMEs to documentation sites to note-taking apps. Building a live previewer teaches you about <strong>real-time input handling</strong>, <strong>string transformation with regular expressions</strong>, and <strong>dynamic HTML rendering</strong>.</p>
<p>The core concept is simple: as the user types in a <code>&lt;textarea&gt;</code>, you listen for the <code>input</code> event, transform the text from markdown to HTML, and render the result in a preview div using <code>innerHTML</code>. The "input" event fires on every keystroke, paste, or cut -- making it perfect for live previews.</p>
<p>To convert markdown to HTML, you will use <strong>regular expressions</strong> with <code>String.replace()</code>. Each markdown pattern (headings, bold, italic, lists) gets its own regex that transforms it into the corresponding HTML tag. For example, a line starting with <code># </code> becomes an <code>&lt;h1&gt;</code>. Regular expressions are a powerful tool that every developer needs in their toolkit.</p>
<p>Key patterns you will implement:</p>
<ul>
  <li><code># Heading</code> through <code>### Heading</code> become <code>&lt;h1&gt;</code> through <code>&lt;h3&gt;</code></li>
  <li><code>**bold**</code> becomes <code>&lt;strong&gt;</code></li>
  <li><code>*italic*</code> becomes <code>&lt;em&gt;</code></li>
  <li><code>- list item</code> becomes list items inside a <code>&lt;ul&gt;</code></li>
  <li>Blank lines separate paragraphs</li>
</ul>`,
  instructions: [
    'Grab references to the textarea (#editor) and the preview div (#preview).',
    'Write a convertMarkdown(text) function that takes a markdown string and returns an HTML string. Use String.replace() with regular expressions for each pattern.',
    'Handle headings: replace lines starting with ### (then ## then #) with the corresponding <h1>, <h2>, <h3> tags. Process ### first to avoid # matching all of them.',
    'Handle bold text: replace **text** with <strong>text</strong>. Handle italic text: replace *text* with <em>text</em>. Process bold before italic so ** is not mistaken for two *.',
    'Handle unordered lists: replace lines starting with "- " with <li> tags wrapped in a <ul>.',
    'Handle paragraphs: split remaining text by double newlines and wrap each block in <p> tags.',
    'Add an "input" event listener on #editor that calls convertMarkdown() with the textarea value and sets the result as innerHTML of #preview.',
    'Pre-fill the textarea with sample markdown text and trigger the conversion on load so the preview is not empty.',
  ],
  startingCode: {
    html: `<div class="md-app">
  <h1>Markdown Previewer</h1>
  <div class="split-pane">
    <div class="pane">
      <div class="pane-header">Editor</div>
      <textarea id="editor" placeholder="Type your markdown here..."></textarea>
    </div>
    <div class="pane">
      <div class="pane-header">Preview</div>
      <div id="preview" class="preview"></div>
    </div>
  </div>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  background: #1e293b;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  padding: 1.5rem;
}

.md-app h1 {
  text-align: center;
  color: #f8fafc;
  margin-bottom: 1rem;
  font-size: 1.3rem;
  font-weight: 500;
}

.split-pane {
  display: flex;
  gap: 1rem;
  height: calc(100vh - 6rem);
}

.pane {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border-radius: 8px;
  overflow: hidden;
}

.pane-header {
  padding: 0.6rem 1rem;
  background: #f1f5f9;
  color: #475569;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  border-bottom: 1px solid #e2e8f0;
}

#editor {
  flex: 1;
  padding: 1rem;
  border: none;
  outline: none;
  font-family: 'Courier New', Courier, monospace;
  font-size: 0.9rem;
  line-height: 1.6;
  resize: none;
  color: #334155;
}

.preview {
  flex: 1;
  padding: 1rem;
  overflow-y: auto;
  color: #334155;
  line-height: 1.6;
}
`,
    js: `// Build the markdown previewer functionality\n`,
  },
  solution: {
    html: `<div class="md-app">
  <h1>Markdown Previewer</h1>
  <div class="split-pane">
    <div class="pane">
      <div class="pane-header">Editor</div>
      <textarea id="editor" placeholder="Type your markdown here..."></textarea>
    </div>
    <div class="pane">
      <div class="pane-header">Preview</div>
      <div id="preview" class="preview"></div>
    </div>
  </div>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  background: #1e293b;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  padding: 1.5rem;
}

.md-app h1 {
  text-align: center;
  color: #f8fafc;
  margin-bottom: 1rem;
  font-size: 1.3rem;
  font-weight: 500;
}

.split-pane {
  display: flex;
  gap: 1rem;
  height: calc(100vh - 6rem);
}

.pane {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border-radius: 8px;
  overflow: hidden;
}

.pane-header {
  padding: 0.6rem 1rem;
  background: #f1f5f9;
  color: #475569;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  border-bottom: 1px solid #e2e8f0;
}

#editor {
  flex: 1;
  padding: 1rem;
  border: none;
  outline: none;
  font-family: 'Courier New', Courier, monospace;
  font-size: 0.9rem;
  line-height: 1.6;
  resize: none;
  color: #334155;
}

.preview {
  flex: 1;
  padding: 1rem;
  overflow-y: auto;
  color: #334155;
  line-height: 1.6;
}

.preview h1 {
  font-size: 1.75rem;
  color: #1e293b;
  margin-bottom: 0.75rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #e2e8f0;
}

.preview h2 {
  font-size: 1.35rem;
  color: #1e293b;
  margin-bottom: 0.5rem;
}

.preview h3 {
  font-size: 1.1rem;
  color: #334155;
  margin-bottom: 0.5rem;
}

.preview p {
  margin-bottom: 0.75rem;
}

.preview ul {
  margin-left: 1.5rem;
  margin-bottom: 0.75rem;
}

.preview li {
  margin-bottom: 0.25rem;
}

.preview strong {
  color: #1e293b;
}

.preview em {
  color: #475569;
}`,
    js: `const editor = document.getElementById('editor');
const preview = document.getElementById('preview');

function convertMarkdown(text) {
  let html = text;

  // Handle headings (### before ## before #)
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');

  // Handle bold (**text**)
  html = html.replace(/\\*\\*(.+?)\\*\\*/g, '<strong>$1</strong>');

  // Handle italic (*text*)
  html = html.replace(/\\*(.+?)\\*/g, '<em>$1</em>');

  // Handle unordered lists
  html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
  html = html.replace(/((<li>.+<\\/li>\\n?)+)/g, '<ul>$1</ul>');

  // Handle paragraphs - split by double newlines
  // Only wrap lines that are not already wrapped in tags
  html = html.split('\\n\\n').map(function (block) {
    block = block.trim();
    if (!block) return '';
    if (block.startsWith('<h') || block.startsWith('<ul') || block.startsWith('<ol')) {
      return block;
    }
    // Replace single newlines with <br> within paragraphs
    return '<p>' + block.replace(/\\n/g, '<br>') + '</p>';
  }).join('\\n');

  return html;
}

// Live preview on input
editor.addEventListener('input', function () {
  preview.innerHTML = convertMarkdown(editor.value);
});

// Pre-fill with sample markdown
editor.value = '# Welcome to Markdown\\n\\nThis is a **live preview** editor.\\n\\n## Features\\n\\n- Type *markdown* on the left\\n- See **HTML** on the right\\n- It updates in real-time\\n\\n### Try it out\\n\\nEdit this text and watch the preview change!';

// Trigger initial render
preview.innerHTML = convertMarkdown(editor.value);`,
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content:
        'Use <code>String.replace(regex, replacement)</code> for each markdown pattern. Process in order: headings (### then ## then #), bold (**), italic (*), lists (-). Listen for the "input" event on the textarea.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content:
        'For headings: <code>text.replace(/^### (.+)$/gm, "&lt;h3&gt;$1&lt;/h3&gt;")</code>. For bold: <code>text.replace(/\\*\\*(.+?)\\*\\*/g, "&lt;strong&gt;$1&lt;/strong&gt;")</code>. For lists: first replace <code>^- (.+)$</code> with <code>&lt;li&gt;$1&lt;/li&gt;</code>, then wrap consecutive li groups in <code>&lt;ul&gt;</code>.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content:
        'Chain all replacements: <code>html = html.replace(/^### (.+)$/gm, "&lt;h3&gt;$1&lt;/h3&gt;")</code> then <code>.replace(/^## (.+)$/gm, "&lt;h2&gt;$1&lt;/h2&gt;")</code> etc. Then: <code>editor.addEventListener("input", function() { preview.innerHTML = convertMarkdown(editor.value); })</code>.',
    },
  ],
  validation: [
    {
      type: 'js',
      pattern: 'addEventListener.*input|oninput',
      message:
        'Listen for the "input" event on the textarea to update the preview in real-time.',
    },
    {
      type: 'js',
      pattern: '\\.replace\\(',
      message:
        'Use String.replace() with regular expressions to convert markdown patterns to HTML.',
    },
    {
      type: 'js',
      pattern: 'innerHTML',
      message:
        'Use innerHTML to render the converted HTML in the preview div.',
    },
    {
      type: 'js',
      pattern: '<h[1-3]>|<strong>|<em>|<li>',
      message:
        'Your conversion should produce HTML tags like <h1>, <strong>, <em>, and <li>.',
    },
    {
      type: 'html',
      pattern: 'id="editor"',
      message:
        'Keep the #editor textarea where users type their markdown.',
    },
    {
      type: 'html',
      pattern: 'id="preview"',
      message:
        'Keep the #preview div where the converted HTML is displayed.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
