export default {
  id: 'proj-03',
  module: 'projects',
  difficulty: 'beginner',
  title: 'Todo List App',
  description:
    'Build a fully functional todo list app that lets users add, complete, and delete tasks using HTML, CSS, and JavaScript.',
  theory: `<p>The <strong>todo list</strong> is the classic beginner project, and for good reason -- it exercises every fundamental skill at once:</p>
<ul>
  <li><strong>HTML</strong> for the form, input field, button, and list structure</li>
  <li><strong>CSS</strong> for a clean, usable design with visual feedback</li>
  <li><strong>JavaScript</strong> for event handling, DOM creation, and state management</li>
</ul>
<p>You will practice:</p>
<ul>
  <li>Creating new elements with <code>document.createElement()</code></li>
  <li>Handling click events and keyboard events</li>
  <li>Toggling CSS classes with <code>classList.toggle()</code></li>
  <li>Removing elements from the DOM with <code>remove()</code></li>
  <li>Updating a live item count</li>
</ul>`,
  instructions: [
    'In your JavaScript, grab references to the input (#todo-input), add button (#add-btn), list (#todo-list), and count display (#todo-count).',
    'Write a function called addTodo that: reads the input value, creates a new <li> element, sets its text content, and appends it to the list.',
    'Add a click event listener to the add button that calls addTodo. Clear the input after adding.',
    'Also listen for the "keydown" event on the input so pressing Enter adds the todo.',
    'Add a click listener on each <li> to toggle a "completed" class that applies a line-through style.',
    'Add a delete button to each <li>. Clicking it should remove the <li> from the list.',
    'Update the #todo-count text every time a todo is added or removed.',
  ],
  startingCode: {
    html: `<div class="todo-app">\n  <h1>My Todos</h1>\n  <div class="input-row">\n    <input type="text" id="todo-input" placeholder="Add a new todo...">\n    <button id="add-btn">Add</button>\n  </div>\n  <ul id="todo-list"></ul>\n  <p id="todo-count">0 items</p>\n</div>`,
    css: `* {\n  margin: 0;\n  padding: 0;\n  box-sizing: border-box;\n}\n\nbody {\n  display: flex;\n  justify-content: center;\n  align-items: flex-start;\n  min-height: 100vh;\n  padding-top: 3rem;\n  background: #f0f4f8;\n  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n}\n\n.todo-app {\n  background: #ffffff;\n  padding: 2rem;\n  border-radius: 12px;\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);\n  width: 100%;\n  max-width: 440px;\n}\n\n.todo-app h1 {\n  margin-bottom: 1.25rem;\n  color: #1e293b;\n  font-size: 1.5rem;\n}\n\n.input-row {\n  display: flex;\n  gap: 0.5rem;\n  margin-bottom: 1rem;\n}\n\n#todo-input {\n  flex: 1;\n  padding: 0.65rem 1rem;\n  border: 2px solid #e2e8f0;\n  border-radius: 8px;\n  font-size: 0.95rem;\n  outline: none;\n  transition: border-color 0.2s;\n}\n\n#todo-input:focus {\n  border-color: #3b82f6;\n}\n\n#add-btn {\n  padding: 0.65rem 1.25rem;\n  background: #3b82f6;\n  color: #ffffff;\n  border: none;\n  border-radius: 8px;\n  font-size: 0.95rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n\n#add-btn:hover {\n  background: #2563eb;\n}\n\n#todo-list {\n  list-style: none;\n}\n\n#todo-count {\n  margin-top: 1rem;\n  color: #94a3b8;\n  font-size: 0.85rem;\n}\n`,
    js: `// Build the todo list functionality\n`,
  },
  solution: {
    html: `<div class="todo-app">
  <h1>My Todos</h1>
  <div class="input-row">
    <input type="text" id="todo-input" placeholder="Add a new todo...">
    <button id="add-btn">Add</button>
  </div>
  <ul id="todo-list"></ul>
  <p id="todo-count">0 items</p>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-height: 100vh;
  padding-top: 3rem;
  background: #f0f4f8;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.todo-app {
  background: #ffffff;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  width: 100%;
  max-width: 440px;
}

.todo-app h1 {
  margin-bottom: 1.25rem;
  color: #1e293b;
  font-size: 1.5rem;
}

.input-row {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

#todo-input {
  flex: 1;
  padding: 0.65rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.95rem;
  outline: none;
  transition: border-color 0.2s;
}

#todo-input:focus {
  border-color: #3b82f6;
}

#add-btn {
  padding: 0.65rem 1.25rem;
  background: #3b82f6;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

#add-btn:hover {
  background: #2563eb;
}

#todo-list {
  list-style: none;
}

#todo-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0.5rem;
  border-bottom: 1px solid #f1f5f9;
  cursor: pointer;
  transition: background 0.15s;
}

#todo-list li:hover {
  background: #f8fafc;
}

#todo-list li.completed .todo-text {
  text-decoration: line-through;
  color: #94a3b8;
}

.todo-text {
  flex: 1;
  color: #334155;
  font-size: 0.95rem;
}

.delete-btn {
  background: none;
  border: none;
  color: #ef4444;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  opacity: 0.5;
  transition: opacity 0.2s;
}

.delete-btn:hover {
  opacity: 1;
  background: #fef2f2;
}

#todo-count {
  margin-top: 1rem;
  color: #94a3b8;
  font-size: 0.85rem;
}`,
    js: `const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const todoCount = document.getElementById('todo-count');

function updateCount() {
  const count = todoList.children.length;
  todoCount.textContent = count + (count === 1 ? ' item' : ' items');
}

function addTodo() {
  const text = todoInput.value.trim();
  if (!text) return;

  // Create the list item
  const li = document.createElement('li');

  // Add the todo text inside a span
  const span = document.createElement('span');
  span.className = 'todo-text';
  span.textContent = text;
  li.appendChild(span);

  // Toggle completed on click
  span.addEventListener('click', function () {
    li.classList.toggle('completed');
  });

  // Create the delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = '\\u00d7';
  deleteBtn.addEventListener('click', function () {
    li.remove();
    updateCount();
  });
  li.appendChild(deleteBtn);

  // Add to list and update
  todoList.appendChild(li);
  todoInput.value = '';
  todoInput.focus();
  updateCount();
}

// Add on button click
addBtn.addEventListener('click', addTodo);

// Add on Enter key press
todoInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    addTodo();
  }
});`,
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content: 'Implement the todo app in layers: add items first, then completed toggle, then delete button, then item count updates.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Scaffold',
      content: 'Write an <code>addTodo()</code> function that reads <code>#todo-input</code>, creates an <code>&lt;li&gt;</code> with <code>createElement</code>, appends it to <code>#todo-list</code>, clears the input, and calls <code>updateCount()</code>.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content: 'Inside each new <code>&lt;li&gt;</code>, add a text <code>&lt;span&gt;</code> and delete <code>&lt;button&gt;</code>. On span click, run <code>li.classList.toggle("completed")</code>. On delete click, run <code>li.remove()</code> then <code>updateCount()</code>.',
    },
  ],
  validation: [
    {
      type: 'js',
      pattern: 'createElement',
      message:
        'Use document.createElement() to dynamically create new <li> elements for each todo.',
    },
    {
      type: 'js',
      pattern: 'addEventListener',
      message:
        'Use addEventListener to handle clicks on the add button and other interactive elements.',
    },
    {
      type: 'js',
      pattern: 'classList|className',
      message:
        'Use classList.toggle() or className to add/remove the completed class on todo items.',
    },
    {
      type: 'html',
      pattern: 'todo-input',
      message:
        'Keep the #todo-input element -- it is where users type new todo items.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
