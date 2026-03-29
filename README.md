# 🧩 Sudoku Solver — Graph Coloring CSP Visualizer

> An interactive, educational Sudoku solver that models the puzzle as a **Graph Coloring** problem and solves it using a **Constraint Satisfaction Problem (CSP)** engine — with real-time algorithm visualization.

🇧🇷 [Versão em Português](./README.pt.md)

---

## ✨ Features

- 🔍 **Real-time solver visualization** — watch backtracking and constraint pruning unfold step-by-step
- 🧠 **CSP engine with MRV + Forward Checking** heuristics running in a dedicated Web Worker
- 🕸️ **Graph view** — see the Sudoku board as a 9-colorable graph with live constraint edges
- 🎯 **Mission Control** — select difficulty (Easy → Extreme) or import a custom 81-char puzzle string
- ⚙️ **Configurable heuristics** — toggle MRV and Forward Checking to compare solver behavior
- 🌍 **Bilingual** — full English and Portuguese (PT-BR) support via `react-i18next`
- 📚 **Theory page** — in-app interactive documentation on graph coloring and CSP

---

## 🔥 Technical Highlights

| Feature | Implementation |
|---|---|
| Non-blocking solver | **Web Worker** (`solver.worker.ts`) |
| Real-time step yield | **ES6 Generators** (`function*`) |
| Smart cell selection | **MRV Heuristic** (Most Constrained Variable) |
| Early pruning | **Forward Checking** |
| Board representation | **Flat 1D array** of 81 integers |
| State management | **React Context API** |

---

## 🛠️ Tech Stack

- **React 19** + **Vite 8**
- **TypeScript**
- **Tailwind CSS 4.0**
- **react-i18next** + **i18next-browser-languagedetector**
- **Lucide React**

---

## 🚀 Getting Started

Ensure you have **Node.js v18+** installed.

```bash
# Install dependencies
npm install

# Setup environment variables (Links for Footer and Help page)
cp .env.example .env

# Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

Environment variables are optional, but recommended. Any omitted links will be gracefully hidden from the UI.

---

## 🗺️ Project Structure

```
src/
├── components/       # SudokuGrid, SudokuGraph, Sidebar, Footer
├── context/          # SudokuContext (global state via React Context)
├── hooks/            # useSudoku, useWorker
├── i18n/
│   ├── config.ts     # i18next setup with browser language detection
│   └── locales/
│       ├── en.json   # English strings
│       └── pt.json   # Portuguese strings
├── logic/
│   ├── solver.ts         # CSP backtracking engine with MRV + Forward Checking
│   ├── solver.worker.ts  # Web Worker wrapper
│   └── sudokuLogic.ts    # Board utilities, validation, generation
└── pages/
    ├── Home.tsx          # Main solver UI
    ├── Theory.tsx        # Graph theory documentation
    ├── Levels.tsx # Mission Control
    ├── Settings.tsx      # Algorithm configuration
    └── Help.tsx          # Quick start + Roadmap
```

---

## 📚 References

- [Graph Coloring (UFSC — PT)](https://repositorio.ufsc.br/bitstream/handle/123456789/160734/337662.pdf)
- [Backtracking & MRV Heuristic (USP — PT)](http://wiki.icmc.usp.br/images/6/62/SCC210Cap7.pdf)

---

## 📄 License

© 2026 Carlos A. Santos
