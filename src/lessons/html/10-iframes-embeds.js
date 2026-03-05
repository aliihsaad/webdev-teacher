export default {
  id: 'html-10',
  module: 'html',
  difficulty: 'intermediate',
  title: 'Iframes & Embeds',
  description: 'Learn to embed external content like maps, videos, and other web pages using iframes.',
  theory: `
    <p>Sometimes you want to display <strong>content from another website</strong> directly inside your page — a YouTube video, a Google Map, a social media post, or even another webpage entirely. The <code>&lt;iframe&gt;</code> (inline frame) element makes this possible by embedding one HTML page inside another.</p>

    <p>The basic syntax of an iframe is simple:</p>
    <pre>&lt;iframe src="https://example.com" width="600" height="400" title="Example"&gt;&lt;/iframe&gt;</pre>
    <p>Key attributes you'll use with iframes:</p>
    <ul>
      <li><code>src</code> — The URL of the page to embed.</li>
      <li><code>width</code> / <code>height</code> — The dimensions of the iframe in pixels.</li>
      <li><code>title</code> — A description for screen readers (important for <strong>accessibility</strong>).</li>
      <li><code>sandbox</code> — Restricts what the embedded content can do for <strong>security</strong>. It can block scripts, forms, popups, and more.</li>
      <li><code>loading="lazy"</code> — Delays loading the iframe until it's near the viewport, improving page performance.</li>
    </ul>

    <p>The <code>sandbox</code> attribute is especially important for security. When you add it without a value, it applies <strong>all restrictions</strong>. You can selectively allow features: <code>sandbox="allow-scripts allow-same-origin"</code> lets the iframe run scripts and access cookies. Always use the most restrictive sandbox that still lets your embed work.</p>

    <p>Many services like YouTube, Google Maps, and Twitter provide <strong>embed codes</strong> — pre-built iframe snippets you can copy and paste. YouTube embed URLs look like <code>https://www.youtube.com/embed/VIDEO_ID</code>. You can also style iframes with CSS to make them responsive — for example, wrapping them in a container with <code>position: relative</code> and using <code>aspect-ratio</code>.</p>
  `,
  instructions: [
    'Inside the container div, add an <code>&lt;h2&gt;</code> with the text "Embedded Page".',
    'Below the heading, add an <code>&lt;iframe&gt;</code> with <code>src="https://example.com"</code>, <code>width="600"</code>, <code>height="400"</code>, and a <code>title</code> attribute for accessibility.',
    'Add the <code>sandbox</code> attribute to the iframe to restrict embedded content.',
    'Add another <code>&lt;h2&gt;</code> with the text "Video Embed".',
    'Add a second <code>&lt;iframe&gt;</code> that embeds a YouTube-style video using <code>src="https://www.youtube.com/embed/dQw4w9WgXcQ"</code>, with <code>width="560"</code>, <code>height="315"</code>, and a descriptive <code>title</code>.',
    'In the CSS tab, add a rule that gives all <code>iframe</code> elements a <code>border: none;</code> and <code>border-radius: 8px;</code>.',
  ],
  startingCode: {
    html: '<div class="container">\n  <!-- Add your iframes here -->\n\n</div>\n',
    css: '',
    js: '',
  },
  solution: {
    html: '<div class="container">\n  <h2>Embedded Page</h2>\n  <iframe src="https://example.com" width="600" height="400" title="Example website" sandbox></iframe>\n\n  <h2>Video Embed</h2>\n  <iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" width="560" height="315" title="Embedded video player"></iframe>\n</div>\n',
    css: 'iframe {\n  border: none;\n  border-radius: 8px;\n}\n',
    js: '',
  },
  hints: [
    'An iframe is like an <code>&lt;img&gt;</code> — it needs a <code>src</code> attribute for the URL. But unlike <code>&lt;img&gt;</code>, it has a closing tag: <code>&lt;iframe src="..."&gt;&lt;/iframe&gt;</code>.',
    'Always include a <code>title</code> attribute on iframes for accessibility. For the sandboxed iframe, just write <code>sandbox</code> as an attribute with no value to enable all restrictions.',
    'In the CSS tab, target all iframes with <code>iframe { border: none; border-radius: 8px; }</code>. The first iframe should have <code>sandbox</code>, the YouTube one does not need it to function.',
  ],
  validation: [
    { type: 'regex', target: 'html', value: '<iframe[^>]*src=["\']https://example\\.com["\']', message: 'Add an <code>&lt;iframe&gt;</code> with <code>src="https://example.com"</code>.' },
    { type: 'regex', target: 'html', value: '<iframe[^>]*src=["\']https://www\\.youtube\\.com/embed/', message: 'Add a second <code>&lt;iframe&gt;</code> with a YouTube embed URL.' },
    { type: 'regex', target: 'html', value: '<iframe[^>]*title=', message: 'Add a <code>title</code> attribute to your iframes for accessibility.' },
    { type: 'regex', target: 'html', value: '<iframe[^>]*sandbox', message: 'Add the <code>sandbox</code> attribute to the first iframe for security.' },
    { type: 'regex', target: 'css', value: 'iframe[^{]*\\{[^}]*border\\s*:\\s*none', message: 'Add <code>border: none;</code> to your iframe CSS rule.' },
  ],
  enabledTabs: ['html', 'css'],
};
