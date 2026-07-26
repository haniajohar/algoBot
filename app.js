// Level Definitions
const LEVELS = [
  {
    num: 1,
    name: "Launch Sequence",
    description: "Write a sequence of FORWARD commands to reach the crystal.",
    instructions: "Welcome to <strong>AlgoBot</strong>. Set your active queue to <strong>Main</strong>. Tap the <strong>FORWARD</strong> command block 4 times to fill your queue, then press <strong>Run</strong>.",
    grid: [
      { x: 1, y: 1, type: "start", dir: 1 }, // Start at (1,1) facing South-East (dir 1)
      { x: 2, y: 1, type: "tile" },
      { x: 3, y: 1, type: "tile" },
      { x: 4, y: 1, type: "tile" },
      { x: 5, y: 1, type: "tile", crystal: true }
    ],
    limits: { main: 5, func1: 0 },
    starLimits: { 3: 4, 2: 5 }, // 4 commands for 3 stars, 5 for 2 stars
    unlockedBlocks: ["forward"]
  },
  {
    num: 2,
    name: "The Angular Pivot",
    description: "Navigate around corners using TURN commands.",
    instructions: "You must steer AlgoBot around the corner. Combine <strong>FORWARD</strong>, <strong>TURN RIGHT</strong>, and <strong>FORWARD</strong>. Tap on any command in the workspace to remove it if you make a mistake.",
    grid: [
      { x: 1, y: 1, type: "start", dir: 1 },
      { x: 2, y: 1, type: "tile" },
      { x: 3, y: 1, type: "tile" },
      { x: 3, y: 2, type: "tile" },
      { x: 3, y: 3, type: "tile", crystal: true }
    ],
    limits: { main: 6, func1: 0 },
    starLimits: { 3: 5, 2: 6 },
    unlockedBlocks: ["forward", "left", "right"]
  },
  {
    num: 3,
    name: "Stairway Loop",
    description: "Use subroutines to repeat instructions and fit in the slot limits.",
    instructions: "The path repeats! Your <strong>Main Method</strong> is limited to <strong>4 blocks</strong>, but the path requires 12 steps. Select <strong>Subroutine Func1</strong>, define the repeating step pattern there, and then <strong>Call Func1</strong> in Main.",
    grid: [
      { x: 1, y: 1, type: "start", dir: 1 },
      { x: 2, y: 1, type: "tile" },
      { x: 2, y: 2, type: "tile" },
      { x: 3, y: 2, type: "tile", crystal: true },
      { x: 3, y: 3, type: "tile" },
      { x: 4, y: 3, type: "tile", crystal: true },
      { x: 4, y: 4, type: "tile" },
      { x: 5, y: 4, type: "tile", crystal: true }
    ],
    limits: { main: 4, func1: 4 },
    starLimits: { 3: 8, 2: 9 }, // total blocks placed: Main (4) + Func1 (4) = 8
    unlockedBlocks: ["forward", "left", "right", "func1"]
  },
  {
    num: 4,
    name: "Recursive Spiral",
    description: "Create an infinite program loop by calling a function inside itself.",
    instructions: "There's no limit to the spiral, but you have very few programming slots. Create a function that moves, turns, and then calls itself (<strong>F1</strong>) to repeat forever until all crystals are gathered!",
    grid: [
      { x: 2, y: 2, type: "start", dir: 1 },
      { x: 3, y: 2, type: "tile", crystal: true },
      { x: 4, y: 2, type: "tile" },
      { x: 4, y: 3, type: "tile", crystal: true },
      { x: 4, y: 4, type: "tile" },
      { x: 3, y: 4, type: "tile", crystal: true },
      { x: 2, y: 4, type: "tile" },
      { x: 2, y: 3, type: "tile", crystal: true }
    ],
    limits: { main: 2, func1: 4 },
    starLimits: { 3: 5, 2: 6 },
    unlockedBlocks: ["forward", "left", "right", "func1"]
  },
  {
    num: 5,
    name: "Sensory Checkpoints",
    description: "Use color conditionals to make decisions at colored tiles.",
    instructions: "Colored tiles act as sensors! A conditional block like <strong>IF BLUE</strong> will skip the <strong>very next instruction</strong> if AlgoBot is NOT standing on a Blue tile. Use this to turn at colored junctions.",
    grid: [
      { x: 1, y: 2, type: "start", dir: 1 },
      { x: 2, y: 2, type: "tile" },
      { x: 3, y: 2, type: "tile", color: "blue" }, // Turns Right here
      { x: 3, y: 3, type: "tile" },
      { x: 3, y: 4, type: "tile", color: "magenta" }, // Turns Left here
      { x: 4, y: 4, type: "tile" },
      { x: 5, y: 4, type: "tile", crystal: true }
    ],
    limits: { main: 1, func1: 6 },
    starLimits: { 3: 6, 2: 7 },
    unlockedBlocks: ["forward", "left", "right", "func1", "if_blue", "if_magenta"]
  },
  {
    num: 6,
    name: "Cyber Maze Master",
    description: "Combine loops, recursion, and conditionals to solve the grand maze.",
    instructions: "Final Sector: Navigate a zigzag layout using a recursive subroutine and color cues. If you land on Blue, turn Left. If you land on Magenta, turn Right. Go forward and repeat!",
    grid: [
      { x: 1, y: 1, type: "start", dir: 2 },
      { x: 1, y: 2, type: "tile" },
      { x: 1, y: 3, type: "tile", color: "blue" },
      { x: 2, y: 3, type: "tile" },
      { x: 3, y: 3, type: "tile", color: "magenta" },
      { x: 3, y: 4, type: "tile" },
      { x: 3, y: 5, type: "tile", color: "blue" },
      { x: 4, y: 5, type: "tile" },
      { x: 5, y: 5, type: "tile", crystal: true }
    ],
    limits: { main: 1, func1: 7 },
    starLimits: { 3: 7, 2: 8 },
    unlockedBlocks: ["forward", "left", "right", "func1", "if_blue", "if_magenta"]
  }
];

