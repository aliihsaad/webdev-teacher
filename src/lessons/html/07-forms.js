export default {
  id: 'html-07',
  module: 'html',
  difficulty: 'beginner',
  title: 'Forms',
  description: 'Learn to build interactive forms with text inputs, labels, textareas, and buttons.',
  theory: `
    <p>Forms are how users <strong>interact</strong> with a website — signing up, logging in, sending messages, searching, placing orders. Almost every website has at least one form.</p>

    <p>The <code>&lt;form&gt;</code> tag wraps all form elements together. Inside it, you'll use these common tags:</p>

    <ul>
      <li><code>&lt;label&gt;</code> — Describes what an input is for. Clicking a label focuses its linked input.</li>
      <li><code>&lt;input&gt;</code> — A single-line field. The <code>type</code> attribute changes its behavior:
        <ul>
          <li><code>type="text"</code> — Regular text</li>
          <li><code>type="email"</code> — Email address (with built-in validation)</li>
          <li><code>type="password"</code> — Hidden characters</li>
          <li><code>type="number"</code> — Numeric input</li>
        </ul>
      </li>
      <li><code>&lt;textarea&gt;</code> — A multi-line text box for longer messages</li>
      <li><code>&lt;button&gt;</code> — A clickable button to submit the form</li>
    </ul>

    <p>To link a <code>&lt;label&gt;</code> to an <code>&lt;input&gt;</code>, give the input an <code>id</code> and the label a matching <code>for</code> attribute:</p>

    <pre>&lt;label for="name"&gt;Your Name:&lt;/label&gt;
&lt;input type="text" id="name"&gt;</pre>
  `,
  instructions: [
    'Below the <code>&lt;h1&gt;</code>, create a <code>&lt;form&gt;</code> element.',
    'Inside the form, add a <code>&lt;label&gt;</code> and <code>&lt;input type="text"&gt;</code> for the user\'s name.',
    'Add another <code>&lt;label&gt;</code> and <code>&lt;input type="email"&gt;</code> for the user\'s email address.',
    'Add a <code>&lt;label&gt;</code> and a <code>&lt;textarea&gt;</code> for a message.',
    'Add a <code>&lt;button&gt;</code> with the text "Send Message" to submit the form.',
  ],
  startingCode: {
    html: '<h1>Contact Us</h1>\n',
    css: '',
    js: '',
  },
  solution: {
    html: '<h1>Contact Us</h1>\n\n<form>\n  <label for="name">Your Name:</label>\n  <input type="text" id="name">\n\n  <label for="email">Your Email:</label>\n  <input type="email" id="email">\n\n  <label for="message">Your Message:</label>\n  <textarea id="message"></textarea>\n\n  <button type="submit">Send Message</button>\n</form>\n',
    css: '',
    js: '',
  },
  hints: [
    'Wrap everything in <code>&lt;form&gt;...&lt;/form&gt;</code>. Inside, pair each <code>&lt;label&gt;</code> with an <code>&lt;input&gt;</code> or <code>&lt;textarea&gt;</code>.',
    'For the email field, use <code>&lt;input type="email"&gt;</code>. For the message, use <code>&lt;textarea&gt;&lt;/textarea&gt;</code> (it needs a closing tag, unlike input).',
    'At the end of the form, add <code>&lt;button type="submit"&gt;Send Message&lt;/button&gt;</code>.',
  ],
  validation: [
    { type: 'contains', target: 'html', value: '<form>', message: 'Wrap your form elements in a <code>&lt;form&gt;</code> tag.' },
    { type: 'contains', target: 'html', value: '</form>', message: 'Don\'t forget to close your <code>&lt;form&gt;</code> tag.' },
    { type: 'contains', target: 'html', value: '<input', message: 'Add at least one <code>&lt;input&gt;</code> element for user data.' },
    { type: 'contains', target: 'html', value: '<label', message: 'Add <code>&lt;label&gt;</code> elements to describe your inputs.' },
    { type: 'contains', target: 'html', value: '<textarea', message: 'Add a <code>&lt;textarea&gt;</code> for the message field.' },
    { type: 'regex', target: 'html', value: '<button[^>]*>|type=["\']submit["\']', message: 'Add a <code>&lt;button&gt;</code> or submit input so the user can send the form.' },
  ],
  enabledTabs: ['html'],
};
