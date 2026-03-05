export default {
  id: 'proj-01',
  module: 'projects',
  difficulty: 'beginner',
  title: 'Personal Profile Card',
  description:
    'Combine HTML and CSS to build a polished profile card component like the ones you see on social media sites.',
  theory: `<p>You have learned how HTML provides <strong>structure</strong> and CSS provides <strong>style</strong>. Now it is time to put both skills together and build a real UI component.</p>
<p>A <strong>profile card</strong> is one of the most common patterns on the web. It appears on social platforms, team pages, and contact directories. The card typically contains an image, a name, a short description, and links.</p>
<p>Key concepts you will practice:</p>
<ul>
  <li>Semantic HTML elements (<code>&lt;img&gt;</code>, <code>&lt;h2&gt;</code>, <code>&lt;p&gt;</code>, <code>&lt;a&gt;</code>)</li>
  <li>CSS layout with centering, padding, and margin</li>
  <li><code>border-radius</code> for rounded corners</li>
  <li><code>box-shadow</code> for depth and a modern look</li>
</ul>`,
  instructions: [
    'Inside the <div class="card">, add an <img> tag using https://picsum.photos/150 as the src. Give it an alt attribute.',
    'Below the image, add an <h2> for the person\'s name and a <p> with a class of "job-title" for their role.',
    'Add another <p> with a class of "bio" containing a short bio sentence.',
    'Add a <div class="social-links"> with at least two <a> links (e.g. Twitter, GitHub). Give them href="#".',
    'In your CSS, style .card with a white background, padding, border-radius, box-shadow, centered text, and a max-width.',
    'Style the image to be a circle using border-radius: 50%.',
    'Style the links so they look like small buttons or pills.',
  ],
  startingCode: {
    html: `<!-- Build your profile card -->\n<div class="card">\n\n</div>`,
    css: `body {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 100vh;\n  background: #f0f4f8;\n  margin: 0;\n}\n`,
    js: '',
  },
  solution: {
    html: `<!-- Build your profile card -->
<div class="card">
  <img src="https://picsum.photos/150" alt="Profile photo">
  <h2>Alex Johnson</h2>
  <p class="job-title">Frontend Developer</p>
  <p class="bio">Passionate about building beautiful, accessible web experiences. Coffee enthusiast and open-source contributor.</p>
  <div class="social-links">
    <a href="#">Twitter</a>
    <a href="#">GitHub</a>
    <a href="#">LinkedIn</a>
  </div>
</div>`,
    css: `body {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #f0f4f8;
  margin: 0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.card {
  background: #ffffff;
  padding: 2.5rem 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.1);
  text-align: center;
  max-width: 320px;
  width: 100%;
}

.card img {
  border-radius: 50%;
  width: 150px;
  height: 150px;
  object-fit: cover;
  margin-bottom: 1rem;
}

.card h2 {
  margin: 0.5rem 0 0.25rem;
  color: #1e293b;
  font-size: 1.5rem;
}

.job-title {
  color: #3b82f6;
  font-weight: 600;
  margin: 0 0 1rem;
  font-size: 0.95rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.bio {
  color: #64748b;
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.social-links {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
}

.social-links a {
  display: inline-block;
  padding: 0.5rem 1.25rem;
  background: #3b82f6;
  color: #ffffff;
  text-decoration: none;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
  transition: background 0.2s;
}

.social-links a:hover {
  background: #2563eb;
}`,
    js: '',
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content: 'Build the card in two passes: first the HTML structure (image, headings, text, links), then the CSS styling.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content: 'Inside <code>.card</code>, add this order: <code>&lt;img&gt;</code>, <code>&lt;h2&gt;</code>, <code>&lt;p class="job-title"&gt;</code>, <code>&lt;p class="bio"&gt;</code>, then <code>&lt;div class="social-links"&gt;</code> with at least 2 links.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content: 'For core styles, use <code>.card { background: #fff; padding: 2rem; border-radius: 16px; box-shadow: 0 4px 24px rgba(0,0,0,0.1); max-width: 320px; text-align: center; }</code> and <code>.card img { width: 150px; height: 150px; border-radius: 50%; }</code>.',
    },
  ],
  validation: [
    {
      type: 'html',
      pattern: '<img',
      message: 'Your card needs an <img> tag for the profile photo.',
    },
    {
      type: 'css',
      pattern: 'border-radius',
      message:
        'Use border-radius to round corners on your card and/or the profile image.',
    },
    {
      type: 'css',
      pattern: 'box-shadow|shadow',
      message:
        'Add a box-shadow to your card to give it depth and a modern look.',
    },
    {
      type: 'html',
      pattern: 'class="card"',
      message:
        'Keep the <div class="card"> wrapper so your styles apply correctly.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
