function aStar(gamegrid, start, goal) {
  const steps = [];
  const closedset = new Set(); // nós já avaliados
  const openset = new Set(); // nós descobertos mas não avaliados
  const parent = {}; // reconstruir caminho -> parent[nodeKey] = parentKey

  const startKey = `${start.row},${start.col}`;
  const goalKey = `${goal.row},${goal.col}`;

  const g_score = {}; // custo do caminho mais barato do start até nodeKey
  const f_score = {}; // g_score[nodeKey] + heurística(node, goal) -> custo estimado total do caminho passando por nodeKey

  const minCost = Math.min(10, 50, 100); // SAND, SWAMP, WATER

  openset.add(startKey);
  parent[startKey] = null;
  g_score[startKey] = 0;
  f_score[startKey] = heuristic(start.row, start.col, goal) * minCost;

  while (openset.size > 0) {
    let currentKey = null;
    let currentF = Infinity;
    for (let key of openset) {
      if (f_score[key] < currentF) {
        currentF = f_score[key];
        currentKey = key;
      }
    }
    // currentKey -> nó em openset com menor f_score

    if (currentKey === null) break;

    const [curR, curC] = currentKey.split(',').map(Number);

    steps.push({
      visited: new Set(closedset),
      frontier: new Set(openset),
      current: { row: curR, col: curC }
    });

    if (currentKey === goalKey) {
      break;
    }

    // marcar current como avaliado
    openset.delete(currentKey);
    closedset.add(currentKey);

    const neighbors = gamegrid.getNeighbors(curR, curC);
    for (let i = 0; i < neighbors.length; i++) {
      const neighbor = neighbors[i];
      const neighborKey = `${neighbor.row},${neighbor.col}`;
      
      if (closedset.has(neighborKey)) {
        continue;
      }

      const tentative_g = g_score[currentKey] + neighbor.cost;

      // se neighborKey não está em openset ou tentative_g é melhor que g_score[neighborKey]
      if (!openset.has(neighborKey) || tentative_g < g_score[neighborKey]) {
        parent[neighborKey] = currentKey;
        g_score[neighborKey] = tentative_g;
        f_score[neighborKey] = tentative_g + heuristic(neighbor.row, neighbor.col, goal) * minCost;

        if (!openset.has(neighborKey)) {
          openset.add(neighborKey);
        }
      }
    }
  }

  return {
    steps: steps,
    path: buildPath(parent, startKey, goalKey),
  };
}
