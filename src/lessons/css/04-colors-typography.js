export default {
  id: 'css-04',
  module: 'css',
  difficulty: 'beginner',
  title: 'Colors & Typography',
  description: 'Learn how to use different color formats and style text with fonts, sizes, and alignment.',
  theory: `
    <p>Color and typography are what give a website its personality. CSS gives you several ways to define <strong>colors</strong>:</p>
    <ul>
      <li><strong>Named colors</strong> -- simple words like <code>red</code>, <code>tomato</code>, <code>steelblue</code> (there are 140+ named colors).</li>
      <li><strong>Hex codes</strong> -- a # followed by 6 characters: <code>#ff0000</code> is red, <code>#00ff00</code> is green, <code>#0000ff</code> is blue.</li>
      <li><strong>RGB</strong> -- <code>rgb(255, 0, 0)</code> mixes red, green, and blue values from 0 to 255.</li>
    </ul>

    <p>For <strong>typography</strong> (text styling), the most important properties are:</p>
    <ul>
      <li><code>font-family</code> -- which font to use (e.g., <code>Arial, sans-serif</code>). Always include a fallback!</li>
      <li><code>font-size</code> -- how big the text is (e.g., <code>16px</code>, <code>1.2rem</code>).</li>
      <li><code>font-weight</code> -- how thick/bold the text is (<code>normal</code>, <code>bold</code>, or numbers like <code>700</code>).</li>
      <li><code>line-height</code> -- space between lines of text (e.g., <code>1.6</code> means 1.6 times the font size).</li>
      <li><code>text-align</code> -- horizontal alignment: <code>left</code>, <code>center</code>, <code>right</code>.</li>
    </ul>

    <p>A good rule of thumb: use <strong>sans-serif</strong> fonts (like Arial or Helvetica) for screens and keep your <code>line-height</code> at around 1.5-1.7 for body text. This makes long paragraphs much easier to read.</p>
  `,
  instructions: [
    'Set a font-family on the body (try Georgia, serif or Arial, sans-serif).',
    'Style the h1 with a custom color (try a hex code like #2563eb), a font-size, and center it with text-align.',
    'Style the .subtitle with a different color and a font-weight of bold.',
    'Style the .body-text with a comfortable font-size (16px-18px) and a line-height of 1.6.',
  ],
  startingCode: {
    html: '<h1>Typography Matters</h1>\n<p class="subtitle">Good fonts make a difference.</p>\n<p class="body-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Styling text properly improves readability.</p>',
    css: '/* Style the typography */\n',
    js: '',
  },
  solution: {
    html: '<h1>Typography Matters</h1>\n<p class="subtitle">Good fonts make a difference.</p>\n<p class="body-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Styling text properly improves readability.</p>',
    css: `body {
  font-family: Georgia, 'Times New Roman', serif;
  padding: 20px;
  background-color: #fefefe;
}

h1 {
  color: #2563eb;
  font-size: 2rem;
  text-align: center;
}

.subtitle {
  color: #64748b;
  font-weight: bold;
  font-size: 1.2rem;
  text-align: center;
}

.body-text {
  font-size: 18px;
  line-height: 1.6;
  color: #334155;
  max-width: 600px;
  margin: 0 auto;
}`,
    js: '',
  },
  hints: [
    'Set the font on the body so everything inherits it: body { font-family: Arial, sans-serif; }',
    'Use text-align: center; on the h1 to center the heading.',
    'For readable body text, combine font-size: 18px; with line-height: 1.6; on the .body-text class.',
  ],
  validation: [
    { type: 'contains', target: 'css', value: 'font-family', message: 'Add a font-family property to set the typeface.' },
    { type: 'contains', target: 'css', value: 'font-size', message: 'Add a font-size property to control the text size.' },
    { type: 'contains', target: 'css', value: 'text-align', message: 'Add text-align to control the horizontal alignment of text.' },
  ],
  enabledTabs: ['html', 'css'],
};
