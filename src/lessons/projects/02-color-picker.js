export default {
  id: 'proj-02',
  module: 'projects',
  difficulty: 'beginner',
  title: 'Color Picker Tool',
  description:
    'Build an interactive color picker that changes the page background and displays the selected hex value.',
  theory: `<p>Time to add <strong>JavaScript</strong> to the mix! In this project you will combine all three technologies:</p>
<ul>
  <li><strong>HTML</strong> for the input controls and display elements</li>
  <li><strong>CSS</strong> for layout and styling</li>
  <li><strong>JavaScript</strong> to make it interactive</li>
</ul>
<p>The <code>&lt;input type="color"&gt;</code> element gives users a native color picker. JavaScript listens for the <code>input</code> event, reads the selected value, and applies it to the page.</p>
<p>Key concepts you will practice:</p>
<ul>
  <li><code>addEventListener</code> to react to user input</li>
  <li>Reading and using <code>.value</code> from form elements</li>
  <li>Changing styles dynamically with <code>element.style</code></li>
  <li>Updating text content on the page with <code>textContent</code></li>
</ul>`,
  instructions: [
    'In your JavaScript, grab references to the color input (#color-input) and the color value display (#color-value).',
    'Add an "input" event listener to the color input element.',
    'Inside the listener, read the new color from the input\'s .value property.',
    'Update the text inside #color-value to show the new hex code.',
    'Change document.body.style.backgroundColor to the selected color.',
    'Bonus: style the color-value text so its own color matches the picked color.',
    'Bonus: add a transition to the body background for a smooth color change.',
  ],
  startingCode: {
    html: `<div class="picker-container">\n  <h1>Color Picker</h1>\n  <input type="color" id="color-input" value="#3b82f6">\n  <p>Selected: <span id="color-value">#3b82f6</span></p>\n</div>`,
    css: `.picker-container {\n  text-align: center;\n  padding: 2rem;\n  font-family: sans-serif;\n}\n`,
    js: `// Make the color picker interactive\n`,
  },
  solution: {
    html: `<div class="picker-container">
  <h1>Color Picker</h1>
  <input type="color" id="color-input" value="#3b82f6">
  <p>Selected: <span id="color-value">#3b82f6</span></p>
  <div id="preview-box"></div>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  background-color: #3b82f6;
  transition: background-color 0.4s ease;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.picker-container {
  text-align: center;
  padding: 2.5rem 3rem;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
}

.picker-container h1 {
  margin-bottom: 1.5rem;
  color: #1e293b;
  font-size: 1.75rem;
}

#color-input {
  width: 80px;
  height: 80px;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  padding: 0;
  background: none;
}

#color-input::-webkit-color-swatch-wrapper {
  padding: 0;
}

#color-input::-webkit-color-swatch {
  border: 2px solid #e2e8f0;
  border-radius: 12px;
}

p {
  margin-top: 1.25rem;
  font-size: 1.1rem;
  color: #475569;
}

#color-value {
  font-weight: 700;
  font-family: 'Courier New', monospace;
  font-size: 1.25rem;
  color: #3b82f6;
  transition: color 0.3s ease;
}

#preview-box {
  margin-top: 1.5rem;
  width: 100%;
  height: 40px;
  border-radius: 8px;
  background-color: #3b82f6;
  transition: background-color 0.3s ease;
}`,
    js: `const colorInput = document.getElementById('color-input');
const colorValue = document.getElementById('color-value');
const previewBox = document.getElementById('preview-box');

colorInput.addEventListener('input', function (e) {
  const color = e.target.value;

  // Update the hex display text
  colorValue.textContent = color;

  // Change the page background
  document.body.style.backgroundColor = color;

  // Update the preview box and text color to match
  colorValue.style.color = color;
  if (previewBox) {
    previewBox.style.backgroundColor = color;
  }
});`,
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content: 'Get the two DOM references first, then connect one <code>input</code> event listener to the color picker.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Scaffold',
      content: 'Use <code>const colorInput = document.getElementById("color-input")</code> and <code>const colorValue = document.getElementById("color-value")</code>, then: <code>colorInput.addEventListener("input", ...)</code>.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content: 'Inside the listener: <code>const color = e.target.value;</code> then set <code>colorValue.textContent = color;</code> and <code>document.body.style.backgroundColor = color;</code>.',
    },
  ],
  validation: [
    {
      type: 'js',
      pattern: 'addEventListener',
      message:
        'Use addEventListener to listen for color changes on the input element.',
    },
    {
      type: 'js',
      pattern: 'backgroundColor|background',
      message:
        'Change the background color of the page using document.body.style.backgroundColor.',
    },
    {
      type: 'html',
      pattern: 'type="color"',
      message:
        'Keep the <input type="color"> element -- it provides the native color picker.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
