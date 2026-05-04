function ucs(gamegrid, start, goal) {
  const steps    = [];
  const visited  = new Set(); 
  const frontier = new Set();
  const parent   = {};
  const costSoFar = {}; // custo acumulado      

  const startKey = `${start.row},${start.col}`;
  const goalKey  = `${goal.row},${goal.col}`;

  frontier.add(startKey);
  parent[startKey] = null;
  costSoFar[startKey] = 0;

  // fila de prioridade
  const queue = [{ row: start.row, col: start.col, cost: 0 }];
  
  while (queue.length > 0) {
    // ordena e tira o de menor custo acumulado
    queue.sort((a, b) => a.cost - b.cost);
    const current    = queue.shift();
    const currentKey = `${current.row},${current.col}`;

    // menor nó é dado como visitado
    frontier.delete(currentKey);
    visited.add(currentKey);

    steps.push({
      visited:  new Set(visited),
      frontier: new Set(frontier),
      current:  { row: current.row, col: current.col },
    });

    if (currentKey === goalKey) break; // acaba se chega no nó objetivo
  
    for (let neighbor of gamegrid.getNeighbors(current.row, current.col)) {
      const neighborKey = `${neighbor.row},${neighbor.col}`;
      const stepCost = neighbor.cost;
      const newCost = costSoFar[currentKey] + stepCost;

      // se é a primeira vez que vemos o vizinho ou achou caminho mais barato
      if (!(neighborKey in costSoFar) || newCost < costSoFar[neighborKey]) {
        costSoFar[neighborKey] = newCost;
        parent[neighborKey] = currentKey;

        if (!visited.has(neighborKey)) {
          frontier.add(neighborKey);
          // atualiza a fila com o novo custo acumulado
          queue.push({ row: neighbor.row, col: neighbor.col, cost: newCost });
        }
      }
    }
  }

  return {
    steps: steps,
    path:  buildPath(parent, startKey, goalKey), 
  };
}