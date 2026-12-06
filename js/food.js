export class Food {
  constructor(columns, rows, cellSize) {
    this.columns = columns;
    this.rows = rows;
    this.cellSize = cellSize;
    this.position = null;
  }

  respawn(occupiedPositions) {
    const openCells = [];
    for (let y = 0; y < this.rows; y += 1) {
      for (let x = 0; x < this.columns; x += 1) {
        if (!occupiedPositions.some((position) => position.x === x && position.y === y)) {
          openCells.push({ x, y });
        }
      }
    }
    this.position = openCells.length
      ? openCells[Math.floor(Math.random() * openCells.length)]
      : null;
    return this.position;
  }

  draw(context, time = 0) {
    if (!this.position) return;
    const centerX = this.position.x * this.cellSize + this.cellSize / 2;
    const centerY = this.position.y * this.cellSize + this.cellSize / 2;
    const pulse = 1 + Math.sin(time / 160) * 0.1;
    context.save();
    context.shadowColor = 'rgba(255, 113, 75, .85)';
    context.shadowBlur = 19;
    context.fillStyle = '#ff714b';
    context.beginPath();
    context.arc(centerX, centerY, this.cellSize * 0.29 * pulse, 0, Math.PI * 2);
    context.fill();
    context.shadowBlur = 0;
    context.fillStyle = '#ffd2ad';
    context.beginPath();
    context.arc(centerX - 2, centerY - 2, this.cellSize * 0.085, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }
}
