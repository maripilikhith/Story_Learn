# StoryLearn — Netflix-Style Learning Platform

A production-grade streaming platform built with React + Vite + Tailwind CSS v4, featuring cinematic UI, a custom video player, and every modern performance optimization.

## 🚀 Quick Start

```bash
cd d:\Story_Learn
npm install
npm run dev
```

App runs at **http://localhost:5173** (or 5174 if port is taken).

---

## 📦 Production Build

```bash
npm run build
npm run preview
```

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + Vite 8 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Routing | React Router DOM v7 |
| Animation | Framer Motion |
| Fonts | Inter + Bebas Neue (Google Fonts) |

---

## 📁 Folder Structure

```
src/
├── assets/           ← WebP/PNG images (AI-generated, cyberpunk theme)
├── components/
│   ├── ui/           ← Skeleton, Button, Badge, PageSkeleton
│   ├── layout/       ← Navbar, Footer
│   ├── home/         ← HeroSection, ContentRow, MediaCard, Top10Item
│   └── player/       ← VideoPlayer, ControlBar, SeekBar, SkipIntro,
│                        SpeedSelector, VolumeSlider
├── hooks/
│   ├── useIntersectionObserver.js
│   ├── usePlayer.js
│   ├── useContentData.js
│   └── useKeyboard.js
├── context/
│   └── AppContext.jsx
├── pages/
│   ├── HomePage.jsx     ← Lazy loaded
│   └── PlayerPage.jsx   ← Lazy loaded
├── data/
│   └── mockContent.js
├── utils/
│   ├── imageLoader.js
│   └── cn.js
└── main.jsx
```

---

## ⚡ Performance Checklist

| Optimization | Status | Details |
|---|---|---|
| Route-level code splitting | ✅ | `React.lazy()` + `<Suspense>` on both pages |
| Manual chunk splitting | ✅ | `vite.config.js` — vendor, router, motion, react-window |
| Component memoization | ✅ | Every component wrapped in `React.memo()` |
| `useCallback` on all handlers | ✅ | All event handlers stable across renders |
| `useMemo` for derived data | ✅ | `continueWatching`, `trending`, `top10` in HomePage |
| IntersectionObserver lazy loading | ✅ | `useIntersectionObserver` hook, fires once then disconnects |
| MediaCard images lazy | ✅ | Only renders `<img>` after card enters viewport |
| ContentRow data lazy | ✅ | Row skeleton shown until it enters viewport |
| Hero image priority | ✅ | `fetchPriority="high"` + `<link rel="preload">` in HTML |
| All other images lazy | ✅ | `loading="lazy"` + `decoding="async"` |
| Explicit image dimensions | ✅ | `width` + `height` on every `<img>` → zero CLS |
| Blur placeholder | ✅ | Base64 4px LQIP → smooth image fade-in |
| Shimmer skeleton (CSS only) | ✅ | `@keyframes shimmer` — zero JS |
| `currentTime` as ref | ✅ | No re-render during playback frames |
| Display time 500ms throttle | ✅ | `setInterval` every 500ms, not every `timeupdate` |
| In-memory content cache | ✅ | `Map` cache in `useContentData` survives remounts |
| Video preload="metadata" | ✅ | Only loads duration/dimensions, not full video |
| Video poster | ✅ | Instant visual before user presses play |
| Navbar scroll — CSS only | ✅ | `backdrop-blur` + `bg-opacity` via single `scrolled` boolean |
| Scrollbar hidden | ✅ | `.scrollbar-hide` — Firefox + Chrome/Safari |
| No layout shift | ✅ | Fixed card dimensions, explicit img sizes |
| Keyboard shortcuts | ✅ | Space/K, ←/→, M, F — `useKeyboard` hook |
| Custom video controls | ✅ | No browser defaults — full custom ControlBar |
| Skip Intro button | ✅ | Appears in first 90s, slides out with AnimatePresence |
| Buffered range on seek bar | ✅ | `video.buffered` painted in dark red |
| Buffering spinner | ✅ | `video.readyState < 3` triggers overlay |
| Auto-hide controls | ✅ | 3s timeout, resets on mousemove |
| Fullscreen API | ✅ | `requestFullscreen` / `exitFullscreen` with F key |
| Context split | ✅ | Only global state in Context, fast state in hooks |
| Page transitions | ✅ | Framer Motion `AnimatePresence` + `motion.div` |
| Staggered card entrance | ✅ | `delay: idx * 0.06` on each card |
| Top10 stagger | ✅ | `delay: index * 0.1` with IntersectionObserver trigger |

---

## 🎮 Keyboard Shortcuts (Player)

| Key | Action |
|---|---|
| `Space` / `K` | Play / Pause |
| `→` | Skip forward 10s |
| `←` | Skip back 10s |
| `M` | Toggle mute |
| `F` | Toggle fullscreen |

---

## 🎨 Design Tokens

| Token | Value |
|---|---|
| Background | `#0a0a0a` |
| Card background | `#1a1a1a` |
| Accent red | `#E50914` |
| Font (body) | Inter |
| Font (display) | Bebas Neue |
