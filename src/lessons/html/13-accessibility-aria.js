export default {
  id: 'html-13',
  module: 'html',
  difficulty: 'advanced',
  title: 'Accessibility & ARIA',
  description: 'Learn to make web pages accessible to all users with ARIA attributes and best practices.',
  theory: `
    <p><strong>Web accessibility</strong> means making your website usable by everyone, including people who use screen readers, keyboard navigation, or other assistive technologies. About 15% of the world's population lives with some form of disability, so accessible design isn't optional — it's essential. Good accessibility also improves SEO and usability for all users.</p>

    <p>The first rule of accessibility is to use <strong>semantic HTML</strong> correctly. Elements like <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;header&gt;</code>, and <code>&lt;footer&gt;</code> automatically communicate their purpose to screen readers. These are called <strong>landmark roles</strong>. When semantic HTML isn't enough, you can use <strong>ARIA</strong> (Accessible Rich Internet Applications) attributes to add extra meaning:</p>
    <ul>
      <li><code>role</code> — Defines what an element is (e.g., <code>role="navigation"</code>, <code>role="banner"</code>, <code>role="search"</code>).</li>
      <li><code>aria-label</code> — Provides an invisible label for screen readers (e.g., <code>aria-label="Main navigation"</code>).</li>
      <li><code>aria-labelledby</code> — Points to the ID of another element that serves as the label.</li>
      <li><code>aria-hidden="true"</code> — Hides decorative elements from screen readers so they don't clutter the experience.</li>
    </ul>

    <p>Other important accessibility practices include:</p>
    <ul>
      <li><strong>Skip navigation link</strong> — A hidden link at the top of the page that lets keyboard users skip directly to the main content, bypassing the navigation menu.</li>
      <li><strong>Alt text on images</strong> — Descriptive <code>alt</code> attributes that convey the image's meaning. Decorative images should have <code>alt=""</code> (empty) so screen readers skip them.</li>
      <li><strong>Proper heading hierarchy</strong> — Use <code>&lt;h1&gt;</code> through <code>&lt;h6&gt;</code> in order without skipping levels.</li>
      <li><strong>Focus indicators</strong> — Never remove the default focus outline (<code>outline: none</code>) without providing an alternative.</li>
    </ul>

    <p>Remember the golden rule: <strong>use semantic HTML first, ARIA only when needed</strong>. Adding <code>role="navigation"</code> to a <code>&lt;nav&gt;</code> is redundant — the semantic element already communicates that role. ARIA should fill gaps, not duplicate what HTML already provides.</p>
  `,
  instructions: [
    'Add a skip navigation link as the very first element in the body: <code>&lt;a href="#main-content" class="skip-link"&gt;Skip to main content&lt;/a&gt;</code>.',
    'Add <code>aria-label="Main navigation"</code> to the <code>&lt;nav&gt;</code> element.',
    'The decorative image (the divider) has no meaningful content. Change its <code>alt</code> attribute to an empty string: <code>alt=""</code> and add <code>aria-hidden="true"</code>.',
    'The "hero-image" img is missing an <code>alt</code> attribute. Add a descriptive <code>alt</code> text like "Team working together at a desk".',
    'Add <code>id="main-content"</code> to the <code>&lt;main&gt;</code> element so the skip link targets it.',
    'The search <code>&lt;div&gt;</code> needs a <code>role="search"</code> attribute to identify it as a search landmark.',
    'In the CSS tab, add a rule for <code>.skip-link</code> that positions it off-screen by default, and shows it when focused using <code>.skip-link:focus</code>.',
  ],
  startingCode: {
    html: '<header>\n  <nav>\n    <ul>\n      <li><a href="#home">Home</a></li>\n      <li><a href="#about">About</a></li>\n      <li><a href="#contact">Contact</a></li>\n    </ul>\n  </nav>\n  <div>\n    <input type="text" placeholder="Search...">\n    <button>Search</button>\n  </div>\n</header>\n\n<img src="divider.png" alt="decorative divider">\n\n<main>\n  <h1>Welcome to Our Company</h1>\n  <img src="hero.jpg">\n  <p>We build amazing products for our customers.</p>\n</main>\n\n<footer>\n  <p>Copyright 2025 Our Company</p>\n</footer>\n',
    css: '',
    js: '',
  },
  solution: {
    html: '<a href="#main-content" class="skip-link">Skip to main content</a>\n\n<header>\n  <nav aria-label="Main navigation">\n    <ul>\n      <li><a href="#home">Home</a></li>\n      <li><a href="#about">About</a></li>\n      <li><a href="#contact">Contact</a></li>\n    </ul>\n  </nav>\n  <div role="search">\n    <input type="text" placeholder="Search...">\n    <button>Search</button>\n  </div>\n</header>\n\n<img src="divider.png" alt="" aria-hidden="true">\n\n<main id="main-content">\n  <h1>Welcome to Our Company</h1>\n  <img src="hero.jpg" alt="Team working together at a desk">\n  <p>We build amazing products for our customers.</p>\n</main>\n\n<footer>\n  <p>Copyright 2025 Our Company</p>\n</footer>\n',
    css: '.skip-link {\n  position: absolute;\n  top: -40px;\n  left: 0;\n  background: #000;\n  color: #fff;\n  padding: 8px 16px;\n  z-index: 100;\n}\n\n.skip-link:focus {\n  top: 0;\n}\n',
    js: '',
  },
  hints: [
    'The skip link goes before everything else in the body. It\'s a regular <code>&lt;a&gt;</code> tag that links to an <code>id</code> on the <code>&lt;main&gt;</code> element. CSS hides it off-screen until it receives focus.',
    'Add <code>aria-label="Main navigation"</code> to the <code>&lt;nav&gt;</code> and <code>role="search"</code> to the search <code>&lt;div&gt;</code>. For the decorative image, use <code>alt=""</code> (empty, not missing) with <code>aria-hidden="true"</code>.',
    'The CSS for the skip link uses <code>position: absolute; top: -40px;</code> to hide it, then <code>.skip-link:focus { top: 0; }</code> to show it when focused. The hero image needs a descriptive <code>alt</code> attribute.',
  ],
  validation: [
    { type: 'regex', target: 'html', value: '<a[^>]*href=["\']#main-content["\'][^>]*>Skip', message: 'Add a skip navigation link at the top that links to <code>#main-content</code>.' },
    { type: 'regex', target: 'html', value: '<nav[^>]*aria-label=', message: 'Add an <code>aria-label</code> to the <code>&lt;nav&gt;</code> element.' },
    { type: 'regex', target: 'html', value: 'aria-hidden=["\']true["\']', message: 'Add <code>aria-hidden="true"</code> to the decorative divider image.' },
    { type: 'regex', target: 'html', value: '<main[^>]*id=["\']main-content["\']', message: 'Add <code>id="main-content"</code> to the <code>&lt;main&gt;</code> element.' },
    { type: 'regex', target: 'html', value: 'role=["\']search["\']', message: 'Add <code>role="search"</code> to the search div.' },
    { type: 'regex', target: 'html', value: '<img[^>]*src=["\']hero\\.jpg["\'][^>]*alt=', message: 'Add a descriptive <code>alt</code> attribute to the hero image.' },
    { type: 'regex', target: 'css', value: '\\.skip-link', message: 'Add CSS rules for the <code>.skip-link</code> class to position it off-screen.' },
  ],
  enabledTabs: ['html', 'css'],
};
