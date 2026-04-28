class Renderer {
  constructor(cellWidth, cellHeight) {
    this.cw = cellWidth;
    this.ch = cellHeight;

    this.terrainColors = {
      SAND:     [194, 162, 90 ],
      SWAMP:    [78,  115, 60 ],
      WATER:    [48,  85,  155],
      OBSTACLE: [28,  30,  40 ],
    };
  }

  drawGrid(grid) {
    noStroke();
    for (let r = 0; r < grid.rows; r++) {
      for (let c = 0; c < grid.cols; c++) {
        const [R, G, B] = this.terrainColors[grid.cells[r][c]];
        fill(R, G, B);
        rect(c * this.cw, r * this.ch, this.cw, this.ch);
      }
    }
  }

  drawAgent(agent) {
    if (!agent || agent.row === null) return;
    const x = agent.col * this.cw + this.cw / 2;
    const y = agent.row * this.ch + this.ch / 2;
    const r = min(this.cw, this.ch) * 0.35;

    fill(255, 220, 80);
    stroke(200, 160, 20);
    strokeWeight(1.5);
    ellipse(x, y, r * 2, r * 2);
    noStroke();
  }

  drawFood(food) {
    if (!food || food.row === null) return;
    const x = food.col * this.cw + this.cw / 2;
    const y = food.row * this.ch + this.ch / 2;
    const r = min(this.cw, this.ch) * 0.3;

    fill(220, 60, 60);
    stroke(170, 30, 30);
    strokeWeight(1);
    ellipse(x, y, r * 2, r * 2);
    noStroke();
  }

  drawSearchOverlay(visited, frontier, current) {
    noStroke();

    fill(80, 160, 230, 90);
    for (let key of visited)  this._cellFromKey(key);

    fill(250, 200, 50, 120);
    for (let key of frontier) this._cellFromKey(key);

    if (current && frameCount % 20 < 12) {
      fill(255, 100, 50, 200);
      this._drawCell(current.row, current.col);
    }
  }

  drawPath(path) {
    if (!path || path.length === 0) return;
    noStroke();
    fill(80, 240, 130, 160);
    for (let { row, col } of path) {
      this._drawCell(row, col);
    }
  }

  _drawCell(r, c) {
    rect(c * this.cw + 1, r * this.ch + 1, this.cw - 2, this.ch - 2, 2);
  }

  _cellFromKey(key) {
    const [r, c] = key.split(',').map(Number);
    this._drawCell(r, c);
  }
}
