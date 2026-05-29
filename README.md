# Divakar - Portfolio

A React portfolio SPA featuring interactive demonstrations, 3D visuals, and a smooth dark/light theme experience.

## Tech Stack

- **React** (Vite)
- **Framer Motion** — page transitions, scroll progress, hover effects
- **Zustand** — theme state (dark/light) with localStorage persistence
- **Three.js** / @react-three/fiber — 3D Python logo scene
- **react-router-dom** — client-side routing

## Interactive Games

All games run directly in the browser — no setup required:

| Level | Game | Description |
|-------|------|-------------|
| Basic | **Tic Tac Toe** | Classic 2-player board game with win/draw detection |
| Basic | **Calculator** | Full arithmetic, percentage, sign toggle |
| Basic | **To-Do App** | Add, toggle, delete tasks with keyboard support |
| Basic | **Rock Paper Scissors** | Play vs CPU with score tracking |
| Intermediate | **Memory Card Game** | Flip & match pairs, tracks moves |
| Intermediate | **Snake Game** | Arrow-key movement, grow & score |
| Intermediate | **Simon Says** | Repeat growing color sequences |
| Advanced | **Typing Test** | Measure WPM & accuracy on random texts |

## Features

- Dark/light theme toggle (remembers preference)
- Animated page transitions
- Scroll progress indicator
- 3D interactive Python logo
- Fully responsive (desktop + mobile)

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
