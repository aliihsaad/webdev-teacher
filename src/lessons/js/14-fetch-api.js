export default {
  id: 'js-14',
  module: 'js',
  difficulty: 'advanced',
  title: 'Fetch API & JSON',
  description: 'Learn how to fetch data from APIs, handle JSON responses, and display data with loading and error states.',
  theory: `
    <p>The <strong>Fetch API</strong> is how modern JavaScript communicates with servers. <code>fetch()</code> makes an HTTP request and returns a Promise that resolves with a Response object. Since our code runs in a sandbox, we will create <strong>mock fetch functions</strong> that simulate real API calls using Promises -- the patterns are exactly the same as with real APIs.</p>

    <p>A typical fetch workflow looks like this: make the request, check the response, parse the JSON body, and use the data. With async/await it is clean and readable:</p>

    <pre>async function getUsers() {
  const response = await fetch("/api/users");
  if (!response.ok) throw new Error("HTTP " + response.status);
  const data = await response.json();
  return data;
}</pre>

    <p>Since we cannot make real HTTP requests here, we simulate the same pattern with a function that returns a Promise resolving with mock data. This teaches the exact same concepts -- async flow, JSON parsing, error handling, and loading states:</p>

    <pre>function mockFetch(url) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (url === "/api/users") {
        resolve({ ok: true, json: () => Promise.resolve([...]) });
      } else {
        reject(new Error("Not found"));
      }
    }, 1000);
  });
}</pre>

    <p>Professional apps always handle three states: <strong>loading</strong> (show a spinner or message), <strong>success</strong> (display the data), and <strong>error</strong> (show a helpful error message). Never leave the user staring at a blank screen. The pattern of showing loading state, fetching data, and then updating the UI is one of the most common patterns in web development.</p>
  `,
  instructions: [
    'Create a mockFetch function that takes a URL string and returns a Promise. Use setTimeout with a 1-second delay to simulate network latency.',
    'If the URL is "/api/users", resolve with a mock Response object: { ok: true, json: () => Promise.resolve([array of 3+ user objects with id, name, and email]) }.',
    'If the URL is anything else, reject with new Error("404 Not Found").',
    'Create an async function loadUsers(). Show "Loading..." in #user-list, then call mockFetch("/api/users"), parse the JSON, and render each user as a card in #user-list.',
    'Add error handling with try/catch. On error, display the error message in #user-list with a red color.',
    'Add a click listener to #load-btn that calls loadUsers(). Disable the button during loading and re-enable it afterward (in a finally block).',
    'Add a click listener to #error-btn that calls mockFetch("/api/invalid") to demonstrate the error state.',
  ],
  startingCode: {
    html: '<h1>User Directory</h1>\n<div class="btn-row">\n  <button id="load-btn">Load Users</button>\n  <button id="error-btn">Simulate Error</button>\n</div>\n<div id="user-list">\n  <p class="placeholder">Click "Load Users" to fetch data</p>\n</div>',
    css: 'body { font-family: sans-serif; padding: 1rem; max-width: 500px; }\n.btn-row { display: flex; gap: 0.5rem; margin-bottom: 1rem; }\nbutton { padding: 0.5rem 1rem; cursor: pointer; background: #3b82f6; color: white; border: none; border-radius: 4px; }\n#error-btn { background: #f59e0b; }\nbutton:disabled { background: #94a3b8; cursor: not-allowed; }\n.placeholder { color: #94a3b8; text-align: center; padding: 2rem; }\n.user-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 0.75rem; margin: 0.5rem 0; }\n.user-card h3 { margin: 0 0 0.25rem; color: #1e293b; }\n.user-card p { margin: 0; color: #64748b; font-size: 0.9rem; }\n.loading { color: #f59e0b; text-align: center; padding: 2rem; }\n.error { color: #dc2626; text-align: center; padding: 2rem; }',
    js: '// Build a mock fetch system and render user data\n',
  },
  solution: {
    html: '<h1>User Directory</h1>\n<div class="btn-row">\n  <button id="load-btn">Load Users</button>\n  <button id="error-btn">Simulate Error</button>\n</div>\n<div id="user-list">\n  <p class="placeholder">Click "Load Users" to fetch data</p>\n</div>',
    css: 'body { font-family: sans-serif; padding: 1rem; max-width: 500px; }\n.btn-row { display: flex; gap: 0.5rem; margin-bottom: 1rem; }\nbutton { padding: 0.5rem 1rem; cursor: pointer; background: #3b82f6; color: white; border: none; border-radius: 4px; }\n#error-btn { background: #f59e0b; }\nbutton:disabled { background: #94a3b8; cursor: not-allowed; }\n.placeholder { color: #94a3b8; text-align: center; padding: 2rem; }\n.user-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 0.75rem; margin: 0.5rem 0; }\n.user-card h3 { margin: 0 0 0.25rem; color: #1e293b; }\n.user-card p { margin: 0; color: #64748b; font-size: 0.9rem; }\n.loading { color: #f59e0b; text-align: center; padding: 2rem; }\n.error { color: #dc2626; text-align: center; padding: 2rem; }',
    js: '// Mock fetch function\nfunction mockFetch(url) {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => {\n      if (url === "/api/users") {\n        resolve({\n          ok: true,\n          json: () => Promise.resolve([\n            { id: 1, name: "Alice Johnson", email: "alice@example.com" },\n            { id: 2, name: "Bob Smith", email: "bob@example.com" },\n            { id: 3, name: "Carol Williams", email: "carol@example.com" },\n            { id: 4, name: "David Brown", email: "david@example.com" }\n          ])\n        });\n      } else {\n        reject(new Error("404 Not Found"));\n      }\n    }, 1000);\n  });\n}\n\nconst userList = document.getElementById("user-list");\nconst loadBtn = document.getElementById("load-btn");\nconst errorBtn = document.getElementById("error-btn");\n\nasync function loadUsers() {\n  userList.innerHTML = \'<p class="loading">Loading...</p>\';\n  loadBtn.disabled = true;\n\n  try {\n    const response = await mockFetch("/api/users");\n    if (!response.ok) throw new Error("Request failed");\n    const users = await response.json();\n\n    userList.innerHTML = "";\n    for (const user of users) {\n      const card = document.createElement("div");\n      card.className = "user-card";\n      card.innerHTML = "<h3>" + user.name + "</h3><p>" + user.email + "</p>";\n      userList.appendChild(card);\n    }\n  } catch (error) {\n    userList.innerHTML = \'<p class="error">Error: \' + error.message + \'</p>\';\n  } finally {\n    loadBtn.disabled = false;\n  }\n}\n\nasync function loadError() {\n  userList.innerHTML = \'<p class="loading">Loading...</p>\';\n  errorBtn.disabled = true;\n\n  try {\n    await mockFetch("/api/invalid");\n  } catch (error) {\n    userList.innerHTML = \'<p class="error">Error: \' + error.message + \'</p>\';\n  } finally {\n    errorBtn.disabled = false;\n  }\n}\n\nloadBtn.addEventListener("click", loadUsers);\nerrorBtn.addEventListener("click", loadError);',
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content: 'Your mockFetch should return a new Promise and use setTimeout inside. For the success case, resolve with an object that has ok: true and a json method: <code>{ ok: true, json: () =&gt; Promise.resolve([...users]) }</code>. For failure, call reject(new Error("404 Not Found")).',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content: 'In your async loadUsers function: show loading first, then <code>const response = await mockFetch("/api/users");</code> then <code>const users = await response.json();</code> -- remember response.json() is also async so it needs await.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content: 'Disable the button before the await and re-enable in a finally block: <code>loadBtn.disabled = true</code> in the try block, <code>loadBtn.disabled = false</code> in finally. Loop over users to create cards and append them to userList.',
    },
  ],
  validation: [
    {
      type: 'regex',
      target: 'js',
      value: 'new\\s+Promise',
      message: 'Create a mock fetch function that returns a new Promise.',
    },
    {
      type: 'regex',
      target: 'js',
      value: '(resolve|reject)',
      message: 'Use resolve for successful responses and reject for errors.',
    },
    {
      type: 'contains',
      target: 'js',
      value: 'async',
      message: 'Use an async function to handle the mock fetch call.',
    },
    {
      type: 'regex',
      target: 'js',
      value: 'await.*json\\(\\)',
      message: 'Use await with the json() method to parse the response data.',
    },
    {
      type: 'contains',
      target: 'js',
      value: 'finally',
      message: 'Use a finally block to re-enable the button after loading.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
