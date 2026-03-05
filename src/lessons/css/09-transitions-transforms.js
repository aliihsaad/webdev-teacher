export default {
  id: 'css-09',
  module: 'css',
  difficulty: 'intermediate',
  title: 'Transitions & Transforms',
  description:
    'Add smooth animations and visual effects to elements using CSS transitions and transforms.',
  theory: `<p>Static web pages feel lifeless. <strong>CSS transitions</strong> let you animate property changes smoothly over time instead of having them snap instantly. When a user hovers over a button and its color changes, a transition makes that change glide from one value to another.</p>
<p>The <code>transition</code> shorthand combines four sub-properties:</p>
<ul>
  <li><code>transition-property</code> -- which CSS property to animate (e.g. <code>background-color</code>, <code>transform</code>, or <code>all</code>).</li>
  <li><code>transition-duration</code> -- how long the animation takes (e.g. <code>0.3s</code> or <code>300ms</code>).</li>
  <li><code>transition-timing-function</code> -- the acceleration curve: <code>ease</code>, <code>linear</code>, <code>ease-in</code>, <code>ease-out</code>, <code>ease-in-out</code>.</li>
  <li><code>transition-delay</code> -- optional wait before the transition starts.</li>
</ul>
<p>Example shorthand: <code>transition: transform 0.3s ease, background-color 0.3s ease;</code></p>

<p><strong>CSS transforms</strong> let you visually manipulate elements without affecting the document flow. The most common transform functions are:</p>
<ul>
  <li><code>scale()</code> -- enlarges or shrinks an element (<code>scale(1.1)</code> = 110% size).</li>
  <li><code>rotate()</code> -- rotates an element (<code>rotate(45deg)</code>).</li>
  <li><code>translate()</code> -- moves an element (<code>translateY(-5px)</code> moves it up 5 pixels).</li>
  <li><code>skew()</code> -- skews an element along the X or Y axis.</li>
</ul>
<p>You can chain multiple transforms: <code>transform: scale(1.05) rotate(2deg);</code>. The <code>transform-origin</code> property sets the point around which transforms are applied (default is the element's center). Combining transitions with transforms on <code>:hover</code> creates polished interactive effects that make your UI feel professional.</p>`,
  instructions: [
    'Add a transition to the .btn class so that background-color and transform changes animate smoothly over 0.3 seconds.',
    'On .btn:hover, change the background color and add transform: scale(1.05) to make the button grow slightly.',
    'Add a transition to the .card class for the transform and box-shadow properties with a duration of 0.3s.',
    'On .card:hover, translate the card upward by 8px using transform: translateY(-8px) and add a deeper box-shadow.',
    'Style the .icon-spin element so that on hover it rotates 360 degrees. Use transition and transform: rotate(360deg).',
    'Set the transition-timing-function to ease-in-out on the cards for a more natural feel.',
  ],
  startingCode: {
    html: `<section class="demo">
  <h2>Buttons</h2>
  <div class="button-group">
    <button class="btn primary">Primary Action</button>
    <button class="btn secondary">Secondary</button>
  </div>

  <h2>Cards</h2>
  <div class="card-grid">
    <div class="card">
      <div class="icon-spin">&#9881;</div>
      <h3>Settings</h3>
      <p>Configure your preferences and account options.</p>
    </div>
    <div class="card">
      <div class="icon-spin">&#9733;</div>
      <h3>Favorites</h3>
      <p>View and manage your saved items.</p>
    </div>
    <div class="card">
      <div class="icon-spin">&#9752;</div>
      <h3>Nature</h3>
      <p>Explore outdoor activities and tips.</p>
    </div>
  </div>
</section>`,
    css: `.demo {
  padding: 2rem;
  font-family: sans-serif;
}

.button-group {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  color: white;
  /* Add transition here */
}

.primary {
  background-color: #3b82f6;
}

.secondary {
  background-color: #64748b;
}

/* Add .btn:hover styles */

.card-grid {
  display: flex;
  gap: 1.5rem;
}

.card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  flex: 1;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  /* Add transition here */
}

/* Add .card:hover styles */

.icon-spin {
  font-size: 2rem;
  display: inline-block;
  margin-bottom: 0.5rem;
  /* Add transition for rotation */
}

/* Add .icon-spin:hover styles */
`,
    js: '',
  },
  solution: {
    html: `<section class="demo">
  <h2>Buttons</h2>
  <div class="button-group">
    <button class="btn primary">Primary Action</button>
    <button class="btn secondary">Secondary</button>
  </div>

  <h2>Cards</h2>
  <div class="card-grid">
    <div class="card">
      <div class="icon-spin">&#9881;</div>
      <h3>Settings</h3>
      <p>Configure your preferences and account options.</p>
    </div>
    <div class="card">
      <div class="icon-spin">&#9733;</div>
      <h3>Favorites</h3>
      <p>View and manage your saved items.</p>
    </div>
    <div class="card">
      <div class="icon-spin">&#9752;</div>
      <h3>Nature</h3>
      <p>Explore outdoor activities and tips.</p>
    </div>
  </div>
</section>`,
    css: `.demo {
  padding: 2rem;
  font-family: sans-serif;
}

.button-group {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  color: white;
  transition: background-color 0.3s ease, transform 0.3s ease;
}

.primary {
  background-color: #3b82f6;
}

.secondary {
  background-color: #64748b;
}

.btn:hover {
  transform: scale(1.05);
}

.primary:hover {
  background-color: #2563eb;
}

.secondary:hover {
  background-color: #475569;
}

.card-grid {
  display: flex;
  gap: 1.5rem;
}

.card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  flex: 1;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.12);
}

.icon-spin {
  font-size: 2rem;
  display: inline-block;
  margin-bottom: 0.5rem;
  transition: transform 0.5s ease;
}

.icon-spin:hover {
  transform: rotate(360deg);
}`,
    js: '',
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content:
        'The <code>transition</code> property goes on the element\'s base state (not on <code>:hover</code>). The transform changes go inside the <code>:hover</code> rule. Think of it as: "always be ready to animate, and here is what to animate to on hover."',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content:
        'For buttons: <code>.btn { transition: background-color 0.3s ease, transform 0.3s ease; }</code> and <code>.btn:hover { transform: scale(1.05); }</code>. For cards: <code>.card { transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out; }</code>.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content:
        'Card hover: <code>.card:hover { transform: translateY(-8px); box-shadow: 0 12px 24px rgba(0,0,0,0.12); }</code>. Icon spin: <code>.icon-spin { transition: transform 0.5s ease; }</code> and <code>.icon-spin:hover { transform: rotate(360deg); }</code>.',
    },
  ],
  validation: [
    {
      type: 'css',
      pattern: 'transition',
      message: 'Add the transition property to enable smooth animations.',
    },
    {
      type: 'css',
      pattern: 'transform:\\s*scale',
      message: 'Use transform: scale() to grow the button on hover.',
    },
    {
      type: 'css',
      pattern: 'translateY',
      message: 'Use translateY() to lift the card on hover.',
    },
    {
      type: 'css',
      pattern: 'rotate',
      message: 'Use transform: rotate() to spin the icon on hover.',
    },
  ],
  enabledTabs: ['html', 'css'],
};
