export default {
  id: 'html-14',
  module: 'html',
  difficulty: 'advanced',
  title: 'SEO & Structured Data',
  description: 'Learn to optimize web pages for search engines using semantic HTML, meta tags, and JSON-LD structured data.',
  theory: `
    <p><strong>SEO (Search Engine Optimization)</strong> is the practice of making your web pages easier for search engines like Google to find, understand, and rank. Good SEO starts with good HTML — search engines read your markup to figure out what your page is about and how important each piece of content is.</p>

    <p>Key HTML practices for strong SEO include:</p>
    <ul>
      <li><strong>Heading hierarchy</strong> — Use one <code>&lt;h1&gt;</code> per page for the main title, then <code>&lt;h2&gt;</code> for sections, <code>&lt;h3&gt;</code> for subsections, etc. Never skip levels (e.g., jumping from <code>&lt;h1&gt;</code> to <code>&lt;h4&gt;</code>).</li>
      <li><strong>Meta description</strong> — A <code>&lt;meta name="description"&gt;</code> tag that summarizes the page in 150-160 characters. This often appears in search results below the title.</li>
      <li><strong>Canonical link</strong> — <code>&lt;link rel="canonical" href="..."&gt;</code> tells search engines which URL is the "official" version of a page, preventing duplicate content issues.</li>
      <li><strong>Semantic HTML</strong> — Use <code>&lt;article&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;header&gt;</code>, and <code>&lt;footer&gt;</code> to give search engines clear signals about your content structure.</li>
      <li><strong>Image alt text</strong> — Descriptive <code>alt</code> attributes help search engines understand images and improve image search rankings.</li>
    </ul>

    <p><strong>Structured data</strong> using <strong>JSON-LD</strong> (JavaScript Object Notation for Linked Data) is a way to explicitly tell search engines what your content means. You embed a JSON-LD script in your page that describes the content using a vocabulary from <code>schema.org</code>. For a blog post, it might look like this:</p>
    <pre>&lt;script type="application/ld+json"&gt;
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Article Title",
  "author": { "@type": "Person", "name": "Author Name" },
  "datePublished": "2025-01-15"
}
&lt;/script&gt;</pre>

    <p>When search engines find this structured data, they can create <strong>rich results</strong> — enhanced search listings with star ratings, images, dates, and other details that make your result stand out. Common schema types include <code>Article</code>, <code>BlogPosting</code>, <code>Product</code>, <code>Recipe</code>, <code>FAQ</code>, and <code>Organization</code>.</p>
  `,
  instructions: [
    'Add a <code>&lt;meta name="description"&gt;</code> tag in the <code>&lt;head&gt;</code> with a compelling description of the blog post (150 characters or less).',
    'Add a <code>&lt;link rel="canonical" href="https://myblog.com/mastering-html"&gt;</code> tag in the <code>&lt;head&gt;</code>.',
    'Change the <code>&lt;div class="post"&gt;</code> to an <code>&lt;article&gt;</code> element for semantic meaning.',
    'The headings jump from <code>&lt;h1&gt;</code> directly to <code>&lt;h4&gt;</code>. Fix the hierarchy so they use <code>&lt;h2&gt;</code> for section headings.',
    'Add a descriptive <code>alt</code> attribute to the image.',
    'Add a JSON-LD structured data script inside the <code>&lt;head&gt;</code> with <code>@type</code> set to "BlogPosting", including <code>headline</code>, <code>author</code>, and <code>datePublished</code>.',
  ],
  startingCode: {
    html: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Mastering HTML - My Blog</title>\n  <!-- Add meta description, canonical link, and JSON-LD here -->\n\n</head>\n<body>\n  <header>\n    <nav>\n      <a href="/">Home</a>\n      <a href="/blog">Blog</a>\n    </nav>\n  </header>\n\n  <main>\n    <div class="post">\n      <h1>Mastering HTML: A Complete Guide</h1>\n      <p>Published on January 15, 2025 by Sarah Chen</p>\n      <img src="html-guide.jpg">\n\n      <h4>Why HTML Matters</h4>\n      <p>HTML is the backbone of every website. Understanding it deeply makes you a better developer.</p>\n\n      <h4>Getting Started</h4>\n      <p>Start with the basics: headings, paragraphs, and links. Then move on to forms and semantic elements.</p>\n    </div>\n  </main>\n\n  <footer>\n    <p>Copyright 2025 My Blog</p>\n  </footer>\n</body>\n</html>\n',
    css: '',
    js: '',
  },
  solution: {
    html: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Mastering HTML - My Blog</title>\n  <meta name="description" content="A complete guide to mastering HTML, from basics to advanced techniques for building better websites.">\n  <link rel="canonical" href="https://myblog.com/mastering-html">\n  <script type="application/ld+json">\n  {\n    "@context": "https://schema.org",\n    "@type": "BlogPosting",\n    "headline": "Mastering HTML: A Complete Guide",\n    "author": {\n      "@type": "Person",\n      "name": "Sarah Chen"\n    },\n    "datePublished": "2025-01-15"\n  }\n  </script>\n</head>\n<body>\n  <header>\n    <nav>\n      <a href="/">Home</a>\n      <a href="/blog">Blog</a>\n    </nav>\n  </header>\n\n  <main>\n    <article>\n      <h1>Mastering HTML: A Complete Guide</h1>\n      <p>Published on January 15, 2025 by Sarah Chen</p>\n      <img src="html-guide.jpg" alt="Illustration of HTML code structure with annotated examples">\n\n      <h2>Why HTML Matters</h2>\n      <p>HTML is the backbone of every website. Understanding it deeply makes you a better developer.</p>\n\n      <h2>Getting Started</h2>\n      <p>Start with the basics: headings, paragraphs, and links. Then move on to forms and semantic elements.</p>\n    </article>\n  </main>\n\n  <footer>\n    <p>Copyright 2025 My Blog</p>\n  </footer>\n</body>\n</html>\n',
    css: '',
    js: '',
  },
  hints: [
    'The meta description goes in the <code>&lt;head&gt;</code>: <code>&lt;meta name="description" content="Your description here"&gt;</code>. Keep it under 160 characters. The canonical link is also in the head: <code>&lt;link rel="canonical" href="..."&gt;</code>.',
    'Change <code>&lt;div class="post"&gt;</code> to <code>&lt;article&gt;</code> and change the <code>&lt;h4&gt;</code> tags to <code>&lt;h2&gt;</code> to fix the heading hierarchy. Add descriptive <code>alt</code> text to the image.',
    'For JSON-LD, add a <code>&lt;script type="application/ld+json"&gt;</code> in the head containing a JSON object with <code>"@context": "https://schema.org"</code>, <code>"@type": "BlogPosting"</code>, <code>"headline"</code>, <code>"author"</code> (with nested <code>"@type": "Person"</code>), and <code>"datePublished"</code>.',
  ],
  validation: [
    { type: 'regex', target: 'html', value: '<meta[^>]*name=["\']description["\'][^>]*content=', message: 'Add a <code>&lt;meta name="description"&gt;</code> tag with a <code>content</code> attribute in the head.' },
    { type: 'regex', target: 'html', value: '<link[^>]*rel=["\']canonical["\']', message: 'Add a <code>&lt;link rel="canonical"&gt;</code> tag to specify the official page URL.' },
    { type: 'contains', target: 'html', value: '<article', message: 'Change the <code>&lt;div class="post"&gt;</code> to a semantic <code>&lt;article&gt;</code> element.' },
    { type: 'regex', target: 'html', value: '<h2>[^<]+<\\/h2>', message: 'Fix the heading hierarchy by using <code>&lt;h2&gt;</code> for section headings instead of <code>&lt;h4&gt;</code>.' },
    { type: 'regex', target: 'html', value: '<img[^>]*alt=["\'][^"\']+["\']', message: 'Add a descriptive <code>alt</code> attribute to the image.' },
    { type: 'regex', target: 'html', value: 'application\\/ld\\+json', message: 'Add a <code>&lt;script type="application/ld+json"&gt;</code> block for structured data.' },
    { type: 'contains', target: 'html', value: 'BlogPosting', message: 'Set the <code>@type</code> to "BlogPosting" in your JSON-LD structured data.' },
  ],
  enabledTabs: ['html'],
};
