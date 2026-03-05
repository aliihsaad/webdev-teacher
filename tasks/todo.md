# Full UI/UX Redesign Plan

## Aesthetic Direction: "Refined Editorial Studio"
Clean, magazine-quality layout with a warm neutral palette, elegant typography, and purposeful whitespace. Think Notion meets Linear meets a premium code learning platform. No frosted glass gimmicks — just crisp, readable, beautiful.

## Key Design Decisions

### Typography
- **Display font**: "Plus Jakarta Sans" (geometric, modern, warm)
- **Code font**: "JetBrains Mono" (keep - it's excellent)
- Bold weight hierarchy: 800 for titles, 600 for labels, 400 for body

### Color Palette (Light)
- Background: warm off-white `#FAFAF8` with subtle warm undertone
- Surface: pure white `#FFFFFF` with very subtle shadows
- Sidebar: deep charcoal `#1C1C1E` (dark, but warm-toned)
- Accent: vivid indigo `#6366F1` (modern, distinctive, not the typical teal)
- Success: `#22C55E`, Warning: `#F59E0B`, Error: `#EF4444`
- Text: `#18181B` primary, `#71717A` secondary

### Color Palette (Dark)
- Background: true dark `#09090B`
- Surface: `#18181B` with subtle borders
- Sidebar: `#111113`
- Accent: lighter indigo `#818CF8`
- Softer text: `#FAFAFA` primary, `#A1A1AA` secondary

### Layout Changes
- **Sidebar**: Slimmer (240px), cleaner module navigation, minimal chrome
- **Lesson panel**: Card-based sections with more breathing room
- **Editor panel**: Clean toolbar, prominent tab switching, better split view
- **Overall**: Tighter grid gaps, cleaner borders, no decorative gradients on body

## Files to Rewrite

1. **`src/styles/themes.css`** — Complete new color system + CSS variables
2. **`src/styles/main.css`** — New layout grid, global resets, body styling
3. **`src/styles/sidebar.css`** — Redesigned sidebar with new aesthetic
4. **`src/styles/lesson.css`** — Redesigned lesson panels
5. **`src/styles/editor.css`** — Redesigned editor/toolbar/preview
6. **`index.html`** — Add Google Fonts link for Plus Jakarta Sans

## What Stays the Same
- All JS component logic (sidebar.js, toolbar.js, lesson-view.js, editor.js, main.js)
- All lesson content
- All gamification logic
- Dark/light mode toggle mechanism
- Responsive breakpoints approach (just new values)