class Game {
  constructor() {
    this.currentLevelIndex = 0;
    this.starsCollectedTotal = 0;
    this.levelCompletedStars = new Array(LEVELS.length).fill(0);
    
    // Playback state
    this.isRunning = false;
    this.isPaused = false;
    this.executionSpeed = 500; // ms per step
    this.stepTimer = null;
    
    // Code workspace state
    this.workspaces = {
      main: [],
      func1: []
    };
    this.activeWorkspace = "main";
    
    // Robot Simulation State
    this.bot = {
      x: 0,
      y: 0,
      dir: 0, // 0: N, 1: E, 2: S, 3: W
      animX: 0,
      animY: 0,
      targetX: 0,
      targetY: 0,
      animProgress: 1,
      alive: true
    };
    
    // Runtime execution variables
    this.execState = {
      callStack: [], // Frame stack: { proc: 'main'|'func1', ip: number }
      currentProc: "main",
      ip: 0, // Instruction pointer
      totalStepsExecuted: 0,
      maxSteps: 150,
      crystalsGathered: 0,
      totalCrystals: 0
    };
    
    // Grid maps
    this.tileMap = {}; // Key: "x,y" => cell properties
    
    // Canvas Particles
    this.particles = [];
    this.trail = [];
    
    // Setup references
    this.canvas = document.getElementById("game-canvas");
    this.ctx = this.canvas.getContext("2d");
    this.particleCanvas = document.getElementById("canvas-particles");
    this.pCtx = this.particleCanvas.getContext("2d");
    
    this.initUI();
    this.loadLevel(0);
    this.setupResizeHandler();
    this.animate();
  }
  
  initUI() {
    // Buttons
    this.btnPlay = document.getElementById("btn-play-simulation");
    this.btnStep = document.getElementById("btn-step-simulation");
    this.btnStop = document.getElementById("btn-stop-simulation");
    this.btnHelp = document.getElementById("btn-help");
    this.btnSelectLevel = document.getElementById("btn-select-level");
    this.btnClear = document.getElementById("btn-clear-workspace");
    this.sliderSpeed = document.getElementById("slider-speed");
    
    // Modals
    this.modalVictory = document.getElementById("modal-victory");
    this.modalFailed = document.getElementById("modal-failed");
    this.modalLevelSelect = document.getElementById("modal-level-select");
    this.modalHelp = document.getElementById("modal-help");
    
    // Event listeners
    this.btnPlay.addEventListener("click", () => this.toggleSimulation());
    this.btnStep.addEventListener("click", () => this.stepSimulationOnce());
    this.btnStop.addEventListener("click", () => this.stopSimulation());
    this.btnHelp.addEventListener("click", () => this.showHelpModal());
    this.btnSelectLevel.addEventListener("click", () => this.showLevelSelectModal());
    this.btnClear.addEventListener("click", () => this.clearAllWorkspaces());
    
    this.sliderSpeed.addEventListener("input", (e) => {
      // Scale execution speed: Slider 1 -> 1000ms, Slider 5 -> 100ms
      const val = parseInt(e.target.value);
      this.executionSpeed = 1100 - (val * 200);
      window.sfx.playClick();
    });
    
    // Setup modal action buttons
    document.getElementById("btn-retry-victory").addEventListener("click", () => {
      this.closeModals();
      this.stopSimulation();
    });
    document.getElementById("btn-next-level").addEventListener("click", () => {
      this.closeModals();
      if (this.currentLevelIndex < LEVELS.length - 1) {
        this.loadLevel(this.currentLevelIndex + 1);
      } else {
        this.showLevelSelectModal();
      }
    });
    document.getElementById("btn-retry-fail").addEventListener("click", () => {
      this.closeModals();
      this.stopSimulation();
    });
    document.getElementById("btn-close-level-select").addEventListener("click", () => {
      this.closeModals();
    });
    document.getElementById("btn-close-help").addEventListener("click", () => {
      this.closeModals();
    });
    
    // Register palette command block clicks
    const commandBlocks = document.querySelectorAll(".command-block");
    commandBlocks.forEach(block => {
      block.addEventListener("click", () => {
        const cmd = block.dataset.command;
        this.addCommandToActiveWorkspace(cmd);
      });
    });
    
    // Workspace Selection Clicks
    const procMain = document.getElementById("proc-main");
    const procFunc1 = document.getElementById("proc-func1");
    
    procMain.addEventListener("click", (e) => {
      if (e.target.closest(".placed-block")) return; // Don't trigger selection when deleting block
      this.setActiveWorkspace("main");
    });
    
    procFunc1.addEventListener("click", (e) => {
      if (e.target.closest(".placed-block")) return;
      this.setActiveWorkspace("func1");
    });
    
    // Load level states in the header
    this.updateStarsHeader();
  }
  
