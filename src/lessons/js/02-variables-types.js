export default {
  id: 'js-02',
  module: 'js',
  difficulty: 'beginner',
  title: 'Variables & Data Types',
  description: 'Learn how to store information in variables and understand the basic data types in JavaScript.',
  theory: `
    <p>Variables are like <strong>labeled boxes</strong> where you store information. Instead of writing the same value over and over, you put it in a variable and use the label. In JavaScript, you create variables with <code>let</code> or <code>const</code>:</p>

    <pre>let score = 0;        // can be changed later
const name = "Alice";  // cannot be changed</pre>

    <p>Use <code>const</code> when the value won't change (like a name), and <code>let</code> when it might change (like a score). This helps prevent accidental bugs in your code.</p>

    <p>JavaScript has several <strong>data types</strong> -- the kinds of values you can store:</p>
    <ul>
      <li><strong>String</strong> -- text in quotes: <code>"hello"</code> or <code>'hello'</code></li>
      <li><strong>Number</strong> -- any number: <code>42</code>, <code>3.14</code></li>
      <li><strong>Boolean</strong> -- true or false: <code>true</code>, <code>false</code></li>
    </ul>

    <p>You can combine strings and variables using <strong>template literals</strong> (backtick quotes). Instead of clunky string concatenation, write:</p>

    <pre>const greeting = \`Hello, \${name}! You are \${age} years old.\`;</pre>

    <p>The <code>\${...}</code> parts get replaced with the variable values. This is much easier to read than joining strings with <code>+</code>.</p>
  `,
  instructions: [
    'Create a const variable called "name" and set it to your name (a string).',
    'Create a let variable called "age" and set it to your age (a number).',
    'Create a const variable called "isStudent" and set it to true or false (a boolean).',
    'Display each variable on the page using getElementById and textContent. Use the three paragraph elements provided.',
  ],
  startingCode: {
    html: '<h1>About Me</h1>\n<p id="name-display"></p>\n<p id="age-display"></p>\n<p id="student-display"></p>',
    css: 'body { font-family: sans-serif; padding: 1rem; }',
    js: '// Create your variables here\n',
  },
  solution: {
    html: '<h1>About Me</h1>\n<p id="name-display"></p>\n<p id="age-display"></p>\n<p id="student-display"></p>',
    css: 'body { font-family: sans-serif; padding: 1rem; }',
    js: '// Create variables\nconst name = "Alex";\nlet age = 25;\nconst isStudent = true;\n\n// Display them on the page\ndocument.getElementById("name-display").textContent = `Name: ${name}`;\ndocument.getElementById("age-display").textContent = `Age: ${age}`;\ndocument.getElementById("student-display").textContent = `Student: ${isStudent}`;',
  },
  hints: [
    'Declare variables like this: const name = "YourName"; -- strings need quotes, numbers and booleans do not.',
    'Grab each paragraph with document.getElementById("name-display") and set its .textContent to your variable.',
    'Try template literals for nicer output: `Name: ${name}` -- note the backtick quotes, not regular quotes.',
  ],
  validation: [
    {
      type: 'regex',
      target: 'js',
      value: '(const|let)',
      message: 'Use const or let to declare your variables.',
    },
    {
      type: 'regex',
      target: 'js',
      value: '(getElementById|querySelector)',
      message: 'Use getElementById() or querySelector() to select the display elements.',
    },
    {
      type: 'contains',
      target: 'js',
      value: 'textContent',
      message: 'Set the textContent of each element to display your variables.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
