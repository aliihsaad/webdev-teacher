export default {
  id: 'html-11',
  module: 'html',
  difficulty: 'intermediate',
  title: 'Meta Tags & the Document Head',
  description: 'Learn to build a complete document head with meta tags, viewport settings, and Open Graph properties.',
  theory: `
    <p>The <code>&lt;head&gt;</code> section of an HTML document is <strong>invisible to users</strong> but incredibly important. It contains metadata — information <em>about</em> the page — that browsers, search engines, and social media platforms use to understand and display your content correctly.</p>

    <p>Here are the essential meta tags every webpage should have:</p>
    <ul>
      <li><code>&lt;meta charset="UTF-8"&gt;</code> — Tells the browser which character encoding to use. UTF-8 supports virtually all languages and symbols.</li>
      <li><code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code> — Makes your page responsive on mobile devices. Without this, mobile browsers will render the page at a desktop width and then shrink it down.</li>
      <li><code>&lt;meta name="description" content="..."&gt;</code> — A short summary of your page (150-160 characters). Search engines often display this in search results.</li>
      <li><code>&lt;meta name="author" content="..."&gt;</code> — Credits the page's creator.</li>
      <li><code>&lt;title&gt;</code> — Sets the text shown in the browser tab and in search engine results. Not a meta tag, but essential.</li>
    </ul>

    <p>When someone shares your page on social media (Facebook, LinkedIn, Twitter), those platforms look for <strong>Open Graph</strong> (OG) meta tags to create a rich preview card:</p>
    <ul>
      <li><code>&lt;meta property="og:title" content="..."&gt;</code> — The title shown in the preview card.</li>
      <li><code>&lt;meta property="og:description" content="..."&gt;</code> — The description in the preview.</li>
      <li><code>&lt;meta property="og:image" content="..."&gt;</code> — The image displayed in the card.</li>
      <li><code>&lt;meta property="og:url" content="..."&gt;</code> — The canonical URL of the page.</li>
    </ul>

    <p>You can also link external resources in the head: <code>&lt;link rel="stylesheet" href="styles.css"&gt;</code> loads a CSS file, and <code>&lt;link rel="icon" href="favicon.ico"&gt;</code> sets the small icon displayed in the browser tab (called a favicon).</p>
  `,
  instructions: [
    'Add <code>&lt;meta charset="UTF-8"&gt;</code> as the first element inside the <code>&lt;head&gt;</code>.',
    'Add the viewport meta tag: <code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code>.',
    'Add a <code>&lt;title&gt;</code> element with the text "My Portfolio | Jane Doe".',
    'Add a <code>&lt;meta name="description"&gt;</code> with a brief page description as the <code>content</code>.',
    'Add a <code>&lt;meta name="author"&gt;</code> with the content "Jane Doe".',
    'Add an Open Graph title tag: <code>&lt;meta property="og:title" content="My Portfolio | Jane Doe"&gt;</code>.',
    'Add a <code>&lt;link rel="icon" href="favicon.ico"&gt;</code> for the favicon.',
  ],
  startingCode: {
    html: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <!-- Build a complete document head -->\n\n</head>\n<body>\n  <h1>Welcome to My Portfolio</h1>\n  <p>This page has a properly configured head section!</p>\n</body>\n</html>\n',
    css: '',
    js: '',
  },
  solution: {
    html: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>My Portfolio | Jane Doe</title>\n  <meta name="description" content="The personal portfolio of Jane Doe, showcasing web development projects and design work.">\n  <meta name="author" content="Jane Doe">\n  <meta property="og:title" content="My Portfolio | Jane Doe">\n  <link rel="icon" href="favicon.ico">\n</head>\n<body>\n  <h1>Welcome to My Portfolio</h1>\n  <p>This page has a properly configured head section!</p>\n</body>\n</html>\n',
    css: '',
    js: '',
  },
  hints: [
    'Meta tags are self-closing — they don\'t need a closing tag. Place them all inside the <code>&lt;head&gt;</code> element, before the closing <code>&lt;/head&gt;</code>.',
    'The viewport meta tag is essential for mobile: <code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code>. The description meta uses <code>name="description"</code> while Open Graph uses <code>property="og:title"</code>.',
    'Your head should include: <code>charset</code>, <code>viewport</code>, <code>&lt;title&gt;</code>, <code>description</code>, <code>author</code>, an <code>og:title</code> meta, and a <code>&lt;link rel="icon"&gt;</code>. That\'s seven elements total.',
  ],
  validation: [
    { type: 'regex', target: 'html', value: '<meta[^>]*charset=["\']UTF-8["\']', message: 'Add <code>&lt;meta charset="UTF-8"&gt;</code> to define the character encoding.' },
    { type: 'regex', target: 'html', value: '<meta[^>]*name=["\']viewport["\']', message: 'Add the viewport meta tag for responsive design.' },
    { type: 'regex', target: 'html', value: '<title>[^<]+<\\/title>', message: 'Add a <code>&lt;title&gt;</code> element with text content.' },
    { type: 'regex', target: 'html', value: '<meta[^>]*name=["\']description["\']', message: 'Add a <code>&lt;meta name="description"&gt;</code> for search engines.' },
    { type: 'regex', target: 'html', value: '<meta[^>]*property=["\']og:title["\']', message: 'Add an Open Graph title tag with <code>property="og:title"</code>.' },
    { type: 'regex', target: 'html', value: '<link[^>]*rel=["\']icon["\']', message: 'Add a <code>&lt;link rel="icon"&gt;</code> for the favicon.' },
  ],
  enabledTabs: ['html'],
};
