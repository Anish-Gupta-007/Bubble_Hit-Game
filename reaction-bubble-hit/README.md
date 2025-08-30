# Reaction Bubble Hit (React + Tailwind + Framer Motion)

A fast-paced reaction game built for the Internshala assignment.

## 🎯 Goal
Click/tap the bubble before the timer bar empties. Each round gets faster. Clear 20 rounds to **win**. Miss = lose a life. When lives reach 0 → **Game Over**.

## ✅ Requirements Covered
- **Tech**: React (Vite), Tailwind CSS, Framer Motion (animations)
- **Game Loop**: Start → spawn targets → hit/miss → difficulty scaling → win/loss → restart
- **UI/UX**: Responsive, mobile-friendly, hover/focus states, subtle glow effects
- **Data**: Saves **Best Score** in `localStorage`
- **Extras**: Pause/Resume button, **Leaderboard stub** using mock JSON

## 🧱 Tech Stack
- React 18 + Vite
- Tailwind CSS 3
- Framer Motion 11

## 🚀 Quick Start
```bash
# 1) Install deps
npm install

# 2) Run locally
npm run dev
# Vite dev server prints a local URL (e.g., http://localhost:5173)

# 3) Build
npm run build

# 4) Preview production build
npm run preview
```

## 📦 Deploy
### Vercel
- Import the repo in Vercel → set **Framework: Vite** → default build command (`vite build`) and output dir (`dist/`).
- Ensure `public/leaderboard.json` is included (it is).

### Netlify
- New Site from Git → Build command: `vite build` → Publish directory: `dist`.

## 🎮 Controls
- **Start**: Start Game button
- **Pause/Resume**: Pause/Resume buttons or overlay
- **Restart**: Available after Game Over or Win
- **Leaderboard**: Opens a mock leaderboard. You can add your Best score with a name client‑side.

## 📈 Difficulty
- Starts with 1.2s to hit, reducing ~35ms per round (min 450ms). Bubble position and size are random within a safe area.

## 🧪 Known Issues
- None blocking. If hosting under a subpath, ensure `/leaderboard.json` path matches your base. With Vercel/Netlify default root deploy, you're fine.

## 🗂 Folder Structure
```
reaction-bubble-hit/
├─ public/
│  └─ leaderboard.json      # mock leaderboard data
├─ src/
│  ├─ App.jsx               # game logic & UI
│  ├─ main.jsx              # app entry
│  ├─ index.css             # Tailwind imports + minor styles
│  ├─ components_*.jsx      # HUD, Controls, etc.
│  └─ hooks_useLocalStorage.js
├─ index.html
├─ package.json
├─ postcss.config.js
└─ tailwind.config.js
```

## 📹 Demo Video (30–60s) — What to Show
1. Start game → hit a few bubbles → show speed increase
2. Pause & Resume once
3. Let a miss happen (lose a life), then continue
4. Show **Game Over** or **Win** screen → press **Restart**
5. Open **Leaderboard** and add your Best

Tip: Use a screen recorder (e.g., OBS or built-in OS tools).

## 🧭 Notes for Reviewers
- UI designed to be clean with subtle glow, accessible focus rings, and large tap targets for mobile.
- State management is vanilla React Hooks for clarity; animations via Framer Motion.
- Performance: minimal re-renders, rAF-based timer for smooth progress.
```

