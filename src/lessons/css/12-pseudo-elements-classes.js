export default {
  id: 'css-12',
  module: 'css',
  difficulty: 'intermediate',
  title: 'Pseudo-elements & Pseudo-classes',
  description:
    'Use pseudo-elements and pseudo-classes to add decorative content and interactive states without extra HTML.',
  theory: `<p><strong>Pseudo-classes</strong> select elements based on their <em>state</em> or <em>position</em> in the DOM. You have already used <code>:hover</code>, but there are many more. Interactive pseudo-classes like <code>:hover</code>, <code>:focus</code>, and <code>:active</code> respond to user interaction. Structural pseudo-classes like <code>:first-child</code>, <code>:last-child</code>, and <code>:nth-child()</code> select elements based on their position among siblings.</p>

<p>The <code>:nth-child()</code> pseudo-class is especially powerful. It accepts a formula: <code>:nth-child(2n)</code> selects every even element, <code>:nth-child(odd)</code> selects odd ones, and <code>:nth-child(3n+1)</code> selects every third element starting from the first. The <code>:focus-within</code> pseudo-class activates when <em>any</em> child of the element has focus -- perfect for highlighting form groups when the user is typing.</p>

<p><strong>Pseudo-elements</strong> create virtual elements that do not exist in the HTML. The two most common are <code>::before</code> and <code>::after</code>. They insert content before or after an element's actual content and are styled just like real elements. They <strong>require</strong> the <code>content</code> property (even if it is just <code>content: ''</code> for a purely decorative element).</p>
<pre>.quote::before {
  content: '\\201C'; /* left double quote */
  font-size: 2rem;
  color: #3b82f6;
}</pre>

<p>Other useful pseudo-elements include <code>::placeholder</code> (styles placeholder text in inputs) and <code>::selection</code> (styles highlighted text). Combining pseudo-classes and pseudo-elements lets you create rich, interactive UIs without adding a single extra HTML element.</p>`,
  instructions: [
    'Use :nth-child(odd) on the .task-list li to give alternating items a light background color.',
    'Add a ::before pseudo-element to each .task-list li that displays a checkmark character (use content: "\\2713") as a decorative bullet.',
    'Style the .form-group so that when any input inside it is focused, the entire group highlights. Use :focus-within on .form-group to change its border or background.',
    'Style the ::placeholder pseudo-element on input fields to give placeholder text a lighter, italic appearance.',
    'Use :first-child and :last-child on .tag elements to round the left corners of the first tag and the right corners of the last tag.',
    'Add a ::after pseudo-element to the .section-title that creates a decorative underline bar (a small colored rectangle below the text).',
  ],
  startingCode: {
    html: `<div class="container">
  <h2 class="section-title">My Tasks</h2>

  <ul class="task-list">
    <li>Review pull requests</li>
    <li>Update documentation</li>
    <li>Fix navigation bug</li>
    <li>Write unit tests</li>
    <li>Deploy to staging</li>
  </ul>

  <h2 class="section-title">Contact Form</h2>

  <form class="contact-form">
    <div class="form-group">
      <label for="name">Name</label>
      <input type="text" id="name" placeholder="Enter your full name">
    </div>
    <div class="form-group">
      <label for="email">Email</label>
      <input type="email" id="email" placeholder="you@example.com">
    </div>
    <div class="form-group">
      <label for="msg">Message</label>
      <textarea id="msg" placeholder="How can we help?"></textarea>
    </div>
  </form>

  <h2 class="section-title">Tags</h2>
  <div class="tag-bar">
    <span class="tag">HTML</span>
    <span class="tag">CSS</span>
    <span class="tag">JavaScript</span>
    <span class="tag">React</span>
  </div>
</div>`,
    css: `.container {
  padding: 2rem;
  max-width: 600px;
  font-family: sans-serif;
}

.section-title {
  color: #1e293b;
  font-size: 1.3rem;
  margin-bottom: 1rem;
  position: relative;
  display: inline-block;
  /* Add ::after for decorative underline */
}

.task-list {
  list-style: none;
  padding: 0;
}

.task-list li {
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #e2e8f0;
  /* Add ::before for checkmark */
}

/* Style alternating rows with :nth-child */

.contact-form {
  margin-bottom: 2rem;
}

.form-group {
  margin-bottom: 1rem;
  padding: 0.75rem;
  border: 2px solid transparent;
  border-radius: 8px;
  transition: border-color 0.2s, background 0.2s;
  /* Add :focus-within styles */
}

.form-group label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.25rem;
  color: #334155;
  font-size: 0.9rem;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-size: 0.95rem;
  box-sizing: border-box;
}

/* Style ::placeholder */

.tag-bar {
  display: flex;
  gap: 0;
}

.tag {
  background: #3b82f6;
  color: white;
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
  font-weight: 600;
  /* Style :first-child and :last-child */
}
`,
    js: '',
  },
  solution: {
    html: `<div class="container">
  <h2 class="section-title">My Tasks</h2>

  <ul class="task-list">
    <li>Review pull requests</li>
    <li>Update documentation</li>
    <li>Fix navigation bug</li>
    <li>Write unit tests</li>
    <li>Deploy to staging</li>
  </ul>

  <h2 class="section-title">Contact Form</h2>

  <form class="contact-form">
    <div class="form-group">
      <label for="name">Name</label>
      <input type="text" id="name" placeholder="Enter your full name">
    </div>
    <div class="form-group">
      <label for="email">Email</label>
      <input type="email" id="email" placeholder="you@example.com">
    </div>
    <div class="form-group">
      <label for="msg">Message</label>
      <textarea id="msg" placeholder="How can we help?"></textarea>
    </div>
  </form>

  <h2 class="section-title">Tags</h2>
  <div class="tag-bar">
    <span class="tag">HTML</span>
    <span class="tag">CSS</span>
    <span class="tag">JavaScript</span>
    <span class="tag">React</span>
  </div>
</div>`,
    css: `.container {
  padding: 2rem;
  max-width: 600px;
  font-family: sans-serif;
}

.section-title {
  color: #1e293b;
  font-size: 1.3rem;
  margin-bottom: 1rem;
  position: relative;
  display: inline-block;
  padding-bottom: 0.5rem;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 40px;
  height: 3px;
  background: #3b82f6;
  border-radius: 2px;
}

.task-list {
  list-style: none;
  padding: 0;
}

.task-list li {
  padding: 0.75rem 1rem 0.75rem 2rem;
  border-bottom: 1px solid #e2e8f0;
  position: relative;
}

.task-list li::before {
  content: '\\2713';
  position: absolute;
  left: 0.5rem;
  color: #22c55e;
  font-weight: bold;
}

.task-list li:nth-child(odd) {
  background: #f1f5f9;
}

.contact-form {
  margin-bottom: 2rem;
}

.form-group {
  margin-bottom: 1rem;
  padding: 0.75rem;
  border: 2px solid transparent;
  border-radius: 8px;
  transition: border-color 0.2s, background 0.2s;
}

.form-group:focus-within {
  border-color: #3b82f6;
  background: #eff6ff;
}

.form-group label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.25rem;
  color: #334155;
  font-size: 0.9rem;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-size: 0.95rem;
  box-sizing: border-box;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: #94a3b8;
  font-style: italic;
}

.tag-bar {
  display: flex;
  gap: 0;
}

.tag {
  background: #3b82f6;
  color: white;
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
  font-weight: 600;
}

.tag:first-child {
  border-radius: 8px 0 0 8px;
}

.tag:last-child {
  border-radius: 0 8px 8px 0;
}`,
    js: '',
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content:
        'Pseudo-elements like <code>::before</code> and <code>::after</code> always need the <code>content</code> property. For decorative shapes, use <code>content: \'\'</code> with a width, height, and background. Pseudo-classes like <code>:nth-child(odd)</code> go directly after the selector.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content:
        'For the task list: <code>.task-list li:nth-child(odd) { background: #f1f5f9; }</code> and <code>.task-list li::before { content: \'\\2713\'; color: #22c55e; }</code>. For the form: <code>.form-group:focus-within { border-color: #3b82f6; background: #eff6ff; }</code>.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content:
        'Underline bar: <code>.section-title::after { content: \'\'; position: absolute; bottom: 0; left: 0; width: 40px; height: 3px; background: #3b82f6; }</code>. Tags: <code>.tag:first-child { border-radius: 8px 0 0 8px; }</code> and <code>.tag:last-child { border-radius: 0 8px 8px 0; }</code>. Placeholder: <code>input::placeholder { color: #94a3b8; font-style: italic; }</code>.',
    },
  ],
  validation: [
    {
      type: 'css',
      pattern: ':nth-child',
      message:
        'Use :nth-child() to style alternating list items.',
    },
    {
      type: 'css',
      pattern: '::before',
      message:
        'Add a ::before pseudo-element to create the checkmark on list items.',
    },
    {
      type: 'css',
      pattern: ':focus-within',
      message:
        'Use :focus-within on .form-group to highlight it when an input inside is focused.',
    },
    {
      type: 'css',
      pattern: '::placeholder',
      message: 'Style the placeholder text using the ::placeholder pseudo-element.',
    },
    {
      type: 'css',
      pattern: '::after',
      message:
        'Use a ::after pseudo-element on .section-title to add a decorative underline.',
    },
  ],
  enabledTabs: ['html', 'css'],
};
