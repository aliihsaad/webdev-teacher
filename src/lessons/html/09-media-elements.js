export default {
  id: 'html-09',
  module: 'html',
  difficulty: 'intermediate',
  title: 'Audio & Video Elements',
  description: 'Learn to embed audio and video content using native HTML5 media elements.',
  theory: `
    <p>Before HTML5, embedding audio and video on a webpage required third-party plugins like Flash. Today, HTML5 gives us native <code>&lt;audio&gt;</code> and <code>&lt;video&gt;</code> elements that work directly in every modern browser — no plugins needed!</p>

    <p>The <code>&lt;video&gt;</code> element embeds a video player on your page. You can control its behavior with several attributes:</p>
    <ul>
      <li><code>controls</code> — Shows play/pause, volume, and progress controls to the user.</li>
      <li><code>poster</code> — An image URL displayed before the video plays (like a thumbnail).</li>
      <li><code>autoplay</code> — Starts playing automatically when the page loads (use sparingly — it can annoy users!).</li>
      <li><code>loop</code> — Replays the video from the beginning when it ends.</li>
      <li><code>muted</code> — Starts the video without sound. Note: most browsers require <code>muted</code> for <code>autoplay</code> to work.</li>
      <li><code>width</code> / <code>height</code> — Sets the player dimensions.</li>
    </ul>

    <p>The <code>&lt;audio&gt;</code> element works almost the same way but plays sound files. It supports <code>controls</code>, <code>autoplay</code>, <code>loop</code>, and <code>muted</code> — but no <code>poster</code> or <code>width</code>/<code>height</code> since there's nothing visual to display.</p>

    <p>Both elements support the <code>&lt;source&gt;</code> child element, which lets you provide <strong>multiple file formats</strong> so different browsers can pick the one they support. You can also add <strong>fallback text</strong> between the opening and closing tags — this text only appears if the browser doesn't support the media element at all:</p>
    <pre>&lt;video controls&gt;
  &lt;source src="movie.mp4" type="video/mp4"&gt;
  &lt;source src="movie.webm" type="video/webm"&gt;
  Your browser does not support the video element.
&lt;/video&gt;</pre>
  `,
  instructions: [
    'Below the comment, add an <code>&lt;h2&gt;</code> with the text "My Favorite Song".',
    'Below the heading, add an <code>&lt;audio&gt;</code> element with the <code>controls</code> attribute.',
    'Inside the <code>&lt;audio&gt;</code>, add a <code>&lt;source&gt;</code> element with <code>src="song.mp3"</code> and <code>type="audio/mpeg"</code>.',
    'Add fallback text inside the <code>&lt;audio&gt;</code> element: "Your browser does not support the audio element."',
    'Add another <code>&lt;h2&gt;</code> with the text "Featured Video".',
    'Below it, add a <code>&lt;video&gt;</code> element with <code>controls</code>, <code>width="640"</code>, and <code>poster="thumbnail.jpg"</code>.',
    'Inside the <code>&lt;video&gt;</code>, add a <code>&lt;source&gt;</code> with <code>src="video.mp4"</code> and <code>type="video/mp4"</code>, plus fallback text.',
  ],
  startingCode: {
    html: '<!-- Add audio and video elements below -->\n',
    css: '',
    js: '',
  },
  solution: {
    html: '<!-- Add audio and video elements below -->\n\n<h2>My Favorite Song</h2>\n<audio controls>\n  <source src="song.mp3" type="audio/mpeg">\n  Your browser does not support the audio element.\n</audio>\n\n<h2>Featured Video</h2>\n<video controls width="640" poster="thumbnail.jpg">\n  <source src="video.mp4" type="video/mp4">\n  Your browser does not support the video element.\n</video>\n',
    css: '',
    js: '',
  },
  hints: [
    'Start with <code>&lt;audio controls&gt;</code>. Inside it, add a <code>&lt;source&gt;</code> tag (self-closing) and some fallback text before the closing <code>&lt;/audio&gt;</code>.',
    'For the video, use <code>&lt;video controls width="640" poster="thumbnail.jpg"&gt;</code>. The <code>poster</code> attribute sets a preview image shown before playback.',
    'Each media element needs at least one <code>&lt;source src="..." type="..."&gt;</code> inside it. Audio uses <code>type="audio/mpeg"</code> for MP3, and video uses <code>type="video/mp4"</code> for MP4.',
  ],
  validation: [
    { type: 'regex', target: 'html', value: '<audio[^>]*controls', message: 'Add an <code>&lt;audio&gt;</code> element with the <code>controls</code> attribute.' },
    { type: 'regex', target: 'html', value: '<video[^>]*controls', message: 'Add a <code>&lt;video&gt;</code> element with the <code>controls</code> attribute.' },
    { type: 'regex', target: 'html', value: '<source[^>]*src=["\']song\\.mp3["\']', message: 'Add a <code>&lt;source&gt;</code> inside the audio element with <code>src="song.mp3"</code>.' },
    { type: 'regex', target: 'html', value: '<source[^>]*src=["\']video\\.mp4["\']', message: 'Add a <code>&lt;source&gt;</code> inside the video element with <code>src="video.mp4"</code>.' },
    { type: 'regex', target: 'html', value: '<video[^>]*poster=', message: 'Add a <code>poster</code> attribute to the <code>&lt;video&gt;</code> element to set a preview image.' },
    { type: 'regex', target: 'html', value: 'type=["\']audio\\/mpeg["\']', message: 'Set <code>type="audio/mpeg"</code> on the audio source element.' },
    { type: 'regex', target: 'html', value: 'type=["\']video\\/mp4["\']', message: 'Set <code>type="video/mp4"</code> on the video source element.' },
  ],
  enabledTabs: ['html'],
};
