function heuristic(row, col, goal) {
  return Math.abs(row - goal.row) + Math.abs(col - goal.col);
}

function greedySearch(gamegrid, start, goal) {
  const steps    = [];
  const visited  = new Set();
  const frontier = new Set();
  const parent   = {};

  const startKey = `${start.row},${start.col}`;
  const goalKey  = `${goal.row},${goal.col}`;

  visited.add(startKey);
  frontier.add(startKey);
  parent[startKey] = null;

  // Fila de prioridade: cada entrada é { row, col, priority }
  // A prioridade é a heurística (distância de Manhattan ao objetivo)
  const queue = [{ row: start.row, col: start.col, priority: 0 }];

  while (queue.length > 0) {
    // Ordena e retira o nó com a menor distancia
    queue.sort((a, b) => a.priority - b.priority);
    const current    = queue.shift();
    const currentKey = `${current.row},${current.col}`;

    frontier.delete(currentKey);

    
    steps.push({
      visited:  new Set(visited),
      frontier: new Set(frontier),
      current:  { row: current.row, col: current.col },
    });

    if (currentKey === goalKey) break;

    for (let neighbor of gamegrid.getNeighbors(current.row, current.col)) {
      const neighborKey = `${neighbor.row},${neighbor.col}`;
      if (!visited.has(neighborKey)) {
        visited.add(neighborKey);
        frontier.add(neighborKey);
        parent[neighborKey] = currentKey;

        const priority = heuristic(neighbor.row, neighbor.col, goal);
        queue.push({ row: neighbor.row, col: neighbor.col, priority });
      }
    }
  }

  return {
    steps: steps,
    path:  buildPath(parent, startKey, goalKey),
  };
}
