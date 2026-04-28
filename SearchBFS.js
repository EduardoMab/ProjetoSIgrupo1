function bfs(gamegrid, start, goal) {
  const steps   = [];
  const visited  = new Set();
  const frontier = new Set();
  const parent   = {};

  const startKey = `${start.row},${start.col}`;
  const goalKey  = `${goal.row},${goal.col}`;

  visited.add(startKey);
  frontier.add(startKey);
  parent[startKey] = null;

  const queue = [{ row: start.row, col: start.col }];

  while (queue.length > 0) {
    const current = queue.shift();
    const currentKey = `${current.row},${current.col}`;

    frontier.delete(currentKey);

    // snapshot para animação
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
        queue.push({ row: neighbor.row, col: neighbor.col });
      }
    }
  }

  return {
    steps: steps,
    path:  buildPath(parent, startKey, goalKey),
  };
}

function buildPath(parent, startKey, goalKey) {
  const path = [];
  let current = goalKey;

  while (current !== null && current !== undefined) {
    const [row, col] = current.split(',').map(Number);
    path.unshift({ row, col });
    current = parent[current];
    if (current === startKey) {
      const [r, c] = current.split(',').map(Number);
      path.unshift({ row: r, col: c });
      break;
    }
  }

  return path;
}