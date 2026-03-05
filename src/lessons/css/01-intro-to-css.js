export default {
  id: 'css-01',
  module: 'css',
  difficulty: 'beginner',
  title: 'Introduction to CSS',
  description: 'Learn what CSS is and how to use it to add colors and styles to your web pages.',
  theory: `
    <p>If HTML is the skeleton of a web page, <strong>CSS</strong> (Cascading Style Sheets) is the clothing, makeup, and accessories. CSS controls how your HTML elements <em>look</em> -- colors, sizes, fonts, spacing, and more.</p>

    <p>CSS works with a simple pattern: you pick an element, then tell it how to look. The syntax is:</p>
    <pre>selector {
  property: value;
}</pre>

    <p>For example, <code>color: blue;</code> changes the text color, and <code>background-color: yellow;</code> changes the background. Each line inside the curly braces is called a <strong>declaration</strong>, and it always ends with a semicolon <code>;</code>.</p>

    <p>In a normal website, you would write CSS inside a <code>&lt;style&gt;</code> tag or in a separate <code>.css</code> file. In this app, the <strong>CSS tab</strong> automatically applies your styles to the HTML -- so just write your CSS rules and see the results instantly!</p>

    <p>Let's start by changing some colors. You'll target the <code>h1</code> element and the <code>body</code> element using their tag names as selectors.</p>
  `,
  instructions: [
    'In the CSS tab, write a rule for the h1 element that sets its color to blue.',
    'Add another rule for the body element that sets a background-color (try lightgray, #f0f0f0, or any color you like).',
    'Check the preview to see your styles applied!',
  ],
  startingCode: {
    html: '<h1>Hello CSS!</h1>\n<p>CSS makes things pretty.</p>',
    css: '/* Write your CSS here */\n',
    js: '',
  },
  solution: {
    html: '<h1>Hello CSS!</h1>\n<p>CSS makes things pretty.</p>',
    css: `h1 {
  color: blue;
}

body {
  background-color: #f0f0f0;
}`,
    js: '',
  },
  hints: [
    'To style an element, write its tag name followed by curly braces: h1 { }',
    'Inside the braces, write property: value; -- for example: color: blue;',
    'For the body background, use: body { background-color: lightgray; }',
  ],
  validation: [
    { type: 'contains', target: 'css', value: 'color', message: 'Add a color property to change the text color.' },
    { type: 'contains', target: 'css', value: 'background', message: 'Add a background-color property to the body.' },
  ],
  enabledTabs: ['html', 'css'],
};
