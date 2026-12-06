import { Snake } from './snake.js';
import { Food } from './food.js';

const DIFFICULTIES = {
  easy: { interval: 155, label: 'EASY' },
  medium: { interval: 120, label: 'MEDIUM' },
  hard: { interval: 91, label: 'HARD' },
};
const HIGH_SCORE_KEY = 'neon-snake-high-score';

export class Game {
  constructor(canvas, callbacks = {}) {
    this.canvas = canvas;
    this.context = canvas.getContext('2d');
    this.callbacks = callbacks;
    this.columns = 25;
    this.rows = 25;
    this.cellSize = canvas.width / this.columns;
    this.snake = new Snake(this.columns, this.rows, this.cellSize);
    this.food = new Food(this.columns, this.rows, this.cellSize);
    this.status = 'ready';
    this.score = 0;
    this.highScore = this.readHighScore();
    this.difficulty = 'medium';
    this.lastFrame = 0;
    this.accumulator = 0;
    this.audioContext = null;
    this.food.respawn(this.snake.segments);
    this.frame = this.frame.bind(this);
    this.render();
    this.notify();
    this.animationId = requestAnimationFrame(this.frame);
  }

  readHighScore() {
    try {
      return Number(localStorage.getItem(HIGH_SCORE_KEY)) || 0;
    } catch {
      return 0;
    }
  }

  setDifficulty(level) {
    if (DIFFICULTIES[level]) this.difficulty = level;
    this.notify();
  }

  start() {
    this.reset();
    this.status = 'running';
    this.lastFrame = 0;
    this.accumulator = 0;
    this.notify();
  }

  restart() {
    this.start();
  }

  reset() {
    this.snake.reset();
    this.score = 0;
    this.food.respawn(this.snake.segments);
    this.accumulator = 0;
  }

  togglePause() {
    if (this.status === 'running') this.status = 'paused';
    else if (this.status === 'paused') this.status = 'running';
    else return;
    this.lastFrame = 0;
    this.notify();
  }

  changeDirection(direction) {
    if (this.status === 'running') this.snake.setDirection(direction);
  }

  get interval() {
    return Math.max(54, DIFFICULTIES[this.difficulty].interval - this.score * 3);
  }

  frame(timestamp) {
    if (this.status === 'running') {
      if (this.lastFrame) this.accumulator += Math.min(timestamp - this.lastFrame, 100);
      while (this.accumulator >= this.interval && this.status === 'running') {
        this.update();
        this.accumulator -= this.interval;
      }
    }
    this.lastFrame = timestamp;
    this.render(timestamp);
    this.animationId = requestAnimationFrame(this.frame);
  }

  update() {
    const nextHead = this.snake.getNextHead();
    const hitsWall = nextHead.x < 0 || nextHead.x >= this.columns || nextHead.y < 0 || nextHead.y >= this.rows;
    const eatsFood = nextHead.x === this.food.position?.x && nextHead.y === this.food.position?.y;
    const hitsBody = this.snake.occupies(nextHead, eatsFood);

    if (hitsWall || hitsBody) {
      this.endGame();
      return;
    }

    this.snake.move(eatsFood);
    if (eatsFood) {
      this.score += 1;
      this.playTone(680, 0.08, 'sine');
      if (this.score > this.highScore) {
        this.highScore = this.score;
        try {
          localStorage.setItem(HIGH_SCORE_KEY, String(this.highScore));
        } catch {
          // Storage may be unavailable in private browsing contexts.
        }
      }
      this.food.respawn(this.snake.segments);
      if (!this.food.position) this.endGame(true);
    }
    this.notify();
  }

  endGame(won = false) {
    this.status = 'over';
    this.playTone(won ? 880 : 145, won ? 0.18 : 0.24, won ? 'sine' : 'triangle');
    this.notify({ won });
  }

  playTone(frequency, duration, type) {
    try {
      this.audioContext ??= new AudioContext();
      const oscillator = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.055, this.audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);
      oscillator.connect(gain);
      gain.connect(this.audioContext.destination);
      oscillator.start();
      oscillator.stop(this.audioContext.currentTime + duration);
    } catch {
      // Audio is an enhancement; gameplay remains available without it.
    }
  }

  notify(extra = {}) {
    this.callbacks.onChange?.({
      status: this.status,
      score: this.score,
      highScore: this.highScore,
      difficulty: this.difficulty,
      speed: (DIFFICULTIES[this.difficulty].interval / this.interval).toFixed(1),
      ...extra,
    });
  }

  render(timestamp = 0) {
    const context = this.context;
    context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    context.fillStyle = '#091410';
    context.fillRect(0, 0, this.canvas.width, this.canvas.height);
    context.strokeStyle = 'rgba(135, 174, 143, .075)';
    context.lineWidth = 1;
    for (let x = 0; x <= this.canvas.width; x += this.cellSize) {
      context.beginPath();
      context.moveTo(x, 0);
      context.lineTo(x, this.canvas.height);
      context.stroke();
    }
    for (let y = 0; y <= this.canvas.height; y += this.cellSize) {
      context.beginPath();
      context.moveTo(0, y);
      context.lineTo(this.canvas.width, y);
      context.stroke();
    }
    this.food.draw(context, timestamp);
    this.snake.draw(context);
  }
}
