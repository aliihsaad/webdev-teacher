export default {
  id: 'js-12',
  module: 'js',
  difficulty: 'intermediate',
  title: 'Error Handling',
  description: 'Learn how to catch and handle errors gracefully so your app never crashes unexpectedly.',
  theory: `
    <p>Errors are a fact of life in programming. Users type unexpected input, network requests fail, and data can be missing. Without <strong>error handling</strong>, a single mistake can crash your entire app. JavaScript provides <code>try/catch/finally</code> to deal with errors gracefully -- your code <em>tries</em> something risky, and if it fails, the <em>catch</em> block handles it instead of crashing:</p>

    <pre>try {
  const result = riskyOperation();
  console.log(result);
} catch (error) {
  console.log("Something went wrong: " + error.message);
} finally {
  console.log("This always runs");
}</pre>

    <p>The <code>catch</code> block receives an <strong>Error object</strong> with a <code>message</code> property describing what went wrong. The <code>finally</code> block runs regardless of whether an error occurred -- useful for cleanup tasks. You can also <strong>throw</strong> your own errors when you detect invalid input:</p>

    <pre>function divide(a, b) {
  if (b === 0) throw new Error("Cannot divide by zero!");
  return a / b;
}</pre>

    <p>Good error handling means <strong>validating input before using it</strong>. Use <code>typeof</code> to check data types, verify values are not empty, and ensure numbers are actually numbers with <code>isNaN()</code>. When an error occurs, show the user a helpful message in the DOM instead of silently failing. The goal is to make your app <strong>robust</strong> -- it should handle anything the user throws at it without breaking.</p>

    <p>A professional pattern is to combine <code>typeof</code> checks and <code>throw</code> for validation, <code>try/catch</code> around operations that might fail, and DOM updates to show clear feedback. This keeps the user informed and the app stable.</p>
  `,
  instructions: [
    'Select the #calc-btn button and add a click event listener to it.',
    'Read the values from #num1, #operator, and #num2. Convert the number inputs to actual numbers.',
    'Use typeof checks and isNaN() to validate that num1 and num2 are valid numbers. If not, throw a new Error with a descriptive message.',
    'If the operator is "/" and num2 is 0, throw a new Error("Cannot divide by zero!").',
    'Wrap the entire calculation in a try/catch block. In the try block, perform the math based on the operator (+, -, *, /). If the operator is invalid, throw an error.',
    'In the catch block, display the error message in #result with a red color. On success, display the answer in green.',
    'Use a finally block to log "Calculation attempted" to the console.',
  ],
  startingCode: {
    html: '<h1>Safe Calculator</h1>\n<div class="calc-row">\n  <input type="text" id="num1" placeholder="Number 1">\n  <select id="operator">\n    <option value="+">+</option>\n    <option value="-">-</option>\n    <option value="*">*</option>\n    <option value="/">/</option>\n    <option value="?">?</option>\n  </select>\n  <input type="text" id="num2" placeholder="Number 2">\n</div>\n<button id="calc-btn">Calculate</button>\n<p id="result">Enter values and click Calculate</p>',
    css: 'body { font-family: sans-serif; padding: 1rem; max-width: 400px; }\n.calc-row { display: flex; gap: 0.5rem; margin-bottom: 1rem; }\ninput { width: 100px; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; text-align: center; }\nselect { padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; font-size: 1.1rem; }\nbutton { padding: 0.5rem 1.5rem; cursor: pointer; background: #3b82f6; color: white; border: none; border-radius: 4px; font-size: 1rem; }\n#result { font-size: 1.2rem; font-weight: bold; padding: 0.75rem; border-radius: 4px; background: #f8fafc; }',
    js: '// Build a safe calculator with error handling\n',
  },
  solution: {
    html: '<h1>Safe Calculator</h1>\n<div class="calc-row">\n  <input type="text" id="num1" placeholder="Number 1">\n  <select id="operator">\n    <option value="+">+</option>\n    <option value="-">-</option>\n    <option value="*">*</option>\n    <option value="/">/</option>\n    <option value="?">?</option>\n  </select>\n  <input type="text" id="num2" placeholder="Number 2">\n</div>\n<button id="calc-btn">Calculate</button>\n<p id="result">Enter values and click Calculate</p>',
    css: 'body { font-family: sans-serif; padding: 1rem; max-width: 400px; }\n.calc-row { display: flex; gap: 0.5rem; margin-bottom: 1rem; }\ninput { width: 100px; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; text-align: center; }\nselect { padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; font-size: 1.1rem; }\nbutton { padding: 0.5rem 1.5rem; cursor: pointer; background: #3b82f6; color: white; border: none; border-radius: 4px; font-size: 1rem; }\n#result { font-size: 1.2rem; font-weight: bold; padding: 0.75rem; border-radius: 4px; background: #f8fafc; }',
    js: 'const calcBtn = document.getElementById("calc-btn");\nconst resultEl = document.getElementById("result");\n\ncalcBtn.addEventListener("click", function() {\n  const raw1 = document.getElementById("num1").value;\n  const raw2 = document.getElementById("num2").value;\n  const operator = document.getElementById("operator").value;\n\n  try {\n    const num1 = Number(raw1);\n    const num2 = Number(raw2);\n\n    if (raw1.trim() === "" || raw2.trim() === "") {\n      throw new Error("Please enter both numbers!");\n    }\n    if (isNaN(num1) || isNaN(num2)) {\n      throw new Error("Invalid input -- please enter valid numbers!");\n    }\n    if (operator === "/" && num2 === 0) {\n      throw new Error("Cannot divide by zero!");\n    }\n\n    let answer;\n    if (operator === "+") answer = num1 + num2;\n    else if (operator === "-") answer = num1 - num2;\n    else if (operator === "*") answer = num1 * num2;\n    else if (operator === "/") answer = num1 / num2;\n    else throw new Error("Unknown operator: " + operator);\n\n    resultEl.textContent = num1 + " " + operator + " " + num2 + " = " + answer;\n    resultEl.style.color = "#059669";\n  } catch (error) {\n    resultEl.textContent = "Error: " + error.message;\n    resultEl.style.color = "#dc2626";\n  } finally {\n    console.log("Calculation attempted");\n  }\n});',
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content: 'Start by reading the three inputs and converting with Number(). Then check: if the raw string is empty or isNaN(num1), throw new Error("helpful message"). Wrap all of this in try { ... } catch (error) { ... }.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content: 'Inside the try block, after validation, use if/else if to check the operator and calculate. For an unknown operator, throw a new Error. Set resultEl.textContent to show the result with a green color.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content: 'In the catch block: <code>resultEl.textContent = "Error: " + error.message;</code> and <code>resultEl.style.color = "#dc2626";</code> -- this shows the error message in red. Add <code>finally { console.log("Calculation attempted"); }</code> after catch.',
    },
  ],
  validation: [
    {
      type: 'contains',
      target: 'js',
      value: 'try',
      message: 'Use a try block to wrap the risky calculation code.',
    },
    {
      type: 'contains',
      target: 'js',
      value: 'catch',
      message: 'Use a catch block to handle errors gracefully.',
    },
    {
      type: 'contains',
      target: 'js',
      value: 'throw',
      message: 'Use throw to create custom errors for invalid input.',
    },
    {
      type: 'contains',
      target: 'js',
      value: 'finally',
      message: 'Use a finally block that runs regardless of success or failure.',
    },
    {
      type: 'regex',
      target: 'js',
      value: '(isNaN|typeof)',
      message: 'Use isNaN() or typeof to validate that the inputs are valid numbers.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
