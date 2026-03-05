export default {
  id: 'css-13',
  module: 'css',
  difficulty: 'advanced',
  title: 'Advanced Selectors & Specificity',
  description:
    'Master modern CSS selectors like :is(), :where(), :has(), :not(), and attribute selectors to write powerful, maintainable stylesheets.',
  theory: `<p>Modern CSS provides selectors that are far more expressive than simple class and tag selectors. <strong>Attribute selectors</strong> let you target elements based on their attributes: <code>[data-status="active"]</code> selects elements with that exact attribute value. You can also use partial matches: <code>[href^="https"]</code> (starts with), <code>[href$=".pdf"]</code> (ends with), and <code>[class*="card"]</code> (contains).</p>

<p><strong>Combinator selectors</strong> describe relationships between elements. A quick review:</p>
<ul>
  <li><code>A > B</code> -- direct child: B must be an immediate child of A.</li>
  <li><code>A + B</code> -- adjacent sibling: B must immediately follow A.</li>
  <li><code>A ~ B</code> -- general sibling: B must follow A at some point (not necessarily immediately).</li>
</ul>

<p>The newer <strong>functional pseudo-classes</strong> take selectors as arguments and unlock patterns that were previously impossible:</p>
<ul>
  <li><code>:is()</code> -- matches any element that matches one of the given selectors. Reduces repetition. Its specificity equals the most specific selector in its list.</li>
  <li><code>:where()</code> -- works like <code>:is()</code> but always has <strong>zero specificity</strong>, making it easy to override.</li>
  <li><code>:not()</code> -- excludes elements matching the given selector. <code>.card:not(.featured)</code> selects cards that are not featured.</li>
  <li><code>:has()</code> -- the "parent selector." <code>.card:has(img)</code> selects cards that contain an image. This is a game-changer because CSS could never previously select a parent based on its children.</li>
</ul>

<p><strong>Specificity</strong> determines which rule wins when multiple rules target the same element. It is calculated as three components: ID selectors (most weight), class/attribute/pseudo-class selectors (medium), and element/pseudo-element selectors (least). For example, <code>#nav .link</code> has specificity (1, 1, 0) and beats <code>.nav .link.active</code> which is (0, 3, 0). Understanding specificity helps you avoid using <code>!important</code> and write CSS that is easy to maintain.</p>`,
  instructions: [
    'Use an attribute selector to style all elements with data-status="active" -- give them a green left border and a light green background.',
    'Use the :not() pseudo-class to style all .nav-link elements that do NOT have the .active class with a muted text color.',
    'Use :is() to apply the same hover styles (color change, underline) to .nav-link, .sidebar-link, and .footer-link in a single rule.',
    'Use :has() to style any .card that contains an image -- give those cards no padding on top so the image sits flush.',
    'Use the adjacent sibling combinator (+) to add extra margin-top to any paragraph that immediately follows an h3 inside a card.',
    'Use :where() to set base typography styles for h1, h2, h3, h4 inside .content so they are easy to override later.',
    'Style elements with [data-priority="high"] using a red color and bold font weight.',
  ],
  startingCode: {
    html: `<nav class="main-nav">
  <a href="#" class="nav-link active">Dashboard</a>
  <a href="#" class="nav-link">Projects</a>
  <a href="#" class="nav-link">Settings</a>
</nav>

<div class="content">
  <div class="card" data-status="active">
    <h3>Active Project</h3>
    <p>This project is currently in progress.</p>
    <span class="tag" data-priority="high">High Priority</span>
  </div>

  <div class="card" data-status="archived">
    <img src="https://picsum.photos/400/200" alt="Project image">
    <h3>Archived Project</h3>
    <p>This project was completed last month.</p>
    <span class="tag" data-priority="low">Low Priority</span>
  </div>

  <div class="card" data-status="active">
    <h3>New Feature</h3>
    <p>Working on the user authentication flow.</p>
    <p>Expected completion: next sprint.</p>
    <span class="tag" data-priority="high">High Priority</span>
  </div>
</div>

<aside class="sidebar">
  <a href="#" class="sidebar-link">Overview</a>
  <a href="#" class="sidebar-link">Analytics</a>
</aside>

<footer>
  <a href="#" class="footer-link">Privacy</a>
  <a href="#" class="footer-link">Terms</a>
</footer>`,
    css: `.main-nav {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: #1e293b;
  border-radius: 8px;
  margin-bottom: 1.5rem;
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: 500;
}

.nav-link.active {
  background: #3b82f6;
}

/* Style non-active nav links with :not() */

/* Use :is() for shared hover styles */

.content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1.5rem;
  overflow: hidden;
}

.card img {
  width: 100%;
  height: 160px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 1rem;
}

/* Style cards with data-status="active" using attribute selector */

/* Style cards that contain an image with :has() */

/* Style adjacent sibling paragraph after h3 */

.tag {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  background: #f1f5f9;
}

/* Style [data-priority="high"] */

/* Use :where() for base heading styles */

.sidebar {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.sidebar-link,
.footer-link {
  color: #3b82f6;
  text-decoration: none;
  font-size: 0.9rem;
}

footer {
  display: flex;
  gap: 1rem;
}
`,
    js: '',
  },
  solution: {
    html: `<nav class="main-nav">
  <a href="#" class="nav-link active">Dashboard</a>
  <a href="#" class="nav-link">Projects</a>
  <a href="#" class="nav-link">Settings</a>
</nav>

<div class="content">
  <div class="card" data-status="active">
    <h3>Active Project</h3>
    <p>This project is currently in progress.</p>
    <span class="tag" data-priority="high">High Priority</span>
  </div>

  <div class="card" data-status="archived">
    <img src="https://picsum.photos/400/200" alt="Project image">
    <h3>Archived Project</h3>
    <p>This project was completed last month.</p>
    <span class="tag" data-priority="low">Low Priority</span>
  </div>

  <div class="card" data-status="active">
    <h3>New Feature</h3>
    <p>Working on the user authentication flow.</p>
    <p>Expected completion: next sprint.</p>
    <span class="tag" data-priority="high">High Priority</span>
  </div>
</div>

<aside class="sidebar">
  <a href="#" class="sidebar-link">Overview</a>
  <a href="#" class="sidebar-link">Analytics</a>
</aside>

<footer>
  <a href="#" class="footer-link">Privacy</a>
  <a href="#" class="footer-link">Terms</a>
</footer>`,
    css: `.main-nav {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: #1e293b;
  border-radius: 8px;
  margin-bottom: 1.5rem;
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: 500;
}

.nav-link.active {
  background: #3b82f6;
}

.nav-link:not(.active) {
  color: #94a3b8;
}

:is(.nav-link, .sidebar-link, .footer-link):hover {
  color: #60a5fa;
  text-decoration: underline;
}

.content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

:where(.content) :where(h1, h2, h3, h4) {
  font-family: sans-serif;
  line-height: 1.3;
  margin: 0 0 0.25rem;
  color: #1e293b;
}

.card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1.5rem;
  overflow: hidden;
}

.card img {
  width: 100%;
  height: 160px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 1rem;
}

[data-status="active"] {
  border-left: 4px solid #22c55e;
  background: #f0fdf4;
}

.card:has(img) {
  padding-top: 0;
}

.card h3 + p {
  margin-top: 0.75rem;
}

.tag {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  background: #f1f5f9;
}

[data-priority="high"] {
  color: #dc2626;
  font-weight: 700;
  background: #fef2f2;
}

.sidebar {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.sidebar-link,
.footer-link {
  color: #3b82f6;
  text-decoration: none;
  font-size: 0.9rem;
}

footer {
  display: flex;
  gap: 1rem;
}`,
    js: '',
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content:
        'Attribute selectors use square brackets: <code>[data-status="active"]</code>. The <code>:not()</code> pseudo-class takes a selector as an argument: <code>.nav-link:not(.active)</code>. The <code>:has()</code> pseudo-class selects a parent based on its children: <code>.card:has(img)</code>.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content:
        'For shared hovers use <code>:is(.nav-link, .sidebar-link, .footer-link):hover { color: #60a5fa; text-decoration: underline; }</code>. For data attributes: <code>[data-status="active"] { border-left: 4px solid #22c55e; background: #f0fdf4; }</code>. For adjacent sibling: <code>.card h3 + p { margin-top: 0.75rem; }</code>.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content:
        'Cards with images: <code>.card:has(img) { padding-top: 0; }</code>. High priority: <code>[data-priority="high"] { color: #dc2626; font-weight: 700; background: #fef2f2; }</code>. Base headings: <code>:where(.content) :where(h1, h2, h3, h4) { font-family: sans-serif; line-height: 1.3; margin: 0 0 0.25rem; color: #1e293b; }</code>.',
    },
  ],
  validation: [
    {
      type: 'css',
      pattern: ':not\\(',
      message: 'Use :not() to exclude elements matching a selector.',
    },
    {
      type: 'css',
      pattern: ':is\\(',
      message:
        'Use :is() to group selectors and reduce repetition.',
    },
    {
      type: 'css',
      pattern: ':has\\(',
      message:
        'Use :has() to select a parent element based on its children.',
    },
    {
      type: 'css',
      pattern: '\\[data-status',
      message:
        'Use an attribute selector like [data-status="active"] to target elements by data attribute.',
    },
    {
      type: 'css',
      pattern: '\\[data-priority',
      message:
        'Use [data-priority="high"] to style high-priority tags.',
    },
  ],
  enabledTabs: ['html', 'css'],
};
