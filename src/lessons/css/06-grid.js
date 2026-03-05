export default {
  id: 'css-06',
  module: 'css',
  difficulty: 'beginner',
  title: 'CSS Grid',
  description: 'Learn how to create two-dimensional layouts with CSS Grid for rows and columns.',
  theory: `
    <p>While Flexbox is great for arranging items in <em>one direction</em> (a row or a column), <strong>CSS Grid</strong> lets you create layouts in <em>two dimensions</em> -- rows AND columns at the same time. Think of it like a spreadsheet or a chessboard.</p>

    <p>To use Grid, add <code>display: grid;</code> to a container. Then define your columns with <code>grid-template-columns</code>. For example:</p>
    <pre>grid-template-columns: 1fr 1fr 1fr;</pre>
    <p>This creates three equal columns. The <code>fr</code> unit stands for "fraction" -- it divides the available space. So <code>1fr 1fr 1fr</code> means "three equal parts." You can also write this as <code>repeat(3, 1fr)</code> for short.</p>

    <p>Other useful Grid properties:</p>
    <ul>
      <li><code>grid-template-rows</code> -- defines row sizes (works the same way as columns).</li>
      <li><code>gap</code> -- adds space between grid cells (e.g., <code>gap: 1rem;</code>).</li>
      <li>You can mix units: <code>200px 1fr 1fr</code> gives a fixed first column and two flexible ones.</li>
    </ul>

    <p>Grid is perfect for photo galleries, dashboards, page layouts, and anything where you need items arranged in a neat grid pattern. It's one of the most powerful CSS features available!</p>
  `,
  instructions: [
    'Set display: grid on the .gallery container.',
    'Use grid-template-columns to create 3 equal columns (use 1fr 1fr 1fr or repeat(3, 1fr)).',
    'Add a gap between the grid items to give them breathing room.',
    'Bonus: add grid-template-rows or adjust the item styles to make the gallery look polished.',
  ],
  startingCode: {
    html: '<div class="gallery">\n  <div class="item">1</div>\n  <div class="item">2</div>\n  <div class="item">3</div>\n  <div class="item">4</div>\n  <div class="item">5</div>\n  <div class="item">6</div>\n</div>',
    css: `.gallery {
  /* Create a grid layout */
}

.item {
  background: #3b82f6;
  color: white;
  padding: 2rem;
  text-align: center;
  border-radius: 8px;
}
`,
    js: '',
  },
  solution: {
    html: '<div class="gallery">\n  <div class="item">1</div>\n  <div class="item">2</div>\n  <div class="item">3</div>\n  <div class="item">4</div>\n  <div class="item">5</div>\n  <div class="item">6</div>\n</div>',
    css: `.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  padding: 1rem;
}

.item {
  background: #3b82f6;
  color: white;
  padding: 2rem;
  text-align: center;
  border-radius: 8px;
  font-size: 1.5rem;
  font-weight: bold;
}

.item:hover {
  background: #2563eb;
  transform: scale(1.02);
  transition: all 0.2s;
}`,
    js: '',
  },
  hints: [
    'Start with .gallery { display: grid; } to turn on Grid layout.',
    'Define three columns with: grid-template-columns: 1fr 1fr 1fr; (or use repeat(3, 1fr) as a shorthand).',
    'Add gap: 1rem; to the .gallery to put space between each grid cell.',
  ],
  validation: [
    { type: 'contains', target: 'css', value: 'display: grid', message: 'Add display: grid to the .gallery to enable Grid layout.' },
    { type: 'contains', target: 'css', value: 'grid-template-columns', message: 'Use grid-template-columns to define your column layout.' },
  ],
  enabledTabs: ['html', 'css'],
};
