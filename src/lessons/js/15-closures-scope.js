export default {
  id: 'js-15',
  module: 'js',
  difficulty: 'advanced',
  title: 'Closures & Scope',
  description: 'Understand lexical scope, closures, and how to use them to create private state and factory functions.',
  theory: `
    <p><strong>Scope</strong> determines where variables are accessible. JavaScript has three types: <em>global scope</em> (accessible everywhere), <em>function scope</em> (variables declared inside a function stay inside it), and <em>block scope</em> (variables declared with <code>let</code> or <code>const</code> inside curly braces <code>{}</code> stay inside that block). Understanding scope prevents bugs and variable name collisions:</p>

    <pre>let global = "I'm everywhere";

function myFunc() {
  let local = "I'm only in myFunc";
  if (true) {
    let blocked = "I'm only in this if-block";
  }
  // blocked is NOT accessible here
}</pre>

    <p>A <strong>closure</strong> is a function that "remembers" the variables from where it was created, even after that outer function has finished running. This is one of JavaScript's most powerful features. When an inner function references a variable from an outer function, it forms a closure around it:</p>

    <pre>function createCounter() {
  let count = 0;  // private variable
  return {
    increment: function() { count++; return count; },
    getCount: function() { return count; }
  };
}
const counter = createCounter();
counter.increment(); // 1
counter.increment(); // 2</pre>

    <p>In this example, <code>count</code> is not accessible from outside -- it is <strong>private state</strong>. Only the returned functions can read or modify it. This is the <strong>module pattern</strong> -- closures let you create objects with truly private data.</p>

    <p><strong>Factory functions</strong> use closures to create multiple independent instances. Each call to the factory creates a new scope with its own private variables. An <strong>IIFE</strong> (Immediately Invoked Function Expression) is a function that runs right away: <code>(function() { ... })()</code>. It creates a private scope to avoid polluting the global namespace. Closures are the foundation of many JavaScript patterns and are key to understanding frameworks and libraries.</p>
  `,
  instructions: [
    'Create a factory function called createCounter(name) that returns an object with three methods: increment(), decrement(), and getCount(). Use a private count variable (via closure) that starts at 0.',
    'Call createCounter twice with different names (e.g., "Counter A" and "Counter B") to create two independent counters.',
    'For Counter A: connect #inc-a to increment, #dec-a to decrement, and display the count in #count-a. Do the same for Counter B with #inc-b, #dec-b, and #count-b.',
    'Verify that each counter maintains its own independent state -- clicking Counter A does not affect Counter B.',
    'Create an IIFE that sets up a click tracker. It should privately track how many total button clicks happened across the page and display it in #total-clicks.',
    'Add the name parameter to each counter\'s display, so #count-a shows something like "Counter A: 3".',
  ],
  startingCode: {
    html: '<h1>Closure Counters</h1>\n\n<div class="counter-row">\n  <div class="counter-widget">\n    <h2>Counter A</h2>\n    <p id="count-a">Counter A: 0</p>\n    <div class="btn-group">\n      <button id="dec-a">-</button>\n      <button id="inc-a">+</button>\n    </div>\n  </div>\n\n  <div class="counter-widget">\n    <h2>Counter B</h2>\n    <p id="count-b">Counter B: 0</p>\n    <div class="btn-group">\n      <button id="dec-b">-</button>\n      <button id="inc-b">+</button>\n    </div>\n  </div>\n</div>\n\n<p id="total-clicks">Total clicks: 0</p>',
    css: 'body { font-family: sans-serif; padding: 1rem; }\n.counter-row { display: flex; gap: 1rem; margin-bottom: 1rem; }\n.counter-widget { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 1rem; flex: 1; text-align: center; }\nh2 { margin: 0 0 0.5rem; font-size: 1rem; color: #475569; }\n.counter-widget p { font-size: 1.5rem; font-weight: bold; color: #1e293b; margin: 0.5rem 0; }\n.btn-group { display: flex; gap: 0.5rem; justify-content: center; }\nbutton { width: 40px; height: 40px; font-size: 1.2rem; cursor: pointer; border: none; border-radius: 4px; color: white; }\n.btn-group button:first-child { background: #ef4444; }\n.btn-group button:last-child { background: #22c55e; }\n#total-clicks { text-align: center; color: #6b7280; font-size: 0.9rem; }',
    js: '// Build counter widgets using closures\n',
  },
  solution: {
    html: '<h1>Closure Counters</h1>\n\n<div class="counter-row">\n  <div class="counter-widget">\n    <h2>Counter A</h2>\n    <p id="count-a">Counter A: 0</p>\n    <div class="btn-group">\n      <button id="dec-a">-</button>\n      <button id="inc-a">+</button>\n    </div>\n  </div>\n\n  <div class="counter-widget">\n    <h2>Counter B</h2>\n    <p id="count-b">Counter B: 0</p>\n    <div class="btn-group">\n      <button id="dec-b">-</button>\n      <button id="inc-b">+</button>\n    </div>\n  </div>\n</div>\n\n<p id="total-clicks">Total clicks: 0</p>',
    css: 'body { font-family: sans-serif; padding: 1rem; }\n.counter-row { display: flex; gap: 1rem; margin-bottom: 1rem; }\n.counter-widget { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 1rem; flex: 1; text-align: center; }\nh2 { margin: 0 0 0.5rem; font-size: 1rem; color: #475569; }\n.counter-widget p { font-size: 1.5rem; font-weight: bold; color: #1e293b; margin: 0.5rem 0; }\n.btn-group { display: flex; gap: 0.5rem; justify-content: center; }\nbutton { width: 40px; height: 40px; font-size: 1.2rem; cursor: pointer; border: none; border-radius: 4px; color: white; }\n.btn-group button:first-child { background: #ef4444; }\n.btn-group button:last-child { background: #22c55e; }\n#total-clicks { text-align: center; color: #6b7280; font-size: 0.9rem; }',
    js: '// Factory function using closure for private state\nfunction createCounter(name) {\n  let count = 0;\n\n  return {\n    increment: function() {\n      count++;\n      return count;\n    },\n    decrement: function() {\n      count--;\n      return count;\n    },\n    getCount: function() {\n      return count;\n    },\n    getName: function() {\n      return name;\n    }\n  };\n}\n\n// Create two independent counters\nconst counterA = createCounter("Counter A");\nconst counterB = createCounter("Counter B");\n\n// IIFE for click tracking with private state\nconst clickTracker = (function() {\n  let totalClicks = 0;\n\n  return {\n    track: function() {\n      totalClicks++;\n      document.getElementById("total-clicks").textContent = "Total clicks: " + totalClicks;\n    }\n  };\n})();\n\n// Helper to update display\nfunction updateDisplay(counter, elementId) {\n  document.getElementById(elementId).textContent = counter.getName() + ": " + counter.getCount();\n}\n\n// Wire up Counter A\ndocument.getElementById("inc-a").addEventListener("click", function() {\n  counterA.increment();\n  updateDisplay(counterA, "count-a");\n  clickTracker.track();\n});\n\ndocument.getElementById("dec-a").addEventListener("click", function() {\n  counterA.decrement();\n  updateDisplay(counterA, "count-a");\n  clickTracker.track();\n});\n\n// Wire up Counter B\ndocument.getElementById("inc-b").addEventListener("click", function() {\n  counterB.increment();\n  updateDisplay(counterB, "count-b");\n  clickTracker.track();\n});\n\ndocument.getElementById("dec-b").addEventListener("click", function() {\n  counterB.decrement();\n  updateDisplay(counterB, "count-b");\n  clickTracker.track();\n});',
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content: 'Your factory function should declare <code>let count = 0;</code> inside, then return an object with methods that read and modify count. Each call to createCounter creates a NEW scope: <code>const counterA = createCounter("Counter A");</code>',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content: 'Wire up buttons with addEventListener. In each handler, call the counter method (e.g., counterA.increment()), then update the display element. The key insight is that counterA and counterB have completely separate count variables because each createCounter call made a new closure.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content: 'For the IIFE click tracker: <code>const clickTracker = (function() { let totalClicks = 0; return { track: function() { totalClicks++; /* update DOM */ } }; })();</code> -- the extra () at the end invokes it immediately. Call clickTracker.track() in every button handler.',
    },
  ],
  validation: [
    {
      type: 'regex',
      target: 'js',
      value: 'function\\s+createCounter',
      message: 'Create a factory function called createCounter.',
    },
    {
      type: 'regex',
      target: 'js',
      value: 'let\\s+count\\s*=\\s*0',
      message: 'Declare a private count variable inside the factory function.',
    },
    {
      type: 'regex',
      target: 'js',
      value: 'return\\s*\\{',
      message: 'Return an object with methods that access the private count variable.',
    },
    {
      type: 'regex',
      target: 'js',
      value: '\\(function\\s*\\(',
      message: 'Use an IIFE (Immediately Invoked Function Expression) for the click tracker.',
    },
    {
      type: 'regex',
      target: 'js',
      value: 'createCounter\\(.*\\).*\\n.*createCounter\\(',
      message: 'Create two independent counter instances using the factory function.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
