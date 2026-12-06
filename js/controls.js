const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

const KEY_DIRECTIONS = {
  ArrowUp: 'up', w: 'up', W: 'up',
  ArrowDown: 'down', s: 'down', S: 'down',
  ArrowLeft: 'left', a: 'left', A: 'left',
  ArrowRight: 'right', d: 'right', D: 'right',
};

export class Controls {
  constructor(game, root = document) {
    this.game = game;
    this.root = root;
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.root.addEventListener('keydown', this.handleKeyDown);

    this.root.querySelectorAll('[data-direction]').forEach((button) => {
      button.addEventListener('click', () => this.game.changeDirection(DIRECTIONS[button.dataset.direction]));
    });
  }

  handleKeyDown(event) {
    const direction = KEY_DIRECTIONS[event.key];
    if (direction) {
      event.preventDefault();
      this.game.changeDirection(DIRECTIONS[direction]);
      return;
    }

    if (event.code === 'Space' && !['BUTTON', 'SELECT'].includes(event.target.tagName)) {
      event.preventDefault();
      this.game.togglePause();
    }
  }
}
