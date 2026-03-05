export default {
  id: 'html-01',
  module: 'html',
  difficulty: 'beginner',
  title: 'Your First Webpage',
  description: 'Learn what HTML is and create your very first webpage with a heading and paragraph.',
  theory: `
    <p>Welcome to web development! Every website you visit is built with <strong>HTML</strong> (HyperText Markup Language). Think of HTML as the <strong>skeleton</strong> of a webpage — it defines the structure and content, like the bones in your body give you shape.</p>

    <p>HTML uses <strong>tags</strong> to tell the browser what to display. Most tags come in pairs: an <strong>opening tag</strong> and a <strong>closing tag</strong>. The closing tag has a forward slash <code>/</code> before the name:</p>

    <pre>&lt;tagname&gt;Your content goes here&lt;/tagname&gt;</pre>

    <p>Let's learn your first two tags:</p>
    <ul>
      <li><code>&lt;h1&gt;</code> — A <strong>heading</strong>. It creates big, bold text, like a newspaper headline. The "h" stands for heading and "1" means it's the most important one.</li>
      <li><code>&lt;p&gt;</code> — A <strong>paragraph</strong>. It wraps normal text, just like paragraphs in a book.</li>
    </ul>

    <p>Here's a quick example:</p>
    <pre>&lt;h1&gt;Welcome!&lt;/h1&gt;
&lt;p&gt;This is my first webpage.&lt;/p&gt;</pre>
  `,
  instructions: [
    'Add an <code>&lt;h1&gt;</code> element with the text <code>Hello World</code> inside it.',
    'Below the heading, add a <code>&lt;p&gt;</code> element with any text you like — introduce yourself, say something fun, anything!',
  ],
  startingCode: {
    html: '<!-- Write your HTML here -->\n',
    css: '',
    js: '',
  },
  solution: {
    html: '<h1>Hello World</h1>\n<p>This is my very first webpage and I am excited to learn HTML!</p>\n',
    css: '',
    js: '',
  },
  hints: [
    'A heading looks like this: <code>&lt;h1&gt;Your Text&lt;/h1&gt;</code>. Don\'t forget the closing tag with the slash!',
    'A paragraph works the same way: <code>&lt;p&gt;Your text here&lt;/p&gt;</code>. Put it on a new line below your heading.',
    'Make sure your h1 contains exactly <code>Hello World</code> and your paragraph can say anything you want.',
  ],
  validation: [
    { type: 'contains', target: 'html', value: '<h1>', message: 'Add an <code>&lt;h1&gt;</code> opening tag for your heading.' },
    { type: 'contains', target: 'html', value: '</h1>', message: 'Don\'t forget to close your <code>&lt;h1&gt;</code> tag with <code>&lt;/h1&gt;</code>.' },
    { type: 'contains', target: 'html', value: '<p>', message: 'Add a <code>&lt;p&gt;</code> tag for your paragraph.' },
    { type: 'contains', target: 'html', value: '</p>', message: 'Don\'t forget to close your <code>&lt;p&gt;</code> tag with <code>&lt;/p&gt;</code>.' },
    { type: 'regex', target: 'html', value: '<h1>[^<]+<\\/h1>', message: 'Your <code>&lt;h1&gt;</code> needs some text inside it.' },
  ],
  enabledTabs: ['html'],
};
