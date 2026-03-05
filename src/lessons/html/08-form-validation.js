export default {
  id: 'html-08',
  module: 'html',
  difficulty: 'intermediate',
  title: 'Form Validation & Input Types',
  description: 'Learn how to validate form data using HTML5 attributes and specialized input types.',
  theory: `
    <p>HTML5 introduced powerful <strong>built-in form validation</strong> that works without any JavaScript. By adding the right attributes to your inputs, the browser will automatically check the data before submitting the form. This means better user experience and fewer errors — all with just HTML!</p>

    <p>The most important validation attributes are:</p>
    <ul>
      <li><code>required</code> — The field must be filled in before the form can be submitted.</li>
      <li><code>pattern</code> — A regular expression the value must match. For example, <code>pattern="[A-Za-z]{3,}"</code> requires at least 3 letters.</li>
      <li><code>minlength</code> / <code>maxlength</code> — Set minimum and maximum character counts for text inputs.</li>
      <li><code>min</code> / <code>max</code> — Set minimum and maximum values for number and date inputs.</li>
      <li><code>placeholder</code> — Shows hint text inside the field before the user types anything.</li>
    </ul>

    <p>HTML5 also added <strong>specialized input types</strong> that come with their own built-in validation and often display custom keyboards on mobile devices:</p>
    <ul>
      <li><code>type="email"</code> — Validates that the input looks like an email address.</li>
      <li><code>type="url"</code> — Expects a valid URL starting with <code>http://</code> or <code>https://</code>.</li>
      <li><code>type="tel"</code> — Displays a phone keypad on mobile (no built-in format validation).</li>
      <li><code>type="number"</code> — Only allows numeric input, with optional <code>min</code>, <code>max</code>, and <code>step</code>.</li>
      <li><code>type="date"</code> — Shows a date picker in supported browsers.</li>
    </ul>

    <p>When a user tries to submit a form with invalid data, the browser will <strong>block submission</strong> and show a helpful error message near the invalid field. You can combine multiple validation attributes on a single input for more precise control.</p>
  `,
  instructions: [
    'Inside the <code>&lt;form&gt;</code>, add a <code>&lt;label&gt;</code> and <code>&lt;input type="text"&gt;</code> for "Full Name". Make it <code>required</code> with <code>minlength="2"</code> and a <code>placeholder</code>.',
    'Add a <code>&lt;label&gt;</code> and <code>&lt;input type="email"&gt;</code> for "Email". Make it <code>required</code> with a <code>placeholder</code>.',
    'Add a <code>&lt;label&gt;</code> and <code>&lt;input type="tel"&gt;</code> for "Phone". Use a <code>pattern</code> attribute to accept a format like <code>[0-9]{3}-[0-9]{3}-[0-9]{4}</code> and add a matching <code>placeholder</code>.',
    'Add a <code>&lt;label&gt;</code> and <code>&lt;input type="number"&gt;</code> for "Age" with <code>min="18"</code> and <code>max="120"</code>.',
    'Add a <code>&lt;label&gt;</code> and <code>&lt;input type="url"&gt;</code> for "Website" with a <code>placeholder</code>.',
    'Add a <code>&lt;label&gt;</code> and <code>&lt;input type="date"&gt;</code> for "Date of Birth".',
    'Add a <code>&lt;button type="submit"&gt;</code> with the text "Register".',
  ],
  startingCode: {
    html: '<h1>Registration Form</h1>\n\n<form>\n  <!-- Add your validated form fields here -->\n\n</form>\n',
    css: '',
    js: '',
  },
  solution: {
    html: '<h1>Registration Form</h1>\n\n<form>\n  <label for="name">Full Name:</label>\n  <input type="text" id="name" required minlength="2" placeholder="John Doe">\n\n  <label for="email">Email:</label>\n  <input type="email" id="email" required placeholder="john@example.com">\n\n  <label for="phone">Phone:</label>\n  <input type="tel" id="phone" pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" placeholder="123-456-7890">\n\n  <label for="age">Age:</label>\n  <input type="number" id="age" min="18" max="120">\n\n  <label for="website">Website:</label>\n  <input type="url" id="website" placeholder="https://example.com">\n\n  <label for="dob">Date of Birth:</label>\n  <input type="date" id="dob">\n\n  <button type="submit">Register</button>\n</form>\n',
    css: '',
    js: '',
  },
  hints: [
    'Each field needs a <code>&lt;label&gt;</code> and an <code>&lt;input&gt;</code>. Set the <code>type</code> attribute to match each field\'s purpose — <code>email</code>, <code>tel</code>, <code>number</code>, <code>url</code>, or <code>date</code>.',
    'For the name field, use <code>&lt;input type="text" required minlength="2" placeholder="John Doe"&gt;</code>. For the phone, add a <code>pattern</code> attribute like <code>pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"</code>.',
    'Make sure you have all six input types: <code>text</code>, <code>email</code>, <code>tel</code>, <code>number</code>, <code>url</code>, and <code>date</code>. End the form with <code>&lt;button type="submit"&gt;Register&lt;/button&gt;</code>.',
  ],
  validation: [
    { type: 'regex', target: 'html', value: '<input[^>]*type=["\']email["\']', message: 'Add an <code>&lt;input type="email"&gt;</code> for the email field.' },
    { type: 'regex', target: 'html', value: '<input[^>]*type=["\']tel["\']', message: 'Add an <code>&lt;input type="tel"&gt;</code> for the phone field.' },
    { type: 'regex', target: 'html', value: '<input[^>]*type=["\']number["\']', message: 'Add an <code>&lt;input type="number"&gt;</code> for the age field.' },
    { type: 'regex', target: 'html', value: '<input[^>]*type=["\']url["\']', message: 'Add an <code>&lt;input type="url"&gt;</code> for the website field.' },
    { type: 'regex', target: 'html', value: '<input[^>]*type=["\']date["\']', message: 'Add an <code>&lt;input type="date"&gt;</code> for the date of birth field.' },
    { type: 'regex', target: 'html', value: '<input[^>]*required', message: 'Mark required fields with the <code>required</code> attribute.' },
    { type: 'regex', target: 'html', value: '<input[^>]*pattern=', message: 'Add a <code>pattern</code> attribute to the phone input for format validation.' },
    { type: 'regex', target: 'html', value: '<input[^>]*placeholder=', message: 'Add <code>placeholder</code> attributes to give users hints about expected input.' },
  ],
  enabledTabs: ['html'],
};
