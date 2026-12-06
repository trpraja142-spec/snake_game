export class Snake {
  constructor(columns, rows, cellSize) {
    this.columns = columns;
    this.rows = rows;
    this.cellSize = cellSize;
    this.reset();
  }

  reset() {
    const centerX = Math.floor(this.columns / 2);
    const centerY = Math.floor(this.rows / 2);
    this.segments = [
      { x: centerX, y: centerY },
      { x: centerX - 1, y: centerY },
      { x: centerX - 2, y: centerY },
    ];
    this.direction = { x: 1, y: 0 };
    this.nextDirection = this.direction;
  }

  setDirection(direction) {
    if (this.nextDirection !== this.direction) return false;
    if (direction.x === -this.direction.x && direction.y === -this.direction.y) return false;
    if (direction.x === this.direction.x && direction.y === this.direction.y) return false;
    this.nextDirection = direction;
    return true;
  }

  getNextHead() {
    const head = this.segments[0];
    return {
      x: head.x + this.nextDirection.x,
      y: head.y + this.nextDirection.y,
    };
  }

  move(grow = false) {
    this.direction = this.nextDirection;
    this.segments.unshift(this.getNextHead());
    if (!grow) this.segments.pop();
    return this.segments[0];
  }

  occupies(position, includeTail = true) {
    const body = includeTail ? this.segments : this.segments.slice(0, -1);
    return body.some((segment) => segment.x === position.x && segment.y === position.y);
  }

  draw(context) {
    this.segments.forEach((segment, index) => {
      const inset = index === 0 ? 2 : 3;
      const size = this.cellSize - inset * 2;
      context.fillStyle = index === 0 ? '#d5ff91' : '#9df243';
      context.shadowColor = index === 0 ? 'rgba(190, 255, 104, .68)' : 'rgba(135, 255, 68, .3)';
      context.shadowBlur = index === 0 ? 17 : 9;
      context.beginPath();
      context.roundRect(
        segment.x * this.cellSize + inset,
        segment.y * this.cellSize + inset,
        size,
        size,
        index === 0 ? 7 : 5,
      );
      context.fill();
    });
    context.shadowBlur = 0;

    const head = this.segments[0];
    const eyeOffset = this.direction.x !== 0 ? { x: this.direction.x * 5, y: 4 } : { x: 4, y: this.direction.y * 5 };
    context.fillStyle = '#173016';
    for (const side of [-1, 1]) {
      const eyeX = head.x * this.cellSize + this.cellSize / 2 + eyeOffset.x + (this.direction.x === 0 ? side * 4 : 0);
      const eyeY = head.y * this.cellSize + this.cellSize / 2 + eyeOffset.y + (this.direction.y === 0 ? side * 4 : 0);
      context.beginPath();
      context.arc(eyeX, eyeY, 1.6, 0, Math.PI * 2);
      context.fill();
    }
  }
}
