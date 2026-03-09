import { debounce } from '../utils/debounce.js';

class PreviewManager {
  constructor(iframeEl) {
    this.iframe = iframeEl;
  }

  update(htmlContent, cssContent, jsContent) {
    const consoleInterceptor = `
      (function() {
        var _origConsole = {};
        ['log', 'warn', 'error', 'info'].forEach(function(level) {
          _origConsole[level] = console[level];
          console[level] = function() {
            var args = Array.prototype.slice.call(arguments).map(function(a) {
              if (typeof a === 'object') {
                try { return JSON.parse(JSON.stringify(a)); } catch(e) { return String(a); }
              }
              return a;
            });
            parent.postMessage({ type: 'console', level: level, args: args }, '*');
            _origConsole[level].apply(console, arguments);
          };
        });
        window.onerror = function(msg, src, line, col, err) {
          parent.postMessage({ type: 'console', level: 'error', args: ['Uncaught ' + (err ? err.toString() : msg)] }, '*');
        };
      })();
    `;

    const doc = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
body { font-family: 'Segoe UI', system-ui, sans-serif; padding: 16px; margin: 0; }
${cssContent}
</style>
</head>
<body>
${htmlContent}
<script>${consoleInterceptor}<\/script>
<script>
try {
${jsContent}
} catch(e) {
  console.error('Error: ' + e.message);
}
<\/script>
</body>
</html>`;
    this.iframe.srcdoc = doc;
  }

  createDebouncedUpdate() {
    return debounce((h, c, j) => this.update(h, c, j), 300);
  }
}

export default PreviewManager;