  loadLevel(levelIndex) {
    this.currentLevelIndex = levelIndex;
    const level = LEVELS[levelIndex];
    
    // Reset states
    this.isRunning = false;
    this.isPaused = false;
    this.workspaces.main = [];
    this.workspaces.func1 = [];
    this.activeWorkspace = "main";
    this.trail = [];
    this.particles = [];
    
    // Load Level Configuration
    document.getElementById("current-level-num").textContent = level.num;
    document.getElementById("current-level-name").textContent = level.name;
    document.getElementById("instruction-text").innerHTML = level.instructions;
    
    // Build Tile Map
    this.tileMap = {};
    level.grid.forEach(cell => {
      const key = `${cell.x},${cell.y}`;
      this.tileMap[key] = {
        ...cell,
        collected: false
      };
      
      if (cell.type === "start") {
        this.bot.x = cell.x;
        this.bot.y = cell.y;
        this.bot.dir = cell.dir;
        this.bot.animX = cell.x;
        this.bot.animY = cell.y;
        this.bot.targetX = cell.x;
        this.bot.targetY = cell.y;
        this.bot.animProgress = 1;
        this.bot.alive = true;
      }
    });
    
    // Set up crystal counts
    this.execState.crystalsGathered = 0;
    this.execState.totalCrystals = level.grid.filter(c => c.crystal).length;
    this.updateCrystalsHUD();
    
    // Workspace Limits UI
    document.getElementById("limit-main").textContent = `0 / ${level.limits.main} slots`;
    const f1Container = document.getElementById("proc-func1");
    if (level.limits.func1 > 0) {
      f1Container.style.display = "flex";
      document.getElementById("limit-func1").textContent = `0 / ${level.limits.func1} slots`;
      document.getElementById("section-functions").style.display = "flex";
    } else {
      f1Container.style.display = "none";
      document.getElementById("section-functions").style.display = "none";
    }
    
    // Disable/Enable buttons in Palette
    const paletteBlocks = document.querySelectorAll(".command-block");
    paletteBlocks.forEach(block => {
      const cmd = block.dataset.command;
      if (level.unlockedBlocks.includes(cmd) || (cmd === "func1" && level.limits.func1 > 0)) {
        block.style.display = "flex";
      } else {
        block.style.display = "none";
      }
    });
    
    // Render Workspace queues
    this.renderWorkspaces();
    this.setActiveWorkspace("main");
    
    // Update header selector
    const badge = document.getElementById("btn-select-level");
    badge.classList.remove("completed");
    if (this.levelCompletedStars[levelIndex] > 0) {
      badge.classList.add("completed");
    }
    
    this.stopSimulation();
    this.resizeCanvas();
    window.sfx.playSelect();
  }
  
  addCommandToActiveWorkspace(cmd) {
    if (this.isRunning) return;
    
    const maxLimit = LEVELS[this.currentLevelIndex].limits[this.activeWorkspace];
    if (this.workspaces[this.activeWorkspace].length >= maxLimit) {
      window.sfx.playError();
      return;
    }
    
    this.workspaces[this.activeWorkspace].push(cmd);
    window.sfx.playClick();
    this.renderWorkspaces();
    
    // Update limit indicator
    const limitLabel = document.getElementById(`limit-${this.activeWorkspace}`);
    limitLabel.textContent = `${this.workspaces[this.activeWorkspace].length} / ${maxLimit} slots`;
  }
  
  removeCommandFromWorkspace(proc, index) {
    if (this.isRunning) return;
    
    this.workspaces[proc].splice(index, 1);
    window.sfx.playClick();
    this.renderWorkspaces();
    
    const maxLimit = LEVELS[this.currentLevelIndex].limits[proc];
    const limitLabel = document.getElementById(`limit-${proc}`);
    limitLabel.textContent = `${this.workspaces[proc].length} / ${maxLimit} slots`;
  }
  
  clearAllWorkspaces() {
    if (this.isRunning) return;
    this.workspaces.main = [];
    this.workspaces.func1 = [];
    this.renderWorkspaces();
    
    const level = LEVELS[this.currentLevelIndex];
    document.getElementById("limit-main").textContent = `0 / ${level.limits.main} slots`;
    if (level.limits.func1 > 0) {
      document.getElementById("limit-func1").textContent = `0 / ${level.limits.func1} slots`;
    }
    window.sfx.playSelect();
  }
  
  setActiveWorkspace(proc) {
    if (this.isRunning) return;
    if (proc === "func1" && LEVELS[this.currentLevelIndex].limits.func1 === 0) return;
    
    this.activeWorkspace = proc;
    document.querySelectorAll(".procedure-container").forEach(el => el.classList.remove("active"));
    document.getElementById(`proc-${proc}`).classList.add("active");
  }
  
  renderWorkspaces() {
    ["main", "func1"].forEach(proc => {
      const container = document.getElementById(`queue-${proc}`);
      container.innerHTML = "";
      
      this.workspaces[proc].forEach((cmd, idx) => {
        const block = document.createElement("div");
        block.className = `placed-block ${this.getBlockClass(cmd)}`;
        block.dataset.index = idx;
        block.dataset.proc = proc;
        block.id = `block-${proc}-${idx}`;
        
        let label = cmd.replace("if_", "IF ").replace("func", "FUNC ").toUpperCase();
        block.innerHTML = `
          <span>${label}</span>
          <div class="remove-btn">&times;</div>
        `;
        
        block.querySelector(".remove-btn").addEventListener("click", (e) => {
          e.stopPropagation();
          this.removeCommandFromWorkspace(proc, idx);
        });
        
        container.appendChild(block);
      });
    });
  }
  
