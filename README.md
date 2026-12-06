# Neon Snake

A complete browser-based Snake game built with HTML, CSS, vanilla JavaScript modules, and the Canvas API. No build step or external JavaScript dependencies are required.

## Run locally

Open `index.html` in a modern browser, or serve this folder over HTTP:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000` from this project directory.

## Controls

- Arrow keys or WASD: steer
- Space: pause or resume
- On-screen directional pad: touch devices
- Choose Easy, Medium, or Hard before or during a run

Food increases the score and gradually raises the game speed. The personal best is stored in browser local storage. Eating and game-over sounds are synthesized with the Web Audio API.

## Project structure

```text
snake-game/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── game.js
│   ├── snake.js
│   ├── food.js
│   └── controls.js
├── assets/
│   └── images/
└── README.md
```
