export default {
  id: 'js-03',
  module: 'js',
  difficulty: 'beginner',
  title: 'Functions',
  description: 'Learn how to create reusable blocks of code with functions, parameters, and return values.',
  theory: `
    <p>A function is like a <strong>recipe</strong>. You write the steps once, give it a name, and then use (or "call") that recipe whenever you need it. This saves you from writing the same code over and over.</p>

    <p>Here is how you create a function using the <code>function</code> keyword:</p>

    <pre>function sayHello() {
  return "Hello!";
}</pre>

    <p>Functions can accept <strong>parameters</strong> -- these are placeholders for information you pass in. When you call the function, you provide the actual values (called <strong>arguments</strong>):</p>

    <pre>function greet(name) {
  return "Hello, " + name + "!";
}

const message = greet("Alice"); // "Hello, Alice!"</pre>

    <p>The <code>return</code> keyword sends a value back from the function. Without it, the function runs its code but gives back <code>undefined</code>. Think of return as the finished dish coming out of the kitchen.</p>

    <p>There is also a shorter way to write functions called <strong>arrow functions</strong>:</p>

    <pre>const greet = (name) => {
  return "Hello, " + name + "!";
};</pre>

    <p>Both styles work the same for now. Use whichever feels more readable to you.</p>
  `,
  instructions: [
    'Create a function called "greet" that takes a "name" parameter and returns a greeting string like "Hello, Alice!".',
    'Call the greet function with a name and display the result in the #greeting paragraph.',
    'Bonus: Create a second function called "add" that takes two numbers and returns their sum. Display the result in #result.',
  ],
  startingCode: {
    html: '<h1>Functions</h1>\n<p id="greeting"></p>\n<p id="result"></p>',
    css: 'body { font-family: sans-serif; padding: 1rem; }',
    js: '// Create a greet function\n',
  },
  solution: {
    html: '<h1>Functions</h1>\n<p id="greeting"></p>\n<p id="result"></p>',
    css: 'body { font-family: sans-serif; padding: 1rem; }',
    js: '// Create a greet function\nfunction greet(name) {\n  return "Hello, " + name + "!";\n}\n\n// Call the function and display the result\ndocument.getElementById("greeting").textContent = greet("Alice");\n\n// Bonus: create an add function\nfunction add(a, b) {\n  return a + b;\n}\n\ndocument.getElementById("result").textContent = "2 + 3 = " + add(2, 3);',
  },
  hints: [
    'Start with: function greet(name) { } -- the code inside the curly braces is what runs when you call greet().',
    'Use the return keyword to send back a value: return "Hello, " + name + "!";',
    'Call your function and store the result: const message = greet("Alice"); then set an element\'s textContent to that message.',
  ],
  validation: [
    {
      type: 'contains',
      target: 'js',
      value: 'function',
      message: 'Define a function using the function keyword.',
    },
    {
      type: 'regex',
      target: 'js',
      value: 'greet\\s*\\(',
      message: 'Name your function "greet" and give it a parameter.',
    },
    {
      type: 'contains',
      target: 'js',
      value: 'return',
      message: 'Use the return keyword to send back a greeting string from your function.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
