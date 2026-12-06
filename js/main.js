import { Game } from './game.js';
import { Controls } from './controls.js';

const elements = {
  canvas: document.querySelector('#game-canvas'),
  overlay: document.querySelector('#game-overlay'),
  overlayKicker: document.querySelector('#overlay-kicker'),
  overlayTitle: document.querySelector('#overlay-title'),
  overlayCopy: document.querySelector('#overlay-copy'),
  finalScore: document.querySelector('#final-score'),
  startButton: document.querySelector('#start-button'),
  pauseButton: document.querySelector('#pause-button'),
  restartButton: document.querySelector('#restart-button'),
  score: document.querySelector('#score-value'),
  best: document.querySelector('#best-value'),
  status: document.querySelector('#status-label'),
  difficulty: document.querySelector('#difficulty'),
  speed: document.querySelector('#speed-label'),
};

const game = new Game(elements.canvas, { onChange: updateInterface });
new Controls(game);
elements.startButton.addEventListener('click', () => {
  if (game.status === 'paused') game.togglePause();
  else game.start();
});
elements.pauseButton.addEventListener('click', () => game.togglePause());
elements.restartButton.addEventListener('click', () => game.restart());
elements.difficulty.addEventListener('change', (event) => game.setDifficulty(event.target.value));

function updateInterface(state) {
  elements.score.textContent = String(state.score).padStart(2, '0');
  elements.best.textContent = String(state.highScore).padStart(2, '0');
  elements.speed.textContent = `${state.difficulty.toUpperCase()} · ${state.speed}×`;
  elements.pauseButton.disabled = !['running', 'paused'].includes(state.status);
  elements.restartButton.disabled = state.status === 'ready';
  elements.pauseButton.innerHTML = state.status === 'paused'
    ? '<span aria-hidden="true">▶</span> Resume'
    : '<span aria-hidden="true">Ⅱ</span> Pause';

  if (state.status === 'running') {
    elements.status.textContent = 'IN THE ZONE';
    elements.overlay.classList.add('is-hidden');
    return;
  }

  elements.overlay.classList.remove('is-hidden');
  elements.finalScore.hidden = state.status !== 'over';
  if (state.status === 'ready') {
    elements.status.textContent = 'READY TO PLAY';
    elements.overlayKicker.textContent = 'INSERT COIN';
    elements.overlayTitle.textContent = 'Ready?';
    elements.overlayCopy.textContent = "Collect the glow. Don't hit the edge.";
    elements.startButton.innerHTML = '<span class="button-icon" aria-hidden="true">▶</span><span>Start game</span>';
  } else if (state.status === 'paused') {
    elements.status.textContent = 'PAUSED';
    elements.overlayKicker.textContent = 'TAKE A BREATHER';
    elements.overlayTitle.textContent = 'Paused';
    elements.overlayCopy.textContent = 'Your run is right where you left it.';
    elements.startButton.innerHTML = '<span class="button-icon" aria-hidden="true">▶</span><span>Resume game</span>';
  } else {
    elements.status.textContent = state.won ? 'BOARD CLEARED' : 'RUN ENDED';
    elements.overlayKicker.textContent = state.won ? 'PERFECT RUN' : 'NICE TRY';
    elements.overlayTitle.textContent = state.won ? 'Board cleared' : 'Game over';
    elements.overlayCopy.textContent = state.won ? 'You filled the whole field.' : 'One more run? You have got this.';
    elements.finalScore.innerHTML = `FINAL SCORE<strong>${state.score}</strong>`;
    elements.startButton.innerHTML = '<span class="button-icon" aria-hidden="true">↻</span><span>Play again</span>';
  }
}
