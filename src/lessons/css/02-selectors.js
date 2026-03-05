export default {
  id: 'css-02',
  module: 'css',
  difficulty: 'beginner',
  title: 'Selectors',
  description: 'Learn how to target specific HTML elements using element, class, and id selectors.',
  theory: `
    <p>In the last lesson, we used tag names like <code>h1</code> to select elements. But what if you have multiple paragraphs and only want to style one of them? That's where <strong>selectors</strong> come in -- they let you target exactly which elements to style.</p>

    <p>There are three basic types of selectors:</p>
    <ul>
      <li><strong>Element selector</strong> -- targets all elements of that type: <code>p { color: green; }</code> styles <em>every</em> paragraph.</li>
      <li><strong>Class selector</strong> -- targets elements with a specific class attribute. Uses a dot: <code>.intro { font-size: 20px; }</code> styles any element with <code>class="intro"</code>.</li>
      <li><strong>ID selector</strong> -- targets one unique element with a specific id. Uses a hash: <code>#title { color: red; }</code> styles the element with <code>id="title"</code>.</li>
    </ul>

    <p>Think of it like addressing mail: an element selector is like saying "all houses," a class selector is like "all blue houses," and an id selector is like "house number 42" -- one specific building.</p>

    <p>When multiple rules conflict, CSS uses <strong>specificity</strong> to decide which wins. IDs are most specific, then classes, then elements. So <code>#title</code> beats <code>.intro</code> which beats <code>p</code>.</p>
  `,
  instructions: [
    'Style the #title id selector -- change its color and add a text-decoration (try underline).',
    'Style the .intro class selector -- change its font-size and color.',
    'Style the plain p element -- give it a different color so you can see the difference between the class paragraph and the regular one.',
  ],
  startingCode: {
    html: '<h1 id="title">My Page</h1>\n<p class="intro">Welcome!</p>\n<p>Regular paragraph.</p>',
    css: '/* Style using different selectors */\n',
    js: '',
  },
  solution: {
    html: '<h1 id="title">My Page</h1>\n<p class="intro">Welcome!</p>\n<p>Regular paragraph.</p>',
    css: `#title {
  color: darkblue;
  text-decoration: underline;
}

.intro {
  font-size: 20px;
  color: teal;
}

p {
  color: #555;
}`,
    js: '',
  },
  hints: [
    'Class selectors start with a dot: .intro { } -- ID selectors start with a hash: #title { }',
    'Try giving each selector a different color so you can see which rule applies to which element.',
    'Notice that the .intro paragraph uses the class style instead of the plain p style -- that is specificity in action!',
  ],
  validation: [
    { type: 'contains', target: 'css', value: '.intro', message: 'Use a class selector (.intro) to style the intro paragraph.' },
    { type: 'contains', target: 'css', value: '#title', message: 'Use an ID selector (#title) to style the title.' },
  ],
  enabledTabs: ['html', 'css'],
};