  getBlockClass(cmd) {
    if (cmd === "forward") return "block-move";
    if (cmd === "left" || cmd === "right") return "block-turn";
    if (cmd === "func1") return "block-func";
    if (cmd.startsWith("if_")) return "block-cond";
    return "";
  }
  
  updateCrystalsHUD() {
    document.getElementById("gathered-crystals").textContent = `${this.execState.crystalsGathered}/${this.execState.totalCrystals}`;
  }
  
  updateStarsHeader() {
    const totalPossible = LEVELS.length * 3;
    const collected = this.levelCompletedStars.reduce((acc, curr) => acc + curr, 0);
    document.getElementById("header-stars").textContent = `${collected} / ${totalPossible}`;
  }
  
  // Execution loop
  toggleSimulation() {
    if (this.isRunning) {
      this.isPaused = !this.isPaused;
      if (this.isPaused) {
        this.btnPlay.innerHTML = `
          <svg viewBox="0 0 24 24">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg> Run
        `;
        clearTimeout(this.stepTimer);
      } else {
        this.btnPlay.innerHTML = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="6" y="4" width="4" height="16" fill="currentColor"></rect>
            <rect x="14" y="4" width="4" height="16" fill="currentColor"></rect>
          </svg> Pause
        `;
        this.runNextStep();
      }
      window.sfx.playClick();
    } else {
      this.startSimulation();
    }
  }
  
  startSimulation() {
    if (this.workspaces.main.length === 0) {
      window.sfx.playError();
      return;
    }
    
    this.isRunning = true;
    this.isPaused = false;
    this.btnStop.disabled = false;
    this.btnStep.disabled = true;
    this.btnPlay.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="6" y="4" width="4" height="16" fill="currentColor"></rect>
        <rect x="14" y="4" width="4" height="16" fill="currentColor"></rect>
      </svg> Pause
    `;
    
    // Reset logic and state
    this.execState.callStack = [];
    this.execState.currentProc = "main";
    this.execState.ip = 0;
    this.execState.totalStepsExecuted = 0;
    this.execState.crystalsGathered = 0;
    this.trail = [];
    
    // Reset level grid crystals gathered state
    Object.keys(this.tileMap).forEach(key => {
      this.tileMap[key].collected = false;
    });
    
    // Reset Bot coordinate
    const startCell = LEVELS[this.currentLevelIndex].grid.find(c => c.type === "start");
    this.bot.x = startCell.x;
    this.bot.y = startCell.y;
    this.bot.dir = startCell.dir;
    this.bot.animX = startCell.x;
    this.bot.animY = startCell.y;
    this.bot.targetX = startCell.x;
    this.bot.targetY = startCell.y;
    this.bot.animProgress = 1;
    this.bot.alive = true;
    
    this.updateCrystalsHUD();
    
    // Add starting point to trail
    this.trail.push({ x: this.bot.x, y: this.bot.y });
    
    window.sfx.playSelect();
    this.runNextStep();
  }
  
  stopSimulation() {
    this.isRunning = false;
    this.isPaused = false;
    this.btnStop.disabled = true;
    this.btnStep.disabled = false;
    this.btnPlay.innerHTML = `
      <svg viewBox="0 0 24 24">
        <polygon points="5 3 19 12 5 21 5 3" />
      </svg> Run
    `;
    
    clearTimeout(this.stepTimer);
    
    // Clear block highlights
    document.querySelectorAll(".placed-block").forEach(b => b.classList.remove("executing"));
    
    // Restore crystal collections
    Object.keys(this.tileMap).forEach(key => {
      this.tileMap[key].collected = false;
    });
    
    // Reset Bot coordinate
    const startCell = LEVELS[this.currentLevelIndex].grid.find(c => c.type === "start");
    this.bot.x = startCell.x;
    this.bot.y = startCell.y;
    this.bot.dir = startCell.dir;
    this.bot.animX = startCell.x;
    this.bot.animY = startCell.y;
    this.bot.targetX = startCell.x;
    this.bot.targetY = startCell.y;
    this.bot.animProgress = 1;
    this.bot.alive = true;
    
    this.execState.crystalsGathered = 0;
    this.updateCrystalsHUD();
    this.trail = [];
  }
  
  stepSimulationOnce() {
    if (!this.isRunning) {
      this.startSimulation();
      this.isPaused = true;
      this.btnPlay.innerHTML = `
        <svg viewBox="0 0 24 24">
          <polygon points="5 3 19 12 5 21 5 3" />
        </svg> Run
      `;
    } else {
      this.executeStep();
    }
  }
  
  runNextStep() {
    if (!this.isRunning || this.isPaused) return;
    
    this.executeStep();
    
    if (this.isRunning && !this.isPaused) {
      this.stepTimer = setTimeout(() => this.runNextStep(), this.executionSpeed);
    }
  }
  
  executeStep() {
    // If not alive, end
    if (!this.bot.alive) {
      this.handleCrash("AlgoBot offline: Grid boundary violation or obstacle collision.");
      return;
    }
    
    // Max step limit validation
    if (this.execState.totalStepsExecuted >= this.execState.maxSteps) {
      this.handleCrash("Energy depleted! Maximum computation limits reached.");
      return;
    }
    
    // Clean block highlights
    document.querySelectorAll(".placed-block").forEach(b => b.classList.remove("executing"));
    
    // Get next command
    const cmd = this.fetchNextCommand();
    
    if (!cmd) {
      // Out of instructions. Did we collect all stars/crystals?
      if (this.execState.crystalsGathered === this.execState.totalCrystals) {
        this.handleVictory();
      } else {
        this.handleCrash("All instructions executed, but crystals remain ungathered.");
      }
      return;
    }
    
    // Increment step counter
    this.execState.totalStepsExecuted++;
    
    // Process command
    this.processCommand(cmd);
  }
  
  fetchNextCommand() {
    // Check if IP is within range
    while (this.execState.ip >= this.workspaces[this.execState.currentProc].length) {
      // Pop stack
      if (this.execState.callStack.length > 0) {
        const frame = this.execState.callStack.pop();
        this.execState.currentProc = frame.proc;
        this.execState.ip = frame.ip;
      } else {
        // Nothing left in stack! Finished execution.
        return null;
      }
    }
    
    const cmd = this.workspaces[this.execState.currentProc][this.execState.ip];
    
    // Highlight block in workspace
    const blockEl = document.getElementById(`block-${this.execState.currentProc}-${this.execState.ip}`);
    if (blockEl) {
      blockEl.classList.add("executing");
    }
    
    // Move IP forward for next fetch
    this.execState.ip++;
    
    return cmd;
  }
  
  processCommand(cmd) {
    // Color sensors / Conditionals:
    if (cmd.startsWith("if_")) {
      const colorRequired = cmd.split("_")[1]; // 'blue' or 'magenta'
      const currentCell = this.tileMap[`${this.bot.x},${this.bot.y}`];
      const standsOnMatchingColor = currentCell && currentCell.color === colorRequired;
      
      if (!standsOnMatchingColor) {
        // Skip the very next instruction! We do this by incrementing IP.
        // Highlight skipped block briefly in UI so user understands it was skipped
        const skippedIp = this.execState.ip;
        if (skippedIp < this.workspaces[this.execState.currentProc].length) {
          const skippedBlock = document.getElementById(`block-${this.execState.currentProc}-${skippedIp}`);
          if (skippedBlock) {
            skippedBlock.style.opacity = "0.4";
            setTimeout(() => skippedBlock.style.opacity = "1", 300);
          }
        }
        this.execState.ip++;
      }
      // Condition check completes; fetch and run the next step immediately
      return;
    }
    
    // Normal command execution
    if (cmd === "forward") {
      this.moveBotForward();
    } else if (cmd === "left") {
      this.rotateBot(-1);
    } else if (cmd === "right") {
      this.rotateBot(1);
    } else if (cmd === "func1") {
      // Call Subroutine Func1
      if (this.execState.callStack.length > 50) {
        // Prevent stack overflow
        this.handleCrash("Stack Overflow! Infinite recursion detected in Subroutine.");
        return;
      }
      
      // Save return address
      this.execState.callStack.push({
        proc: this.execState.currentProc,
        ip: this.execState.ip
      });
      
      // Jump to Func1
      this.execState.currentProc = "func1";
      this.execState.ip = 0;
    }
  }
  
  moveBotForward() {
    const vectors = [
      { dx: 0, dy: -1 }, // 0: North-East (dir vector)
      { dx: 1, dy: 0 },  // 1: South-East
      { dx: 0, dy: 1 },  // 2: South-West
      { dx: -1, dy: 0 }  // 3: North-West
    ];
    
    const vec = vectors[this.bot.dir];
    const newX = this.bot.x + vec.dx;
    const newY = this.bot.y + vec.dy;
    
    // Check if tile exists at destination
    const destinationCell = this.tileMap[`${newX},${newY}`];
    
    this.bot.targetX = newX;
    this.bot.targetY = newY;
    this.bot.animProgress = 0; // Trigger slide anim
    
    if (destinationCell) {
      this.bot.x = newX;
      this.bot.y = newY;
      this.trail.push({ x: newX, y: newY });
      window.sfx.playMove();
      
      // Collect crystal?
      if (destinationCell.crystal && !destinationCell.collected) {
        destinationCell.collected = true;
        this.execState.crystalsGathered++;
        this.updateCrystalsHUD();
        this.triggerSparkParticle(newX, newY);
        window.sfx.playCollect();
      }
    } else {
      // Dead fall!
      this.bot.x = newX;
      this.bot.y = newY;
      this.bot.alive = false;
      window.sfx.playCrash();
      this.triggerExplosionParticle(newX, newY);
    }
  }
  
  rotateBot(dirChange) {
    // Rotate: -1 left, 1 right
    this.bot.dir = (this.bot.dir + dirChange + 4) % 4;
    window.sfx.playTurn();
  }
  
  handleVictory() {
    this.isRunning = false;
    clearTimeout(this.stepTimer);
    
    // Calculate star rating based on instructions used
    const totalInstructionsPlaced = this.workspaces.main.length + this.workspaces.func1.length;
    const level = LEVELS[this.currentLevelIndex];
    
    let starsEarned = 1;
    if (totalInstructionsPlaced <= level.starLimits[3]) {
      starsEarned = 3;
    } else if (totalInstructionsPlaced <= level.starLimits[2]) {
      starsEarned = 2;
    }
    
    // Update records
    if (starsEarned > this.levelCompletedStars[this.currentLevelIndex]) {
      this.levelCompletedStars[this.currentLevelIndex] = starsEarned;
      this.updateStarsHeader();
    }
    
    // Setup Victory Modal values
    const msgEl = document.getElementById("victory-message");
    msgEl.innerHTML = `AlgoBot compiled successfully using <strong>${totalInstructionsPlaced} blocks</strong>! <br>Target stars limit: 3-stars ≤ ${level.starLimits[3]} blocks, 2-stars ≤ ${level.starLimits[2]} blocks.`;
    
    // Highlight stars
    document.querySelectorAll(".victory-star").forEach((star, idx) => {
      star.classList.remove("active");
      if (idx < starsEarned) {
        setTimeout(() => star.classList.add("active"), idx * 250 + 200);
      }
    });
    
    setTimeout(() => {
      this.modalVictory.classList.add("active");
      window.sfx.playWin();
      this.triggerConfetti();
    }, 400);
  }
  
  handleCrash(errorText) {
    this.isRunning = false;
    clearTimeout(this.stepTimer);
    
    document.getElementById("fail-message").textContent = errorText;
    
    setTimeout(() => {
      this.modalFailed.classList.add("active");
      window.sfx.playCrash();
    }, 450);
  }
  
  closeModals() {
    this.modalVictory.classList.remove("active");
    this.modalFailed.classList.remove("active");
    this.modalLevelSelect.classList.remove("active");
    this.modalHelp.classList.remove("active");
  }
  
  showHelpModal() {
    this.modalHelp.classList.add("active");
    window.sfx.playSelect();
  }
  
  showLevelSelectModal() {
    const grid = document.getElementById("level-selection-grid");
    grid.innerHTML = "";
    
    LEVELS.forEach((level, idx) => {
      const item = document.createElement("div");
      item.className = "level-item";
      if (idx === this.currentLevelIndex) item.className += " active-level";
      if (this.levelCompletedStars[idx] > 0) item.className += " completed";
      
      const starsEarned = this.levelCompletedStars[idx];
      let starsHTML = "";
      for (let s = 1; s <= 3; s++) {
        starsHTML += `
          <svg viewBox="0 0 24 24" class="${s <= starsEarned ? 'active' : ''}">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        `;
      }
      
      item.innerHTML = `
        <div class="level-num">S-${level.num}</div>
        <div class="level-title-sub">${level.name}</div>
        <div class="level-stars">${starsHTML}</div>
      `;
      
      item.addEventListener("click", () => {
        this.closeModals();
        this.loadLevel(idx);
      });
      
      grid.appendChild(item);
    });
    
    this.modalLevelSelect.classList.add("active");
    window.sfx.playSelect();
  }
  
  // Isometric Rendering Engine
  setupResizeHandler() {
    window.addEventListener("resize", () => this.resizeCanvas());
    this.resizeCanvas();
  }
  
  resizeCanvas() {
    const container = this.canvas.parentElement;
    const w = container.clientWidth;
    const h = container.clientHeight;
    
    this.canvas.width = w;
    this.canvas.height = h;
    this.particleCanvas.width = w;
    this.particleCanvas.height = h;
  }
  
  animate() {
    this.render();
    this.updateParticles();
    requestAnimationFrame(() => this.animate());
  }
  
  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    
    ctx.clearRect(0, 0, w, h);
    
    if (Object.keys(this.tileMap).length === 0) return;
    
    // Smooth Robot Position Animation Interpolation
    if (this.bot.animProgress < 1) {
      this.bot.animProgress += 0.08 * (this.executionSpeed === 100 ? 2.5 : 1); // faster animation if execution speed is fast
      if (this.bot.animProgress >= 1) {
        this.bot.animProgress = 1;
        this.bot.animX = this.bot.targetX;
        this.bot.animY = this.bot.targetY;
      } else {
        this.bot.animX = this.bot.x * this.bot.animProgress + this.bot.animX * (1 - this.bot.animProgress);
        this.bot.animY = this.bot.y * this.bot.animProgress + this.bot.animY * (1 - this.bot.animProgress);
      }
    }
    
    // Centering calculations
    // Find min and max coords to center isometric projection
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    LEVELS[this.currentLevelIndex].grid.forEach(c => {
      if (c.x < minX) minX = c.x;
      if (c.x > maxX) maxX = c.x;
      if (c.y < minY) minY = c.y;
      if (c.y > maxY) maxY = c.y;
    });
    
    const tileW = 76; // isometric horizontal diameter
    const tileH = 38; // isometric vertical diameter
    
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;
    
    // Map coordinate space translation offset
    const offsetX = w / 2;
    const offsetY = h / 2 - 20;
    
    const toIso = (x, y) => {
      const relX = x - midX;
      const relY = y - midY;
      return {
        sx: (relX - relY) * (tileW / 2) + offsetX,
        sy: (relX + relY) * (tileH / 2) + offsetY
      };
    };
    
    // 1. Draw grid floor path trail
    if (this.trail.length > 1 && this.bot.alive) {
      ctx.beginPath();
      const start = toIso(this.trail[0].x, this.trail[0].y);
      ctx.moveTo(start.sx, start.sy);
      for (let i = 1; i < this.trail.length; i++) {
        const pt = toIso(this.trail[i].x, this.trail[i].y);
        ctx.lineTo(pt.sx, pt.sy);
      }
      ctx.strokeStyle = "rgba(0, 242, 254, 0.4)";
      ctx.lineWidth = 4;
      ctx.shadowBlur = 15;
      ctx.shadowColor = "rgba(0, 242, 254, 0.8)";
      ctx.stroke();
      ctx.shadowBlur = 0; // reset
    }
    
    // 2. Sort tiles by isometric Z-depth (which is x + y) to avoid overlapping bugs
    const cellsSorted = Object.values(this.tileMap).sort((a, b) => (a.x + a.y) - (b.x + b.y));
    
    // Draw tiles
    cellsSorted.forEach(cell => {
      const { sx, sy } = toIso(cell.x, cell.y);
      this.drawIsometricTile(ctx, sx, sy, tileW, tileH, cell);
    });
    
    // 3. Draw crystals on top of tiles
    cellsSorted.forEach(cell => {
      if (cell.crystal && !cell.collected) {
        const { sx, sy } = toIso(cell.x, cell.y);
        this.drawCrystal(ctx, sx, sy - 18, tileW);
      }
    });
    
    // 4. Draw Robot
    if (this.bot.alive) {
      const { sx, sy } = toIso(this.bot.animX, this.bot.animY);
      this.drawRobot(ctx, sx, sy - 8, tileW);
    } else {
      // Draw crashed robot remains or sparks
      const { sx, sy } = toIso(this.bot.animX, this.bot.animY);
      ctx.beginPath();
      ctx.arc(sx, sy, 8, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(243, 85, 136, 0.2)";
      ctx.fill();
    }
  }
  
  drawIsometricTile(ctx, sx, sy, w, h, cell) {
    const tileHeightOffset = 14; // depth of the tile blocks
    
    // Colors based on cell configuration
    let topColor = "#1e2235";
    let leftSideColor = "#151826";
    let rightSideColor = "#0f111a";
    let strokeColor = "rgba(255, 255, 255, 0.08)";
    let glowColor = null;
    
    if (cell.type === "start") {
      topColor = "rgba(112, 0, 255, 0.15)";
      strokeColor = "rgba(112, 0, 255, 0.5)";
      glowColor = "rgba(112, 0, 255, 0.3)";
    }
    
    if (cell.color === "blue") {
      topColor = "rgba(0, 242, 254, 0.15)";
      strokeColor = "rgba(0, 242, 254, 0.6)";
      glowColor = "rgba(0, 242, 254, 0.4)";
    } else if (cell.color === "magenta") {
      topColor = "rgba(243, 85, 136, 0.15)";
      strokeColor = "rgba(243, 85, 136, 0.6)";
      glowColor = "rgba(243, 85, 136, 0.4)";
    }
    
    // Draw top diamond face
    ctx.beginPath();
    ctx.moveTo(sx, sy - h / 2); // North
    ctx.lineTo(sx + w / 2, sy); // East
    ctx.lineTo(sx, sy + h / 2); // South
    ctx.lineTo(sx - w / 2, sy); // West
    ctx.closePath();
    ctx.fillStyle = topColor;
    ctx.fill();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    
    // Draw glowing border if colored
    if (glowColor) {
      ctx.shadowBlur = 10;
      ctx.shadowColor = strokeColor;
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
    
    // Draw Left vertical face
    ctx.beginPath();
    ctx.moveTo(sx - w / 2, sy);
    ctx.lineTo(sx, sy + h / 2);
    ctx.lineTo(sx, sy + h / 2 + tileHeightOffset);
    ctx.lineTo(sx - w / 2, sy + tileHeightOffset);
    ctx.closePath();
    ctx.fillStyle = leftSideColor;
    ctx.fill();
    ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
    ctx.stroke();
    
    // Draw Right vertical face
    ctx.beginPath();
    ctx.moveTo(sx, sy + h / 2);
    ctx.lineTo(sx + w / 2, sy);
    ctx.lineTo(sx + w / 2, sy + tileHeightOffset);
    ctx.lineTo(sx, sy + h / 2 + tileHeightOffset);
    ctx.closePath();
    ctx.fillStyle = rightSideColor;
    ctx.fill();
    ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
    ctx.stroke();
  }
  
  drawCrystal(ctx, sx, sy, w) {
    // floating wave motion
    const bob = Math.sin(Date.now() / 300) * 4;
    const y = sy + bob;
    
    const crystalH = 16;
    const crystalW = 10;
    
    // Draw glowing diamond
    ctx.beginPath();
    ctx.moveTo(sx, y - crystalH / 2);
    ctx.lineTo(sx + crystalW / 2, y);
    ctx.lineTo(sx, y + crystalH / 2);
    ctx.lineTo(sx - crystalW / 2, y);
    ctx.closePath();
    
    // Gradient fill
    const grad = ctx.createLinearGradient(sx - crystalW/2, y - crystalH/2, sx + crystalW/2, y + crystalH/2);
    grad.addColorStop(0, "#00ff87");
    grad.addColorStop(1, "#00f2fe");
    ctx.fillStyle = grad;
    
    ctx.shadowBlur = 12;
    ctx.shadowColor = "rgba(0, 242, 254, 0.8)";
    ctx.fill();
    ctx.shadowBlur = 0;
    
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  
  drawRobot(ctx, sx, sy, w) {
    // Robot floating bob
    const bob = Math.sin(Date.now() / 250) * 2;
    const ry = sy + bob;
    
    // Head / Helmet body
    ctx.beginPath();
    ctx.arc(sx, ry - 6, 9, 0, Math.PI * 2);
    const grad = ctx.createRadialGradient(sx - 3, ry - 9, 2, sx, ry - 6, 9);
    grad.addColorStop(0, "#7000ff");
    grad.addColorStop(0.7, "#2e0854");
    grad.addColorStop(1, "#0a0b10");
    ctx.fillStyle = grad;
    
    ctx.shadowBlur = 8;
    ctx.shadowColor = "rgba(112, 0, 255, 0.6)";
    ctx.fill();
    ctx.shadowBlur = 0;
    
    ctx.strokeStyle = "rgba(0, 242, 254, 0.4)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    
    // Draw cyber glowing visor / eyes depending on direction
    ctx.beginPath();
    ctx.fillStyle = "#00f2fe";
    ctx.shadowBlur = 6;
    ctx.shadowColor = "#00f2fe";
    
    if (this.bot.dir === 0) { // Facing NE
      ctx.ellipse(sx + 4, ry - 6, 3, 1.5, Math.PI / 6, 0, Math.PI * 2);
    } else if (this.bot.dir === 1) { // Facing SE
      ctx.ellipse(sx + 4, ry - 3, 3, 1.5, -Math.PI / 6, 0, Math.PI * 2);
    } else if (this.bot.dir === 2) { // Facing SW
      ctx.ellipse(sx - 4, ry - 3, 3, 1.5, Math.PI / 6, 0, Math.PI * 2);
    } else { // Facing NW
      ctx.ellipse(sx - 4, ry - 6, 3, 1.5, -Math.PI / 6, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.shadowBlur = 0;
    
    // Directional Arrow on top of the robot
    ctx.beginPath();
    ctx.strokeStyle = "#00f2fe";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    
    // Draw small directional chevron above robot head pointing where he is facing
    const arrowY = ry - 18;
    if (this.bot.dir === 0) { // NE
      ctx.moveTo(sx - 4, arrowY + 1);
      ctx.lineTo(sx + 3, arrowY - 2);
      ctx.lineTo(sx + 2, arrowY + 4);
    } else if (this.bot.dir === 1) { // SE
      ctx.moveTo(sx - 3, arrowY - 3);
      ctx.lineTo(sx + 4, arrowY + 1);
      ctx.lineTo(sx - 1, arrowY + 4);
    } else if (this.bot.dir === 2) { // SW
      ctx.moveTo(sx + 3, arrowY - 3);
      ctx.lineTo(sx - 4, arrowY + 1);
      ctx.lineTo(sx + 1, arrowY + 4);
    } else { // NW
      ctx.moveTo(sx + 4, arrowY + 1);
      ctx.lineTo(sx - 3, arrowY - 2);
      ctx.lineTo(sx - 2, arrowY + 4);
    }
    ctx.stroke();
  }
  
  // Particle Systems
  triggerSparkParticle(gridX, gridY) {
    const tileW = 76;
    const tileH = 38;
    
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    LEVELS[this.currentLevelIndex].grid.forEach(c => {
      if (c.x < minX) minX = c.x;
      if (c.x > maxX) maxX = c.x;
      if (c.y < minY) minY = c.y;
      if (c.y > maxY) maxY = c.y;
    });
    
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;
    
    const sx = (gridX - midX - (gridY - midY)) * (tileW / 2) + this.canvas.width / 2;
    const sy = (gridX - midX + (gridY - midY)) * (tileH / 2) + (this.canvas.height / 2 - 20) - 15;
    
    for (let i = 0; i < 20; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 2.5;
      this.particles.push({
        x: sx,
        y: sy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.0, // bias upward
        size: 2 + Math.random() * 3,
        color: `hsl(${150 + Math.random() * 50}, 100%, 70%)`, // neon teal/cyan
        alpha: 1.0,
        decay: 0.02 + Math.random() * 0.03
      });
    }
  }
  
  triggerExplosionParticle(gridX, gridY) {
    // Trigger when robot crashes
    const tileW = 76;
    const tileH = 38;
    
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    LEVELS[this.currentLevelIndex].grid.forEach(c => {
      if (c.x < minX) minX = c.x;
      if (c.x > maxX) maxX = c.x;
      if (c.y < minY) minY = c.y;
      if (c.y > maxY) maxY = c.y;
    });
    
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;
    
    const sx = (gridX - midX - (gridY - midY)) * (tileW / 2) + this.canvas.width / 2;
    const sy = (gridX - midX + (gridY - midY)) * (tileH / 2) + (this.canvas.height / 2 - 20) - 8;
    
    for (let i = 0; i < 40; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.0 + Math.random() * 4;
      this.particles.push({
        x: sx,
        y: sy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 3 + Math.random() * 4,
        color: `hsl(${340 + Math.random() * 30}, 100%, 65%)`, // magenta/red
        alpha: 1.0,
        decay: 0.015 + Math.random() * 0.02
      });
    }
  }
  
  triggerConfetti() {
    const w = this.canvas.width;
    const h = this.canvas.height;
    
    for (let i = 0; i < 80; i++) {
      this.particles.push({
        x: Math.random() * w,
        y: -10,
        vx: -2 + Math.random() * 4,
        vy: 3 + Math.random() * 4,
        size: 4 + Math.random() * 5,
        color: `hsl(${Math.random() * 360}, 100%, 70%)`,
        alpha: 1.0,
        decay: 0.005 + Math.random() * 0.005
      });
    }
  }
  
  updateParticles() {
    const ctx = this.pCtx;
    ctx.clearRect(0, 0, this.particleCanvas.width, this.particleCanvas.height);
    
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;
      
      if (p.alpha <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 8;
      ctx.shadowColor = p.color;
      ctx.fill();
      ctx.restore();
    }
  }
}

// Launch the Game when document is fully loaded
window.addEventListener("DOMContentLoaded", () => {
  window.game = new Game();
  // Automatically show help/documentation modal on first load
  setTimeout(() => window.game.showHelpModal(), 600);
});
