export default {
  id: 'css-07',
  module: 'css',
  difficulty: 'beginner',
  title: 'Responsive Design',
  description: 'Learn how to make your layouts adapt to different screen sizes using media queries and relative units.',
  theory: `
    <p>People browse the web on phones, tablets, laptops, and huge monitors. Your website needs to look good on <em>all</em> of them. This is called <strong>responsive design</strong>.</p>

    <p>The main tool for responsive design is the <strong>media query</strong>. It lets you apply CSS rules only when certain conditions are met -- like when the screen is below a certain width:</p>
    <pre>@media (max-width: 768px) {
  .container {
    flex-direction: column;
  }
}</pre>
    <p>This says: "When the screen is 768 pixels wide or smaller, stack the items vertically." The <code>max-width: 768px</code> is called a <strong>breakpoint</strong> -- the point where your layout changes.</p>

    <p>Another important concept is using <strong>relative units</strong> instead of fixed pixels:</p>
    <ul>
      <li><code>%</code> -- percentage of the parent element's size.</li>
      <li><code>em</code> -- relative to the current element's font size.</li>
      <li><code>rem</code> -- relative to the root (html) font size (usually 16px).</li>
      <li><code>vw / vh</code> -- percentage of the viewport (screen) width/height.</li>
    </ul>

    <p>A common approach is <strong>mobile-first</strong>: write your base CSS for small screens, then use <code>@media (min-width: ...)</code> to add styles for larger screens. The starting code below uses a side-by-side layout -- your job is to make it stack on small screens!</p>
  `,
  instructions: [
    'Look at the existing CSS -- the .container uses display: flex to place the sidebar and content side by side.',
    'Add a @media query for screens 600px wide or smaller: @media (max-width: 600px) { }',
    'Inside the media query, change the .container flex-direction to column so items stack vertically.',
    'Optionally, adjust the .sidebar width inside the media query (try width: 100%) so it fills the full width on mobile.',
  ],
  startingCode: {
    html: '<div class="container">\n  <div class="sidebar">Sidebar</div>\n  <div class="content">Main Content Area</div>\n</div>',
    css: `.container {
  display: flex;
  gap: 1rem;
}

.sidebar {
  background: #1e293b;
  color: white;
  padding: 1rem;
  border-radius: 8px;
  width: 200px;
}

.content {
  background: #f1f5f9;
  padding: 1rem;
  border-radius: 8px;
  flex: 1;
}

/* Add a media query below */
`,
    js: '',
  },
  solution: {
    html: '<div class="container">\n  <div class="sidebar">Sidebar</div>\n  <div class="content">Main Content Area</div>\n</div>',
    css: `.container {
  display: flex;
  gap: 1rem;
  padding: 1rem;
}

.sidebar {
  background: #1e293b;
  color: white;
  padding: 1rem;
  border-radius: 8px;
  width: 200px;
}

.content {
  background: #f1f5f9;
  padding: 1rem;
  border-radius: 8px;
  flex: 1;
}

@media (max-width: 600px) {
  .container {
    flex-direction: column;
  }

  .sidebar {
    width: 100%;
  }
}`,
    js: '',
  },
  hints: [
    'A media query looks like this: @media (max-width: 600px) { /* rules go here */ }',
    'Inside the media query, override the .container layout: .container { flex-direction: column; }',
    'You can also set .sidebar { width: 100%; } inside the media query so it spans the full width on small screens.',
  ],
  validation: [
    { type: 'contains', target: 'css', value: '@media', message: 'Add a @media query to make the layout responsive.' },
  ],
  enabledTabs: ['html', 'css'],
};
