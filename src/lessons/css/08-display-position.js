export default {
  id: 'css-08',
  module: 'css',
  difficulty: 'intermediate',
  title: 'Display & Position',
  description:
    'Master the display and position properties to control how elements are rendered and placed on the page.',
  theory: `<p>Every HTML element has a default <strong>display</strong> value. Block elements like <code>&lt;div&gt;</code> and <code>&lt;p&gt;</code> take up the full width and start on a new line. Inline elements like <code>&lt;span&gt;</code> and <code>&lt;a&gt;</code> only take the space their content needs and sit side-by-side. The <code>display</code> property lets you override this behavior:</p>
<ul>
  <li><code>block</code> -- full width, new line before and after.</li>
  <li><code>inline</code> -- only as wide as its content, no width/height control.</li>
  <li><code>inline-block</code> -- sits inline but accepts width, height, padding, and margin.</li>
  <li><code>none</code> -- completely removes the element from the page flow.</li>
</ul>

<p>The <strong>position</strong> property controls <em>where</em> an element is placed. By default, elements use <code>position: static</code> and follow the normal document flow. The other values unlock powerful placement options:</p>
<ul>
  <li><code>relative</code> -- the element stays in normal flow but can be offset with <code>top</code>, <code>left</code>, <code>right</code>, <code>bottom</code>. It also creates a positioning context for its children.</li>
  <li><code>absolute</code> -- removed from normal flow and positioned relative to its nearest positioned ancestor (one with <code>position: relative</code>, <code>absolute</code>, or <code>fixed</code>).</li>
  <li><code>fixed</code> -- removed from flow and positioned relative to the <strong>viewport</strong>. It stays in place when the user scrolls.</li>
  <li><code>sticky</code> -- behaves like <code>relative</code> until the user scrolls past a threshold (set with <code>top</code>), then it "sticks" like <code>fixed</code>.</li>
</ul>

<p>When positioned elements overlap, <strong>z-index</strong> decides which one appears on top. A higher <code>z-index</code> value means the element stacks above others. It only works on elements that have a <code>position</code> value other than <code>static</code>.</p>

<p>In this exercise you will make a navigation bar stick to the top as the user scrolls, position a notification badge on a card using <code>absolute</code> positioning, and toggle an element's visibility with <code>display: none</code>.</p>`,
  instructions: [
    'Make the .navbar sticky so it stays at the top of the page when scrolling. Set position to sticky and top to 0.',
    'Give the .navbar a z-index of 100 so it always appears above other content.',
    'Give each .card a position of relative so it can serve as a positioning context for the badge.',
    'Position the .badge absolutely inside the card. Place it at the top-right corner using top and right offsets.',
    'Give the .badge a z-index of 10 so it sits above the card content.',
    'Hide the element with class .hidden by setting its display to none.',
    'Style the .badge as a small circle with a background color, white text, and border-radius: 50%.',
  ],
  startingCode: {
    html: `<nav class="navbar">
  <span class="logo">MySite</span>
  <a href="#">Home</a>
  <a href="#">About</a>
  <a href="#">Contact</a>
</nav>

<main class="content">
  <div class="card">
    <span class="badge">3</span>
    <h3>Notifications</h3>
    <p>You have new messages waiting in your inbox.</p>
  </div>

  <div class="card">
    <h3>Updates</h3>
    <p>Your profile has been viewed 42 times this week.</p>
  </div>

  <p class="hidden">This paragraph should not be visible on the page.</p>

  <div class="spacer">
    <p>Scroll down to test the sticky navbar. This section adds height to the page so you can see the effect.</p>
  </div>
</main>`,
    css: `/* Style and position the navbar */
.navbar {
  background: #1e293b;
  color: white;
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.navbar a {
  color: #94a3b8;
  text-decoration: none;
}

.logo {
  font-weight: bold;
  font-size: 1.2rem;
  margin-right: auto;
}

/* Style and position the cards and badge */
.content {
  padding: 2rem;
}

.card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1rem;
  max-width: 400px;
}

.badge {
  /* Position this badge at the top-right of the card */
}

/* Hide this element */
.hidden {
}

.spacer {
  margin-top: 2rem;
  padding: 2rem;
  min-height: 80vh;
  background: #f8fafc;
  border-radius: 12px;
}
`,
    js: '',
  },
  solution: {
    html: `<nav class="navbar">
  <span class="logo">MySite</span>
  <a href="#">Home</a>
  <a href="#">About</a>
  <a href="#">Contact</a>
</nav>

<main class="content">
  <div class="card">
    <span class="badge">3</span>
    <h3>Notifications</h3>
    <p>You have new messages waiting in your inbox.</p>
  </div>

  <div class="card">
    <h3>Updates</h3>
    <p>Your profile has been viewed 42 times this week.</p>
  </div>

  <p class="hidden">This paragraph should not be visible on the page.</p>

  <div class="spacer">
    <p>Scroll down to test the sticky navbar. This section adds height to the page so you can see the effect.</p>
  </div>
</main>`,
    css: `.navbar {
  background: #1e293b;
  color: white;
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar a {
  color: #94a3b8;
  text-decoration: none;
}

.logo {
  font-weight: bold;
  font-size: 1.2rem;
  margin-right: auto;
}

.content {
  padding: 2rem;
}

.card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1rem;
  max-width: 400px;
  position: relative;
}

.badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background: #ef4444;
  color: white;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: bold;
  z-index: 10;
}

.hidden {
  display: none;
}

.spacer {
  margin-top: 2rem;
  padding: 2rem;
  min-height: 80vh;
  background: #f8fafc;
  border-radius: 12px;
}`,
    js: '',
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content:
        'A sticky element needs two things: <code>position: sticky</code> and a <code>top</code> value that tells the browser when to start sticking. For absolute positioning, the parent must have <code>position: relative</code>.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content:
        'Set <code>.navbar { position: sticky; top: 0; z-index: 100; }</code>. For the badge, set <code>.card { position: relative; }</code> so that <code>.badge { position: absolute; top: -8px; right: -8px; }</code> is anchored to the card.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content:
        'Complete badge styles: <code>.badge { position: absolute; top: -8px; right: -8px; background: #ef4444; color: white; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.8rem; z-index: 10; }</code>. Hide the paragraph with <code>.hidden { display: none; }</code>.',
    },
  ],
  validation: [
    {
      type: 'css',
      pattern: 'position:\\s*sticky',
      message: 'Make the navbar sticky with position: sticky.',
    },
    {
      type: 'css',
      pattern: 'position:\\s*absolute',
      message: 'Position the badge absolutely inside the card.',
    },
    {
      type: 'css',
      pattern: 'position:\\s*relative',
      message:
        'Give the card position: relative so it becomes the positioning context for the badge.',
    },
    {
      type: 'css',
      pattern: 'z-index',
      message: 'Use z-index to control the stacking order of elements.',
    },
    {
      type: 'css',
      pattern: 'display:\\s*none',
      message: 'Hide the .hidden element using display: none.',
    },
  ],
  enabledTabs: ['html', 'css'],
};
