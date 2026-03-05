export default {
  id: 'js-01',
  module: 'js',
  difficulty: 'beginner',
  title: 'Hello JavaScript',
  description: 'Learn what JavaScript does and write your first lines of code using console.log() and the DOM.',
  theory: `
    <p>If HTML is the skeleton of a webpage and CSS is the clothing, then <strong>JavaScript is the muscles</strong> -- it makes things move and respond. JavaScript (JS) lets you make your pages interactive: respond to clicks, change text, show and hide things, and much more.</p>

    <p>The simplest thing you can do in JavaScript is print a message using <code>console.log()</code>. Think of the console as a hidden notebook where your code can write messages. Developers use it constantly for testing and debugging. You write it like this:</p>

    <pre>console.log("Hello!");</pre>

    <p>But users don't see the console -- they see the webpage. To show text on the actual page, you need to talk to the <strong>DOM</strong> (Document Object Model). The DOM is how JavaScript "sees" your HTML. You can grab an element and change its content:</p>

    <pre>document.getElementById("output").textContent = "Visible text!";</pre>

    <p>In our app, the JS tab runs automatically -- you don't need to add <code>&lt;script&gt;</code> tags. Just write your JavaScript and it will execute against the HTML you've written.</p>
  `,
  instructions: [
    'Use console.log() to print the message "Hello JavaScript!" (check the browser console to see it).',
    'Use document.getElementById("output") to select the paragraph element.',
    'Set its textContent to any message you like so it appears on the page.',
  ],
  startingCode: {
    html: '<h1>JavaScript</h1>\n<p id="output"></p>',
    css: 'body { font-family: sans-serif; padding: 1rem; }',
    js: '// Write your JavaScript here\n',
  },
  solution: {
    html: '<h1>JavaScript</h1>\n<p id="output"></p>',
    css: 'body { font-family: sans-serif; padding: 1rem; }',
    js: '// Print a message to the console\nconsole.log("Hello JavaScript!");\n\n// Show text on the page\ndocument.getElementById("output").textContent = "Hello from JavaScript!";',
  },
  hints: [
    'console.log() takes a string in quotes as its argument, like console.log("your message here");',
    'To grab an element, use document.getElementById("output") -- the ID must match what\'s in the HTML.',
    'Once you have the element, set its .textContent property: element.textContent = "your text";',
  ],
  validation: [
    {
      type: 'contains',
      target: 'js',
      value: 'console.log',
      message: 'Use console.log() to print a message to the console.',
    },
    {
      type: 'regex',
      target: 'js',
      value: '["\'].*["\']',
      message: 'Pass a string (text in quotes) to console.log().',
    },
    {
      type: 'contains',
      target: 'js',
      value: 'getElementById',
      message: 'Use document.getElementById() to select the output paragraph.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
