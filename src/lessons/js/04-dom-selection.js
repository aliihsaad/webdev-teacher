export default {
  id: 'js-04',
  module: 'js',
  difficulty: 'beginner',
  title: 'Selecting Elements',
  description: 'Learn how to find and select HTML elements from JavaScript using the DOM.',
  theory: `
    <p>The <strong>DOM</strong> (Document Object Model) is how JavaScript sees your HTML page. Imagine your HTML as a family tree -- each element is a node, and JavaScript can find and change any of them. Before you can change something on the page, you first have to <strong>select</strong> it.</p>

    <p>There are three main ways to select elements, like different ways to find a book in a library:</p>

    <p><strong>By ID</strong> (find one specific element -- like looking up a book by its unique code):</p>
    <pre>const title = document.getElementById("main-title");</pre>

    <p><strong>By CSS selector</strong> (find the first match -- like searching by title):</p>
    <pre>const desc = document.querySelector(".description");
const heading = document.querySelector("h1");</pre>

    <p><strong>All matches</strong> (find every element that matches -- like finding all books by one author):</p>
    <pre>const allDescs = document.querySelectorAll(".description");</pre>

    <p>Once you have an element, you can change its text with <code>.textContent</code> or its HTML with <code>.innerHTML</code>. The <code>querySelectorAll</code> method returns a list, so you need to loop through it or access items by index (like <code>allDescs[0]</code> for the first one).</p>
  `,
  instructions: [
    'Use document.getElementById() to select the h1 and change its text to something new.',
    'Use document.querySelector() with a class selector to select the first .description paragraph and change its text.',
    'Use document.querySelectorAll() to select ALL .description paragraphs and change the second one\'s text too.',
    'Bonus: Select the span by tag name using querySelector("span") and change its text.',
  ],
  startingCode: {
    html: '<h1 id="main-title">Original Title</h1>\n<p class="description">Original description</p>\n<p class="description">Another description</p>\n<span>A span element</span>',
    css: 'body { font-family: sans-serif; padding: 1rem; }',
    js: '// Select and modify elements\n',
  },
  solution: {
    html: '<h1 id="main-title">Original Title</h1>\n<p class="description">Original description</p>\n<p class="description">Another description</p>\n<span>A span element</span>',
    css: 'body { font-family: sans-serif; padding: 1rem; }',
    js: '// Select by ID and change text\nconst title = document.getElementById("main-title");\ntitle.textContent = "New Title!";\n\n// Select first .description with querySelector\nconst firstDesc = document.querySelector(".description");\nfirstDesc.textContent = "Updated first description";\n\n// Select ALL .description elements\nconst allDescs = document.querySelectorAll(".description");\nallDescs[1].textContent = "Updated second description";\n\n// Bonus: Select the span by tag name\nconst mySpan = document.querySelector("span");\nmySpan.textContent = "Updated span text!";',
  },
  hints: [
    'getElementById takes just the ID name without a # symbol: document.getElementById("main-title")',
    'querySelector uses CSS-style selectors, so classes need a dot: document.querySelector(".description")',
    'querySelectorAll returns a list. Access the second item with [1] (counting starts at 0): allDescs[1].textContent = "new text";',
  ],
  validation: [
    {
      type: 'regex',
      target: 'js',
      value: '(getElementById|querySelector)',
      message: 'Use getElementById() or querySelector() to select elements from the page.',
    },
    {
      type: 'regex',
      target: 'js',
      value: '(textContent|innerText|innerHTML)',
      message: 'Use textContent, innerText, or innerHTML to change the element\'s text.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
