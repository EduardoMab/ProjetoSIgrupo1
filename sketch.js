// ── Constantes ───────────────────────────────
const COLS = 28;
const ROWS = 20;

// ── Instâncias globais ───────────────────────

let gamegrid;
let agent;
let food;
let renderer;
let startSearchCount = 0; //A idéia aqui é não deixar um mapa sem caminho ficar travando o código 

// ── Estado da busca e movimento ──────────────
let searchResult = null;
let currentStep  = 0;
let pathTimer = 0;
let paused = false;
let stepRequested = false;
let selectedAlgorithm = 'Greedy';

// UI elements
let playPauseBtn, stepBtn, algoSelect, statPathEl, statExpandedEl;

// Fases: 'SEARCHING' | 'MOVING' | 'DONE'
let phase = 'SEARCHING';

// ── Setup ────────────────────────────────────
function setup() {
  const cellSize = floor(min(windowWidth / COLS, windowHeight / ROWS));
  const cw = cellSize;
  const ch = cellSize;
  const canvas = createCanvas(COLS * cellSize, ROWS * cellSize);
  canvas.parent('canvas-container');

  gamegrid = new Gamegrid(COLS, ROWS);
  agent    = new Agent();
  food     = new Food();
  renderer = new Renderer(cw, ch);

  // wire up UI
  playPauseBtn = document.getElementById('playPauseBtn');
  stepBtn = document.getElementById('stepBtn');
  algoSelect = document.getElementById('algoSelect');
  
  statPathEl = document.getElementById('statPath'); // Tamanho do melhor caminho
  statExpandedEl = document.getElementById('statExpanded'); // Nós expandidos

  playPauseBtn.addEventListener('click', () => {
    paused = !paused;
    playPauseBtn.textContent = paused ? 'Resume' : 'Pause';
  });

  stepBtn.addEventListener('click', () => {
    stepRequested = true;
  });

  algoSelect.addEventListener('change', (e) => {
    selectedAlgorithm = e.target.value;
    startSearch();
  });

  startGame();
}

// ── Draw ─────────────────────────────────────
function draw() {
  background(20, 20, 30);
  renderer.drawGrid(gamegrid);

  if (phase === 'SEARCHING') {
    if (!searchResult || !searchResult.steps || searchResult.steps.length === 0) return;

    const snap = searchResult.steps[currentStep];
    renderer.drawSearchOverlay(snap.visited, snap.frontier, snap.current);

    if (currentStep < searchResult.steps.length - 1) {
      if (!paused || stepRequested) {
        currentStep++;
        stepRequested = false;
      }
    } else {
      renderer.drawPath(searchResult.path);
      pathTimer++;
      if (pathTimer >= 60) {
        pathTimer = 0;
        phase = 'MOVING';
        agent.resetMovement();
      }
    }

  } else if (phase === 'MOVING') {
    const arrived = agent.update(searchResult.path, gamegrid);
    if (arrived) {
      food.spawn(gamegrid, agent); // nova comida
      startSearch();               // nova busca
    }
  }

  renderer.drawFood(food);
  renderer.drawAgent(agent);
}

// ── Teclado ──────────────────────────────────
function keyPressed() {
  if (key === 'r' || key === 'R') startGame();
}

// ── Inicializa o jogo ────────────────────────
function startGame() {
  gamegrid.generate();
  agent.spawn(gamegrid);
  food.spawn(gamegrid, agent);
  
  startSearchCount = 0;
  startSearch();
}

// ── Inicia uma nova busca ────────────────────
function startSearch() {
  if (selectedAlgorithm === 'BFS') {
    searchResult = bfs(gamegrid, agent, food);
  } else if (selectedAlgorithm === 'AStar') {
    searchResult = aStar(gamegrid, agent, food);
  } else {
    searchResult = greedySearch(gamegrid, agent, food);
  }
  currentStep  = 0;

  // update stats (path length + expanded nodes)
  if (searchResult && searchResult.path) {
    const pathLen = searchResult.path.length;
    let expanded = 0;
    if (searchResult.steps && searchResult.steps.length > 0) {
      const lastSnap = searchResult.steps[searchResult.steps.length - 1];
      expanded = lastSnap.visited ? lastSnap.visited.size : 0;
    }
    if (statPathEl) statPathEl.textContent = pathLen;
    if (statExpandedEl) statExpandedEl.textContent = expanded;
  }

  if (searchResult.path.length === 0) {
    startSearchCount++;
    if (startSearchCount >= 10) {
      startGame();
      return; // ← para a recursão
    }
    food.spawn(gamegrid, agent);
    startSearch();
    return;
  }

  startSearchCount = 0; // ← reseta quando acha caminho
  phase = 'SEARCHING';
}