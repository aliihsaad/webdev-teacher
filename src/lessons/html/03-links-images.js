export default {
  id: 'html-03',
  module: 'html',
  difficulty: 'beginner',
  title: 'Links & Images',
  description: 'Learn to add clickable links and images to your webpages using anchor and image tags.',
  theory: `
    <p>The web is built on <strong>links</strong> — they're what make it a "web" in the first place! Clicking a link takes you to another page, another site, or even a specific spot on the same page.</p>

    <p>To create a link, use the <strong>anchor tag</strong> <code>&lt;a&gt;</code> with an <code>href</code> attribute (short for "hypertext reference") that tells the browser <em>where</em> to go:</p>

    <pre>&lt;a href="https://www.example.com"&gt;Click here&lt;/a&gt;</pre>

    <p>The text between the tags ("Click here") is what the user sees and clicks on. The <code>href</code> is the destination URL.</p>

    <p>To display an <strong>image</strong>, use the <code>&lt;img&gt;</code> tag. It's a <strong>self-closing tag</strong> (no closing tag needed) and requires two attributes:</p>
    <ul>
      <li><code>src</code> — the URL or path to the image file</li>
      <li><code>alt</code> — a text description of the image (important for accessibility and when images fail to load)</li>
    </ul>

    <pre>&lt;img src="https://picsum.photos/200" alt="A random photo"&gt;</pre>
  `,
  instructions: [
    'Below the existing <code>&lt;h1&gt;</code>, add a link using <code>&lt;a&gt;</code> that goes to any website. Give it descriptive link text.',
    'Add an <code>&lt;img&gt;</code> tag that displays an image. You can use <code>https://picsum.photos/200</code> as the source or any other image URL.',
    'Make sure your image has an <code>alt</code> attribute that describes the image.',
  ],
  startingCode: {
    html: '<h1>My Links and Images</h1>\n',
    css: '',
    js: '',
  },
  solution: {
    html: '<h1>My Links and Images</h1>\n<p>Check out my favorite website:</p>\n<a href="https://www.wikipedia.org">Visit Wikipedia</a>\n<p>Here is a cool image:</p>\n<img src="https://picsum.photos/200" alt="A random landscape photo">\n',
    css: '',
    js: '',
  },
  hints: [
    'A link needs an <code>href</code> attribute with the URL: <code>&lt;a href="https://..."&gt;Link Text&lt;/a&gt;</code>. Don\'t forget the quotes around the URL!',
    'The <code>&lt;img&gt;</code> tag is self-closing and needs both <code>src</code> and <code>alt</code>: <code>&lt;img src="..." alt="..."&gt;</code>.',
    'The <code>alt</code> text should describe what the image shows. Example: <code>alt="A photo of a sunset"</code>.',
  ],
  validation: [
    { type: 'contains', target: 'html', value: '<a ', message: 'Add an <code>&lt;a&gt;</code> tag to create a link.' },
    { type: 'contains', target: 'html', value: 'href=', message: 'Your link needs an <code>href</code> attribute with a URL.' },
    { type: 'contains', target: 'html', value: '</a>', message: 'Don\'t forget to close your <code>&lt;a&gt;</code> tag.' },
    { type: 'contains', target: 'html', value: '<img ', message: 'Add an <code>&lt;img&gt;</code> tag to display an image.' },
    { type: 'contains', target: 'html', value: 'alt=', message: 'Your image needs an <code>alt</code> attribute for accessibility.' },
  ],
  enabledTabs: ['html'],
};
