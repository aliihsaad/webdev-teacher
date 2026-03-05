export default {
  id: 'css-15',
  module: 'css',
  difficulty: 'advanced',
  title: 'Advanced Layout Patterns',
  description:
    'Build production-ready page layouts using the holy grail pattern, sticky footer, subgrid, fluid typography, and aspect-ratio.',
  theory: `<p>Real-world web pages need more than basic flexbox or grid. The <strong>holy grail layout</strong> is a classic pattern: a header, a footer, and three columns in between (left sidebar, main content, right sidebar). CSS Grid makes this straightforward with named template areas:</p>
<pre>grid-template-areas:
  "header header header"
  "left   main   right"
  "footer footer footer";</pre>
<p>Assigning <code>grid-area: header;</code> (etc.) to each section places it in the right spot automatically.</p>

<p>A <strong>sticky footer</strong> stays at the bottom of the viewport even when there is not enough content to fill the page. The trick is to make the page container at least <code>min-height: 100vh</code> and let the main content grow with <code>flex: 1</code> (flexbox) or <code>1fr</code> (grid).</p>

<p>Modern CSS also provides powerful sizing functions:</p>
<ul>
  <li><code>minmax(min, max)</code> -- defines a size range for grid tracks. <code>minmax(250px, 1fr)</code> means "at least 250px but stretch to fill."</li>
  <li><code>auto-fill</code> vs <code>auto-fit</code> -- used with <code>repeat()</code> to create responsive grids. <code>auto-fill</code> creates as many tracks as fit (may leave empty tracks). <code>auto-fit</code> collapses empty tracks so items stretch.</li>
  <li><code>clamp(min, preferred, max)</code> -- picks a value between a minimum and maximum. Perfect for <strong>fluid typography</strong>: <code>font-size: clamp(1rem, 2.5vw, 2rem)</code> scales between 1rem and 2rem based on viewport width.</li>
  <li><code>aspect-ratio</code> -- maintains a width-to-height ratio: <code>aspect-ratio: 16 / 9</code>.</li>
</ul>

<p><strong>CSS Subgrid</strong> lets a child grid inherit its parent's track definitions with <code>grid-template-columns: subgrid</code> or <code>grid-template-rows: subgrid</code>. This keeps nested grids aligned with the outer grid's columns -- essential for cards whose content (title, description, button) should align across a row even when text lengths differ.</p>`,
  instructions: [
    'Set up the .page element as a CSS Grid with three rows: auto for header, 1fr for the middle section, auto for footer. This creates a sticky footer pattern with min-height: 100vh.',
    'Create the holy grail layout on .middle using grid-template-columns with three columns: 200px for the left sidebar, 1fr for main content, and 200px for the right sidebar.',
    'Assign grid-area names to .header, .left-sidebar, .main-content, .right-sidebar, and .footer or use the column setup to place them correctly.',
    'Make the .card-grid use repeat(auto-fit, minmax(250px, 1fr)) for a responsive grid that adapts without media queries.',
    'Apply fluid typography to the .main-content h2 using clamp() -- minimum 1.25rem, preferred 3vw, maximum 2rem.',
    'Give each .card-image an aspect-ratio of 16 / 9 so images maintain consistent proportions.',
    'Use subgrid on the .card elements so that the card title, description, and price rows align across all cards in the grid.',
  ],
  startingCode: {
    html: `<div class="page">
  <header class="header">
    <h1>ShopGrid</h1>
    <nav>
      <a href="#">Home</a>
      <a href="#">Products</a>
      <a href="#">About</a>
    </nav>
  </header>

  <div class="middle">
    <aside class="left-sidebar">
      <h3>Categories</h3>
      <ul>
        <li>Electronics</li>
        <li>Clothing</li>
        <li>Books</li>
        <li>Home & Garden</li>
      </ul>
    </aside>

    <section class="main-content">
      <h2>Featured Products</h2>
      <div class="card-grid">
        <article class="card">
          <div class="card-image"></div>
          <h3 class="card-title">Wireless Earbuds</h3>
          <p class="card-desc">Compact design with deep bass and 24-hour battery life in the charging case.</p>
          <span class="card-price">$59.99</span>
        </article>
        <article class="card">
          <div class="card-image"></div>
          <h3 class="card-title">Portable Speaker</h3>
          <p class="card-desc">Waterproof Bluetooth speaker.</p>
          <span class="card-price">$39.99</span>
        </article>
        <article class="card">
          <div class="card-image"></div>
          <h3 class="card-title">Noise-Cancelling Headphones</h3>
          <p class="card-desc">Over-ear headphones with adaptive noise cancellation, transparency mode, and premium cushions.</p>
          <span class="card-price">$249.99</span>
        </article>
        <article class="card">
          <div class="card-image"></div>
          <h3 class="card-title">Smart Home Hub</h3>
          <p class="card-desc">Control all your devices from one place.</p>
          <span class="card-price">$129.99</span>
        </article>
      </div>
    </section>

    <aside class="right-sidebar">
      <h3>Deals</h3>
      <p>Save up to 40% on selected items this week!</p>
      <h3>Newsletter</h3>
      <p>Subscribe for weekly updates and exclusive offers.</p>
    </aside>
  </div>

  <footer class="footer">
    <p>&copy; 2026 ShopGrid. All rights reserved.</p>
  </footer>
</div>`,
    css: `.page {
  font-family: sans-serif;
  /* Set up as grid with sticky footer */
}

.header {
  background: #1e293b;
  color: white;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header h1 {
  margin: 0;
  font-size: 1.4rem;
}

.header nav {
  display: flex;
  gap: 1.5rem;
}

.header nav a {
  color: #94a3b8;
  text-decoration: none;
  font-weight: 500;
}

/* Set up the holy grail layout on .middle */
.middle {
  padding: 1.5rem;
  gap: 1.5rem;
}

.left-sidebar,
.right-sidebar {
  background: #f8fafc;
  padding: 1rem;
  border-radius: 8px;
}

.left-sidebar ul {
  list-style: none;
  padding: 0;
}

.left-sidebar li {
  padding: 0.5rem 0;
  border-bottom: 1px solid #e2e8f0;
  color: #475569;
}

.main-content h2 {
  color: #1e293b;
  margin: 0 0 1rem;
  /* Add fluid typography with clamp() */
}

/* Make card-grid responsive with auto-fit and minmax */
.card-grid {
  gap: 1.5rem;
}

.card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  display: grid;
  /* Use subgrid for aligned rows */
}

.card-image {
  background: #dbeafe;
  /* Add aspect-ratio */
}

.card-title {
  margin: 0;
  padding: 1rem 1rem 0;
  font-size: 1.05rem;
  color: #1e293b;
}

.card-desc {
  margin: 0;
  padding: 0.5rem 1rem;
  color: #64748b;
  font-size: 0.85rem;
  line-height: 1.5;
}

.card-price {
  padding: 0 1rem 1rem;
  font-weight: 700;
  color: #059669;
  font-size: 1.1rem;
  align-self: end;
}

.footer {
  background: #1e293b;
  color: #94a3b8;
  text-align: center;
  padding: 1.5rem;
}
`,
    js: '',
  },
  solution: {
    html: `<div class="page">
  <header class="header">
    <h1>ShopGrid</h1>
    <nav>
      <a href="#">Home</a>
      <a href="#">Products</a>
      <a href="#">About</a>
    </nav>
  </header>

  <div class="middle">
    <aside class="left-sidebar">
      <h3>Categories</h3>
      <ul>
        <li>Electronics</li>
        <li>Clothing</li>
        <li>Books</li>
        <li>Home & Garden</li>
      </ul>
    </aside>

    <section class="main-content">
      <h2>Featured Products</h2>
      <div class="card-grid">
        <article class="card">
          <div class="card-image"></div>
          <h3 class="card-title">Wireless Earbuds</h3>
          <p class="card-desc">Compact design with deep bass and 24-hour battery life in the charging case.</p>
          <span class="card-price">$59.99</span>
        </article>
        <article class="card">
          <div class="card-image"></div>
          <h3 class="card-title">Portable Speaker</h3>
          <p class="card-desc">Waterproof Bluetooth speaker.</p>
          <span class="card-price">$39.99</span>
        </article>
        <article class="card">
          <div class="card-image"></div>
          <h3 class="card-title">Noise-Cancelling Headphones</h3>
          <p class="card-desc">Over-ear headphones with adaptive noise cancellation, transparency mode, and premium cushions.</p>
          <span class="card-price">$249.99</span>
        </article>
        <article class="card">
          <div class="card-image"></div>
          <h3 class="card-title">Smart Home Hub</h3>
          <p class="card-desc">Control all your devices from one place.</p>
          <span class="card-price">$129.99</span>
        </article>
      </div>
    </section>

    <aside class="right-sidebar">
      <h3>Deals</h3>
      <p>Save up to 40% on selected items this week!</p>
      <h3>Newsletter</h3>
      <p>Subscribe for weekly updates and exclusive offers.</p>
    </aside>
  </div>

  <footer class="footer">
    <p>&copy; 2026 ShopGrid. All rights reserved.</p>
  </footer>
</div>`,
    css: `.page {
  font-family: sans-serif;
  display: grid;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}

.header {
  background: #1e293b;
  color: white;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header h1 {
  margin: 0;
  font-size: 1.4rem;
}

.header nav {
  display: flex;
  gap: 1.5rem;
}

.header nav a {
  color: #94a3b8;
  text-decoration: none;
  font-weight: 500;
}

.middle {
  display: grid;
  grid-template-columns: 200px 1fr 200px;
  padding: 1.5rem;
  gap: 1.5rem;
}

.left-sidebar,
.right-sidebar {
  background: #f8fafc;
  padding: 1rem;
  border-radius: 8px;
}

.left-sidebar ul {
  list-style: none;
  padding: 0;
}

.left-sidebar li {
  padding: 0.5rem 0;
  border-bottom: 1px solid #e2e8f0;
  color: #475569;
}

.main-content h2 {
  color: #1e293b;
  margin: 0 0 1rem;
  font-size: clamp(1.25rem, 3vw, 2rem);
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  display: grid;
  grid-template-rows: auto auto 1fr auto;
}

.card-image {
  background: #dbeafe;
  aspect-ratio: 16 / 9;
}

.card-title {
  margin: 0;
  padding: 1rem 1rem 0;
  font-size: 1.05rem;
  color: #1e293b;
}

.card-desc {
  margin: 0;
  padding: 0.5rem 1rem;
  color: #64748b;
  font-size: 0.85rem;
  line-height: 1.5;
}

.card-price {
  padding: 0 1rem 1rem;
  font-weight: 700;
  color: #059669;
  font-size: 1.1rem;
  align-self: end;
}

.footer {
  background: #1e293b;
  color: #94a3b8;
  text-align: center;
  padding: 1.5rem;
}`,
    js: '',
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content:
        'The sticky footer pattern needs three things: <code>display: grid</code> on the page, <code>grid-template-rows: auto 1fr auto</code> (header grows to fit, middle takes remaining space, footer grows to fit), and <code>min-height: 100vh</code>. The holy grail is a grid with three columns inside the middle section.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content:
        'Page: <code>.page { display: grid; grid-template-rows: auto 1fr auto; min-height: 100vh; }</code>. Middle: <code>.middle { display: grid; grid-template-columns: 200px 1fr 200px; }</code>. Cards: <code>.card-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); }</code>.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content:
        'Fluid typography: <code>.main-content h2 { font-size: clamp(1.25rem, 3vw, 2rem); }</code>. Aspect ratio: <code>.card-image { aspect-ratio: 16 / 9; }</code>. Card alignment: <code>.card { display: grid; grid-template-rows: auto auto 1fr auto; }</code> makes the description row flexible so the price always aligns at the bottom.',
    },
  ],
  validation: [
    {
      type: 'css',
      pattern: 'grid-template-rows',
      message:
        'Use grid-template-rows on the .page to create the sticky footer layout.',
    },
    {
      type: 'css',
      pattern: 'grid-template-columns.*1fr',
      message:
        'Set up the holy grail layout using grid-template-columns with a 1fr middle column.',
    },
    {
      type: 'css',
      pattern: 'auto-fit|auto-fill',
      message:
        'Use repeat(auto-fit, minmax(...)) for a responsive card grid.',
    },
    {
      type: 'css',
      pattern: 'clamp\\(',
      message: 'Use clamp() for fluid typography on the heading.',
    },
    {
      type: 'css',
      pattern: 'aspect-ratio',
      message:
        'Use aspect-ratio on the card images to maintain consistent proportions.',
    },
  ],
  enabledTabs: ['html', 'css'],
};
