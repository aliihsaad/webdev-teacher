export default {
  id: 'proj-12',
  module: 'projects',
  difficulty: 'advanced',
  title: 'Analytics Dashboard',
  description:
    'Build a responsive analytics dashboard with stat cards, CSS-only bar charts, and a data-driven grid layout.',
  theory: `<p>Dashboards are one of the most common UI patterns in modern web applications. They combine <strong>data visualization</strong>, <strong>responsive layouts</strong>, and <strong>dynamic DOM rendering</strong> to give users an at-a-glance view of key metrics. In this project, you'll bring together CSS Grid, custom properties, and JavaScript data rendering.</p>
<p>A well-structured dashboard typically has:</p>
<ul>
  <li><strong>Stat cards</strong> — key metrics displayed prominently with labels and values</li>
  <li><strong>Charts</strong> — visual representations of data (we'll use pure CSS bar charts)</li>
  <li><strong>Responsive grid</strong> — layouts that adapt from mobile to desktop</li>
</ul>
<p>For the bar charts, we'll use a clever CSS technique: set a <code>height</code> percentage on each bar based on the data value, and use <code>CSS custom properties</code> (like <code>--bar-height</code>) to control each bar's height from JavaScript. This keeps styling in CSS while letting JS drive the data.</p>
<p>The key JavaScript pattern here is <strong>data-driven rendering</strong>: you define your data as arrays/objects, then loop over them to generate HTML. This is the same fundamental pattern used by frameworks like React and Vue — learning it with vanilla JS gives you a solid foundation.</p>`,
  instructions: [
    'Define a data object in JS with: an array of stat objects (label, value, change, icon) and an array of chart data objects (label, value).',
    'Write a renderStatCards() function that loops over the stats array and creates HTML for each card showing the icon, value, label, and change percentage. Insert the cards into the #stat-cards container.',
    'Write a renderBarChart() function that loops over the chart data array and creates a bar for each item. Use inline style or a CSS custom property to set each bar\'s height proportional to the max value.',
    'Add color coding to the stat card change values: positive changes get a green class, negative get red.',
    'Make the dashboard grid responsive: stat cards should go from 1 column on mobile to 2 on tablet to 4 on desktop using CSS Grid with auto-fit/auto-fill and minmax().',
    'Add a "last updated" timestamp at the top that shows the current date and time using JavaScript.',
    'Style the bar chart bars with a gradient background and rounded tops, and add the label below each bar.',
  ],
  startingCode: {
    html: `<div class="dashboard">
  <div class="dashboard-header">
    <h1>Analytics Dashboard</h1>
    <p id="last-updated" class="timestamp"></p>
  </div>

  <section id="stat-cards" class="stat-cards"></section>

  <section class="chart-section">
    <h2>Monthly Revenue</h2>
    <div id="bar-chart" class="bar-chart"></div>
  </section>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  background: #f1f5f9;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  padding: 1.5rem;
  color: #1e293b;
}

.dashboard {
  max-width: 900px;
  margin: 0 auto;
}

.dashboard-header {
  margin-bottom: 1.5rem;
}

.dashboard-header h1 {
  font-size: 1.5rem;
  font-weight: 700;
}

.timestamp {
  font-size: 0.8rem;
  color: #64748b;
  margin-top: 0.25rem;
}

/* Add your stat card and chart styles here */
`,
    js: `// Build the analytics dashboard\n`,
  },
  solution: {
    html: `<div class="dashboard">
  <div class="dashboard-header">
    <h1>Analytics Dashboard</h1>
    <p id="last-updated" class="timestamp"></p>
  </div>

  <section id="stat-cards" class="stat-cards"></section>

  <section class="chart-section">
    <h2>Monthly Revenue</h2>
    <div id="bar-chart" class="bar-chart"></div>
  </section>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  background: #f1f5f9;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  padding: 1.5rem;
  color: #1e293b;
}

.dashboard {
  max-width: 900px;
  margin: 0 auto;
}

.dashboard-header {
  margin-bottom: 1.5rem;
}

.dashboard-header h1 {
  font-size: 1.5rem;
  font-weight: 700;
}

.timestamp {
  font-size: 0.8rem;
  color: #64748b;
  margin-top: 0.25rem;
}

.stat-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: #ffffff;
  border-radius: 12px;
  padding: 1.25rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s, box-shadow 0.2s;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

.stat-icon {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
}

.stat-value {
  font-size: 1.75rem;
  font-weight: 800;
  color: #0f172a;
  line-height: 1.2;
}

.stat-label {
  font-size: 0.8rem;
  color: #64748b;
  margin-top: 0.15rem;
}

.stat-change {
  font-size: 0.75rem;
  font-weight: 700;
  margin-top: 0.5rem;
}

.stat-change.positive {
  color: #16a34a;
}

.stat-change.negative {
  color: #dc2626;
}

.chart-section {
  background: #ffffff;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.chart-section h2 {
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 1.25rem;
  color: #334155;
}

.bar-chart {
  display: flex;
  align-items: flex-end;
  gap: 0.75rem;
  height: 200px;
  padding-top: 1rem;
}

.bar-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  justify-content: flex-end;
}

.bar {
  width: 100%;
  max-width: 48px;
  border-radius: 6px 6px 0 0;
  background: linear-gradient(180deg, #6366f1 0%, #818cf8 100%);
  transition: height 0.4s ease;
}

.bar-label {
  font-size: 0.7rem;
  color: #64748b;
  margin-top: 0.5rem;
  text-align: center;
}

.bar-value {
  font-size: 0.7rem;
  font-weight: 700;
  color: #334155;
  margin-bottom: 0.25rem;
}`,
    js: `var stats = [
  { label: 'Total Users', value: '12,847', change: 12.5, icon: '\\u{1F465}' },
  { label: 'Revenue', value: '$48.2K', change: 8.3, icon: '\\u{1F4B0}' },
  { label: 'Orders', value: '1,284', change: -2.4, icon: '\\u{1F4E6}' },
  { label: 'Conversion', value: '3.6%', change: 0.8, icon: '\\u{1F4C8}' },
];

var chartData = [
  { label: 'Jan', value: 65 },
  { label: 'Feb', value: 45 },
  { label: 'Mar', value: 78 },
  { label: 'Apr', value: 52 },
  { label: 'May', value: 90 },
  { label: 'Jun', value: 72 },
  { label: 'Jul', value: 85 },
  { label: 'Aug', value: 68 },
];

function renderStatCards() {
  var container = document.getElementById('stat-cards');
  var html = '';
  for (var i = 0; i < stats.length; i++) {
    var s = stats[i];
    var changeClass = s.change >= 0 ? 'positive' : 'negative';
    var changeSymbol = s.change >= 0 ? '+' : '';
    html += '<div class="stat-card">' +
      '<div class="stat-icon">' + s.icon + '</div>' +
      '<div class="stat-value">' + s.value + '</div>' +
      '<div class="stat-label">' + s.label + '</div>' +
      '<div class="stat-change ' + changeClass + '">' + changeSymbol + s.change + '%</div>' +
    '</div>';
  }
  container.innerHTML = html;
}

function renderBarChart() {
  var container = document.getElementById('bar-chart');
  var maxVal = 0;
  for (var i = 0; i < chartData.length; i++) {
    if (chartData[i].value > maxVal) maxVal = chartData[i].value;
  }
  var html = '';
  for (var i = 0; i < chartData.length; i++) {
    var d = chartData[i];
    var pct = Math.round((d.value / maxVal) * 100);
    html += '<div class="bar-col">' +
      '<span class="bar-value">' + d.value + '</span>' +
      '<div class="bar" style="height: ' + pct + '%;"></div>' +
      '<span class="bar-label">' + d.label + '</span>' +
    '</div>';
  }
  container.innerHTML = html;
}

// Timestamp
var now = new Date();
document.getElementById('last-updated').textContent =
  'Last updated: ' + now.toLocaleDateString() + ' ' + now.toLocaleTimeString();

renderStatCards();
renderBarChart();`,
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content:
        'Define your data as arrays of objects. Use a loop to generate HTML strings for each stat card and each bar. For the bar height, calculate it as a percentage of the maximum value: <code>(value / maxValue) * 100</code>.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content:
        'For stat cards: <code>stats.forEach(function(s) { html += \'&lt;div class="stat-card"&gt;...&lt;/div&gt;\'; })</code>. For the change class: <code>s.change >= 0 ? "positive" : "negative"</code>. For bars: set <code>style="height: \'+ pct + \'%;"</code> on each bar element.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content:
        'Full pattern: <code>var html = ""; for (var i = 0; i &lt; stats.length; i++) { var s = stats[i]; html += \'&lt;div class="stat-card"&gt;&lt;div class="stat-icon"&gt;\' + s.icon + \'&lt;/div&gt;&lt;div class="stat-value"&gt;\' + s.value + \'&lt;/div&gt;&lt;div class="stat-label"&gt;\' + s.label + \'&lt;/div&gt;&lt;/div&gt;\'; } container.innerHTML = html;</code>',
    },
  ],
  validation: [
    {
      type: 'js',
      pattern: 'stats|chartData|chart_data',
      message:
        'Define data arrays for your stat cards and chart data.',
    },
    {
      type: 'js',
      pattern: 'innerHTML',
      message:
        'Use innerHTML to render the stat cards and bar chart into their containers.',
    },
    {
      type: 'js',
      pattern: 'getElementById|querySelector',
      message:
        'Use getElementById or querySelector to select the stat-cards and bar-chart containers.',
    },
    {
      type: 'css',
      pattern: 'grid-template-columns.*auto-fit|grid-template-columns.*auto-fill|grid-template-columns.*repeat',
      message:
        'Use CSS Grid with auto-fit or auto-fill and minmax() for the responsive stat card layout.',
    },
    {
      type: 'css',
      pattern: 'border-radius',
      message:
        'Add border-radius to the bar chart bars for rounded tops and to the stat cards.',
    },
    {
      type: 'js',
      pattern: 'positive|negative|green|red',
      message:
        'Add color-coding classes for positive and negative change values.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
