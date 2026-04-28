class Food {
  constructor() {
    this.row = null;
    this.col = null;
  }

  spawn(gamegrid, agent) {
    while(true){
      let row = floor(random(gamegrid.rows));
      let col = floor(random(gamegrid.cols));
      if((gamegrid.getCost(row,col)!== Infinity) && !(row === agent.row && col === agent.col)){
        this.row = row;
        this.col = col;
        break;
      } 
    }
  }
}