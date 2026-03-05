export default {
  id: 'css-03',
  module: 'css',
  difficulty: 'beginner',
  title: 'The Box Model',
  description: 'Understand how every HTML element is a box with content, padding, border, and margin.',
  theory: `
    <p>Here is a secret: <strong>every single HTML element is a rectangle</strong> (a box). Even if it looks round or has rounded corners, the browser treats it as a box. Understanding the <strong>box model</strong> is the key to controlling layout and spacing in CSS.</p>

    <p>Every box has four layers, from inside to outside:</p>
    <pre>
+---------------------------+
|         MARGIN            |  (space outside the border)
|  +---------------------+  |
|  |      BORDER         |  |
|  |  +---------------+  |  |
|  |  |    PADDING     |  |  |
|  |  |  +---------+  |  |  |
|  |  |  | CONTENT |  |  |  |
|  |  |  +---------+  |  |  |
|  |  +---------------+  |  |
|  +---------------------+  |
+---------------------------+</pre>

    <p><strong>Content</strong> is your text or image. <strong>Padding</strong> is the space between the content and the border (like cushioning inside a picture frame). <strong>Border</strong> is the visible edge around the element. <strong>Margin</strong> is the space outside the border that pushes other elements away.</p>

    <p>One useful tip: add <code>box-sizing: border-box;</code> to your elements. By default, padding and border are added <em>on top of</em> the width you set. With <code>border-box</code>, the padding and border are included <em>inside</em> the width, which makes sizing much more predictable.</p>
  `,
  instructions: [
    'Add padding inside the .card so the text does not touch the edges (try 20px or 1.5rem).',
    'Add a border to the .card (for example: 2px solid #333).',
    'Add a margin to create space around the .card (try 20px).',
    'Bonus: add a background-color and border-radius to make it look like a real card.',
  ],
  startingCode: {
    html: '<div class="card">\n  <h2>My Card</h2>\n  <p>This is a card with the box model.</p>\n</div>',
    css: '.card {\n  /* Add box model properties */\n}\n',
    js: '',
  },
  solution: {
    html: '<div class="card">\n  <h2>My Card</h2>\n  <p>This is a card with the box model.</p>\n</div>',
    css: `.card {
  padding: 24px;
  border: 2px solid #334155;
  margin: 20px;
  background-color: #ffffff;
  border-radius: 12px;
  box-sizing: border-box;
}

.card h2 {
  margin-top: 0;
  color: #1e293b;
}

.card p {
  color: #475569;
}`,
    js: '',
  },
  hints: [
    'Padding goes inside the border: padding: 20px; adds space around the content.',
    'Borders need three values: border: 2px solid #333; (thickness, style, color).',
    'Margin pushes the card away from the edges of the page: margin: 20px;',
  ],
  validation: [
    { type: 'contains', target: 'css', value: 'padding', message: 'Add padding inside the card to create inner spacing.' },
    { type: 'contains', target: 'css', value: 'border', message: 'Add a border to the card.' },
    { type: 'contains', target: 'css', value: 'margin', message: 'Add a margin to create space around the card.' },
  ],
  enabledTabs: ['html', 'css'],
};
