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

// Fases: 'SEARCHING' | 'MOVING' | 'DONE'
let phase = 'SEARCHING';

// ── Setup ────────────────────────────────────
function setup() {
  const cellSize = floor(min(windowWidth / COLS, windowHeight / ROWS));
  const cw = cellSize;
  const ch = cellSize;
  createCanvas(COLS * cellSize, ROWS * cellSize);

  gamegrid = new Gamegrid(COLS, ROWS);
  agent    = new Agent();
  food     = new Food();
  renderer = new Renderer(cw, ch);

  startGame();
}

// ── Draw ─────────────────────────────────────
function draw() {
  background(20, 20, 30);
  renderer.drawGrid(gamegrid);

  if (phase === 'SEARCHING') {
    const snap = searchResult.steps[currentStep];
    renderer.drawSearchOverlay(snap.visited, snap.frontier, snap.current);

    if (currentStep < searchResult.steps.length - 1) {
      currentStep++;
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
  searchResult = greedySearch(gamegrid, agent, food);
  currentStep  = 0;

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