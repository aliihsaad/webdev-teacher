export default {
  id: 'js-10',
  module: 'js',
  difficulty: 'intermediate',
  title: 'Higher-Order Functions',
  description: 'Master map, filter, reduce, and other powerful array methods that transform data with clean, readable code.',
  theory: `
    <p><strong>Higher-order functions</strong> are functions that take other functions as arguments. JavaScript arrays have several built-in higher-order methods that replace verbose loops with expressive one-liners. The most important ones are <code>map()</code>, <code>filter()</code>, and <code>reduce()</code>.</p>

    <p><code>filter()</code> creates a new array containing only items that pass a test. <code>map()</code> creates a new array by transforming every item. Both take a callback function -- often written as an arrow function:</p>

    <pre>const prices = [10, 25, 5, 40, 15];
const expensive = prices.filter(p => p > 20);    // [25, 40]
const doubled = prices.map(p => p * 2);           // [20, 50, 10, 80, 30]</pre>

    <p><code>reduce()</code> boils an entire array down to a single value -- like summing all prices. <code>find()</code> returns the first item that matches, <code>some()</code> checks if at least one item passes the test, and <code>every()</code> checks if all items pass:</p>

    <pre>const total = prices.reduce((sum, p) => sum + p, 0); // 95
const found = prices.find(p => p > 20);               // 25
const hasExpensive = prices.some(p => p > 30);         // true</pre>

    <p>One of the most powerful patterns is <strong>method chaining</strong> -- calling multiple methods in a row. Each method returns a new array, so you can filter, then map, then reduce all in one clean expression: <code>products.filter(...).map(...).reduce(...)</code>. This is the functional programming style that modern JavaScript developers use daily.</p>
  `,
  instructions: [
    'A products array is provided in the starting code. Use filter() to create a new array containing only products where the price is 20 or less. Store it in a variable called affordable.',
    'Use map() on the affordable array to create an array of HTML strings, where each string is an <li> with the product name and price.',
    'Join the mapped array with join("") and set it as the innerHTML of #product-list.',
    'Use reduce() on the original products array to calculate the total price of all products. Display the result in #total-price.',
    'Use find() to locate the most expensive product (price > 30) and display its name in #featured-product.',
    'Use some() and every() to check: does any product cost more than 50? Do all products cost more than 5? Display both answers in #stats.',
  ],
  startingCode: {
    html: '<h1>Product Store</h1>\n<h2>Affordable Products (under $20)</h2>\n<ul id="product-list"></ul>\n<p id="total-price">Total: $0</p>\n<p id="featured-product">Featured: none</p>\n<p id="stats"></p>',
    css: 'body { font-family: sans-serif; padding: 1rem; max-width: 500px; }\nh2 { color: #475569; font-size: 1rem; }\nul { list-style: none; padding: 0; }\nli { background: #f1f5f9; padding: 0.5rem 0.75rem; margin: 0.25rem 0; border-radius: 4px; display: flex; justify-content: space-between; }\n#total-price { font-weight: bold; font-size: 1.2rem; }\n#featured-product { color: #059669; }\n#stats { color: #6b7280; font-size: 0.9rem; }',
    js: 'const products = [\n  { name: "Notebook", price: 12 },\n  { name: "Pen Set", price: 8 },\n  { name: "Backpack", price: 45 },\n  { name: "Water Bottle", price: 15 },\n  { name: "Headphones", price: 35 },\n  { name: "Stickers", price: 3 },\n  { name: "USB Cable", price: 10 },\n];\n\n// Use higher-order functions to process the data\n',
  },
  solution: {
    html: '<h1>Product Store</h1>\n<h2>Affordable Products (under $20)</h2>\n<ul id="product-list"></ul>\n<p id="total-price">Total: $0</p>\n<p id="featured-product">Featured: none</p>\n<p id="stats"></p>',
    css: 'body { font-family: sans-serif; padding: 1rem; max-width: 500px; }\nh2 { color: #475569; font-size: 1rem; }\nul { list-style: none; padding: 0; }\nli { background: #f1f5f9; padding: 0.5rem 0.75rem; margin: 0.25rem 0; border-radius: 4px; display: flex; justify-content: space-between; }\n#total-price { font-weight: bold; font-size: 1.2rem; }\n#featured-product { color: #059669; }\n#stats { color: #6b7280; font-size: 0.9rem; }',
    js: 'const products = [\n  { name: "Notebook", price: 12 },\n  { name: "Pen Set", price: 8 },\n  { name: "Backpack", price: 45 },\n  { name: "Water Bottle", price: 15 },\n  { name: "Headphones", price: 35 },\n  { name: "Stickers", price: 3 },\n  { name: "USB Cable", price: 10 },\n];\n\n// Filter affordable products\nconst affordable = products.filter(p => p.price <= 20);\n\n// Map to HTML strings and render\nconst listHTML = affordable.map(p => `<li><span>${p.name}</span><span>$${p.price}</span></li>`);\ndocument.getElementById("product-list").innerHTML = listHTML.join("");\n\n// Calculate total with reduce\nconst total = products.reduce((sum, p) => sum + p.price, 0);\ndocument.getElementById("total-price").textContent = "Total: $" + total;\n\n// Find featured product\nconst featured = products.find(p => p.price > 30);\ndocument.getElementById("featured-product").textContent = "Featured: " + featured.name;\n\n// Check with some and every\nconst anyOver50 = products.some(p => p.price > 50);\nconst allOver5 = products.every(p => p.price > 5);\ndocument.getElementById("stats").textContent = "Any over $50? " + anyOver50 + " | All over $5? " + allOver5;',
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content: 'Start with filter: <code>const affordable = products.filter(p =&gt; p.price &lt;= 20);</code> -- this returns a new array with only cheap items. Then use map to transform each product into an HTML string.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content: 'For reduce, the pattern is: <code>products.reduce((accumulator, current) =&gt; accumulator + current.price, 0)</code> -- the second argument (0) is the starting value. For find, it returns the first match: <code>products.find(p =&gt; p.price &gt; 30)</code>.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content: 'Chain map and join for rendering: <code>affordable.map(p =&gt; ...html string...).join("")</code> gives you one big HTML string. Set it with innerHTML. Use some() and every() like filter but they return true/false instead of an array.',
    },
  ],
  validation: [
    {
      type: 'contains',
      target: 'js',
      value: '.filter(',
      message: 'Use filter() to select affordable products.',
    },
    {
      type: 'contains',
      target: 'js',
      value: '.map(',
      message: 'Use map() to transform the product data.',
    },
    {
      type: 'contains',
      target: 'js',
      value: '.reduce(',
      message: 'Use reduce() to calculate the total price.',
    },
    {
      type: 'contains',
      target: 'js',
      value: '.find(',
      message: 'Use find() to locate the featured product.',
    },
    {
      type: 'regex',
      target: 'js',
      value: '\\.(some|every)\\(',
      message: 'Use some() and/or every() to check conditions across the array.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
