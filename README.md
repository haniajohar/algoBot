# AlgoBot: Logic Odyssey

An interactive, premium grid-based coding and problem-solving puzzle game built with modern HTML5, CSS3, and JavaScript. 

The game teaches fundamental algorithmic concepts (sequencing, turns, functions/subroutines, recursion, and conditional logic) by prompting players to program a futuristic robot to navigate grids and harvest energy crystals.

---

## Features

- **2.5D Isometric Rendering**: Interactive grid coordinates, crystals, path trails, and robot states rendered smoothly on an HTML5 `<canvas>`.
- **Procedural Audio Synthesizer**: Web Audio API-driven sound generator that synthesizes sound effects locally on-the-fly (no external `.mp3` dependencies).
- **Rich Aesthetic Styling**: Premium glassmorphism layout, vibrant neon cyberpunk indicators, responsive control panels, and custom-styled modular elements.
- **Particle System**: Canvas-based particle engines running real-time confetti, crystal collection sparks, and warning collision explosions.
- **Instruction Stack Protection**: Call-stack recursion checker that prevents browser locks by catching infinite loops and raising a virtual "Stack Overflow".
- **Star Rating system**: Stars awarded based on block placement efficiency.

---

## File Directory

```
algobot/
├── index.html        # Core markup structure and modal interfaces
├── styles.css        # Color design tokens, layouts, transitions, and glassmorphism
├── audio.js         # SoundEffects synthesizer class (Web Audio API)
├── app.js           # Levels, interpreter, game loops, and canvas renderer
├── package.json     # Node script configuration
└── .gitignore       # Git path exclusion rules
```

---

## Getting Started

You can launch and play the game in two ways:

### Option A: Local Dev Server (Recommended)
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the local server:
   ```bash
   npm run dev
   ```
3. Open your browser to: **[http://localhost:3000](http://localhost:3000)**

### Option B: Direct Browser Launch
Simply double-click the **`index.html`** file on your filesystem. The game will run locally without requiring any active web server or internet connection.

---

## How to Play

1. **Select a Target Queue**: Click either the **Main Method** or **Subroutine Func1** panels in the workspace to designate which program stack to edit.
2. **Build Your Script**: Click blocks in the **Command Deck** (left) to append them to the selected queue. Click on any block in the workspace (right) to remove it.
3. **Use Subroutines (`F1`)**: For repeating patterns, program the instructions in `Func1` and call them in `Main` using the **F1** command.
4. **Deploy Conditionals**: Use `IF BLUE` or `IF MAGENTA` blocks to dynamically check color sensors. If the condition is met, the bot executes the *immediately following block*; otherwise, it is skipped.
5. **Run & Calibrate**: Click **Run** to execute the script step-by-step or **Step** to advance manually. Drag the speed slider to adjust speed. Press **Reset** to clear the grid and start over.
