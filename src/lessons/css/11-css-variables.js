export default {
  id: 'css-11',
  module: 'css',
  difficulty: 'intermediate',
  title: 'CSS Custom Properties',
  description:
    'Use CSS custom properties (variables) to create maintainable, themeable stylesheets.',
  theory: `<p><strong>CSS Custom Properties</strong> (also called CSS variables) let you store values in one place and reuse them throughout your stylesheet. Instead of repeating the same color hex code dozens of times, you define it once as a variable and reference it everywhere. When you need to change the color, you update it in one place and the entire site updates automatically.</p>

<p>You define a custom property with a double-dash prefix and use the <code>var()</code> function to read it:</p>
<pre>:root {
  --primary-color: #3b82f6;
  --spacing-md: 1rem;
}

.button {
  background: var(--primary-color);
  padding: var(--spacing-md);
}</pre>
<p>The <code>:root</code> selector targets the document root (the <code>&lt;html&gt;</code> element) and makes variables globally available. You can also define variables on any selector -- they will be available to that element and all its descendants. This is called <strong>scoping</strong>.</p>

<p>The <code>var()</code> function accepts an optional <strong>fallback value</strong> as a second argument: <code>var(--accent, #ff6347)</code>. If <code>--accent</code> is not defined, the fallback <code>#ff6347</code> is used instead. This is useful for building robust components.</p>

<p>One of the most powerful patterns is <strong>theme switching</strong>. You define one set of variables on <code>:root</code> for the light theme, then override them on a different selector (like <code>.dark-theme</code>) for the dark theme. When you toggle the class on the root element, every color in your app swaps instantly:</p>
<pre>.dark-theme {
  --bg-color: #0f172a;
  --text-color: #e2e8f0;
}</pre>`,
  instructions: [
    'In the :root selector, define these custom properties: --primary (#3b82f6), --primary-dark (#2563eb), --bg (#f8fafc), --surface (#ffffff), --text (#1e293b), --text-muted (#64748b), --radius (12px), --spacing (1.5rem).',
    'Replace all hardcoded color values in the existing CSS with their corresponding var() references.',
    'Replace hardcoded border-radius and spacing values with var(--radius) and var(--spacing) where appropriate.',
    'Create a .dark-theme selector that overrides the color variables: --bg to #0f172a, --surface to #1e293b, --text to #e2e8f0, --text-muted to #94a3b8, --primary to #60a5fa.',
    'Apply a fallback value in at least one var() usage, such as var(--accent, #f59e0b).',
  ],
  startingCode: {
    html: `<div class="page">
  <header class="header">
    <h1>My Dashboard</h1>
    <p>Manage your account and settings</p>
  </header>

  <div class="card-grid">
    <div class="card">
      <h3>Profile</h3>
      <p>Update your personal information and avatar.</p>
      <button class="btn">Edit Profile</button>
    </div>
    <div class="card">
      <h3>Notifications</h3>
      <p>Configure your email and push notification preferences.</p>
      <button class="btn">Settings</button>
    </div>
    <div class="card accent-card">
      <h3>Upgrade Plan</h3>
      <p>Get access to premium features and priority support.</p>
      <button class="btn">Upgrade</button>
    </div>
  </div>
</div>`,
    css: `/* Define your custom properties in :root */

.page {
  background: #f8fafc;
  color: #1e293b;
  padding: 2rem;
  font-family: sans-serif;
  min-height: 100vh;
}

.header {
  margin-bottom: 2rem;
}

.header h1 {
  color: #1e293b;
  margin: 0 0 0.5rem;
}

.header p {
  color: #64748b;
  margin: 0;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.card {
  background: #ffffff;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.card h3 {
  color: #1e293b;
  margin: 0 0 0.5rem;
}

.card p {
  color: #64748b;
  font-size: 0.9rem;
  line-height: 1.5;
}

.btn {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 0.5rem 1.25rem;
  border-radius: 8px;
  font-size: 0.9rem;
  cursor: pointer;
  font-weight: 600;
}

.btn:hover {
  background: #2563eb;
}

.accent-card {
  border-left: 4px solid #f59e0b;
}

/* Add a .dark-theme override */
`,
    js: '',
  },
  solution: {
    html: `<div class="page">
  <header class="header">
    <h1>My Dashboard</h1>
    <p>Manage your account and settings</p>
  </header>

  <div class="card-grid">
    <div class="card">
      <h3>Profile</h3>
      <p>Update your personal information and avatar.</p>
      <button class="btn">Edit Profile</button>
    </div>
    <div class="card">
      <h3>Notifications</h3>
      <p>Configure your email and push notification preferences.</p>
      <button class="btn">Settings</button>
    </div>
    <div class="card accent-card">
      <h3>Upgrade Plan</h3>
      <p>Get access to premium features and priority support.</p>
      <button class="btn">Upgrade</button>
    </div>
  </div>
</div>`,
    css: `:root {
  --primary: #3b82f6;
  --primary-dark: #2563eb;
  --bg: #f8fafc;
  --surface: #ffffff;
  --text: #1e293b;
  --text-muted: #64748b;
  --radius: 12px;
  --spacing: 1.5rem;
}

.page {
  background: var(--bg);
  color: var(--text);
  padding: 2rem;
  font-family: sans-serif;
  min-height: 100vh;
}

.header {
  margin-bottom: 2rem;
}

.header h1 {
  color: var(--text);
  margin: 0 0 0.5rem;
}

.header p {
  color: var(--text-muted);
  margin: 0;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing);
}

.card {
  background: var(--surface);
  border-radius: var(--radius);
  padding: var(--spacing);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.card h3 {
  color: var(--text);
  margin: 0 0 0.5rem;
}

.card p {
  color: var(--text-muted);
  font-size: 0.9rem;
  line-height: 1.5;
}

.btn {
  background: var(--primary);
  color: white;
  border: none;
  padding: 0.5rem 1.25rem;
  border-radius: 8px;
  font-size: 0.9rem;
  cursor: pointer;
  font-weight: 600;
}

.btn:hover {
  background: var(--primary-dark);
}

.accent-card {
  border-left: 4px solid var(--accent, #f59e0b);
}

.dark-theme {
  --bg: #0f172a;
  --surface: #1e293b;
  --text: #e2e8f0;
  --text-muted: #94a3b8;
  --primary: #60a5fa;
  --primary-dark: #3b82f6;
}`,
    js: '',
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content:
        'Define all variables inside <code>:root { }</code> using the <code>--name: value;</code> syntax. Then reference them with <code>var(--name)</code>. Look for every hardcoded color, spacing, and border-radius value in the CSS.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content:
        'Start with <code>:root { --primary: #3b82f6; --bg: #f8fafc; --surface: #ffffff; --text: #1e293b; --text-muted: #64748b; --radius: 12px; --spacing: 1.5rem; }</code>. Then replace: <code>background: #f8fafc</code> becomes <code>background: var(--bg)</code>, etc.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content:
        'For the dark theme, override the variables: <code>.dark-theme { --bg: #0f172a; --surface: #1e293b; --text: #e2e8f0; --text-muted: #94a3b8; --primary: #60a5fa; }</code>. For the fallback: <code>var(--accent, #f59e0b)</code> in the accent-card border.',
    },
  ],
  validation: [
    {
      type: 'css',
      pattern: ':root',
      message: 'Define your custom properties inside a :root selector.',
    },
    {
      type: 'css',
      pattern: '--primary',
      message: 'Create a --primary custom property for your main brand color.',
    },
    {
      type: 'css',
      pattern: 'var\\(--',
      message: 'Use var() to reference your custom properties in style rules.',
    },
    {
      type: 'css',
      pattern: '\\.dark-theme',
      message:
        'Create a .dark-theme selector that overrides the color variables.',
    },
  ],
  enabledTabs: ['html', 'css'],
};
