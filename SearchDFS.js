function dfs(gamegrid, start, goal) {
  const steps   = [];
  const visited  = new Set();
  const frontier = new Set();
  const parent   = {};
  const startKey = `${start.row},${start.col}`;
  const goalKey  = `${goal.row},${goal.col}`;

  visited.add(startKey);
  frontier.add(startKey);
  parent[startKey] = null;

  const stack = [{ row: start.row, col: start.col }];

  while (stack.length > 0) {
    const current = stack.pop(); 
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
        stack.push({ row: neighbor.row, col: neighbor.col }); // empilha
      }
    }
  }

  return {
    steps: steps,
    path:  buildPath(parent, startKey, goalKey), // mesma função do BFS
  };
}