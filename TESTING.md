# Testing the Tetris app

## Run locally

```bash
cd "/Users/lanceding/Desktop/Personal Coding Projects/Project 1"
npm install
npm run dev
```

Open the URL Vite prints (usually **http://localhost:5173**).

## Smoke test

- Board, Next, and Hold canvases render.
- Score, Level, Lines, and Best show numbers (Best may be 0 or a saved value).
- Status shows **Playing** and pieces fall on their own.

## Controls

- **Left / Right** — move
- **Down** — soft drop
- **Up** or **X** — rotate
- **Space** — hard drop
- **C** — hold
- **P** — pause / resume
- **R** — restart

Try each once while **Playing** and confirm the piece responds.

## Pause

1. Start a game; let a piece be mid-air.
2. Press **P**.
   - Status shows pause text and **PAUSED** overlay on the board.
   - Pieces stop falling (gravity frozen).
3. Press **P** again.
   - Overlay and pause styling go away; falling continues without a burst of catch-up drops.
4. While paused, try **Left / Right / Rotate** — they should not move the piece.
5. While paused, press **R** — game restarts; pause is cleared.

## Game over and restart

- Play until the stack blocks the spawn.
- Confirm **Game Over** status and that gravity stops.
- **R** starts a fresh game.

## High score persistence

- Play until the score beats **Best**.
- Reload the page (**Cmd+R** on macOS).
- **Best** should still show the higher value (local storage).

## Automated tests

```bash
npm run test
```

Runs Vitest on game logic (e.g. rules); it does not drive the browser UI.

## Production build (optional)

```bash
npm run build
npm run preview
```

Open the preview URL and repeat a quick **P** pause/resume check.
