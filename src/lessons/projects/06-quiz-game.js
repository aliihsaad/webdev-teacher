export default {
  id: 'proj-06',
  module: 'projects',
  difficulty: 'intermediate',
  title: 'Quiz Game',
  description:
    'Build an interactive quiz with multiple-choice questions, score tracking, and a results screen.',
  theory: `<p>Quiz apps are an excellent way to practice <strong>state management</strong> in vanilla JavaScript. You need to track which question the user is on, their score, and whether the quiz is finished -- all without a framework. This forces you to think carefully about how data flows through your application.</p>
<p>The core data structure is an <strong>array of objects</strong>. Each object represents a question and contains the question text, an array of answer options, and the index of the correct answer. This pattern of storing structured data as an array of objects is one of the most common in all of programming.</p>
<p>Your rendering logic follows a clear pattern:</p>
<ul>
  <li>Read the current question from the array using an index variable</li>
  <li>Dynamically create DOM elements for the question and answer buttons</li>
  <li>When the user clicks an answer, check if it is correct, update the score, and advance to the next question</li>
  <li>When all questions are answered, show the final score</li>
</ul>
<p>This project also teaches <strong>event delegation</strong> -- instead of adding a listener to every answer button, you can listen on the parent container and use <code>event.target</code> to determine which button was clicked. This is more efficient and avoids bugs when elements are dynamically recreated.</p>`,
  instructions: [
    'In your JavaScript, define a questions array with at least 4 objects. Each object should have: question (string), options (array of 4 strings), and correct (index number 0-3).',
    'Create state variables: let currentQuestion = 0, let score = 0.',
    'Grab references to the question display (#question), options container (#options), score display (#score), next button (#next-btn), and result area (#result).',
    'Write a renderQuestion() function that: displays the current question text, clears #options, and creates a button for each option. Each button should show the option text and have a data-index attribute.',
    'Add click handling on the option buttons. When clicked: check if the selected index matches the correct answer, visually indicate correct (green) or wrong (red) on the clicked button, update the score if correct, and disable all option buttons to prevent double-clicking.',
    'Wire up #next-btn to advance currentQuestion by 1. If there are more questions, call renderQuestion(). If the quiz is over, call a showResults() function.',
    'Write showResults() that hides the question area and shows #result with the final score (e.g., "You scored 3 out of 4!").',
    'Call renderQuestion() at the start to display the first question on load.',
  ],
  startingCode: {
    html: `<div class="quiz-app">
  <h1>Quiz Game</h1>
  <div id="quiz-body">
    <div id="progress" class="progress">Question 1 of 4</div>
    <h2 id="question"></h2>
    <div id="options" class="options"></div>
    <div id="score" class="score">Score: 0</div>
    <button id="next-btn" class="next-btn">Next Question</button>
  </div>
  <div id="result" class="result" style="display:none;"></div>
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
  padding-top: 3rem;
  background: #f0f4f8;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.quiz-app {
  background: #ffffff;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  width: 100%;
  max-width: 520px;
}

.quiz-app h1 {
  text-align: center;
  color: #1e293b;
  margin-bottom: 1.5rem;
  font-size: 1.4rem;
}

.progress {
  color: #64748b;
  font-size: 0.85rem;
  margin-bottom: 0.75rem;
}

#question {
  color: #1e293b;
  font-size: 1.15rem;
  margin-bottom: 1.25rem;
  line-height: 1.5;
}

.options {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
}

.score {
  color: #64748b;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}
`,
    js: `// Build the quiz game functionality\n`,
  },
  solution: {
    html: `<div class="quiz-app">
  <h1>Quiz Game</h1>
  <div id="quiz-body">
    <div id="progress" class="progress">Question 1 of 4</div>
    <h2 id="question"></h2>
    <div id="options" class="options"></div>
    <div id="score" class="score">Score: 0</div>
    <button id="next-btn" class="next-btn">Next Question</button>
  </div>
  <div id="result" class="result" style="display:none;"></div>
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
  padding-top: 3rem;
  background: #f0f4f8;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.quiz-app {
  background: #ffffff;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  width: 100%;
  max-width: 520px;
}

.quiz-app h1 {
  text-align: center;
  color: #1e293b;
  margin-bottom: 1.5rem;
  font-size: 1.4rem;
}

.progress {
  color: #64748b;
  font-size: 0.85rem;
  margin-bottom: 0.75rem;
}

#question {
  color: #1e293b;
  font-size: 1.15rem;
  margin-bottom: 1.25rem;
  line-height: 1.5;
}

.options {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
}

.option-btn {
  padding: 0.75rem 1rem;
  background: #f1f5f9;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.95rem;
  color: #334155;
  cursor: pointer;
  text-align: left;
  transition: border-color 0.2s, background 0.2s;
}

.option-btn:hover:not(:disabled) {
  border-color: #3b82f6;
  background: #eff6ff;
}

.option-btn.correct {
  background: #dcfce7;
  border-color: #22c55e;
  color: #166534;
}

.option-btn.wrong {
  background: #fee2e2;
  border-color: #ef4444;
  color: #991b1b;
}

.option-btn:disabled {
  cursor: not-allowed;
  opacity: 0.7;
}

.score {
  color: #64748b;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.next-btn {
  padding: 0.7rem 1.5rem;
  background: #3b82f6;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.next-btn:hover {
  background: #2563eb;
}

.result {
  text-align: center;
  padding: 2rem 0;
}

.result h2 {
  color: #1e293b;
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
}

.result p {
  color: #64748b;
  font-size: 1.1rem;
}`,
    js: `const questions = [
  {
    question: 'What does HTML stand for?',
    options: [
      'Hyper Text Markup Language',
      'High Tech Modern Language',
      'Hyper Transfer Markup Language',
      'Home Tool Markup Language',
    ],
    correct: 0,
  },
  {
    question: 'Which CSS property is used to change the text color?',
    options: ['font-color', 'text-color', 'color', 'foreground'],
    correct: 2,
  },
  {
    question: 'What keyword declares a variable that can be reassigned?',
    options: ['const', 'var', 'final', 'let'],
    correct: 3,
  },
  {
    question: 'Which method adds an element to the end of an array?',
    options: ['push()', 'append()', 'add()', 'insert()'],
    correct: 0,
  },
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const scoreEl = document.getElementById('score');
const nextBtn = document.getElementById('next-btn');
const progressEl = document.getElementById('progress');
const quizBody = document.getElementById('quiz-body');
const resultEl = document.getElementById('result');

function renderQuestion() {
  const q = questions[currentQuestion];
  progressEl.textContent = 'Question ' + (currentQuestion + 1) + ' of ' + questions.length;
  questionEl.textContent = q.question;
  optionsEl.innerHTML = '';

  q.options.forEach(function (option, index) {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = option;
    btn.setAttribute('data-index', index);
    btn.addEventListener('click', function () {
      selectAnswer(index, btn);
    });
    optionsEl.appendChild(btn);
  });
}

function selectAnswer(selectedIndex, selectedBtn) {
  const q = questions[currentQuestion];
  const allBtns = optionsEl.querySelectorAll('.option-btn');

  // Disable all buttons
  allBtns.forEach(function (btn) {
    btn.disabled = true;
  });

  // Mark correct answer
  allBtns[q.correct].classList.add('correct');

  if (selectedIndex === q.correct) {
    score++;
    scoreEl.textContent = 'Score: ' + score;
  } else {
    selectedBtn.classList.add('wrong');
  }
}

function showResults() {
  quizBody.style.display = 'none';
  resultEl.style.display = 'block';
  resultEl.innerHTML =
    '<h2>Quiz Complete!</h2>' +
    '<p>You scored ' + score + ' out of ' + questions.length + '!</p>';
}

nextBtn.addEventListener('click', function () {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    renderQuestion();
  } else {
    showResults();
  }
});

// Show first question on load
renderQuestion();`,
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content:
        'Structure your questions as an array of objects with <code>question</code>, <code>options</code>, and <code>correct</code> properties. Use a <code>currentQuestion</code> index to track progress and <code>score</code> to track correct answers.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content:
        'In <code>renderQuestion()</code>, read <code>questions[currentQuestion]</code>, set the question text, then loop through <code>options</code> creating a <code>&lt;button&gt;</code> for each. On click, compare the selected index with <code>correct</code>, update classes and score, and disable buttons.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content:
        'When an option is clicked: <code>allBtns.forEach(btn => btn.disabled = true)</code>, then <code>allBtns[q.correct].classList.add("correct")</code>. If wrong, add "wrong" to the clicked button. The next button increments <code>currentQuestion</code> and either calls <code>renderQuestion()</code> or <code>showResults()</code>.',
    },
  ],
  validation: [
    {
      type: 'js',
      pattern: 'questions',
      message:
        'Define a questions array containing your quiz question objects.',
    },
    {
      type: 'js',
      pattern: 'createElement',
      message:
        'Use document.createElement() to dynamically create answer option buttons.',
    },
    {
      type: 'js',
      pattern: 'addEventListener',
      message:
        'Use addEventListener to handle clicks on answer options and the next button.',
    },
    {
      type: 'js',
      pattern: 'disabled|classList',
      message:
        'Disable answer buttons after selection and use classList to mark correct/wrong answers.',
    },
    {
      type: 'js',
      pattern: 'score',
      message:
        'Track a score variable that increments when the user selects the correct answer.',
    },
    {
      type: 'html',
      pattern: 'id="options"',
      message:
        'Keep the #options container -- answer buttons will be rendered inside it.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
