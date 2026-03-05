export default {
  id: 'js-06',
  module: 'js',
  difficulty: 'beginner',
  title: 'Conditionals & Loops',
  description: 'Learn how to make decisions with if/else and repeat actions with for loops.',
  theory: `
    <p>Programs need to make <strong>decisions</strong>. "If the user is logged in, show the dashboard. Otherwise, show the login page." In JavaScript, you use <code>if</code> and <code>else</code> for this:</p>

    <pre>if (score > 90) {
  console.log("Excellent!");
} else if (score > 60) {
  console.log("Good job!");
} else {
  console.log("Keep practicing!");
}</pre>

    <p>You compare values using <strong>comparison operators</strong>: <code>===</code> (equals), <code>!==</code> (not equals), <code>&gt;</code> (greater than), <code>&lt;</code> (less than), <code>&gt;=</code> and <code>&lt;=</code>. Always use triple equals <code>===</code> instead of double <code>==</code> -- it is stricter and avoids weird bugs.</p>

    <p>When you need to do something <strong>repeatedly</strong>, use a <code>for</code> loop. Think of it as telling the computer "do this 10 times":</p>

    <pre>for (let i = 0; i &lt; 5; i++) {
  console.log("Round " + i);
}</pre>

    <p>The three parts of a for loop are: <strong>start</strong> (<code>let i = 0</code>), <strong>condition</strong> (<code>i &lt; 5</code> -- keep going while true), and <strong>step</strong> (<code>i++</code> -- add 1 each time). Loops are great for working with <strong>arrays</strong> -- ordered lists of values:</p>

    <pre>const fruits = ["Apple", "Banana", "Cherry"];
for (let i = 0; i &lt; fruits.length; i++) {
  console.log(fruits[i]);
}</pre>
  `,
  instructions: [
    'Add a click event listener to #check-btn that reads the number from #num-input.',
    'Use if/else to check if the number is positive, negative, or zero, and display the result in #num-result.',
    'Create an array of at least 3 items (like fruits or colors).',
    'Use a for loop to create an <li> element for each item and append it to #my-list.',
  ],
  startingCode: {
    html: '<h1>Logic</h1>\n<input type="number" id="num-input" placeholder="Enter a number">\n<button id="check-btn">Check</button>\n<p id="num-result"></p>\n<h2>Generated List</h2>\n<ul id="my-list"></ul>',
    css: 'body { font-family: sans-serif; padding: 1rem; }\nbutton { padding: 0.5rem 1rem; cursor: pointer; }\ninput { padding: 0.5rem; width: 150px; }',
    js: '// Add number checker and loop\n',
  },
  solution: {
    html: '<h1>Logic</h1>\n<input type="number" id="num-input" placeholder="Enter a number">\n<button id="check-btn">Check</button>\n<p id="num-result"></p>\n<h2>Generated List</h2>\n<ul id="my-list"></ul>',
    css: 'body { font-family: sans-serif; padding: 1rem; }\nbutton { padding: 0.5rem 1rem; cursor: pointer; }\ninput { padding: 0.5rem; width: 150px; }',
    js: '// Number checker\nconst checkBtn = document.getElementById("check-btn");\nconst numInput = document.getElementById("num-input");\nconst numResult = document.getElementById("num-result");\n\ncheckBtn.addEventListener("click", function() {\n  const num = Number(numInput.value);\n\n  if (num > 0) {\n    numResult.textContent = num + " is positive!";\n  } else if (num < 0) {\n    numResult.textContent = num + " is negative!";\n  } else {\n    numResult.textContent = "Zero -- right in the middle!";\n  }\n});\n\n// Generate a list with a loop\nconst items = ["Apple", "Banana", "Cherry", "Dragonfruit"];\nconst myList = document.getElementById("my-list");\n\nfor (let i = 0; i < items.length; i++) {\n  const li = document.createElement("li");\n  li.textContent = items[i];\n  myList.appendChild(li);\n}',
  },
  hints: [
    'Read the input value with document.getElementById("num-input").value -- remember to convert it to a number with Number() since input values are always strings.',
    'Structure your check as: if (num > 0) { ... } else if (num < 0) { ... } else { ... } to cover all three cases.',
    'In the loop, create a new <li> each time with document.createElement("li"), set its textContent, then use appendChild() to add it to the <ul>.',
  ],
  validation: [
    {
      type: 'contains',
      target: 'js',
      value: 'if',
      message: 'Use an if statement to check whether the number is positive, negative, or zero.',
    },
    {
      type: 'contains',
      target: 'js',
      value: 'for',
      message: 'Use a for loop to generate the list items.',
    },
    {
      type: 'regex',
      target: 'js',
      value: '(addEventListener|onclick)',
      message: 'Use addEventListener (or onclick) to handle the button click.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
