export default {
  id: 'html-02',
  module: 'html',
  difficulty: 'beginner',
  title: 'Headings & Paragraphs',
  description: 'Master all six heading levels and learn to structure text with paragraphs and line breaks.',
  theory: `
    <p>In the last lesson you used <code>&lt;h1&gt;</code> for a heading. But HTML actually gives you <strong>six levels of headings</strong>, from <code>&lt;h1&gt;</code> (the biggest and most important) down to <code>&lt;h6&gt;</code> (the smallest). Think of them like the outline of a book:</p>

    <ul>
      <li><code>&lt;h1&gt;</code> — The book title (use only once per page)</li>
      <li><code>&lt;h2&gt;</code> — Chapter titles</li>
      <li><code>&lt;h3&gt;</code> — Section titles within a chapter</li>
      <li><code>&lt;h4&gt;</code> to <code>&lt;h6&gt;</code> — Sub-sections (less commonly used)</li>
    </ul>

    <p>You already know <code>&lt;p&gt;</code> for paragraphs. You can use as many paragraphs as you like to organize your text. Each <code>&lt;p&gt;</code> element automatically starts on a new line with some space above and below it.</p>

    <p>Sometimes you just want a quick line break <em>inside</em> a paragraph without starting a whole new one. For that, use <code>&lt;br&gt;</code>. This is a <strong>self-closing tag</strong> — it doesn't need a closing tag because it doesn't wrap any content.</p>

    <pre>&lt;p&gt;Line one&lt;br&gt;Line two, same paragraph&lt;/p&gt;</pre>
  `,
  instructions: [
    'The page already has an <code>&lt;h1&gt;</code>. Add an <code>&lt;h2&gt;</code> heading below it with any subtitle you like.',
    'Add an <code>&lt;h3&gt;</code> heading below the <code>&lt;h2&gt;</code>.',
    'Add at least <strong>two</strong> <code>&lt;p&gt;</code> paragraphs with some text. Place them anywhere that makes sense.',
  ],
  startingCode: {
    html: '<h1>My Page</h1>\n',
    css: '',
    js: '',
  },
  solution: {
    html: '<h1>My Page</h1>\n<h2>About This Page</h2>\n<p>This page demonstrates different heading levels. Headings help organize content just like chapters in a book.</p>\n<h3>More Details</h3>\n<p>You can use headings from h1 all the way down to h6. Each one is smaller than the last.</p>\n',
    css: '',
    js: '',
  },
  hints: [
    'An <code>&lt;h2&gt;</code> works just like <code>&lt;h1&gt;</code> — just change the number: <code>&lt;h2&gt;Your Text&lt;/h2&gt;</code>.',
    'Make sure you have at least two separate <code>&lt;p&gt;...&lt;/p&gt;</code> elements. Each paragraph needs its own opening and closing tags.',
    'A valid structure could be: h1, then h2, then a paragraph, then h3, then another paragraph.',
  ],
  validation: [
    { type: 'contains', target: 'html', value: '<h2>', message: 'Add an <code>&lt;h2&gt;</code> heading to your page.' },
    { type: 'contains', target: 'html', value: '</h2>', message: 'Don\'t forget to close your <code>&lt;h2&gt;</code> tag.' },
    { type: 'contains', target: 'html', value: '<h3>', message: 'Add an <code>&lt;h3&gt;</code> heading to your page.' },
    { type: 'contains', target: 'html', value: '</h3>', message: 'Don\'t forget to close your <code>&lt;h3&gt;</code> tag.' },
    { type: 'count', target: 'html', value: '<p>', count: 2, message: 'Add at least 2 paragraphs using <code>&lt;p&gt;</code> tags.' },
  ],
  enabledTabs: ['html'],
};
