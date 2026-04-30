# 🎬 StoryLearn — Cyberpunk Streaming Platform

<div align="center">

![StoryLearn Banner](src/assets/hero_banner.png)

**A production-grade, Netflix-style streaming platform built with React 18 + Vite 8**

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-latest-FF0055?logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

</div>

---

## ✨ Features

- 🎥 **Fullscreen cinematic video player** — custom controls, skip intro, seek bar, speed selector
- 🏠 **Netflix-style home page** — hero section, content rows, Top 10 list, continue watching
- 🔀 **Binge / Learn mode toggle** — single segmented pill in the navbar
- 🔍 **Expandable search** — slides open without overlapping UI elements
- ⌨️ **Keyboard shortcuts** — Space (play/pause), Arrow keys (seek), M (mute), F (fullscreen)
- 💀 **Loading skeletons** — smooth shimmer placeholders for every content region
- 📱 **Responsive layout** — looks great on desktop and tablet
- ⚡ **Route-level code splitting** — `React.lazy + Suspense` keeps initial bundle tiny
- 🎨 **Cyberpunk / dark aesthetic** — custom AI-generated artwork throughout

---

## 🖥️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + Vite 8 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) + Inline styles |
| Routing | React Router DOM v7 |
| Animation | Framer Motion |
| Fonts | Inter + Bebas Neue (Google Fonts) |
| Bundler | Rolldown (Vite 8's Rust-based bundler) |

---

## 📁 Project Structure

```
src/
├── assets/               ← AI-generated cyberpunk PNG images
├── components/
│   ├── ui/               ← Skeleton, Button, Badge, PageSkeleton
│   ├── layout/           ← Navbar, Footer
│   ├── home/             ← HeroSection, ContentRow, MediaCard, Top10Item
│   └── player/           ← VideoPlayer, ControlBar, SkipIntro,
│                            SpeedSelector, VolumeSlider
├── context/
│   └── AppContext.jsx     ← Global mode state (binge / learn)
├── data/
│   └── mockContent.js    ← Mock episode + series data
├── hooks/
│   ├── usePlayer.js      ← Video player state machine
│   ├── useContentData.js ← Data fetching hook
│   ├── useKeyboard.js    ← Keyboard shortcut bindings
│   └── useIntersectionObserver.js ← Lazy-load trigger
├── pages/
│   ├── HomePage.jsx      ← Lazy-loaded home route
│   └── PlayerPage.jsx    ← Lazy-loaded player route
├── utils/
│   ├── imageLoader.js    ← BLUR_PLACEHOLDER + formatDuration
│   └── cn.js             ← className merger utility
└── main.jsx              ← App entry — routing + providers
```

---

## ⚡ Performance

| Optimization | Status | Detail |
|---|---|---|
| Route-level code splitting | ✅ | `React.lazy()` + `<Suspense>` on both pages |
| Manual chunk splitting | ✅ | `vite.config.js` — vendor, router, motion chunks |
| Component memoization | ✅ | `memo()` on every list/card component |
| Intersection Observer | ✅ | Images only load when entering the viewport |
| Loading skeletons | ✅ | Shimmer placeholders on all async content |
| CSS-only animations | ✅ | `spin` keyframe for bufering spinner |
| Inline styles for player | ✅ | Zero Tailwind class compilation in player path |

---

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/maripilikhith/Story_Learn.git
cd Story_Learn
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for production

```bash
npm run build
```

---

## 🎮 Keyboard Shortcuts (Video Player)

| Key | Action |
|-----|--------|
| `Space` | Play / Pause |
| `←` / `→` | Seek -10s / +10s |
| `M` | Toggle mute |
| `F` | Toggle fullscreen |

---

## 📺 Pages & Routes

| Route | Description |
|-------|-------------|
| `/` | Home page — hero, content rows, Top 10 |
| `/player/:id` | Fullscreen video player for an episode |

---

## 🗂️ Mock Content

All content is served from `src/data/mockContent.js` — a structured object containing:
- **Hero** banner data
- **Continue Watching** items (with progress %)
- **Trending Now** items
- **Top 10** items

To connect a real backend, replace `useContentData.js` with your actual API fetch logic.

---

## 📄 License

MIT © 2026 StoryLearn — Built as a competitive internship project.
