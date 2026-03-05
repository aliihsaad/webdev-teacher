export default {
  id: 'proj-05',
  module: 'projects',
  difficulty: 'intermediate',
  title: 'Interactive Image Gallery',
  description:
    'Build an image gallery with a thumbnail grid and a lightbox overlay for full-size viewing with prev/next navigation.',
  theory: `<p>Image galleries with <strong>lightbox overlays</strong> are a staple of portfolio sites, e-commerce product pages, and photo blogs. The pattern is simple: users see a grid of thumbnails, click one to open it large in a modal overlay, and navigate between images without leaving the page.</p>
<p>This project teaches several key skills at once:</p>
<ul>
  <li><strong>CSS Grid</strong> for the thumbnail layout</li>
  <li><strong>CSS overlays</strong> using fixed positioning and z-index</li>
  <li><strong>Dynamic class toggling</strong> -- adding and removing an "active" class to show/hide the lightbox</li>
  <li><strong>State tracking</strong> -- keeping a <code>currentIndex</code> variable so prev/next buttons know which image to show</li>
</ul>
<p>The navigation logic follows a common pattern: store all items in an array, track the current index, and update the displayed item when the index changes. This same pattern applies to carousels, slideshows, and paginated lists. You will use <code>event.stopPropagation()</code> to prevent clicks on the lightbox content from closing the overlay.</p>
<p>We will use <strong>picsum.photos</strong> placeholder images so the gallery works without any local files. Each image URL includes a unique seed number to get different pictures.</p>`,
  instructions: [
    'In your JavaScript, create an array of 6 image URLs using picsum.photos (e.g., "https://picsum.photos/seed/1/600/400" through seed/6). Store a currentIndex variable initialized to 0.',
    'Grab references to the gallery grid (#gallery), lightbox overlay (#lightbox), lightbox image (#lightbox-img), close button (#close-btn), previous button (#prev-btn), and next button (#next-btn).',
    'Write a function that loops through the images array and creates an <img> element for each, appending them to #gallery. Add a click listener on each image that opens the lightbox with that image.',
    'Write an openLightbox(index) function that: sets currentIndex to the given index, sets #lightbox-img src to the current image URL, and adds an "active" class to #lightbox to make it visible.',
    'Write a closeLightbox() function that removes the "active" class from #lightbox. Attach it to #close-btn click and to clicking the #lightbox overlay itself.',
    'Add click listeners to #prev-btn and #next-btn that decrement/increment currentIndex (wrapping around with modulo), then update #lightbox-img src.',
    'Use event.stopPropagation() on the lightbox content area so clicking the image or buttons does not trigger the overlay close.',
    'Style the lightbox with position: fixed, full viewport coverage, a dark semi-transparent background, and center the image inside it.',
  ],
  startingCode: {
    html: `<div class="gallery-app">
  <h1>Image Gallery</h1>
  <div id="gallery" class="gallery"></div>
</div>

<div id="lightbox" class="lightbox">
  <div class="lightbox-content">
    <button id="close-btn" class="lb-btn close-btn">&times;</button>
    <button id="prev-btn" class="lb-btn prev-btn">&#8249;</button>
    <img id="lightbox-img" src="" alt="Full size image">
    <button id="next-btn" class="lb-btn next-btn">&#8250;</button>
  </div>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  background: #f0f4f8;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  padding: 2rem;
}

.gallery-app h1 {
  text-align: center;
  color: #1e293b;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
  max-width: 700px;
  margin: 0 auto;
}

.gallery img {
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.gallery img:hover {
  transform: scale(1.03);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}
`,
    js: `// Build the image gallery with lightbox functionality\n`,
  },
  solution: {
    html: `<div class="gallery-app">
  <h1>Image Gallery</h1>
  <div id="gallery" class="gallery"></div>
</div>

<div id="lightbox" class="lightbox">
  <div class="lightbox-content">
    <button id="close-btn" class="lb-btn close-btn">&times;</button>
    <button id="prev-btn" class="lb-btn prev-btn">&#8249;</button>
    <img id="lightbox-img" src="" alt="Full size image">
    <button id="next-btn" class="lb-btn next-btn">&#8250;</button>
  </div>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  background: #f0f4f8;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  padding: 2rem;
}

.gallery-app h1 {
  text-align: center;
  color: #1e293b;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
  max-width: 700px;
  margin: 0 auto;
}

.gallery img {
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.gallery img:hover {
  transform: scale(1.03);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

/* Lightbox styles */
.lightbox {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s, visibility 0.3s;
}

.lightbox.active {
  opacity: 1;
  visibility: visible;
}

.lightbox-content {
  position: relative;
  display: flex;
  align-items: center;
  gap: 1rem;
  max-width: 90vw;
  max-height: 85vh;
}

#lightbox-img {
  max-width: 70vw;
  max-height: 80vh;
  object-fit: contain;
  border-radius: 8px;
}

.lb-btn {
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.lb-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

.close-btn {
  position: absolute;
  top: -48px;
  right: 0;
  font-size: 1.75rem;
}`,
    js: `const images = [
  'https://picsum.photos/seed/1/600/400',
  'https://picsum.photos/seed/2/600/400',
  'https://picsum.photos/seed/3/600/400',
  'https://picsum.photos/seed/4/600/400',
  'https://picsum.photos/seed/5/600/400',
  'https://picsum.photos/seed/6/600/400',
];

let currentIndex = 0;

const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.getElementById('close-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

// Render thumbnail grid
images.forEach(function (src, index) {
  const img = document.createElement('img');
  img.src = src;
  img.alt = 'Gallery image ' + (index + 1);
  img.addEventListener('click', function () {
    openLightbox(index);
  });
  gallery.appendChild(img);
});

function openLightbox(index) {
  currentIndex = index;
  lightboxImg.src = images[currentIndex];
  lightbox.classList.add('active');
}

function closeLightbox() {
  lightbox.classList.remove('active');
}

closeBtn.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', closeLightbox);

// Prevent clicks on the content from closing the lightbox
document.querySelector('.lightbox-content').addEventListener('click', function (e) {
  e.stopPropagation();
});

prevBtn.addEventListener('click', function () {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  lightboxImg.src = images[currentIndex];
});

nextBtn.addEventListener('click', function () {
  currentIndex = (currentIndex + 1) % images.length;
  lightboxImg.src = images[currentIndex];
});`,
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content:
        'Store all image URLs in an array. Track a <code>currentIndex</code>. The lightbox is always in the DOM but hidden -- toggle an "active" class to show/hide it. Use modulo <code>%</code> for wrapping navigation.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content:
        'Loop through images with <code>forEach</code>, create <code>&lt;img&gt;</code> elements, and on click call <code>openLightbox(index)</code>. That function sets <code>currentIndex</code>, updates <code>#lightbox-img</code> src, and adds "active" to <code>#lightbox</code>. Close by removing "active".',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content:
        'For prev/next: <code>currentIndex = (currentIndex - 1 + images.length) % images.length</code> goes backward, <code>(currentIndex + 1) % images.length</code> goes forward. Use <code>e.stopPropagation()</code> on <code>.lightbox-content</code> click so the overlay close handler is not triggered.',
    },
  ],
  validation: [
    {
      type: 'js',
      pattern: 'addEventListener',
      message:
        'Use addEventListener to handle clicks on thumbnails, close, prev, and next buttons.',
    },
    {
      type: 'js',
      pattern: 'classList',
      message:
        'Use classList.add() and classList.remove() to show and hide the lightbox overlay.',
    },
    {
      type: 'js',
      pattern: 'createElement',
      message:
        'Use document.createElement() to dynamically create thumbnail images from the array.',
    },
    {
      type: 'js',
      pattern: 'stopPropagation',
      message:
        'Use event.stopPropagation() on the lightbox content to prevent closing when clicking the image or buttons.',
    },
    {
      type: 'css',
      pattern: 'position:\\s*fixed',
      message:
        'Use position: fixed on the lightbox to cover the entire viewport.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
