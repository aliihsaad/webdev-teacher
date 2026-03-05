<p align="center">
  <strong>&lt;/&gt; WebDevTeacher</strong>
</p>

<p align="center">
  An interactive, browser-based learning platform for HTML, CSS & JavaScript — featuring a live code editor, instant preview, and a gamification system to keep you motivated.
</p>

---

## ✨ Features

### 🎓 57 Hands-On Lessons
Structured curriculum across four modules:

| Module | Lessons | Topics |
|--------|---------|--------|
| **HTML** | 15 | From first webpage to SEO & structured data |
| **CSS** | 15 | Selectors to container queries & advanced layouts |
| **JavaScript** | 15 | Variables to closures & scope |
| **Projects** | 12 | Personal card, todo list, quiz game, dashboard & more |

Each lesson includes **theory**, **step-by-step instructions**, **progressive hints** (3 levels), and **automated validation**.

### ⚡ Live Code Editor
- Powered by **CodeMirror 6** with syntax highlighting
- **HTML / CSS / JS** tabs with per-lesson tab configuration
- **Live preview** that updates as you type (300ms debounce)
- **Auto-save** — your code persists in localStorage

### 🏆 Gamification System
- **XP** earned per lesson (scaled by difficulty: 10 / 20 / 30 XP)
- **Learning streaks** — tracks consecutive days of practice
- **Module mastery badges** — complete all lessons in a module
- **Difficulty-tier badges** — master all beginner/intermediate/advanced lessons
- **Game Mode** with:
  - ⚡ **Combo multiplier** — chain first-try wins for bonus XP
  - 📋 **Daily quests** — "Complete 3 lessons", "Win without hints", etc.
  - 🐉 **Boss challenges** — beat a module's final lesson on first try with no hints

### 🎨 Dual UI Modes
- **Pro** — clean, professional aesthetic (indigo accent)
- **Playful** — vibrant, fun aesthetic (pink accent)
- **Dark / Light** themes with full CSS variable system

### 🧩 Lesson Difficulties
Three tiers with distinct visual indicators:
- 🌱 **Beginner** — foundational concepts
- 🔥 **Intermediate** — applied techniques
- 💎 **Advanced** — deep, real-world patterns

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)

### Install & Run

```bash
# Clone the repository
git clone https://github.com/aliihsaad/webdev-teacher.git
cd webdev-teacher

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🏗️ Project Structure

```
webdev-teacher/
├── index.html              # App shell
├── src/
│   ├── main.js             # App controller
│   ├── components/
│   │   ├── editor.js       # CodeMirror wrapper
│   │   ├── preview.js      # Live iframe preview
│   │   ├── sidebar.js      # Module & lesson navigation
│   │   ├── lesson-view.js  # Lesson content renderer
│   │   └── toolbar.js      # Editor tabs & action buttons
│   ├── lessons/
│   │   ├── index.js        # Lesson registry
│   │   ├── html/           # 15 HTML lessons
│   │   ├── css/            # 15 CSS lessons
│   │   ├── js/             # 15 JavaScript lessons
│   │   └── projects/       # 12 project-based lessons
│   ├── styles/
│   │   ├── main.css        # Layout & base styles
│   │   ├── themes.css      # Light/dark/playful themes
│   │   ├── sidebar.css     # Sidebar styles
│   │   ├── lesson.css      # Lesson panel styles
│   │   └── editor.css      # Editor & preview styles
│   └── utils/
│       ├── storage.js      # localStorage persistence
│       ├── gamification.js # XP, badges, boss logic
│       ├── validator.js    # Code validation engine
│       └── debounce.js     # Utility
├── public/
│   └── favicon.svg
├── vite.config.js
└── package.json
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Vite** | Lightning-fast dev server & bundler |
| **CodeMirror 6** | Code editor with syntax highlighting |
| **Vanilla JS** | No framework — pure DOM manipulation |
| **CSS Variables** | Theming system with light/dark/playful modes |
| **localStorage** | Progress, code, streaks & preferences persistence |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
