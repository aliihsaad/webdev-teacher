export default {
  id: 'js-08',
  module: 'js',
  difficulty: 'intermediate',
  title: 'Arrays & Array Methods',
  description: 'Learn how to store collections of data in arrays and manipulate them with powerful built-in methods.',
  theory: `
    <p>An <strong>array</strong> is an ordered list of values. Think of it like a numbered shelf where each slot holds an item. You create one with square brackets:</p>

    <pre>const fruits = ["Apple", "Banana", "Cherry"];
console.log(fruits[0]); // "Apple"
console.log(fruits.length); // 3</pre>

    <p>Arrays come with many useful methods for adding and removing items. <code>push()</code> adds to the end, <code>pop()</code> removes from the end, <code>unshift()</code> adds to the beginning, and <code>shift()</code> removes from the beginning. The <code>splice()</code> method can insert or remove items at any position:</p>

    <pre>fruits.push("Dragonfruit");   // adds to end
fruits.pop();                 // removes last item
fruits.unshift("Avocado");    // adds to beginning
fruits.splice(1, 1);          // removes 1 item at index 1</pre>

    <p>To search within an array, use <code>indexOf()</code> to find the position of an item (returns -1 if not found) or <code>includes()</code> for a simple true/false check. You can loop over arrays with <code>for...of</code>, which is cleaner than a traditional for loop:</p>

    <pre>for (const fruit of fruits) {
  console.log(fruit);
}</pre>

    <p>The <code>join()</code> method converts an array into a string with a separator: <code>fruits.join(", ")</code> gives you <code>"Apple, Banana, Cherry"</code>. Combining these methods lets you build dynamic lists, manage collections, and manipulate data -- skills you will use in almost every JavaScript project.</p>
  `,
  instructions: [
    'Create an empty array called shoppingList at the top of your script.',
    'Select the #add-btn button and add a "click" event listener. When clicked, read the text from #item-input and push it into the shoppingList array.',
    'After adding an item, call a renderList() function that clears #shopping-list and creates an <li> for each item in the array using a for...of loop.',
    'Add a delete button inside each <li>. When clicked, use splice() to remove that item from the array by its index, then re-render the list.',
    'Display the current item count in #item-count using the array\'s length property.',
    'After adding an item, clear the input field so the user can type the next one.',
    'Use includes() to prevent adding duplicate items -- if the item already exists, show "Already in list!" in #status-msg.',
  ],
  startingCode: {
    html: '<h1>Shopping List</h1>\n<div class="input-row">\n  <input type="text" id="item-input" placeholder="Add an item...">\n  <button id="add-btn">Add</button>\n</div>\n<p id="status-msg"></p>\n<p id="item-count">Items: 0</p>\n<ul id="shopping-list"></ul>',
    css: 'body { font-family: sans-serif; padding: 1rem; max-width: 400px; }\n.input-row { display: flex; gap: 0.5rem; margin-bottom: 1rem; }\ninput { flex: 1; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; }\nbutton { padding: 0.5rem 1rem; cursor: pointer; background: #3b82f6; color: white; border: none; border-radius: 4px; }\nli { display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0; border-bottom: 1px solid #eee; }\nli button { background: #ef4444; font-size: 0.8rem; padding: 0.25rem 0.5rem; }\n#status-msg { color: #f59e0b; min-height: 1.2em; }',
    js: '// Build your shopping list app\n',
  },
  solution: {
    html: '<h1>Shopping List</h1>\n<div class="input-row">\n  <input type="text" id="item-input" placeholder="Add an item...">\n  <button id="add-btn">Add</button>\n</div>\n<p id="status-msg"></p>\n<p id="item-count">Items: 0</p>\n<ul id="shopping-list"></ul>',
    css: 'body { font-family: sans-serif; padding: 1rem; max-width: 400px; }\n.input-row { display: flex; gap: 0.5rem; margin-bottom: 1rem; }\ninput { flex: 1; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; }\nbutton { padding: 0.5rem 1rem; cursor: pointer; background: #3b82f6; color: white; border: none; border-radius: 4px; }\nli { display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0; border-bottom: 1px solid #eee; }\nli button { background: #ef4444; font-size: 0.8rem; padding: 0.25rem 0.5rem; }\n#status-msg { color: #f59e0b; min-height: 1.2em; }',
    js: 'const shoppingList = [];\n\nconst addBtn = document.getElementById("add-btn");\nconst itemInput = document.getElementById("item-input");\nconst listEl = document.getElementById("shopping-list");\nconst countEl = document.getElementById("item-count");\nconst statusMsg = document.getElementById("status-msg");\n\nfunction renderList() {\n  listEl.innerHTML = "";\n  for (const item of shoppingList) {\n    const li = document.createElement("li");\n    li.textContent = item;\n\n    const deleteBtn = document.createElement("button");\n    deleteBtn.textContent = "Delete";\n    deleteBtn.addEventListener("click", function() {\n      const index = shoppingList.indexOf(item);\n      shoppingList.splice(index, 1);\n      renderList();\n    });\n\n    li.appendChild(deleteBtn);\n    listEl.appendChild(li);\n  }\n  countEl.textContent = "Items: " + shoppingList.length;\n}\n\naddBtn.addEventListener("click", function() {\n  const text = itemInput.value.trim();\n  if (text === "") return;\n\n  if (shoppingList.includes(text)) {\n    statusMsg.textContent = "Already in list!";\n    return;\n  }\n\n  statusMsg.textContent = "";\n  shoppingList.push(text);\n  itemInput.value = "";\n  renderList();\n});',
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content: 'Start by creating an empty array with const shoppingList = []; then select all the DOM elements you need with getElementById.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content: 'Your renderList function should: clear the &lt;ul&gt; with innerHTML = "", then loop with for (const item of shoppingList) and create an &lt;li&gt; for each. Use shoppingList.indexOf(item) inside the delete handler to find the right index for splice.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content: 'In the add button handler: read itemInput.value.trim(), check shoppingList.includes(text) for duplicates, then shoppingList.push(text) and call renderList(). Set itemInput.value = "" to clear the input.',
    },
  ],
  validation: [
    {
      type: 'regex',
      target: 'js',
      value: '\\[\\]',
      message: 'Create an empty array to store your shopping list items.',
    },
    {
      type: 'contains',
      target: 'js',
      value: '.push(',
      message: 'Use push() to add items to the array.',
    },
    {
      type: 'contains',
      target: 'js',
      value: '.splice(',
      message: 'Use splice() to remove items from the array.',
    },
    {
      type: 'contains',
      target: 'js',
      value: '.includes(',
      message: 'Use includes() to check for duplicate items.',
    },
    {
      type: 'regex',
      target: 'js',
      value: 'for\\s*\\(\\s*(const|let|var)\\s+\\w+\\s+of',
      message: 'Use a for...of loop to iterate over the array.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
