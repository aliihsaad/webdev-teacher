export default {
  id: 'js-05',
  module: 'js',
  difficulty: 'beginner',
  title: 'Events',
  description: 'Learn how to make your page respond to user actions like clicks and typing.',
  theory: `
    <p><strong>Events</strong> are things that happen on your page -- a user clicks a button, types in a text field, moves the mouse, or presses a key. JavaScript lets you <strong>listen</strong> for these events and run code when they happen. It is like setting up a doorbell: when someone presses it (the event), something happens (the bell rings).</p>

    <p>You attach an event listener to an element using <code>addEventListener</code>:</p>

    <pre>const button = document.getElementById("my-btn");

button.addEventListener("click", function() {
  // This code runs when the button is clicked
  alert("Button was clicked!");
});</pre>

    <p>The first argument is the <strong>event type</strong> (what to listen for), and the second is a <strong>function</strong> that runs when the event fires. Common event types include:</p>
    <ul>
      <li><code>"click"</code> -- when an element is clicked</li>
      <li><code>"input"</code> -- when a text field value changes</li>
      <li><code>"mouseover"</code> -- when the mouse hovers over an element</li>
      <li><code>"keydown"</code> -- when a keyboard key is pressed</li>
    </ul>

    <p>For input fields, you can read what the user typed using the <code>.value</code> property. Inside an event listener, <code>event.target</code> refers to the element that triggered the event:</p>

    <pre>input.addEventListener("input", function(event) {
  console.log(event.target.value); // what the user typed
});</pre>
  `,
  instructions: [
    'Select the button (#my-btn) and add a "click" event listener to it.',
    'When clicked, change the text of #click-output to "Button was clicked!".',
    'Select the input (#my-input) and add an "input" event listener to it.',
    'When the user types, update #type-output to show what they typed, like "You typed: hello".',
  ],
  startingCode: {
    html: '<h1>Events</h1>\n<button id="my-btn">Click Me!</button>\n<p id="click-output">Button not clicked yet</p>\n<br>\n<input type="text" id="my-input" placeholder="Type something...">\n<p id="type-output">You typed: nothing yet</p>',
    css: 'body { font-family: sans-serif; padding: 1rem; }\nbutton { padding: 0.5rem 1rem; font-size: 1rem; cursor: pointer; }\ninput { padding: 0.5rem; font-size: 1rem; margin-top: 1rem; }',
    js: '// Add event listeners\n',
  },
  solution: {
    html: '<h1>Events</h1>\n<button id="my-btn">Click Me!</button>\n<p id="click-output">Button not clicked yet</p>\n<br>\n<input type="text" id="my-input" placeholder="Type something...">\n<p id="type-output">You typed: nothing yet</p>',
    css: 'body { font-family: sans-serif; padding: 1rem; }\nbutton { padding: 0.5rem 1rem; font-size: 1rem; cursor: pointer; }\ninput { padding: 0.5rem; font-size: 1rem; margin-top: 1rem; }',
    js: '// Select elements\nconst button = document.getElementById("my-btn");\nconst clickOutput = document.getElementById("click-output");\nconst input = document.getElementById("my-input");\nconst typeOutput = document.getElementById("type-output");\n\n// Add click event listener\nbutton.addEventListener("click", function() {\n  clickOutput.textContent = "Button was clicked!";\n});\n\n// Add input event listener\ninput.addEventListener("input", function(event) {\n  typeOutput.textContent = "You typed: " + event.target.value;\n});',
  },
  hints: [
    'First select the button: const button = document.getElementById("my-btn"); then call button.addEventListener("click", function() { ... });',
    'Inside the click handler, grab #click-output and set its textContent to your new message.',
    'For the input, use the "input" event (not "click"). Read what was typed with event.target.value inside the handler.',
  ],
  validation: [
    {
      type: 'contains',
      target: 'js',
      value: 'addEventListener',
      message: 'Use addEventListener() to listen for events on elements.',
    },
    {
      type: 'contains',
      target: 'js',
      value: 'click',
      message: 'Listen for the "click" event on the button.',
    },
    {
      type: 'regex',
      target: 'js',
      value: '(getElementById|querySelector)',
      message: 'Use getElementById() or querySelector() to select the button and input elements.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
