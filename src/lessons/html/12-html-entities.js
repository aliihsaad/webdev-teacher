export default {
  id: 'html-12',
  module: 'html',
  difficulty: 'intermediate',
  title: 'HTML Entities & Special Characters',
  description: 'Learn to display special characters and reserved symbols using HTML entities.',
  theory: `
    <p>Some characters have <strong>special meaning</strong> in HTML. For example, <code>&lt;</code> and <code>&gt;</code> are used to create tags, and <code>&amp;</code> starts entity codes. So how do you display these characters as actual text on your page? You use <strong>HTML entities</strong> — special codes that the browser converts into the correct character.</p>

    <p>Every HTML entity starts with an ampersand (<code>&amp;</code>) and ends with a semicolon (<code>;</code>). There are two formats:</p>
    <ul>
      <li><strong>Named entities</strong> — Easy to remember, like <code>&amp;amp;</code> for &amp;, <code>&amp;lt;</code> for &lt;, and <code>&amp;gt;</code> for &gt;.</li>
      <li><strong>Numeric entities</strong> — Use the character's Unicode number, like <code>&amp;#169;</code> for the copyright symbol. Useful when no named entity exists.</li>
    </ul>

    <p>Here are the most commonly used HTML entities:</p>
    <ul>
      <li><code>&amp;amp;</code> — Ampersand (&amp;)</li>
      <li><code>&amp;lt;</code> — Less than (&lt;)</li>
      <li><code>&amp;gt;</code> — Greater than (&gt;)</li>
      <li><code>&amp;quot;</code> — Double quote (")</li>
      <li><code>&amp;copy;</code> — Copyright symbol</li>
      <li><code>&amp;trade;</code> — Trademark symbol</li>
      <li><code>&amp;nbsp;</code> — Non-breaking space (prevents line breaks between words)</li>
      <li><code>&amp;#169;</code> — Copyright symbol (numeric form of &amp;copy;)</li>
    </ul>

    <p>Entities are essential when you want to <strong>show code examples</strong> on a webpage (like showing an HTML tag as text rather than having the browser interpret it), when you need <strong>legal symbols</strong> like copyright and trademark, or when you need to <strong>control spacing</strong> with non-breaking spaces. Always use entities for the five reserved HTML characters: <code>&lt;</code>, <code>&gt;</code>, <code>&amp;</code>, <code>"</code>, and <code>'</code>.</p>
  `,
  instructions: [
    'In the first paragraph, replace <code>[AMP]</code> with the HTML entity for an ampersand: <code>&amp;amp;</code>.',
    'In the second paragraph, replace <code>[LT]</code> and <code>[GT]</code> with the entities for less-than and greater-than to show an HTML tag as text.',
    'In the third paragraph, replace <code>[QUOTE]</code> with the HTML entity for a double quote: <code>&amp;quot;</code>.',
    'In the copyright line, replace <code>[COPYRIGHT]</code> with the copyright entity <code>&amp;copy;</code>.',
    'In the trademark line, replace <code>[TRADEMARK]</code> with the trademark entity <code>&amp;trade;</code>.',
    'In the last paragraph, add a non-breaking space (<code>&amp;nbsp;</code>) between "100" and "dollars" so they never wrap to different lines.',
  ],
  startingCode: {
    html: '<h1>HTML Entities Guide</h1>\n\n<p>The company name is Tom [AMP] Jerry Inc.</p>\n\n<p>In HTML, a paragraph tag looks like: [LT]p[GT]</p>\n\n<p>She said, [QUOTE]Hello there![QUOTE]</p>\n\n<p>[COPYRIGHT] 2025 My Website. All rights reserved.</p>\n\n<p>SuperBrand[TRADEMARK] is our product name.</p>\n\n<p>The price is 100 dollars.</p>\n',
    css: '',
    js: '',
  },
  solution: {
    html: '<h1>HTML Entities Guide</h1>\n\n<p>The company name is Tom &amp; Jerry Inc.</p>\n\n<p>In HTML, a paragraph tag looks like: &lt;p&gt;</p>\n\n<p>She said, &quot;Hello there!&quot;</p>\n\n<p>&copy; 2025 My Website. All rights reserved.</p>\n\n<p>SuperBrand&trade; is our product name.</p>\n\n<p>The price is 100&nbsp;dollars.</p>\n',
    css: '',
    js: '',
  },
  hints: [
    'Each entity starts with <code>&amp;</code> and ends with <code>;</code>. The ampersand entity is <code>&amp;amp;</code>, less-than is <code>&amp;lt;</code>, and greater-than is <code>&amp;gt;</code>.',
    'For the quote marks, use <code>&amp;quot;</code>. For copyright, use <code>&amp;copy;</code>. For trademark, use <code>&amp;trade;</code>. They all follow the same <code>&amp;name;</code> pattern.',
    'Replace each placeholder with the matching entity: <code>[AMP]</code> becomes <code>&amp;amp;</code>, <code>[LT]</code> becomes <code>&amp;lt;</code>, <code>[GT]</code> becomes <code>&amp;gt;</code>, <code>[QUOTE]</code> becomes <code>&amp;quot;</code>, <code>[COPYRIGHT]</code> becomes <code>&amp;copy;</code>, <code>[TRADEMARK]</code> becomes <code>&amp;trade;</code>, and add <code>&amp;nbsp;</code> between "100" and "dollars".',
  ],
  validation: [
    { type: 'contains', target: 'html', value: '&amp;', message: 'Replace <code>[AMP]</code> with the ampersand entity <code>&amp;amp;</code>.' },
    { type: 'contains', target: 'html', value: '&lt;', message: 'Replace <code>[LT]</code> with the less-than entity <code>&amp;lt;</code>.' },
    { type: 'contains', target: 'html', value: '&gt;', message: 'Replace <code>[GT]</code> with the greater-than entity <code>&amp;gt;</code>.' },
    { type: 'contains', target: 'html', value: '&quot;', message: 'Replace <code>[QUOTE]</code> with the double-quote entity <code>&amp;quot;</code>.' },
    { type: 'contains', target: 'html', value: '&copy;', message: 'Replace <code>[COPYRIGHT]</code> with the copyright entity <code>&amp;copy;</code>.' },
    { type: 'contains', target: 'html', value: '&trade;', message: 'Replace <code>[TRADEMARK]</code> with the trademark entity <code>&amp;trade;</code>.' },
    { type: 'contains', target: 'html', value: '&nbsp;', message: 'Add a non-breaking space <code>&amp;nbsp;</code> between "100" and "dollars".' },
  ],
  enabledTabs: ['html'],
};
