export default {
  id: 'html-04',
  module: 'html',
  difficulty: 'beginner',
  title: 'Lists',
  description: 'Learn to organize information with unordered (bulleted) and ordered (numbered) lists.',
  theory: `
    <p>Lists are everywhere on the web — navigation menus, recipe steps, shopping carts, to-do apps. HTML gives you two main types:</p>

    <p><strong>Unordered lists</strong> (<code>&lt;ul&gt;</code>) display items with bullet points. Use them when the order doesn't matter, like a shopping list:</p>

    <pre>&lt;ul&gt;
  &lt;li&gt;Apples&lt;/li&gt;
  &lt;li&gt;Bread&lt;/li&gt;
  &lt;li&gt;Milk&lt;/li&gt;
&lt;/ul&gt;</pre>

    <p><strong>Ordered lists</strong> (<code>&lt;ol&gt;</code>) display items with numbers. Use them when the sequence matters, like step-by-step instructions:</p>

    <pre>&lt;ol&gt;
  &lt;li&gt;Preheat the oven&lt;/li&gt;
  &lt;li&gt;Mix the ingredients&lt;/li&gt;
  &lt;li&gt;Bake for 20 minutes&lt;/li&gt;
&lt;/ol&gt;</pre>

    <p>Both types use <code>&lt;li&gt;</code> (list item) for each entry. The <code>&lt;li&gt;</code> tags always go <em>inside</em> either a <code>&lt;ul&gt;</code> or <code>&lt;ol&gt;</code> — never on their own.</p>
  `,
  instructions: [
    'Below the <code>&lt;h1&gt;</code>, create an <strong>unordered list</strong> (<code>&lt;ul&gt;</code>) with at least <strong>3 items</strong>. For example, a list of your favorite foods.',
    'Below that, create an <strong>ordered list</strong> (<code>&lt;ol&gt;</code>) with at least <strong>3 items</strong>. For example, the steps to make a sandwich.',
  ],
  startingCode: {
    html: '<h1>My Lists</h1>\n',
    css: '',
    js: '',
  },
  solution: {
    html: '<h1>My Lists</h1>\n\n<h2>Favorite Foods</h2>\n<ul>\n  <li>Pizza</li>\n  <li>Sushi</li>\n  <li>Tacos</li>\n</ul>\n\n<h2>How to Make a Sandwich</h2>\n<ol>\n  <li>Get two slices of bread</li>\n  <li>Add your favorite fillings</li>\n  <li>Put the slices together</li>\n</ol>\n',
    css: '',
    js: '',
  },
  hints: [
    'Start with <code>&lt;ul&gt;</code>, then put each item inside <code>&lt;li&gt;...&lt;/li&gt;</code> tags, then close with <code>&lt;/ul&gt;</code>.',
    'An ordered list works the same way — just use <code>&lt;ol&gt;</code> instead of <code>&lt;ul&gt;</code>. The browser will automatically add numbers.',
    'Make sure each list has at least 3 <code>&lt;li&gt;</code> items. That means 6 or more <code>&lt;li&gt;</code> tags total across both lists.',
  ],
  validation: [
    { type: 'contains', target: 'html', value: '<ul>', message: 'Add an unordered list using <code>&lt;ul&gt;</code>.' },
    { type: 'contains', target: 'html', value: '</ul>', message: 'Don\'t forget to close your <code>&lt;ul&gt;</code> tag.' },
    { type: 'contains', target: 'html', value: '<ol>', message: 'Add an ordered list using <code>&lt;ol&gt;</code>.' },
    { type: 'contains', target: 'html', value: '</ol>', message: 'Don\'t forget to close your <code>&lt;ol&gt;</code> tag.' },
    { type: 'count', target: 'html', value: '<li>', count: 6, message: 'You need at least 6 list items total (3 in each list).' },
  ],
  enabledTabs: ['html'],
};
