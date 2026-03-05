export default {
  id: 'js-07',
  module: 'js',
  difficulty: 'beginner',
  title: 'DOM Manipulation',
  description: 'Learn how to create, add, style, and remove HTML elements dynamically with JavaScript.',
  theory: `
    <p>So far, you have selected and changed existing elements. Now it is time to <strong>create brand new elements</strong> from scratch and add them to the page. This is how dynamic web apps work -- think of a to-do list, a chat, or a social media feed where items appear without reloading the page.</p>

    <p>Use <code>document.createElement()</code> to make a new element, then <code>appendChild()</code> to place it inside a parent element:</p>

    <pre>const li = document.createElement("li");
li.textContent = "New item";
document.getElementById("my-list").appendChild(li);</pre>

    <p>You can also style elements dynamically. The <code>classList</code> property lets you add, remove, or toggle CSS classes, and the <code>style</code> property lets you set inline styles:</p>

    <pre>element.classList.add("highlight");
element.classList.toggle("active");
element.style.color = "blue";</pre>

    <p>To remove an element from the page, simply call <code>.remove()</code> on it:</p>

    <pre>const item = document.getElementById("old-item");
item.remove();</pre>

    <p>A powerful pattern is combining <strong>createElement</strong>, <strong>addEventListener</strong>, and <strong>remove</strong> together -- for example, creating list items that delete themselves when clicked. This is the foundation of interactive UI.</p>
  `,
  instructions: [
    'Select the #add-btn button and add a "click" event listener to it.',
    'When clicked, read the text from #item-input, create a new <li> element, and append it to #item-list.',
    'Add a click event listener to each new <li> so clicking it removes it from the list.',
    'Update the #count paragraph to show the current number of items after adding or removing.',
    'Clear the input field after adding an item.',
  ],
  startingCode: {
    html: '<h1>Dynamic List</h1>\n<input type="text" id="item-input" placeholder="Enter an item">\n<button id="add-btn">Add Item</button>\n<ul id="item-list"></ul>\n<p id="count">Items: 0</p>',
    css: 'body { font-family: sans-serif; padding: 1rem; }\nbutton { padding: 0.5rem 1rem; cursor: pointer; background: #3b82f6; color: white; border: none; border-radius: 4px; }\ninput { padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; }\nli { padding: 0.3rem 0; cursor: pointer; }\nli:hover { color: red; text-decoration: line-through; }',
    js: '// Build the dynamic list\n',
  },
  solution: {
    html: '<h1>Dynamic List</h1>\n<input type="text" id="item-input" placeholder="Enter an item">\n<button id="add-btn">Add Item</button>\n<ul id="item-list"></ul>\n<p id="count">Items: 0</p>',
    css: 'body { font-family: sans-serif; padding: 1rem; }\nbutton { padding: 0.5rem 1rem; cursor: pointer; background: #3b82f6; color: white; border: none; border-radius: 4px; }\ninput { padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; }\nli { padding: 0.3rem 0; cursor: pointer; }\nli:hover { color: red; text-decoration: line-through; }',
    js: '// Select elements\nconst addBtn = document.getElementById("add-btn");\nconst itemInput = document.getElementById("item-input");\nconst itemList = document.getElementById("item-list");\nconst count = document.getElementById("count");\n\n// Function to update the item count\nfunction updateCount() {\n  const total = itemList.children.length;\n  count.textContent = "Items: " + total;\n}\n\n// Add item when button is clicked\naddBtn.addEventListener("click", function() {\n  const text = itemInput.value.trim();\n  if (text === "") return;\n\n  // Create a new list item\n  const li = document.createElement("li");\n  li.textContent = text;\n\n  // Click to remove\n  li.addEventListener("click", function() {\n    li.remove();\n    updateCount();\n  });\n\n  // Add to the list\n  itemList.appendChild(li);\n  itemInput.value = "";\n  updateCount();\n});',
  },
  hints: [
    'Start by selecting all the elements you need with getElementById, then add a "click" listener to the add button.',
    'Inside the click handler: read itemInput.value, create a new element with document.createElement("li"), set its textContent, then use itemList.appendChild(li) to add it.',
    'To make items removable, add an event listener to each new <li>: li.addEventListener("click", function() { li.remove(); }); -- and don\'t forget to update the count afterward.',
  ],
  validation: [
    {
      type: 'contains',
      target: 'js',
      value: 'createElement',
      message: 'Use document.createElement() to create new list items.',
    },
    {
      type: 'regex',
      target: 'js',
      value: '(appendChild|append)',
      message: 'Use appendChild() or append() to add the new element to the list.',
    },
    {
      type: 'contains',
      target: 'js',
      value: 'addEventListener',
      message: 'Use addEventListener() to handle button clicks and item removal.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
