// HTML lessons
import html01 from './html/01-first-page.js';
import html02 from './html/02-headings-paragraphs.js';
import html03 from './html/03-links-images.js';
import html04 from './html/04-lists.js';
import html05 from './html/05-semantic-html.js';
import html06 from './html/06-tables.js';
import html07 from './html/07-forms.js';
import html08 from './html/08-form-validation.js';
import html09 from './html/09-media-elements.js';
import html10 from './html/10-iframes-embeds.js';
import html11 from './html/11-meta-tags-head.js';
import html12 from './html/12-html-entities.js';
import html13 from './html/13-accessibility-aria.js';
import html14 from './html/14-seo-structured-data.js';
import html15 from './html/15-html-best-practices.js';

// CSS lessons
import css01 from './css/01-intro-to-css.js';
import css02 from './css/02-selectors.js';
import css03 from './css/03-box-model.js';
import css04 from './css/04-colors-typography.js';
import css05 from './css/05-flexbox.js';
import css06 from './css/06-grid.js';
import css07 from './css/07-responsive.js';
import css08 from './css/08-display-position.js';
import css09 from './css/09-transitions-transforms.js';
import css10 from './css/10-animations.js';
import css11 from './css/11-css-variables.js';
import css12 from './css/12-pseudo-elements-classes.js';
import css13 from './css/13-advanced-selectors.js';
import css14 from './css/14-container-queries.js';
import css15 from './css/15-advanced-layouts.js';

// JavaScript lessons
import js01 from './js/01-hello-javascript.js';
import js02 from './js/02-variables-types.js';
import js03 from './js/03-functions.js';
import js04 from './js/04-dom-selection.js';
import js05 from './js/05-events.js';
import js06 from './js/06-conditionals-loops.js';
import js07 from './js/07-dom-manipulation.js';
import js08 from './js/08-arrays.js';
import js09 from './js/09-objects.js';
import js10 from './js/10-higher-order-functions.js';
import js11 from './js/11-localstorage.js';
import js12 from './js/12-error-handling.js';
import js13 from './js/13-async-await.js';
import js14 from './js/14-fetch-api.js';
import js15 from './js/15-closures-scope.js';

// Project lessons
import proj01 from './projects/01-personal-card.js';
import proj02 from './projects/02-color-picker.js';
import proj03 from './projects/03-todo-list.js';
import proj04 from './projects/04-countdown-timer.js';
import proj05 from './projects/05-image-gallery.js';
import proj06 from './projects/06-quiz-game.js';
import proj07 from './projects/07-weather-widget.js';
import proj08 from './projects/08-markdown-previewer.js';
import proj09 from './projects/09-expense-tracker.js';
import proj10 from './projects/10-drag-and-drop.js';
import proj11 from './projects/11-chat-ui.js';
import proj12 from './projects/12-dashboard.js';

const allLessons = [
  html01, html02, html03, html04, html05, html06, html07,
  html08, html09, html10, html11, html12, html13, html14, html15,
  css01, css02, css03, css04, css05, css06, css07,
  css08, css09, css10, css11, css12, css13, css14, css15,
  js01, js02, js03, js04, js05, js06, js07,
  js08, js09, js10, js11, js12, js13, js14, js15,
  proj01, proj02, proj03, proj04, proj05, proj06,
  proj07, proj08, proj09, proj10, proj11, proj12,
];

const modules = [
  { id: 'html', label: 'HTML', icon: '\u{1F4C4}' },
  { id: 'css', label: 'CSS', icon: '\u{1F3A8}' },
  { id: 'js', label: 'JavaScript', icon: '\u{26A1}' },
  { id: 'projects', label: 'Projects', icon: '\u{1F680}' },
];

export function getAllLessons() {
  return allLessons;
}

export function getModules() {
  return modules;
}

export function getLessonById(id) {
  return allLessons.find(l => l.id === id);
}

export function getFirstLesson() {
  return allLessons[0];
}

export function getNextLesson(currentId) {
  const idx = allLessons.findIndex(l => l.id === currentId);
  return idx >= 0 && idx < allLessons.length - 1 ? allLessons[idx + 1] : null;
}

export function getPreviousLesson(currentId) {
  const idx = allLessons.findIndex(l => l.id === currentId);
  return idx > 0 ? allLessons[idx - 1] : null;
}
