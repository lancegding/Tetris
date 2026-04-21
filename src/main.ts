import "./styles.css";

import { GameEngine } from "./game/engine";
import { bindControls } from "./ui/input";
import { Renderer } from "./ui/render";
import { loadHighScore, saveHighScore } from "./ui/storage";

function must<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) {
    throw new Error(`Missing element: ${id}`);
  }
  return el as T;
}

const engine = new GameEngine(loadHighScore());
const renderer = new Renderer({
  boardCanvas: must<HTMLCanvasElement>("board"),
  nextCanvas: must<HTMLCanvasElement>("next"),
  holdCanvas: must<HTMLCanvasElement>("hold"),
  scoreEl: must("score"),
  levelEl: must("level"),
  linesEl: must("lines"),
  highScoreEl: must("high-score"),
  statusEl: must("status")
});

bindControls((action) => {
  const prevHigh = engine.getState().highScore;
  const next = engine.dispatch(action);
  renderer.render(next);
  if (next.highScore !== prevHigh) {
    saveHighScore(next.highScore);
  }
});

let last = performance.now();
let accumulator = 0;

function frame(now: number): void {
  const dt = now - last;
  last = now;
  accumulator += dt;

  const step = engine.getGravityMs();
  while (accumulator >= step) {
    const prevHigh = engine.getState().highScore;
    const next = engine.dispatch({ type: "tick" });
    if (next.highScore !== prevHigh) {
      saveHighScore(next.highScore);
    }
    accumulator -= step;
  }

  renderer.render(engine.getState());
  requestAnimationFrame(frame);
}

renderer.render(engine.getState());
requestAnimationFrame(frame);
