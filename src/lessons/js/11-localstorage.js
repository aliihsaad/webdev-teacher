export default {
  id: 'js-11',
  module: 'js',
  difficulty: 'intermediate',
  title: 'localStorage & Persistence',
  description: 'Learn how to save data in the browser so it survives page reloads using localStorage.',
  theory: `
    <p>By default, all your JavaScript variables disappear when the page reloads. <strong>localStorage</strong> is a browser feature that lets you save small amounts of data (up to about 5MB) that <strong>persists</strong> even when the user closes the tab or restarts the browser. It stores everything as key-value pairs of strings.</p>

    <p>The API is simple. <code>localStorage.setItem("key", "value")</code> saves data, <code>localStorage.getItem("key")</code> reads it back, and <code>localStorage.removeItem("key")</code> deletes a specific entry. You can also clear everything with <code>localStorage.clear()</code>:</p>

    <pre>localStorage.setItem("username", "Alice");
const name = localStorage.getItem("username"); // "Alice"
localStorage.removeItem("username");</pre>

    <p>There is one important catch: localStorage <strong>only stores strings</strong>. If you try to save an array or object, it will be converted to the unhelpful string <code>"[object Object]"</code>. The solution is <code>JSON.stringify()</code> to convert data to a JSON string before saving, and <code>JSON.parse()</code> to convert it back when loading:</p>

    <pre>const notes = ["Buy milk", "Call dentist"];
localStorage.setItem("notes", JSON.stringify(notes));

const loaded = JSON.parse(localStorage.getItem("notes"));
// loaded is a real array again: ["Buy milk", "Call dentist"]</pre>

    <p>A common pattern is to check for stored data when the page loads, and fall back to a default value if nothing is saved. This way your app remembers its state across sessions. Always wrap <code>JSON.parse()</code> in a check for null, since getItem returns null if the key does not exist.</p>
  `,
  instructions: [
    'Create a notes array. When the page loads, check localStorage for a saved "notes" key. If it exists, parse it with JSON.parse(). Otherwise, start with an empty array.',
    'Write a renderNotes() function that clears #notes-list and creates an <li> for each note with a delete button.',
    'Write a saveNotes() function that saves the notes array to localStorage using JSON.stringify().',
    'Add a click listener to #add-note-btn that reads #note-input, pushes the text to the notes array, saves to localStorage, and re-renders.',
    'Make the delete button on each note remove it from the array with splice(), save, and re-render.',
    'Add a click listener to #clear-all-btn that empties the notes array, removes the "notes" key from localStorage, and re-renders.',
    'Call renderNotes() at the end of your script so saved notes appear on page load.',
  ],
  startingCode: {
    html: '<h1>My Notes</h1>\n<div class="input-row">\n  <input type="text" id="note-input" placeholder="Write a note...">\n  <button id="add-note-btn">Add Note</button>\n</div>\n<ul id="notes-list"></ul>\n<button id="clear-all-btn">Clear All</button>\n<p id="save-status"></p>',
    css: 'body { font-family: sans-serif; padding: 1rem; max-width: 450px; }\n.input-row { display: flex; gap: 0.5rem; margin-bottom: 1rem; }\ninput { flex: 1; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; }\nbutton { padding: 0.5rem 1rem; cursor: pointer; background: #3b82f6; color: white; border: none; border-radius: 4px; }\n#clear-all-btn { background: #ef4444; margin-top: 1rem; }\nul { list-style: none; padding: 0; }\nli { background: #fffbeb; border: 1px solid #fde68a; border-radius: 4px; padding: 0.5rem 0.75rem; margin: 0.25rem 0; display: flex; justify-content: space-between; align-items: center; }\nli button { background: #dc2626; font-size: 0.75rem; padding: 0.2rem 0.5rem; }\n#save-status { color: #059669; font-size: 0.85rem; }',
    js: '// Build a notes app with localStorage persistence\n',
  },
  solution: {
    html: '<h1>My Notes</h1>\n<div class="input-row">\n  <input type="text" id="note-input" placeholder="Write a note...">\n  <button id="add-note-btn">Add Note</button>\n</div>\n<ul id="notes-list"></ul>\n<button id="clear-all-btn">Clear All</button>\n<p id="save-status"></p>',
    css: 'body { font-family: sans-serif; padding: 1rem; max-width: 450px; }\n.input-row { display: flex; gap: 0.5rem; margin-bottom: 1rem; }\ninput { flex: 1; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; }\nbutton { padding: 0.5rem 1rem; cursor: pointer; background: #3b82f6; color: white; border: none; border-radius: 4px; }\n#clear-all-btn { background: #ef4444; margin-top: 1rem; }\nul { list-style: none; padding: 0; }\nli { background: #fffbeb; border: 1px solid #fde68a; border-radius: 4px; padding: 0.5rem 0.75rem; margin: 0.25rem 0; display: flex; justify-content: space-between; align-items: center; }\nli button { background: #dc2626; font-size: 0.75rem; padding: 0.2rem 0.5rem; }\n#save-status { color: #059669; font-size: 0.85rem; }',
    js: '// Load notes from localStorage or start empty\nconst stored = localStorage.getItem("notes");\nlet notes = stored ? JSON.parse(stored) : [];\n\nconst noteInput = document.getElementById("note-input");\nconst addBtn = document.getElementById("add-note-btn");\nconst notesList = document.getElementById("notes-list");\nconst clearBtn = document.getElementById("clear-all-btn");\nconst saveStatus = document.getElementById("save-status");\n\nfunction saveNotes() {\n  localStorage.setItem("notes", JSON.stringify(notes));\n  saveStatus.textContent = "Saved! (" + notes.length + " notes)";\n}\n\nfunction renderNotes() {\n  notesList.innerHTML = "";\n  for (let i = 0; i < notes.length; i++) {\n    const li = document.createElement("li");\n    li.textContent = notes[i];\n\n    const deleteBtn = document.createElement("button");\n    deleteBtn.textContent = "X";\n    deleteBtn.addEventListener("click", function() {\n      notes.splice(i, 1);\n      saveNotes();\n      renderNotes();\n    });\n\n    li.appendChild(deleteBtn);\n    notesList.appendChild(li);\n  }\n}\n\naddBtn.addEventListener("click", function() {\n  const text = noteInput.value.trim();\n  if (text === "") return;\n  notes.push(text);\n  noteInput.value = "";\n  saveNotes();\n  renderNotes();\n});\n\nclearBtn.addEventListener("click", function() {\n  notes = [];\n  localStorage.removeItem("notes");\n  saveStatus.textContent = "";\n  renderNotes();\n});\n\nrenderNotes();',
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content: 'Load saved data first: <code>const stored = localStorage.getItem("notes"); let notes = stored ? JSON.parse(stored) : [];</code> -- this gives you an array whether or not data was previously saved.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content: 'Your saveNotes function just needs one line: <code>localStorage.setItem("notes", JSON.stringify(notes));</code> -- call it after every change (add, delete, clear). Your renderNotes function should clear the list with innerHTML = "" and rebuild it from the notes array.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content: 'For the clear button: set notes to an empty array [], call localStorage.removeItem("notes"), and renderNotes(). Make sure to call renderNotes() at the bottom of your script so saved notes appear when the page loads.',
    },
  ],
  validation: [
    {
      type: 'contains',
      target: 'js',
      value: 'localStorage.setItem(',
      message: 'Use localStorage.setItem() to save notes.',
    },
    {
      type: 'contains',
      target: 'js',
      value: 'localStorage.getItem(',
      message: 'Use localStorage.getItem() to load saved notes.',
    },
    {
      type: 'contains',
      target: 'js',
      value: 'JSON.stringify(',
      message: 'Use JSON.stringify() to convert the array to a string before saving.',
    },
    {
      type: 'contains',
      target: 'js',
      value: 'JSON.parse(',
      message: 'Use JSON.parse() to convert the stored string back to an array.',
    },
    {
      type: 'regex',
      target: 'js',
      value: 'localStorage\\.(removeItem|clear)\\(',
      message: 'Use localStorage.removeItem() or localStorage.clear() in the clear-all handler.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
