export default {
  id: 'js-09',
  module: 'js',
  difficulty: 'intermediate',
  title: 'Objects & Object Methods',
  description: 'Learn how to group related data together using objects, access properties, and render object data to the page.',
  theory: `
    <p>An <strong>object</strong> is a collection of related data stored as <strong>key-value pairs</strong>. While arrays store items by position (index 0, 1, 2...), objects store them by name. This makes objects perfect for representing real things like users, products, or settings:</p>

    <pre>const user = {
  name: "Alice",
  age: 28,
  email: "alice@example.com"
};</pre>

    <p>You access properties using <strong>dot notation</strong> (<code>user.name</code>) or <strong>bracket notation</strong> (<code>user["name"]</code>). Bracket notation is useful when the property name is stored in a variable or contains special characters. You can add new properties, change existing ones, or delete them at any time:</p>

    <pre>user.location = "Berlin";     // add new property
user.age = 29;                // update existing
delete user.email;            // remove property</pre>

    <p>JavaScript provides built-in methods to work with objects. <code>Object.keys(user)</code> returns an array of property names, <code>Object.values(user)</code> returns an array of values, and <code>Object.entries(user)</code> returns an array of [key, value] pairs -- very useful for looping over objects.</p>

    <p><strong>Destructuring</strong> lets you unpack properties into variables in one clean line: <code>const { name, age } = user;</code>. Objects can also be <strong>nested</strong> -- a property can contain another object. For example, <code>user.address.city</code> reaches into a nested address object. Combining objects with DOM manipulation is how you build data-driven interfaces.</p>
  `,
  instructions: [
    'Create a user object with these properties: name (string), age (number), email (string), location (string), and hobbies (an array of at least 2 strings).',
    'Use destructuring to extract the name and email from the user object into separate variables.',
    'Set the textContent of #profile-name to the user\'s name and #profile-email to the email.',
    'Use Object.keys() to get all property names. Loop over them and create an <li> for each, appending them to #profile-details.',
    'Loop over the hobbies array and create an <li> for each hobby, appending them to #hobbies-list.',
    'Add a nested address object to the user (with street and city properties) and display the full address in #profile-address.',
  ],
  startingCode: {
    html: '<div class="profile-card">\n  <h1 id="profile-name">Name</h1>\n  <p id="profile-email">email@example.com</p>\n  <p id="profile-address">Address</p>\n  <h2>Properties</h2>\n  <ul id="profile-details"></ul>\n  <h2>Hobbies</h2>\n  <ul id="hobbies-list"></ul>\n</div>',
    css: 'body { font-family: sans-serif; padding: 1rem; }\n.profile-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 1.5rem; max-width: 400px; }\nh1 { margin: 0 0 0.25rem; color: #1e293b; }\nh2 { margin: 1rem 0 0.5rem; font-size: 1rem; color: #475569; }\n#profile-email { color: #3b82f6; margin: 0 0 0.5rem; }\n#profile-address { color: #64748b; font-style: italic; }\nul { list-style: disc; padding-left: 1.5rem; }\nli { padding: 0.2rem 0; }',
    js: '// Create your user object and render it\n',
  },
  solution: {
    html: '<div class="profile-card">\n  <h1 id="profile-name">Name</h1>\n  <p id="profile-email">email@example.com</p>\n  <p id="profile-address">Address</p>\n  <h2>Properties</h2>\n  <ul id="profile-details"></ul>\n  <h2>Hobbies</h2>\n  <ul id="hobbies-list"></ul>\n</div>',
    css: 'body { font-family: sans-serif; padding: 1rem; }\n.profile-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 1.5rem; max-width: 400px; }\nh1 { margin: 0 0 0.25rem; color: #1e293b; }\nh2 { margin: 1rem 0 0.5rem; font-size: 1rem; color: #475569; }\n#profile-email { color: #3b82f6; margin: 0 0 0.5rem; }\n#profile-address { color: #64748b; font-style: italic; }\nul { list-style: disc; padding-left: 1.5rem; }\nli { padding: 0.2rem 0; }',
    js: '// Create user object\nconst user = {\n  name: "Alice",\n  age: 28,\n  email: "alice@example.com",\n  location: "Berlin",\n  hobbies: ["Reading", "Hiking", "Coding"],\n  address: {\n    street: "123 Main Street",\n    city: "Berlin"\n  }\n};\n\n// Destructure name and email\nconst { name, email } = user;\n\n// Render name and email\ndocument.getElementById("profile-name").textContent = name;\ndocument.getElementById("profile-email").textContent = email;\n\n// Display address from nested object\ndocument.getElementById("profile-address").textContent = user.address.street + ", " + user.address.city;\n\n// List all property keys\nconst detailsList = document.getElementById("profile-details");\nconst keys = Object.keys(user);\nfor (const key of keys) {\n  const li = document.createElement("li");\n  li.textContent = key + ": " + user[key];\n  detailsList.appendChild(li);\n}\n\n// List hobbies\nconst hobbiesList = document.getElementById("hobbies-list");\nfor (const hobby of user.hobbies) {\n  const li = document.createElement("li");\n  li.textContent = hobby;\n  hobbiesList.appendChild(li);\n}',
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content: 'Create the object with const user = { name: "...", age: ..., email: "...", location: "...", hobbies: ["...", "..."] }; -- you can add the address property nested inside or after.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content: 'Destructuring looks like: const { name, email } = user; -- this creates two new variables. Use Object.keys(user) to get an array of all property names and loop over it.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content: 'For the nested address: add address: { street: "...", city: "..." } to your user object, then access it with user.address.street and user.address.city to build the address string.',
    },
  ],
  validation: [
    {
      type: 'regex',
      target: 'js',
      value: 'const\\s+\\w+\\s*=\\s*\\{',
      message: 'Create a user object using object literal syntax { }.',
    },
    {
      type: 'regex',
      target: 'js',
      value: 'const\\s*\\{.*\\}\\s*=',
      message: 'Use destructuring to extract properties from the user object.',
    },
    {
      type: 'contains',
      target: 'js',
      value: 'Object.keys(',
      message: 'Use Object.keys() to get the property names of the object.',
    },
    {
      type: 'regex',
      target: 'js',
      value: 'address\\s*:\\s*\\{',
      message: 'Add a nested address object with street and city properties.',
    },
    {
      type: 'contains',
      target: 'js',
      value: 'hobbies',
      message: 'Include a hobbies array in your user object.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
