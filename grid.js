class Gamegrid {
  constructor(cols, rows) {
    this.cols = cols;
    this.rows = rows;
    this.terrainCost = {
      SAND:     10,
      SWAMP:    50,
      WATER:    100,
      OBSTACLE: Infinity,
    };
    this.cells = [];
    this.noiseScale = 0.3;
  }

  generate() {
    noiseSeed(random(9999))
    this.cells = [];
    for (let r = 0; r < this.rows; r++) {
      this.cells[r] = [];
      for (let c = 0; c < this.cols; c++) {
      let terrain;
      let value = noise(c * this.noiseScale, r * this.noiseScale);
      if (value <= 0.4) {
        terrain = 'SAND';
      } else if (value <= 0.5) {  
        terrain = 'SWAMP';
      } else if (value <= 0.65) {  
        terrain = 'WATER';
      } else {
        terrain = 'OBSTACLE';
      }  
      this.cells[r][c] = terrain ;
      }
    }
  }

  getCost(row, col) {
    if (row < 0 || row >= this.rows || col < 0 || col >= this.cols){
        return Infinity;
    }
      
    let terrain = this.cells[row][col];
      return this.terrainCost[terrain];
    
  }

  getNeighbors(row, col) {
    let neighbors = [];
    const directions = [
      { dr: -1, dc:  0 }, // cima
      { dr:  1, dc:  0 }, // baixo
      { dr:  0, dc: -1 }, // esquerda
      { dr:  0, dc:  1 }, // direita
    ];
    for (let i=0;i<4;i++){
      let nr = directions[i].dr + row;
      let nc = directions[i].dc + col;
      let cost = this.getCost(nr,nc);
      if(cost !== Infinity){
        neighbors.push({ row: nr, col: nc, cost: cost });
      }
    }
    return neighbors;
  }
}