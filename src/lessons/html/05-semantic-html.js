export default {
  id: 'html-05',
  module: 'html',
  difficulty: 'beginner',
  title: 'Semantic HTML',
  description: 'Learn to use semantic elements to give your page meaningful structure that helps browsers and screen readers.',
  theory: `
    <p>So far, we've put content directly on the page without much structure. But real websites have clear sections — a header at the top, navigation links, main content, and a footer at the bottom. HTML provides <strong>semantic tags</strong> for exactly this purpose.</p>

    <p>"Semantic" means "relating to meaning." These tags don't change how things <em>look</em> — they tell the browser (and search engines, and screen readers) what each part of the page <em>means</em>:</p>

    <ul>
      <li><code>&lt;header&gt;</code> — The top section, usually contains the site title or logo</li>
      <li><code>&lt;nav&gt;</code> — Navigation links (menus)</li>
      <li><code>&lt;main&gt;</code> — The primary content of the page (use only once)</li>
      <li><code>&lt;section&gt;</code> — A thematic grouping of content</li>
      <li><code>&lt;article&gt;</code> — Self-contained content (like a blog post or news story)</li>
      <li><code>&lt;footer&gt;</code> — The bottom section, usually contains copyright or contact info</li>
    </ul>

    <p>Think of it like building a house: you could dump everything in one room, but it's much better to have a kitchen, bedroom, and bathroom. Semantic HTML organizes your page the same way.</p>

    <p>Why does this matter? <strong>Accessibility</strong> — screen readers use these tags to help visually impaired users navigate. <strong>SEO</strong> — search engines understand your page better. <strong>Maintainability</strong> — other developers (and future you) can read your code more easily.</p>
  `,
  instructions: [
    'Create a <code>&lt;header&gt;</code> element containing an <code>&lt;h1&gt;</code> with your site name.',
    'Below the header, add a <code>&lt;main&gt;</code> element with at least one paragraph of content inside.',
    'At the bottom, add a <code>&lt;footer&gt;</code> element with some text (like a copyright notice or your name).',
  ],
  startingCode: {
    html: '<!-- Create a semantic page structure -->\n',
    css: '',
    js: '',
  },
  solution: {
    html: '<header>\n  <h1>My Awesome Website</h1>\n</header>\n\n<main>\n  <h2>Welcome!</h2>\n  <p>This is the main content area of my website. Here you will find all the important information.</p>\n</main>\n\n<footer>\n  <p>Copyright 2026 - My Website. All rights reserved.</p>\n</footer>\n',
    css: '',
    js: '',
  },
  hints: [
    'Semantic tags work just like any other tag: <code>&lt;header&gt;...content...&lt;/header&gt;</code>. You put other elements inside them.',
    'Place your <code>&lt;h1&gt;</code> inside the <code>&lt;header&gt;</code> tags, and put paragraphs inside the <code>&lt;main&gt;</code> tags.',
    'The <code>&lt;footer&gt;</code> goes at the very end. A simple <code>&lt;p&gt;</code> with copyright text inside it works perfectly.',
  ],
  validation: [
    { type: 'contains', target: 'html', value: '<header>', message: 'Add a <code>&lt;header&gt;</code> element at the top of your page.' },
    { type: 'contains', target: 'html', value: '</header>', message: 'Don\'t forget to close your <code>&lt;header&gt;</code> tag.' },
    { type: 'contains', target: 'html', value: '<main>', message: 'Add a <code>&lt;main&gt;</code> element for your primary content.' },
    { type: 'contains', target: 'html', value: '</main>', message: 'Don\'t forget to close your <code>&lt;main&gt;</code> tag.' },
    { type: 'contains', target: 'html', value: '<footer>', message: 'Add a <code>&lt;footer&gt;</code> element at the bottom of your page.' },
    { type: 'contains', target: 'html', value: '</footer>', message: 'Don\'t forget to close your <code>&lt;footer&gt;</code> tag.' },
  ],
  enabledTabs: ['html'],
};
