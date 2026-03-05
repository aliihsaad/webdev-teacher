export default {
  id: 'css-10',
  module: 'css',
  difficulty: 'intermediate',
  title: 'CSS Animations',
  description:
    'Create complex multi-step animations using @keyframes, from loading spinners to bouncing effects.',
  theory: `<p>While transitions animate between two states (e.g. normal and hover), <strong>CSS animations</strong> let you create complex multi-step sequences that can run automatically, repeat forever, and move through many different states. They are built with two pieces: a <code>@keyframes</code> rule that defines the steps, and the <code>animation</code> properties that apply it to an element.</p>

<p>A <code>@keyframes</code> block defines what styles the element should have at various points during the animation. You can use <code>from</code> and <code>to</code> for simple two-step animations, or percentages for multi-step sequences:</p>
<pre>@keyframes bounce {
  0%   { transform: translateY(0); }
  50%  { transform: translateY(-30px); }
  100% { transform: translateY(0); }
}</pre>

<p>To apply the animation, use these properties on the element:</p>
<ul>
  <li><code>animation-name</code> -- references the <code>@keyframes</code> name.</li>
  <li><code>animation-duration</code> -- how long one cycle takes (e.g. <code>1s</code>).</li>
  <li><code>animation-timing-function</code> -- the easing curve (<code>ease</code>, <code>linear</code>, <code>ease-in-out</code>).</li>
  <li><code>animation-iteration-count</code> -- how many times to play (<code>infinite</code> for looping).</li>
  <li><code>animation-delay</code> -- wait before starting.</li>
  <li><code>animation-direction</code> -- <code>alternate</code> reverses every other cycle for smoother loops.</li>
</ul>
<p>The <strong>shorthand</strong> combines them: <code>animation: bounce 1s ease-in-out infinite alternate;</code>. In this lesson you will create a spinning loader and a bouncing ball -- two of the most common animation patterns on the web.</p>`,
  instructions: [
    'Create a @keyframes rule called "spin" that rotates the element from 0deg to 360deg.',
    'Apply the spin animation to the .spinner element. It should rotate continuously with linear timing and infinite iteration.',
    'Create a @keyframes rule called "bounce" with at least three steps: start at the bottom, move up at 50%, and return to the bottom at 100%.',
    'Apply the bounce animation to the .ball element with a duration of 0.8s, ease-in-out timing, infinite iteration, and alternate direction.',
    'Create a @keyframes rule called "fadeIn" that animates opacity from 0 to 1.',
    'Apply the fadeIn animation to the .message element with a duration of 1.5s and a delay of 0.5s. Set animation-fill-mode to forwards so it stays visible after the animation ends.',
    'Style the .spinner as a circular element with a colored border and a transparent border-top to create the classic spinner look.',
  ],
  startingCode: {
    html: `<div class="animation-demo">
  <section class="demo-section">
    <h2>Loading Spinner</h2>
    <div class="spinner"></div>
  </section>

  <section class="demo-section">
    <h2>Bouncing Ball</h2>
    <div class="bounce-area">
      <div class="ball"></div>
      <div class="shadow"></div>
    </div>
  </section>

  <section class="demo-section">
    <h2>Fade In Message</h2>
    <p class="message">Welcome! This message fades into view.</p>
  </section>
</div>`,
    css: `.animation-demo {
  padding: 2rem;
  font-family: sans-serif;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.demo-section {
  background: #f8fafc;
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
}

/* Define @keyframes spin here */

.spinner {
  width: 48px;
  height: 48px;
  margin: 1rem auto;
  border-radius: 50%;
  /* Style as a spinner with border trick */
  /* Apply the spin animation */
}

/* Define @keyframes bounce here */

.bounce-area {
  height: 120px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  padding-bottom: 1rem;
}

.ball {
  width: 40px;
  height: 40px;
  background: #ef4444;
  border-radius: 50%;
  /* Apply the bounce animation */
}

.shadow {
  width: 40px;
  height: 8px;
  background: rgba(0, 0, 0, 0.15);
  border-radius: 50%;
  margin-top: 4px;
}

/* Define @keyframes fadeIn here */

.message {
  font-size: 1.2rem;
  color: #1e293b;
  font-weight: 600;
  opacity: 0;
  /* Apply the fadeIn animation */
}
`,
    js: '',
  },
  solution: {
    html: `<div class="animation-demo">
  <section class="demo-section">
    <h2>Loading Spinner</h2>
    <div class="spinner"></div>
  </section>

  <section class="demo-section">
    <h2>Bouncing Ball</h2>
    <div class="bounce-area">
      <div class="ball"></div>
      <div class="shadow"></div>
    </div>
  </section>

  <section class="demo-section">
    <h2>Fade In Message</h2>
    <p class="message">Welcome! This message fades into view.</p>
  </section>
</div>`,
    css: `.animation-demo {
  padding: 2rem;
  font-family: sans-serif;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.demo-section {
  background: #f8fafc;
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.spinner {
  width: 48px;
  height: 48px;
  margin: 1rem auto;
  border-radius: 50%;
  border: 4px solid #e2e8f0;
  border-top: 4px solid #3b82f6;
  animation: spin 1s linear infinite;
}

@keyframes bounce {
  0% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-60px);
  }
  100% {
    transform: translateY(0);
  }
}

.bounce-area {
  height: 120px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  padding-bottom: 1rem;
}

.ball {
  width: 40px;
  height: 40px;
  background: #ef4444;
  border-radius: 50%;
  animation: bounce 0.8s ease-in-out infinite alternate;
}

.shadow {
  width: 40px;
  height: 8px;
  background: rgba(0, 0, 0, 0.15);
  border-radius: 50%;
  margin-top: 4px;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.message {
  font-size: 1.2rem;
  color: #1e293b;
  font-weight: 600;
  opacity: 0;
  animation: fadeIn 1.5s ease 0.5s forwards;
}`,
    js: '',
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content:
        'Define each animation with <code>@keyframes name { ... }</code> first, then apply it using the <code>animation</code> shorthand on the element. The spinner trick uses a border that is mostly one color with <code>border-top</code> set to a different color.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content:
        'Spinner: <code>@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }</code> then <code>.spinner { border: 4px solid #e2e8f0; border-top: 4px solid #3b82f6; animation: spin 1s linear infinite; }</code>.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content:
        'Bounce: <code>@keyframes bounce { 0% { transform: translateY(0); } 50% { transform: translateY(-60px); } 100% { transform: translateY(0); } }</code> and <code>.ball { animation: bounce 0.8s ease-in-out infinite alternate; }</code>. Fade in: <code>.message { animation: fadeIn 1.5s ease 0.5s forwards; }</code>.',
    },
  ],
  validation: [
    {
      type: 'css',
      pattern: '@keyframes\\s+spin',
      message: 'Define a @keyframes rule named "spin" for the spinner animation.',
    },
    {
      type: 'css',
      pattern: '@keyframes\\s+bounce',
      message: 'Define a @keyframes rule named "bounce" for the ball animation.',
    },
    {
      type: 'css',
      pattern: '@keyframes\\s+fadeIn',
      message: 'Define a @keyframes rule named "fadeIn" for the message animation.',
    },
    {
      type: 'css',
      pattern: 'animation.*infinite',
      message:
        'Use animation-iteration-count: infinite (or the shorthand) to loop the spinner and bounce continuously.',
    },
    {
      type: 'css',
      pattern: 'forwards',
      message:
        'Use animation-fill-mode: forwards on the message so it stays visible after fading in.',
    },
  ],
  enabledTabs: ['html', 'css'],
};
