export default {
  id: 'proj-04',
  module: 'projects',
  difficulty: 'beginner',
  title: 'Countdown Timer',
  description:
    'Build a countdown timer that counts down from a set number of seconds, with start and reset controls.',
  theory: `<p>Timers are everywhere on the web -- from cooking apps to exam countdowns to product launch pages. Building one teaches you some of the most important JavaScript timing concepts: <code>setInterval()</code> and <code>clearInterval()</code>.</p>
<p><code>setInterval(callback, ms)</code> calls a function repeatedly at a fixed delay (in milliseconds). It returns an <strong>interval ID</strong> that you store in a variable. When you want the timer to stop, you pass that ID to <code>clearInterval(id)</code>. Forgetting to clear an interval is a common bug that causes functions to keep running in the background.</p>
<p>The pattern looks like this:</p>
<ul>
  <li>Store remaining seconds in a variable (your <strong>state</strong>)</li>
  <li>On each tick, <strong>decrement</strong> the variable and <strong>update the DOM</strong></li>
  <li>When the value reaches zero, <code>clearInterval()</code> to stop</li>
  <li>A reset button restores the original value and clears any running interval</li>
</ul>
<p>You will also practice converting a total number of seconds into a <strong>minutes:seconds</strong> format using <code>Math.floor()</code> and the modulo operator <code>%</code>. This is a skill you will reuse in many real-world projects.</p>`,
  instructions: [
    'In your JavaScript, grab references to the timer display (#display), start button (#start-btn), and reset button (#reset-btn).',
    'Create variables: let timeLeft = 60 (starting seconds), let intervalId = null.',
    'Write a function called updateDisplay() that converts timeLeft into MM:SS format and sets it as the text content of #display. Use Math.floor(timeLeft / 60) for minutes and timeLeft % 60 for seconds. Pad single digits with a leading zero.',
    'Write a startTimer() function that: returns immediately if intervalId is already set (prevents double-starts), starts a setInterval that runs every 1000ms, decrements timeLeft, calls updateDisplay(), and clears the interval when timeLeft reaches 0.',
    'Write a resetTimer() function that clears the interval, sets intervalId to null, resets timeLeft to 60, and calls updateDisplay().',
    'Attach click event listeners: #start-btn calls startTimer(), #reset-btn calls resetTimer().',
    'Call updateDisplay() once at the start so the timer shows 01:00 immediately on load.',
    'In your CSS, style the timer display with a large font size and the buttons with distinct colors for start (green) and reset (red/gray).',
  ],
  startingCode: {
    html: `<div class="timer-app">
  <h1>Countdown Timer</h1>
  <div id="display" class="display">01:00</div>
  <div class="controls">
    <button id="start-btn">Start</button>
    <button id="reset-btn">Reset</button>
  </div>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #0f172a;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #f8fafc;
}

.timer-app {
  text-align: center;
  background: #1e293b;
  padding: 3rem 2.5rem;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.timer-app h1 {
  font-size: 1.25rem;
  font-weight: 500;
  margin-bottom: 1.5rem;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.display {
  font-size: 5rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  margin-bottom: 2rem;
  letter-spacing: 4px;
}

.controls {
  display: flex;
  gap: 1rem;
  justify-content: center;
}
`,
    js: `// Build the countdown timer functionality\n`,
  },
  solution: {
    html: `<div class="timer-app">
  <h1>Countdown Timer</h1>
  <div id="display" class="display">01:00</div>
  <div class="controls">
    <button id="start-btn">Start</button>
    <button id="reset-btn">Reset</button>
  </div>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #0f172a;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #f8fafc;
}

.timer-app {
  text-align: center;
  background: #1e293b;
  padding: 3rem 2.5rem;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.timer-app h1 {
  font-size: 1.25rem;
  font-weight: 500;
  margin-bottom: 1.5rem;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.display {
  font-size: 5rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  margin-bottom: 2rem;
  letter-spacing: 4px;
}

.controls {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.controls button {
  padding: 0.75rem 2rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;
}

.controls button:active {
  transform: scale(0.97);
}

#start-btn {
  background: #22c55e;
  color: #fff;
}

#start-btn:hover {
  background: #16a34a;
}

#reset-btn {
  background: #475569;
  color: #fff;
}

#reset-btn:hover {
  background: #64748b;
}`,
    js: `const display = document.getElementById('display');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');

const STARTING_TIME = 60;
let timeLeft = STARTING_TIME;
let intervalId = null;

function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  display.textContent =
    String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
}

function startTimer() {
  if (intervalId) return; // prevent double-start

  intervalId = setInterval(function () {
    timeLeft--;
    updateDisplay();

    if (timeLeft <= 0) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(intervalId);
  intervalId = null;
  timeLeft = STARTING_TIME;
  updateDisplay();
}

startBtn.addEventListener('click', startTimer);
resetBtn.addEventListener('click', resetTimer);

// Show initial time on load
updateDisplay();`,
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content:
        'You need three things: a variable to track remaining seconds, <code>setInterval()</code> to tick every 1000ms, and <code>clearInterval()</code> to stop it. Convert seconds to MM:SS with division and modulo.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content:
        'Create <code>updateDisplay()</code> to format and show time. In <code>startTimer()</code>, guard against double-start by checking <code>if (intervalId) return</code>, then set <code>intervalId = setInterval(...)</code>. In <code>resetTimer()</code>, call <code>clearInterval(intervalId)</code> and reset <code>timeLeft</code>.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content:
        'Format time with: <code>String(Math.floor(timeLeft / 60)).padStart(2, "0") + ":" + String(timeLeft % 60).padStart(2, "0")</code>. Inside setInterval, decrement <code>timeLeft--</code>, call <code>updateDisplay()</code>, and if <code>timeLeft &lt;= 0</code>, call <code>clearInterval(intervalId)</code> and set <code>intervalId = null</code>.',
    },
  ],
  validation: [
    {
      type: 'js',
      pattern: 'setInterval',
      message:
        'Use setInterval() to create a repeating timer that ticks every second.',
    },
    {
      type: 'js',
      pattern: 'clearInterval',
      message:
        'Use clearInterval() to stop the timer when it reaches zero or on reset.',
    },
    {
      type: 'js',
      pattern: 'addEventListener',
      message:
        'Use addEventListener to handle clicks on the start and reset buttons.',
    },
    {
      type: 'js',
      pattern: 'Math\\.floor|parseInt',
      message:
        'Use Math.floor() or parseInt() to calculate minutes from total seconds.',
    },
    {
      type: 'html',
      pattern: 'id="display"',
      message:
        'Keep the #display element -- it shows the formatted countdown time.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
