export default {
  id: 'css-05',
  module: 'css',
  difficulty: 'beginner',
  title: 'Flexbox',
  description: 'Learn how to use Flexbox to arrange elements in rows and columns with ease.',
  theory: `
    <p>Before Flexbox, centering things in CSS was surprisingly difficult. <strong>Flexbox</strong> (Flexible Box Layout) changed everything -- it makes arranging elements in a row or column simple and intuitive.</p>

    <p>To use Flexbox, add <code>display: flex;</code> to a <strong>parent container</strong>. This makes all its direct children (called "flex items") line up in a row automatically. Think of it like placing books on a shelf -- they line up next to each other.</p>

    <p>The key Flexbox properties for the container are:</p>
    <ul>
      <li><code>justify-content</code> -- controls spacing along the <strong>main axis</strong> (horizontal by default). Values: <code>flex-start</code>, <code>center</code>, <code>flex-end</code>, <code>space-between</code>, <code>space-around</code>, <code>space-evenly</code>.</li>
      <li><code>align-items</code> -- controls alignment along the <strong>cross axis</strong> (vertical by default). Values: <code>flex-start</code>, <code>center</code>, <code>flex-end</code>, <code>stretch</code>.</li>
      <li><code>gap</code> -- adds space between flex items (e.g., <code>gap: 1rem;</code>).</li>
      <li><code>flex-direction</code> -- changes the direction: <code>row</code> (default, horizontal) or <code>column</code> (vertical).</li>
    </ul>

    <p>A handy mental model: <code>justify-content</code> handles the direction items flow (left-right), while <code>align-items</code> handles the perpendicular direction (up-down). Once you get this, layout becomes much easier!</p>
  `,
  instructions: [
    'Make the .navbar a flex container with display: flex. Use justify-content to space the links evenly.',
    'Style the navbar links so they look like a real navigation bar (remove underlines, change colors).',
    'Make the .cards container also use display: flex with a gap between the cards.',
    'Add some basic styling to the .card elements (background color, padding, border-radius).',
  ],
  startingCode: {
    html: '<nav class="navbar">\n  <a href="#">Home</a>\n  <a href="#">About</a>\n  <a href="#">Contact</a>\n</nav>\n<div class="cards">\n  <div class="card">Card 1</div>\n  <div class="card">Card 2</div>\n  <div class="card">Card 3</div>\n</div>',
    css: '.navbar {\n  /* Make this a flex container */\n}\n\n.cards {\n  /* Make this a flex container too */\n}\n',
    js: '',
  },
  solution: {
    html: '<nav class="navbar">\n  <a href="#">Home</a>\n  <a href="#">About</a>\n  <a href="#">Contact</a>\n</nav>\n<div class="cards">\n  <div class="card">Card 1</div>\n  <div class="card">Card 2</div>\n  <div class="card">Card 3</div>\n</div>',
    css: `.navbar {
  display: flex;
  justify-content: space-around;
  align-items: center;
  background-color: #1e293b;
  padding: 1rem;
  border-radius: 8px;
}

.navbar a {
  color: white;
  text-decoration: none;
  font-weight: bold;
  font-size: 1.1rem;
}

.navbar a:hover {
  color: #60a5fa;
}

.cards {
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
}

.card {
  background-color: #3b82f6;
  color: white;
  padding: 1.5rem;
  border-radius: 8px;
  flex: 1;
  text-align: center;
  font-weight: bold;
}`,
    js: '',
  },
  hints: [
    'Start with .navbar { display: flex; } -- this makes the links line up horizontally.',
    'Use justify-content: space-around; or space-between; to spread out the nav links evenly.',
    'For the cards, use display: flex; and gap: 1rem; to add space between them.',
  ],
  validation: [
    { type: 'contains', target: 'css', value: 'display: flex', message: 'Add display: flex to create a flex container.' },
    { type: 'contains', target: 'css', value: 'justify-content', message: 'Use justify-content to control how items are spaced.' },
    { type: 'contains', target: 'css', value: 'gap', message: 'Use the gap property to add space between flex items.' },
  ],
  enabledTabs: ['html', 'css'],
};
