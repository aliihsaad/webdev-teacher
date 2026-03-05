export default {
  id: 'html-15',
  module: 'html',
  difficulty: 'advanced',
  title: 'HTML Best Practices & Performance',
  description: 'Learn to optimize HTML for performance with lazy loading, responsive images, and proper document structure.',
  theory: `
    <p>Writing HTML that <strong>performs well</strong> is just as important as writing HTML that looks good. Slow-loading pages frustrate users and hurt search rankings — Google uses page speed as a ranking factor. The good news is that many performance optimizations are simple HTML attributes and patterns you can apply immediately.</p>

    <p><strong>Image optimization</strong> is one of the biggest performance wins:</p>
    <ul>
      <li><code>loading="lazy"</code> — Tells the browser to defer loading images (and iframes) until the user scrolls near them. This can dramatically speed up initial page load.</li>
      <li><code>srcset</code> — Provides multiple image sizes so the browser can choose the best one for the user's screen. For example: <code>srcset="photo-400.jpg 400w, photo-800.jpg 800w, photo-1200.jpg 1200w"</code>.</li>
      <li><code>sizes</code> — Works with <code>srcset</code> to tell the browser how wide the image will actually be displayed: <code>sizes="(max-width: 600px) 100vw, 50vw"</code>.</li>
      <li><code>&lt;picture&gt;</code> — Wraps multiple <code>&lt;source&gt;</code> elements with different media conditions and formats, giving you full control over which image loads in which situation.</li>
    </ul>

    <p><strong>Script loading strategies</strong> also have a big impact on performance:</p>
    <ul>
      <li><code>defer</code> — Downloads the script in parallel with HTML parsing but waits to execute it until the document is fully parsed. Ideal for most scripts.</li>
      <li><code>async</code> — Downloads and executes the script as soon as possible, without blocking HTML parsing. Best for independent scripts like analytics.</li>
      <li>Without either attribute, a <code>&lt;script&gt;</code> tag blocks HTML parsing until it downloads and executes — this is rarely what you want.</li>
    </ul>

    <p>Finally, maintain a <strong>clean document structure</strong>. Avoid "div soup" — wrapping everything in meaningless <code>&lt;div&gt;</code> elements when semantic tags exist. Use <code>&lt;section&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;aside&gt;</code>, and <code>&lt;figure&gt;</code> instead. Keep a proper heading outline (<code>h1</code> through <code>h6</code> in order). Every page should have exactly one <code>&lt;main&gt;</code> element. These practices make your code more readable, accessible, and easier to maintain.</p>
  `,
  instructions: [
    'Add <code>loading="lazy"</code> to all <code>&lt;img&gt;</code> tags that are not in the visible header area (the gallery and below-the-fold images).',
    'Convert the gallery\'s first image to use <code>srcset</code> with three sizes: <code>gallery1-400.jpg 400w, gallery1-800.jpg 800w, gallery1-1200.jpg 1200w</code> and add a <code>sizes</code> attribute.',
    'Wrap the hero image in a <code>&lt;picture&gt;</code> element with a <code>&lt;source&gt;</code> for WebP format (<code>type="image/webp"</code>) and the original <code>&lt;img&gt;</code> as fallback.',
    'Replace the <code>&lt;div class="gallery"&gt;</code> with a <code>&lt;section&gt;</code> element and the <code>&lt;div class="sidebar"&gt;</code> with an <code>&lt;aside&gt;</code> element.',
    'Add <code>defer</code> to the main application script tag and <code>async</code> to the analytics script tag.',
    'Add descriptive <code>alt</code> attributes to any images that are missing them.',
  ],
  startingCode: {
    html: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Photography Portfolio</title>\n  <link rel="stylesheet" href="styles.css">\n  <script src="analytics.js"></script>\n  <script src="app.js"></script>\n</head>\n<body>\n  <header>\n    <h1>My Photography Portfolio</h1>\n    <img src="hero.jpg" alt="Sunset over mountains">\n  </header>\n\n  <main>\n    <div class="gallery">\n      <h2>Recent Work</h2>\n      <img src="gallery1-800.jpg" alt="City skyline at dusk">\n      <img src="gallery2.jpg" alt="Forest trail in autumn">\n      <img src="gallery3.jpg">\n    </div>\n\n    <div class="sidebar">\n      <h2>About Me</h2>\n      <p>I am a landscape photographer based in Colorado.</p>\n      <img src="portrait.jpg" alt="Photographer portrait">\n    </div>\n  </main>\n\n  <footer>\n    <p>Copyright 2025 My Photography</p>\n  </footer>\n</body>\n</html>\n',
    css: '',
    js: '',
  },
  solution: {
    html: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Photography Portfolio</title>\n  <link rel="stylesheet" href="styles.css">\n  <script src="analytics.js" async></script>\n  <script src="app.js" defer></script>\n</head>\n<body>\n  <header>\n    <h1>My Photography Portfolio</h1>\n    <picture>\n      <source srcset="hero.webp" type="image/webp">\n      <img src="hero.jpg" alt="Sunset over mountains">\n    </picture>\n  </header>\n\n  <main>\n    <section class="gallery">\n      <h2>Recent Work</h2>\n      <img src="gallery1-800.jpg"\n           srcset="gallery1-400.jpg 400w, gallery1-800.jpg 800w, gallery1-1200.jpg 1200w"\n           sizes="(max-width: 600px) 100vw, 50vw"\n           alt="City skyline at dusk"\n           loading="lazy">\n      <img src="gallery2.jpg" alt="Forest trail in autumn" loading="lazy">\n      <img src="gallery3.jpg" alt="Mountain lake reflection" loading="lazy">\n    </section>\n\n    <aside class="sidebar">\n      <h2>About Me</h2>\n      <p>I am a landscape photographer based in Colorado.</p>\n      <img src="portrait.jpg" alt="Photographer portrait" loading="lazy">\n    </aside>\n  </main>\n\n  <footer>\n    <p>Copyright 2025 My Photography</p>\n  </footer>\n</body>\n</html>\n',
    css: '',
    js: '',
  },
  hints: [
    'Add <code>loading="lazy"</code> to images in the gallery and sidebar. The hero image in the header should NOT be lazy-loaded since it is above the fold and visible immediately.',
    'For the first gallery image, add <code>srcset="gallery1-400.jpg 400w, gallery1-800.jpg 800w, gallery1-1200.jpg 1200w"</code> and <code>sizes="(max-width: 600px) 100vw, 50vw"</code>. Wrap the hero image with <code>&lt;picture&gt;&lt;source srcset="hero.webp" type="image/webp"&gt;&lt;img ...&gt;&lt;/picture&gt;</code>.',
    'Change <code>&lt;div class="gallery"&gt;</code> to <code>&lt;section class="gallery"&gt;</code> and <code>&lt;div class="sidebar"&gt;</code> to <code>&lt;aside class="sidebar"&gt;</code>. Add <code>async</code> to the analytics script and <code>defer</code> to the app script. Add an <code>alt</code> attribute to gallery3.',
  ],
  validation: [
    { type: 'regex', target: 'html', value: '<img[^>]*loading=["\']lazy["\']', message: 'Add <code>loading="lazy"</code> to below-the-fold images for deferred loading.' },
    { type: 'regex', target: 'html', value: 'srcset=', message: 'Add a <code>srcset</code> attribute to provide multiple image sizes for the first gallery image.' },
    { type: 'contains', target: 'html', value: '<picture>', message: 'Wrap the hero image in a <code>&lt;picture&gt;</code> element for format switching.' },
    { type: 'regex', target: 'html', value: '<source[^>]*type=["\']image\\/webp["\']', message: 'Add a <code>&lt;source&gt;</code> with <code>type="image/webp"</code> inside the picture element.' },
    { type: 'contains', target: 'html', value: '<section', message: 'Replace the gallery <code>&lt;div&gt;</code> with a <code>&lt;section&gt;</code> element.' },
    { type: 'contains', target: 'html', value: '<aside', message: 'Replace the sidebar <code>&lt;div&gt;</code> with an <code>&lt;aside&gt;</code> element.' },
    { type: 'regex', target: 'html', value: '<script[^>]*defer', message: 'Add the <code>defer</code> attribute to the main app script for non-blocking execution.' },
    { type: 'regex', target: 'html', value: '<script[^>]*async', message: 'Add the <code>async</code> attribute to the analytics script for independent loading.' },
  ],
  enabledTabs: ['html'],
};
