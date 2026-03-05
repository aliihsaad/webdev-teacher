export default {
  id: 'css-14',
  module: 'css',
  difficulty: 'advanced',
  title: 'Container Queries',
  description:
    'Make components respond to their container size instead of the viewport using CSS container queries.',
  theory: `<p><strong>Media queries</strong> respond to the <em>viewport</em> (the browser window), but what if a component lives in a narrow sidebar on one page and a wide main content area on another? Media queries cannot tell the difference -- they only know how wide the screen is. <strong>Container queries</strong> solve this by letting you style elements based on the size of their <em>parent container</em>.</p>

<p>To use container queries, you need two things. First, designate a container by setting <code>container-type</code> on the parent element:</p>
<ul>
  <li><code>container-type: inline-size</code> -- enables queries based on the container's width (the most common choice).</li>
  <li><code>container-type: size</code> -- enables queries on both width and height.</li>
  <li><code>container-type: normal</code> -- opt out (default).</li>
</ul>
<p>You can also give the container a name with <code>container-name</code> to target it specifically, or use the shorthand <code>container: sidebar / inline-size;</code>.</p>

<p>Then, write a <code>@container</code> rule that works just like a media query but checks the container's dimensions instead of the viewport:</p>
<pre>@container (min-width: 400px) {
  .card { flex-direction: row; }
}
@container sidebar (max-width: 300px) {
  .card { font-size: 0.85rem; }
}</pre>

<p>Container queries also introduce <strong>container query units</strong> that are relative to the container's dimensions: <code>cqw</code> (1% of container width), <code>cqh</code> (1% of container height), <code>cqi</code> (1% of inline size), and <code>cqb</code> (1% of block size). These units let you create truly fluid layouts where font sizes and spacing scale proportionally to the container. Container queries represent a paradigm shift: components become self-contained and adapt to wherever they are placed.</p>`,
  instructions: [
    'Set container-type: inline-size on both the .sidebar and .main-content elements so their children can use container queries.',
    'Give the sidebar a container-name of "sidebar" and the main content a container-name of "main".',
    'Write a @container rule: when the container is at least 500px wide, change the .product-card layout from vertical (column) to horizontal (row).',
    'Write another @container rule: when the container is less than 300px wide, reduce the .product-card font size and hide the .product-description.',
    'Use a container query unit (cqw) to make the .product-title font size fluid -- for example, font-size: 5cqw with a reasonable clamp().',
    'Add a @container rule that targets the named "sidebar" container specifically to change the card background color when the sidebar is narrower than 250px.',
  ],
  startingCode: {
    html: `<div class="layout">
  <aside class="sidebar">
    <h2>Sidebar</h2>
    <div class="product-card">
      <img src="https://picsum.photos/300/200?1" alt="Product" class="product-image">
      <div class="product-info">
        <h3 class="product-title">Wireless Headphones</h3>
        <p class="product-description">Premium sound quality with active noise cancellation and 30-hour battery life.</p>
        <span class="product-price">$89.99</span>
      </div>
    </div>
    <div class="product-card">
      <img src="https://picsum.photos/300/200?2" alt="Product" class="product-image">
      <div class="product-info">
        <h3 class="product-title">Smart Watch</h3>
        <p class="product-description">Track your fitness goals with heart rate monitoring and GPS.</p>
        <span class="product-price">$199.99</span>
      </div>
    </div>
  </aside>

  <main class="main-content">
    <h2>Featured Products</h2>
    <div class="product-grid">
      <div class="product-card">
        <img src="https://picsum.photos/300/200?3" alt="Product" class="product-image">
        <div class="product-info">
          <h3 class="product-title">Laptop Stand</h3>
          <p class="product-description">Ergonomic aluminum stand with adjustable height for better posture.</p>
          <span class="product-price">$49.99</span>
        </div>
      </div>
      <div class="product-card">
        <img src="https://picsum.photos/300/200?4" alt="Product" class="product-image">
        <div class="product-info">
          <h3 class="product-title">Mechanical Keyboard</h3>
          <p class="product-description">Tactile switches with RGB backlighting and programmable keys.</p>
          <span class="product-price">$129.99</span>
        </div>
      </div>
      <div class="product-card">
        <img src="https://picsum.photos/300/200?5" alt="Product" class="product-image">
        <div class="product-info">
          <h3 class="product-title">USB-C Hub</h3>
          <p class="product-description">Seven ports including HDMI, SD card, and fast charging.</p>
          <span class="product-price">$39.99</span>
        </div>
      </div>
    </div>
  </main>
</div>`,
    css: `.layout {
  display: flex;
  gap: 1.5rem;
  padding: 1.5rem;
  font-family: sans-serif;
  min-height: 100vh;
  background: #f1f5f9;
}

/* Make sidebar a query container */
.sidebar {
  width: 280px;
  flex-shrink: 0;
  background: #ffffff;
  border-radius: 12px;
  padding: 1rem;
}

/* Make main-content a query container */
.main-content {
  flex: 1;
  background: #ffffff;
  border-radius: 12px;
  padding: 1.5rem;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
}

.product-card {
  display: flex;
  flex-direction: column;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  overflow: hidden;
  background: #ffffff;
}

.product-image {
  width: 100%;
  height: 140px;
  object-fit: cover;
}

.product-info {
  padding: 1rem;
}

.product-title {
  margin: 0 0 0.5rem;
  font-size: 1.1rem;
  color: #1e293b;
}

.product-description {
  color: #64748b;
  font-size: 0.85rem;
  line-height: 1.4;
  margin: 0 0 0.75rem;
}

.product-price {
  font-weight: 700;
  color: #059669;
  font-size: 1.1rem;
}

/* Add @container rules below */
`,
    js: '',
  },
  solution: {
    html: `<div class="layout">
  <aside class="sidebar">
    <h2>Sidebar</h2>
    <div class="product-card">
      <img src="https://picsum.photos/300/200?1" alt="Product" class="product-image">
      <div class="product-info">
        <h3 class="product-title">Wireless Headphones</h3>
        <p class="product-description">Premium sound quality with active noise cancellation and 30-hour battery life.</p>
        <span class="product-price">$89.99</span>
      </div>
    </div>
    <div class="product-card">
      <img src="https://picsum.photos/300/200?2" alt="Product" class="product-image">
      <div class="product-info">
        <h3 class="product-title">Smart Watch</h3>
        <p class="product-description">Track your fitness goals with heart rate monitoring and GPS.</p>
        <span class="product-price">$199.99</span>
      </div>
    </div>
  </aside>

  <main class="main-content">
    <h2>Featured Products</h2>
    <div class="product-grid">
      <div class="product-card">
        <img src="https://picsum.photos/300/200?3" alt="Product" class="product-image">
        <div class="product-info">
          <h3 class="product-title">Laptop Stand</h3>
          <p class="product-description">Ergonomic aluminum stand with adjustable height for better posture.</p>
          <span class="product-price">$49.99</span>
        </div>
      </div>
      <div class="product-card">
        <img src="https://picsum.photos/300/200?4" alt="Product" class="product-image">
        <div class="product-info">
          <h3 class="product-title">Mechanical Keyboard</h3>
          <p class="product-description">Tactile switches with RGB backlighting and programmable keys.</p>
          <span class="product-price">$129.99</span>
        </div>
      </div>
      <div class="product-card">
        <img src="https://picsum.photos/300/200?5" alt="Product" class="product-image">
        <div class="product-info">
          <h3 class="product-title">USB-C Hub</h3>
          <p class="product-description">Seven ports including HDMI, SD card, and fast charging.</p>
          <span class="product-price">$39.99</span>
        </div>
      </div>
    </div>
  </main>
</div>`,
    css: `.layout {
  display: flex;
  gap: 1.5rem;
  padding: 1.5rem;
  font-family: sans-serif;
  min-height: 100vh;
  background: #f1f5f9;
}

.sidebar {
  width: 280px;
  flex-shrink: 0;
  background: #ffffff;
  border-radius: 12px;
  padding: 1rem;
  container-type: inline-size;
  container-name: sidebar;
}

.main-content {
  flex: 1;
  background: #ffffff;
  border-radius: 12px;
  padding: 1.5rem;
  container-type: inline-size;
  container-name: main;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
}

.product-card {
  display: flex;
  flex-direction: column;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  overflow: hidden;
  background: #ffffff;
}

.product-image {
  width: 100%;
  height: 140px;
  object-fit: cover;
}

.product-info {
  padding: 1rem;
}

.product-title {
  margin: 0 0 0.5rem;
  font-size: clamp(0.9rem, 5cqw, 1.25rem);
  color: #1e293b;
}

.product-description {
  color: #64748b;
  font-size: 0.85rem;
  line-height: 1.4;
  margin: 0 0 0.75rem;
}

.product-price {
  font-weight: 700;
  color: #059669;
  font-size: 1.1rem;
}

@container (min-width: 500px) {
  .product-card {
    flex-direction: row;
  }

  .product-image {
    width: 200px;
    height: auto;
  }
}

@container (max-width: 300px) {
  .product-card {
    font-size: 0.85rem;
  }

  .product-description {
    display: none;
  }
}

@container sidebar (max-width: 250px) {
  .product-card {
    background: #f8fafc;
    border-color: #cbd5e1;
  }
}`,
    js: '',
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content:
        'A container needs <code>container-type: inline-size</code> on the parent element. Then use <code>@container (min-width: 500px) { ... }</code> to write styles that kick in when that container is wide enough. Name containers with <code>container-name</code> to target them specifically.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content:
        'Set up containers: <code>.sidebar { container-type: inline-size; container-name: sidebar; }</code> and <code>.main-content { container-type: inline-size; container-name: main; }</code>. Write rules like <code>@container (min-width: 500px) { .product-card { flex-direction: row; } }</code>.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content:
        'For the narrow container: <code>@container (max-width: 300px) { .product-description { display: none; } }</code>. Named container: <code>@container sidebar (max-width: 250px) { .product-card { background: #f8fafc; } }</code>. Fluid title: <code>.product-title { font-size: clamp(0.9rem, 5cqw, 1.25rem); }</code>.',
    },
  ],
  validation: [
    {
      type: 'css',
      pattern: 'container-type:\\s*inline-size',
      message:
        'Set container-type: inline-size on the sidebar and main content to enable container queries.',
    },
    {
      type: 'css',
      pattern: 'container-name',
      message:
        'Give your containers a name using container-name so you can target them in @container rules.',
    },
    {
      type: 'css',
      pattern: '@container',
      message:
        'Write @container rules to style elements based on their container\'s size.',
    },
    {
      type: 'css',
      pattern: 'cqw|cqh|cqi|cqb',
      message:
        'Use a container query unit (like cqw) for fluid sizing relative to the container.',
    },
  ],
  enabledTabs: ['html', 'css'],
};
