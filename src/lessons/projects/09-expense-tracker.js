export default {
  id: 'proj-09',
  module: 'projects',
  difficulty: 'advanced',
  title: 'Expense Tracker',
  description:
    'Build an expense tracker with add/delete, categories, category filtering, and a running total with localStorage persistence.',
  theory: `<p>An expense tracker is a classic <strong>CRUD application</strong> (Create, Read, Update, Delete). CRUD is the foundation of almost every web application -- from social media posts to shopping carts to admin dashboards. In this project you will build a full CRUD flow for expense items.</p>
<p>You will store expenses as an <strong>array of objects</strong>, where each object has properties like description, amount, category, and a unique ID. Every time the array changes, you re-render the list in the DOM and save to <code>localStorage</code>. This pattern of "data changes -> re-render -> persist" is the core of modern front-end architecture, even in frameworks like React and Vue.</p>
<p><code>localStorage</code> is a browser API that lets you store key-value pairs that persist even after the page is closed. You save data with <code>localStorage.setItem('key', JSON.stringify(data))</code> and load it with <code>JSON.parse(localStorage.getItem('key'))</code>. This gives your app <strong>persistence</strong> without any server or database.</p>
<p>You will also practice:</p>
<ul>
  <li><strong>Form handling</strong> -- reading values from inputs and select elements</li>
  <li><strong>Array methods</strong> -- <code>filter()</code> for category filtering and deletion, <code>reduce()</code> for computing totals</li>
  <li><strong>Unique IDs</strong> -- using <code>Date.now()</code> as a simple unique identifier</li>
  <li><strong>Dynamic DOM rendering</strong> -- rebuilding the expense list from the data array whenever it changes</li>
</ul>`,
  instructions: [
    'In your JavaScript, initialize an expenses array from localStorage (or an empty array if nothing is saved). Create a function saveExpenses() that saves the array to localStorage as JSON.',
    'Grab references to: the form inputs (#desc-input, #amount-input, #category-select), the add button (#add-btn), the expense list (#expense-list), the total display (#total), and the filter select (#filter-select).',
    'Write an addExpense() function that: reads values from the inputs, validates them (description not empty, amount > 0), creates an expense object with id (Date.now()), description, amount (as a number), and category, pushes it to the array, saves, and re-renders.',
    'Write a deleteExpense(id) function that filters the expense out of the array by id, saves, and re-renders.',
    'Write a renderExpenses() function that: clears #expense-list, gets the current filter value, filters the expenses array if a category is selected, loops through and creates a list item for each expense showing description, category badge, amount, and a delete button.',
    'Write an updateTotal() function that uses reduce() to sum the amounts of the currently displayed (filtered) expenses and displays the total in #total.',
    'Attach event listeners: #add-btn click calls addExpense(), #filter-select change calls renderExpenses(). Use event delegation or individual listeners for delete buttons.',
    'Call renderExpenses() on page load to display any saved expenses.',
  ],
  startingCode: {
    html: `<div class="tracker-app">
  <h1>Expense Tracker</h1>
  <div class="form-row">
    <input type="text" id="desc-input" placeholder="Description">
    <input type="number" id="amount-input" placeholder="Amount" min="0" step="0.01">
    <select id="category-select">
      <option value="food">Food</option>
      <option value="transport">Transport</option>
      <option value="entertainment">Entertainment</option>
      <option value="bills">Bills</option>
      <option value="other">Other</option>
    </select>
    <button id="add-btn">Add</button>
  </div>
  <div class="filter-row">
    <label>Filter:</label>
    <select id="filter-select">
      <option value="all">All Categories</option>
      <option value="food">Food</option>
      <option value="transport">Transport</option>
      <option value="entertainment">Entertainment</option>
      <option value="bills">Bills</option>
      <option value="other">Other</option>
    </select>
  </div>
  <ul id="expense-list" class="expense-list"></ul>
  <div id="total" class="total">Total: $0.00</div>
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
  padding-top: 2rem;
  background: #f0f4f8;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.tracker-app {
  background: #ffffff;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  width: 100%;
  max-width: 560px;
}

.tracker-app h1 {
  text-align: center;
  color: #1e293b;
  margin-bottom: 1.5rem;
  font-size: 1.4rem;
}

.form-row {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.form-row input,
.form-row select {
  padding: 0.6rem 0.75rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.9rem;
  outline: none;
  transition: border-color 0.2s;
}

.form-row input:focus,
.form-row select:focus {
  border-color: #3b82f6;
}

#desc-input { flex: 2; min-width: 120px; }
#amount-input { flex: 1; min-width: 80px; }

.form-row select { flex: 1; min-width: 100px; }

#add-btn {
  padding: 0.6rem 1.25rem;
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

#add-btn:hover { background: #2563eb; }

.filter-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  color: #64748b;
  font-size: 0.9rem;
}

.filter-row select {
  padding: 0.4rem 0.6rem;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 0.85rem;
  outline: none;
}

.expense-list {
  list-style: none;
  margin-bottom: 1rem;
}

.total {
  text-align: right;
  font-size: 1.2rem;
  font-weight: 700;
  color: #1e293b;
  padding-top: 0.75rem;
  border-top: 2px solid #e2e8f0;
}
`,
    js: `// Build the expense tracker functionality\n`,
  },
  solution: {
    html: `<div class="tracker-app">
  <h1>Expense Tracker</h1>
  <div class="form-row">
    <input type="text" id="desc-input" placeholder="Description">
    <input type="number" id="amount-input" placeholder="Amount" min="0" step="0.01">
    <select id="category-select">
      <option value="food">Food</option>
      <option value="transport">Transport</option>
      <option value="entertainment">Entertainment</option>
      <option value="bills">Bills</option>
      <option value="other">Other</option>
    </select>
    <button id="add-btn">Add</button>
  </div>
  <div class="filter-row">
    <label>Filter:</label>
    <select id="filter-select">
      <option value="all">All Categories</option>
      <option value="food">Food</option>
      <option value="transport">Transport</option>
      <option value="entertainment">Entertainment</option>
      <option value="bills">Bills</option>
      <option value="other">Other</option>
    </select>
  </div>
  <ul id="expense-list" class="expense-list"></ul>
  <div id="total" class="total">Total: $0.00</div>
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
  padding-top: 2rem;
  background: #f0f4f8;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.tracker-app {
  background: #ffffff;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  width: 100%;
  max-width: 560px;
}

.tracker-app h1 {
  text-align: center;
  color: #1e293b;
  margin-bottom: 1.5rem;
  font-size: 1.4rem;
}

.form-row {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.form-row input,
.form-row select {
  padding: 0.6rem 0.75rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.9rem;
  outline: none;
  transition: border-color 0.2s;
}

.form-row input:focus,
.form-row select:focus {
  border-color: #3b82f6;
}

#desc-input { flex: 2; min-width: 120px; }
#amount-input { flex: 1; min-width: 80px; }

.form-row select { flex: 1; min-width: 100px; }

#add-btn {
  padding: 0.6rem 1.25rem;
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

#add-btn:hover { background: #2563eb; }

.filter-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  color: #64748b;
  font-size: 0.9rem;
}

.filter-row select {
  padding: 0.4rem 0.6rem;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 0.85rem;
  outline: none;
}

.expense-list {
  list-style: none;
  margin-bottom: 1rem;
}

.expense-list li {
  display: flex;
  align-items: center;
  padding: 0.75rem 0.5rem;
  border-bottom: 1px solid #f1f5f9;
  gap: 0.75rem;
}

.expense-list li:hover {
  background: #f8fafc;
}

.expense-desc {
  flex: 1;
  color: #334155;
  font-size: 0.95rem;
}

.expense-category {
  font-size: 0.75rem;
  padding: 0.2rem 0.6rem;
  border-radius: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.cat-food { background: #dcfce7; color: #166534; }
.cat-transport { background: #dbeafe; color: #1e40af; }
.cat-entertainment { background: #fef3c7; color: #92400e; }
.cat-bills { background: #fee2e2; color: #991b1b; }
.cat-other { background: #f1f5f9; color: #475569; }

.expense-amount {
  font-weight: 700;
  color: #1e293b;
  min-width: 70px;
  text-align: right;
}

.delete-btn {
  background: none;
  border: none;
  color: #ef4444;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  opacity: 0.5;
  transition: opacity 0.2s;
}

.delete-btn:hover {
  opacity: 1;
  background: #fef2f2;
}

.total {
  text-align: right;
  font-size: 1.2rem;
  font-weight: 700;
  color: #1e293b;
  padding-top: 0.75rem;
  border-top: 2px solid #e2e8f0;
}

.empty-message {
  text-align: center;
  color: #94a3b8;
  padding: 2rem 0;
  font-size: 0.9rem;
}`,
    js: `// Load expenses from localStorage or start fresh
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

function saveExpenses() {
  localStorage.setItem('expenses', JSON.stringify(expenses));
}

const descInput = document.getElementById('desc-input');
const amountInput = document.getElementById('amount-input');
const categorySelect = document.getElementById('category-select');
const addBtn = document.getElementById('add-btn');
const expenseList = document.getElementById('expense-list');
const totalEl = document.getElementById('total');
const filterSelect = document.getElementById('filter-select');

function addExpense() {
  const description = descInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categorySelect.value;

  if (!description || isNaN(amount) || amount <= 0) return;

  expenses.push({
    id: Date.now(),
    description: description,
    amount: amount,
    category: category,
  });

  descInput.value = '';
  amountInput.value = '';
  descInput.focus();

  saveExpenses();
  renderExpenses();
}

function deleteExpense(id) {
  expenses = expenses.filter(function (exp) {
    return exp.id !== id;
  });
  saveExpenses();
  renderExpenses();
}

function renderExpenses() {
  expenseList.innerHTML = '';

  const filterValue = filterSelect.value;
  const filtered = filterValue === 'all'
    ? expenses
    : expenses.filter(function (exp) {
        return exp.category === filterValue;
      });

  if (filtered.length === 0) {
    expenseList.innerHTML = '<li class="empty-message">No expenses yet. Add one above!</li>';
    totalEl.textContent = 'Total: $0.00';
    return;
  }

  filtered.forEach(function (exp) {
    const li = document.createElement('li');

    const desc = document.createElement('span');
    desc.className = 'expense-desc';
    desc.textContent = exp.description;

    const cat = document.createElement('span');
    cat.className = 'expense-category cat-' + exp.category;
    cat.textContent = exp.category;

    const amount = document.createElement('span');
    amount.className = 'expense-amount';
    amount.textContent = '$' + exp.amount.toFixed(2);

    const delBtn = document.createElement('button');
    delBtn.className = 'delete-btn';
    delBtn.textContent = '\\u00d7';
    delBtn.addEventListener('click', function () {
      deleteExpense(exp.id);
    });

    li.appendChild(desc);
    li.appendChild(cat);
    li.appendChild(amount);
    li.appendChild(delBtn);
    expenseList.appendChild(li);
  });

  // Update total
  var total = filtered.reduce(function (sum, exp) {
    return sum + exp.amount;
  }, 0);
  totalEl.textContent = 'Total: $' + total.toFixed(2);
}

addBtn.addEventListener('click', addExpense);

descInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') addExpense();
});

filterSelect.addEventListener('change', renderExpenses);

// Render saved expenses on load
renderExpenses();`,
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content:
        'Store expenses as an array of objects. Use <code>localStorage.setItem</code> and <code>localStorage.getItem</code> with <code>JSON.stringify</code>/<code>JSON.parse</code> for persistence. Re-render the list every time the data changes.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content:
        'In <code>addExpense()</code>: read inputs, validate, push to array, save, re-render. In <code>deleteExpense(id)</code>: use <code>expenses.filter(exp => exp.id !== id)</code>. In <code>renderExpenses()</code>: filter by category, loop with <code>forEach</code>, create DOM elements, compute total with <code>reduce</code>.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content:
        'Initialize with: <code>let expenses = JSON.parse(localStorage.getItem("expenses")) || []</code>. Save with: <code>localStorage.setItem("expenses", JSON.stringify(expenses))</code>. Total: <code>filtered.reduce((sum, exp) => sum + exp.amount, 0).toFixed(2)</code>. Each expense object needs <code>id: Date.now()</code> for unique identification.',
    },
  ],
  validation: [
    {
      type: 'js',
      pattern: 'localStorage',
      message:
        'Use localStorage to persist expenses so they survive page reloads.',
    },
    {
      type: 'js',
      pattern: 'JSON\\.parse|JSON\\.stringify',
      message:
        'Use JSON.parse() and JSON.stringify() to convert expenses to/from localStorage.',
    },
    {
      type: 'js',
      pattern: '\\.filter\\(',
      message:
        'Use the filter() method for both category filtering and deleting expenses.',
    },
    {
      type: 'js',
      pattern: '\\.reduce\\(',
      message:
        'Use reduce() to calculate the total amount of displayed expenses.',
    },
    {
      type: 'js',
      pattern: 'createElement',
      message:
        'Use document.createElement() to dynamically build expense list items.',
    },
    {
      type: 'html',
      pattern: 'id="expense-list"',
      message:
        'Keep the #expense-list element -- expenses will be rendered inside it.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
