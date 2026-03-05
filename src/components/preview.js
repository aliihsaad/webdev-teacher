import { debounce } from '../utils/debounce.js';

class PreviewManager {
  constructor(iframeEl) {
    this.iframe = iframeEl;
  }

  update(htmlContent, cssContent, jsContent) {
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
<script>
try {
${jsContent}
} catch(e) {
  const errDiv = document.createElement('div');
  errDiv.style.cssText = 'color:#ef4444;background:#fee2e2;padding:12px;border-radius:6px;margin-top:12px;font-size:14px;font-family:monospace;';
  errDiv.textContent = 'Error: ' + e.message;
  document.body.appendChild(errDiv);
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
