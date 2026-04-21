# Tetris Game

Browser-based Tetris built with TypeScript and a deterministic game engine.

## Features

- 10x20 playfield with 7-bag tetromino generation
- Movement, rotation with simple wall kicks, soft/hard drop
- Line clears, score, level progression, increasing gravity speed
- Next queue preview, hold piece (one hold per drop), pause, restart
- Game over detection and persistent high score in local storage

## Controls

- Left / Right Arrow: move
- Down Arrow: soft drop
- Up Arrow or X: rotate clockwise
- Space: hard drop
- C: hold/swap
- P: pause/resume
- R: restart

## Run

1. Install dependencies:
   - `npm install`
2. Start local dev server:
   - `npm run dev`
3. Build production assets:
   - `npm run build`
4. Preview production build:
   - `npm run preview`

## Tests

- Run test suite:
  - `npm run test`

## Manual Playtest Checklist

- Movement and collision feel correct near walls/floor.
- Rotation works in tight spaces with kick fallback.
- Hard drop locks and immediately spawns next piece.
- Hold works once per drop and resets after lock.
- Score/level/lines update correctly on 1/2/3/4-line clears.
- Pause blocks gameplay ticks and restart resets game state.
- High score persists after reloading the page.
# Project-1
# Project-1
