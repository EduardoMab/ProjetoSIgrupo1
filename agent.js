class Agent {
  constructor() {
    this.row       = null;
    this.col       = null;
    this.moveStep  = 0;    // índice do próximo passo no caminho
    this.moveTimer = 0;    // acumulador de frames
  }

  spawn(gamegrid) {
    while (true) {
      let row = floor(random(gamegrid.rows));
      let col = floor(random(gamegrid.cols));
      if (gamegrid.getCost(row, col) !== Infinity) {
        this.row = row;
        this.col = col;
        break;
      }
    }
  }

  // Retorna quantos frames esperar antes de mover
  // Proporcional ao custo do terreno destino
  _getMoveDelay(cost) {
    if (cost <= 10)  return 8;   // areia   — rápido
    if (cost <= 50)  return 18;   // pântano — médio
    return 28;                   // água    — devagar
  }

  // Avança um passo no caminho se o timer permitir
  // Retorna true se chegou ao destino
  update(path, gamegrid) {
    if (!path || this.moveStep >= path.length) return true;

    const next = path[this.moveStep];
    const cost = gamegrid.getCost(next.row, next.col);
    const delay = this._getMoveDelay(cost);

    this.moveTimer++;
    if (this.moveTimer < delay) return false;

    this.moveTimer = 0;
    this.row = next.row;
    this.col = next.col;
    this.moveStep++;

    return this.moveStep >= path.length;
  }

  resetMovement() {
    this.moveStep  = 0;
    this.moveTimer = 0;
  }
}