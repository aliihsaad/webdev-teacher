export default {
  id: 'js-13',
  module: 'js',
  difficulty: 'advanced',
  title: 'Async/Await & Promises',
  description: 'Learn how to handle asynchronous operations using Promises and the modern async/await syntax.',
  theory: `
    <p>JavaScript is <strong>single-threaded</strong> -- it can only do one thing at a time. But what about operations that take time, like loading data from a server or waiting for a timer? JavaScript handles these with <strong>asynchronous</strong> code. Instead of blocking everything while waiting, it starts the operation, moves on, and comes back when the result is ready.</p>

    <p>A <strong>Promise</strong> represents a value that will be available in the future. It can be in one of three states: <em>pending</em> (still working), <em>fulfilled</em> (success), or <em>rejected</em> (failed). You create one with the Promise constructor and handle results with <code>.then()</code> and errors with <code>.catch()</code>:</p>

    <pre>const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => resolve("Done!"), 1000);
});

myPromise
  .then(result => console.log(result))
  .catch(error => console.log(error));</pre>

    <p>The <strong>async/await</strong> syntax makes Promises easier to read. Mark a function as <code>async</code>, then use <code>await</code> to pause until a Promise resolves. Use <code>try/catch</code> for error handling. The code reads almost like synchronous code:</p>

    <pre>async function loadData() {
  try {
    const result = await myPromise;
    console.log(result);
  } catch (error) {
    console.log("Failed:", error);
  }
}</pre>

    <p><code>Promise.all()</code> lets you run multiple Promises in parallel and wait for all of them to finish. This is much faster than awaiting them one by one. If any Promise rejects, the entire <code>Promise.all()</code> rejects. Use it when you have independent operations that can run simultaneously.</p>
  `,
  instructions: [
    'Create a function called simulateLoad(label, ms) that returns a new Promise. Inside, use setTimeout to resolve with the label string after ms milliseconds.',
    'Create an async function called loadSingle(). Inside, show "Loading..." in #single-result, then await simulateLoad("User Data", 1500) and display the result.',
    'Wrap the await call in a try/catch to handle potential errors, displaying any error in red.',
    'Add a click listener to #load-single-btn that calls loadSingle().',
    'Create another async function called loadAll(). Use Promise.all() to await three simulateLoad calls in parallel with different labels and times (e.g., "Users" 1000ms, "Posts" 1500ms, "Comments" 800ms).',
    'Display all three results in #parallel-result, and show the total time it took (it should be roughly equal to the longest single time, not the sum).',
    'Add a click listener to #load-all-btn that calls loadAll().',
  ],
  startingCode: {
    html: '<h1>Async Operations</h1>\n\n<section>\n  <h2>Single Load</h2>\n  <button id="load-single-btn">Load Data</button>\n  <p id="single-result">Click to load...</p>\n</section>\n\n<section>\n  <h2>Parallel Load (Promise.all)</h2>\n  <button id="load-all-btn">Load All</button>\n  <p id="parallel-result">Click to load all...</p>\n  <p id="time-taken"></p>\n</section>',
    css: 'body { font-family: sans-serif; padding: 1rem; max-width: 500px; }\nsection { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 1rem; margin-bottom: 1rem; }\nh2 { margin: 0 0 0.5rem; font-size: 1rem; color: #475569; }\nbutton { padding: 0.5rem 1rem; cursor: pointer; background: #3b82f6; color: white; border: none; border-radius: 4px; }\nbutton:disabled { background: #94a3b8; cursor: not-allowed; }\n.loading { color: #f59e0b; }\n.success { color: #059669; }\n.error { color: #dc2626; }',
    js: '// Build async data loaders\n',
  },
  solution: {
    html: '<h1>Async Operations</h1>\n\n<section>\n  <h2>Single Load</h2>\n  <button id="load-single-btn">Load Data</button>\n  <p id="single-result">Click to load...</p>\n</section>\n\n<section>\n  <h2>Parallel Load (Promise.all)</h2>\n  <button id="load-all-btn">Load All</button>\n  <p id="parallel-result">Click to load all...</p>\n  <p id="time-taken"></p>\n</section>',
    css: 'body { font-family: sans-serif; padding: 1rem; max-width: 500px; }\nsection { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 1rem; margin-bottom: 1rem; }\nh2 { margin: 0 0 0.5rem; font-size: 1rem; color: #475569; }\nbutton { padding: 0.5rem 1rem; cursor: pointer; background: #3b82f6; color: white; border: none; border-radius: 4px; }\nbutton:disabled { background: #94a3b8; cursor: not-allowed; }\n.loading { color: #f59e0b; }\n.success { color: #059669; }\n.error { color: #dc2626; }',
    js: '// Simulate an async operation\nfunction simulateLoad(label, ms) {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => {\n      resolve(label + " loaded successfully");\n    }, ms);\n  });\n}\n\n// Single async load\nasync function loadSingle() {\n  const resultEl = document.getElementById("single-result");\n  resultEl.textContent = "Loading...";\n  resultEl.className = "loading";\n\n  try {\n    const result = await simulateLoad("User Data", 1500);\n    resultEl.textContent = result;\n    resultEl.className = "success";\n  } catch (error) {\n    resultEl.textContent = "Error: " + error.message;\n    resultEl.className = "error";\n  }\n}\n\n// Parallel async load\nasync function loadAll() {\n  const resultEl = document.getElementById("parallel-result");\n  const timeEl = document.getElementById("time-taken");\n  resultEl.textContent = "Loading all...";\n  resultEl.className = "loading";\n\n  const start = Date.now();\n\n  try {\n    const results = await Promise.all([\n      simulateLoad("Users", 1000),\n      simulateLoad("Posts", 1500),\n      simulateLoad("Comments", 800)\n    ]);\n\n    const elapsed = Date.now() - start;\n    resultEl.textContent = results.join(" | ");\n    resultEl.className = "success";\n    timeEl.textContent = "Completed in " + elapsed + "ms (parallel!)";\n  } catch (error) {\n    resultEl.textContent = "Error: " + error.message;\n    resultEl.className = "error";\n  }\n}\n\ndocument.getElementById("load-single-btn").addEventListener("click", loadSingle);\ndocument.getElementById("load-all-btn").addEventListener("click", loadAll);',
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content: 'Create the helper first: <code>function simulateLoad(label, ms) { return new Promise((resolve) =&gt; { setTimeout(() =&gt; resolve(label + " loaded"), ms); }); }</code> -- this returns a Promise that resolves after a delay.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content: 'For the async functions, use: <code>async function loadSingle() { try { const result = await simulateLoad(...); } catch (error) { ... } }</code> -- update the DOM before await to show "Loading..." and after to show the result.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content: 'Promise.all takes an array of Promises: <code>const results = await Promise.all([simulateLoad("A", 1000), simulateLoad("B", 1500), ...]);</code> -- results is an array of all resolved values. Use Date.now() before and after to measure elapsed time.',
    },
  ],
  validation: [
    {
      type: 'regex',
      target: 'js',
      value: 'new\\s+Promise',
      message: 'Create a Promise using the new Promise() constructor.',
    },
    {
      type: 'contains',
      target: 'js',
      value: 'async',
      message: 'Use the async keyword to create an async function.',
    },
    {
      type: 'contains',
      target: 'js',
      value: 'await',
      message: 'Use await to pause until a Promise resolves.',
    },
    {
      type: 'contains',
      target: 'js',
      value: 'Promise.all',
      message: 'Use Promise.all() to run multiple Promises in parallel.',
    },
    {
      type: 'contains',
      target: 'js',
      value: 'setTimeout',
      message: 'Use setTimeout inside the Promise to simulate async delay.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
