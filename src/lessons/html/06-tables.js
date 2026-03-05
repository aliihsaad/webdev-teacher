export default {
  id: 'html-06',
  module: 'html',
  difficulty: 'beginner',
  title: 'Tables',
  description: 'Learn to organize data into rows and columns using HTML tables.',
  theory: `
    <p>Tables are perfect for displaying <strong>structured data</strong> — think of a spreadsheet, a sports scoreboard, or a class schedule. HTML tables are built row by row, from top to bottom.</p>

    <p>Here are the tags you need:</p>
    <ul>
      <li><code>&lt;table&gt;</code> — Wraps the entire table</li>
      <li><code>&lt;tr&gt;</code> — Defines a <strong>table row</strong> (one horizontal line)</li>
      <li><code>&lt;th&gt;</code> — A <strong>table header</strong> cell (bold and centered by default). Use these in the first row.</li>
      <li><code>&lt;td&gt;</code> — A <strong>table data</strong> cell (regular content)</li>
    </ul>

    <p>Think of building a table like filling in a grid: you create one row at a time, and inside each row, you add cells. The first row typically uses <code>&lt;th&gt;</code> for column headers, and all the following rows use <code>&lt;td&gt;</code> for data.</p>

    <pre>&lt;table&gt;
  &lt;tr&gt;
    &lt;th&gt;Name&lt;/th&gt;
    &lt;th&gt;Age&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Alice&lt;/td&gt;
    &lt;td&gt;25&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</pre>
  `,
  instructions: [
    'Below the <code>&lt;h1&gt;</code>, create a <code>&lt;table&gt;</code> element.',
    'Add a <strong>header row</strong> (<code>&lt;tr&gt;</code>) with <strong>3 columns</strong> using <code>&lt;th&gt;</code> tags. For example: Name, Age, City.',
    'Add at least <strong>2 data rows</strong>, each with <strong>3 cells</strong> using <code>&lt;td&gt;</code> tags.',
  ],
  startingCode: {
    html: '<h1>My Table</h1>\n',
    css: '',
    js: '',
  },
  solution: {
    html: '<h1>My Table</h1>\n\n<table>\n  <tr>\n    <th>Name</th>\n    <th>Age</th>\n    <th>City</th>\n  </tr>\n  <tr>\n    <td>Alice</td>\n    <td>25</td>\n    <td>New York</td>\n  </tr>\n  <tr>\n    <td>Bob</td>\n    <td>30</td>\n    <td>London</td>\n  </tr>\n</table>\n',
    css: '',
    js: '',
  },
  hints: [
    'Start with <code>&lt;table&gt;</code>, then add a <code>&lt;tr&gt;</code> for each row. The first row should use <code>&lt;th&gt;</code> for each column header.',
    'After the header row, add more <code>&lt;tr&gt;</code> rows but use <code>&lt;td&gt;</code> instead of <code>&lt;th&gt;</code> for the data cells.',
    'You need at least 3 <code>&lt;tr&gt;</code> rows total (1 header + 2 data), and each row should have 3 cells, so at least 6 <code>&lt;td&gt;</code> tags.',
  ],
  validation: [
    { type: 'contains', target: 'html', value: '<table>', message: 'Add a <code>&lt;table&gt;</code> element to your page.' },
    { type: 'contains', target: 'html', value: '</table>', message: 'Don\'t forget to close your <code>&lt;table&gt;</code> tag.' },
    { type: 'contains', target: 'html', value: '<th>', message: 'Add <code>&lt;th&gt;</code> tags for your column headers in the first row.' },
    { type: 'count', target: 'html', value: '<tr>', count: 3, message: 'You need at least 3 rows: 1 header row and 2 data rows.' },
    { type: 'count', target: 'html', value: '<td>', count: 6, message: 'You need at least 6 data cells (3 columns across 2 data rows).' },
  ],
  enabledTabs: ['html'],
};
