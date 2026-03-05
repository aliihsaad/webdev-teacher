export default {
  id: 'proj-10',
  module: 'projects',
  difficulty: 'advanced',
  title: 'Drag & Drop Kanban',
  description:
    'Build a Kanban board with drag-and-drop functionality to move task cards between Todo, In Progress, and Done columns.',
  theory: `<p>Kanban boards are used in tools like Trello, Jira, and GitHub Projects to visualize workflow. They organize tasks into columns representing stages of completion. Building one from scratch teaches you the <strong>HTML5 Drag and Drop API</strong>, one of the most powerful native browser APIs.</p>
<p>The drag and drop API revolves around a set of events:</p>
<ul>
  <li><code>dragstart</code> -- fires when the user begins dragging an element. You use <code>e.dataTransfer.setData()</code> to attach the dragged element's ID.</li>
  <li><code>dragover</code> -- fires continuously as a dragged element is over a drop target. You <strong>must</strong> call <code>e.preventDefault()</code> here to allow dropping (the default behavior is to disallow it).</li>
  <li><code>drop</code> -- fires when the user releases the element on a valid target. You read the transferred data with <code>e.dataTransfer.getData()</code> and move the DOM element.</li>
  <li><code>dragend</code> -- fires on the dragged element after the drag operation ends, useful for cleanup.</li>
</ul>
<p>Every draggable element needs the <code>draggable="true"</code> HTML attribute. Drop zones are any element that listens for <code>dragover</code> and <code>drop</code> events. The <code>dataTransfer</code> object is the bridge between the drag source and the drop target -- it carries the data (usually an element ID) from one to the other.</p>
<p>This project combines DOM manipulation, event handling, and visual feedback (highlighting columns during drag) into a satisfying, interactive result. You will also practice creating new cards dynamically with a simple form.</p>`,
  instructions: [
    'In the HTML, you have three columns with task list containers. Each pre-existing task card must have the attribute draggable="true" and a unique id.',
    'In your JavaScript, grab all elements with the class .task-card and add a "dragstart" event listener to each. In the handler, set e.dataTransfer.setData("text/plain", e.target.id) and add a "dragging" CSS class.',
    'Add a "dragend" event listener to each card that removes the "dragging" class.',
    'Grab all elements with the class .task-list (the drop zone containers inside each column). Add "dragover" event listeners that call e.preventDefault() and add a visual "drag-over" class to the column.',
    'Add "dragleave" event listeners to each .task-list that remove the "drag-over" class.',
    'Add "drop" event listeners to each .task-list that: call e.preventDefault(), get the card id from e.dataTransfer.getData("text/plain"), find the card element by id, append it to the drop target, and remove the "drag-over" class.',
    'Wire up the #add-task-btn to create a new card: read #new-task-input value, create a new div with class "task-card", give it a unique id (e.g., "task-" + Date.now()), set draggable="true", attach drag event listeners, and append it to the Todo column.',
    'Style the drag-over state with a highlighted border or background so users see where they can drop.',
  ],
  startingCode: {
    html: `<div class="kanban-app">
  <h1>Kanban Board</h1>
  <div class="add-task-row">
    <input type="text" id="new-task-input" placeholder="New task...">
    <button id="add-task-btn">Add Task</button>
  </div>
  <div class="board">
    <div class="column">
      <h2>Todo</h2>
      <div class="task-list" id="todo">
        <div class="task-card" id="task-1" draggable="true">Design homepage mockup</div>
        <div class="task-card" id="task-2" draggable="true">Set up project repo</div>
        <div class="task-card" id="task-3" draggable="true">Write user stories</div>
      </div>
    </div>
    <div class="column">
      <h2>In Progress</h2>
      <div class="task-list" id="in-progress">
        <div class="task-card" id="task-4" draggable="true">Build navigation component</div>
      </div>
    </div>
    <div class="column">
      <h2>Done</h2>
      <div class="task-list" id="done">
        <div class="task-card" id="task-5" draggable="true">Project kickoff meeting</div>
      </div>
    </div>
  </div>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  background: #f0f4f8;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  padding: 1.5rem;
}

.kanban-app h1 {
  text-align: center;
  color: #1e293b;
  margin-bottom: 1rem;
  font-size: 1.4rem;
}

.add-task-row {
  display: flex;
  gap: 0.5rem;
  max-width: 400px;
  margin: 0 auto 1.5rem;
}

#new-task-input {
  flex: 1;
  padding: 0.6rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.9rem;
  outline: none;
}

#new-task-input:focus {
  border-color: #3b82f6;
}

#add-task-btn {
  padding: 0.6rem 1.25rem;
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.board {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.column {
  flex: 1;
  max-width: 280px;
  background: #ffffff;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  overflow: hidden;
}

.column h2 {
  padding: 0.75rem 1rem;
  font-size: 0.9rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #475569;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
}

.task-list {
  padding: 0.75rem;
  min-height: 200px;
}

.task-card {
  padding: 0.75rem 1rem;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  color: #334155;
  cursor: grab;
  transition: box-shadow 0.2s, opacity 0.2s;
}

.task-card:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
`,
    js: `// Build the drag-and-drop Kanban board functionality\n`,
  },
  solution: {
    html: `<div class="kanban-app">
  <h1>Kanban Board</h1>
  <div class="add-task-row">
    <input type="text" id="new-task-input" placeholder="New task...">
    <button id="add-task-btn">Add Task</button>
  </div>
  <div class="board">
    <div class="column">
      <h2>Todo</h2>
      <div class="task-list" id="todo">
        <div class="task-card" id="task-1" draggable="true">Design homepage mockup</div>
        <div class="task-card" id="task-2" draggable="true">Set up project repo</div>
        <div class="task-card" id="task-3" draggable="true">Write user stories</div>
      </div>
    </div>
    <div class="column">
      <h2>In Progress</h2>
      <div class="task-list" id="in-progress">
        <div class="task-card" id="task-4" draggable="true">Build navigation component</div>
      </div>
    </div>
    <div class="column">
      <h2>Done</h2>
      <div class="task-list" id="done">
        <div class="task-card" id="task-5" draggable="true">Project kickoff meeting</div>
      </div>
    </div>
  </div>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  background: #f0f4f8;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  padding: 1.5rem;
}

.kanban-app h1 {
  text-align: center;
  color: #1e293b;
  margin-bottom: 1rem;
  font-size: 1.4rem;
}

.add-task-row {
  display: flex;
  gap: 0.5rem;
  max-width: 400px;
  margin: 0 auto 1.5rem;
}

#new-task-input {
  flex: 1;
  padding: 0.6rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.9rem;
  outline: none;
}

#new-task-input:focus {
  border-color: #3b82f6;
}

#add-task-btn {
  padding: 0.6rem 1.25rem;
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

#add-task-btn:hover {
  background: #2563eb;
}

.board {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.column {
  flex: 1;
  max-width: 280px;
  background: #ffffff;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  overflow: hidden;
}

.column h2 {
  padding: 0.75rem 1rem;
  font-size: 0.9rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #475569;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
}

.task-list {
  padding: 0.75rem;
  min-height: 200px;
  transition: background 0.2s;
}

.task-list.drag-over {
  background: #eff6ff;
  border: 2px dashed #3b82f6;
  border-radius: 0 0 10px 10px;
}

.task-card {
  padding: 0.75rem 1rem;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  color: #334155;
  cursor: grab;
  transition: box-shadow 0.2s, opacity 0.2s;
}

.task-card:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.task-card.dragging {
  opacity: 0.4;
  cursor: grabbing;
}`,
    js: `function addDragListeners(card) {
  card.addEventListener('dragstart', function (e) {
    e.dataTransfer.setData('text/plain', e.target.id);
    e.target.classList.add('dragging');
  });

  card.addEventListener('dragend', function (e) {
    e.target.classList.remove('dragging');
  });
}

// Attach drag listeners to all existing cards
document.querySelectorAll('.task-card').forEach(function (card) {
  addDragListeners(card);
});

// Set up drop zones
const taskLists = document.querySelectorAll('.task-list');

taskLists.forEach(function (list) {
  list.addEventListener('dragover', function (e) {
    e.preventDefault();
    list.classList.add('drag-over');
  });

  list.addEventListener('dragleave', function (e) {
    list.classList.remove('drag-over');
  });

  list.addEventListener('drop', function (e) {
    e.preventDefault();
    list.classList.remove('drag-over');

    var cardId = e.dataTransfer.getData('text/plain');
    var card = document.getElementById(cardId);

    if (card) {
      list.appendChild(card);
    }
  });
});

// Add new task functionality
var newTaskInput = document.getElementById('new-task-input');
var addTaskBtn = document.getElementById('add-task-btn');
var todoList = document.getElementById('todo');

addTaskBtn.addEventListener('click', function () {
  var text = newTaskInput.value.trim();
  if (!text) return;

  var card = document.createElement('div');
  card.className = 'task-card';
  card.id = 'task-' + Date.now();
  card.setAttribute('draggable', 'true');
  card.textContent = text;

  addDragListeners(card);
  todoList.appendChild(card);

  newTaskInput.value = '';
  newTaskInput.focus();
});

newTaskInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    addTaskBtn.click();
  }
});`,
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content:
        'The drag and drop flow is: <code>dragstart</code> stores the card ID with <code>setData</code>, <code>dragover</code> calls <code>e.preventDefault()</code> to allow drops, and <code>drop</code> retrieves the ID with <code>getData</code> and appends the card. Every draggable element needs <code>draggable="true"</code>.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content:
        'On each card: <code>dragstart</code> -> <code>e.dataTransfer.setData("text/plain", e.target.id)</code>. On each <code>.task-list</code>: <code>dragover</code> -> <code>e.preventDefault()</code>, <code>drop</code> -> <code>var id = e.dataTransfer.getData("text/plain"); list.appendChild(document.getElementById(id))</code>.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content:
        'Create a reusable <code>addDragListeners(card)</code> function for both existing and new cards. For drop zones: <code>list.addEventListener("drop", function(e) { e.preventDefault(); var cardId = e.dataTransfer.getData("text/plain"); var card = document.getElementById(cardId); if (card) list.appendChild(card); })</code>. Add <code>drag-over</code> class on <code>dragover</code>, remove on <code>dragleave</code> and <code>drop</code>.',
    },
  ],
  validation: [
    {
      type: 'js',
      pattern: 'dragstart|dataTransfer',
      message:
        'Handle the dragstart event and use dataTransfer to pass the card ID.',
    },
    {
      type: 'js',
      pattern: 'dragover',
      message:
        'Listen for the dragover event on drop zones and call e.preventDefault() to allow dropping.',
    },
    {
      type: 'js',
      pattern: 'getData|setData',
      message:
        'Use dataTransfer.setData() in dragstart and dataTransfer.getData() in drop to transfer the card ID.',
    },
    {
      type: 'js',
      pattern: 'appendChild|append',
      message:
        'Use appendChild() or append() to move the dragged card into the target column.',
    },
    {
      type: 'html',
      pattern: 'draggable="true"',
      message:
        'Task cards need the draggable="true" attribute to be draggable.',
    },
    {
      type: 'html',
      pattern: 'class="task-list"',
      message:
        'Keep the .task-list containers -- they serve as the drop zone targets.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
