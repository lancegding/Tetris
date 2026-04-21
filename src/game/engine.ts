import { gravityMsForLevel } from "./scoring";
import { createInitialState, hardDrop, holdSwap, stepAndLockIfNeeded, tryMove, tryRotate } from "./rules";
import type { Action, GameState } from "./types";

export function reduceGameState(state: GameState, action: Action): GameState {
  if (action.type === "restart") {
    return createInitialState(state.highScore);
  }

  if (action.type === "togglePause") {
    if (state.phase === "gameOver") return state;
    return { ...state, phase: state.phase === "paused" ? "playing" : "paused" };
  }

  if (state.phase !== "playing") {
    return state;
  }

  switch (action.type) {
    case "tick":
    case "softDrop":
      return stepAndLockIfNeeded(state);
    case "moveLeft":
      return tryMove(state, { x: -1, y: 0 });
    case "moveRight":
      return tryMove(state, { x: 1, y: 0 });
    case "rotateCW":
      return tryRotate(state);
    case "hardDrop":
      return hardDrop(state);
    case "hold":
      return holdSwap(state);
    default:
      return state;
  }
}

export class GameEngine {
  private state: GameState;

  constructor(initialHighScore = 0) {
    this.state = createInitialState(initialHighScore);
  }

  getState(): GameState {
    return this.state;
  }

  dispatch(action: Action): GameState {
    this.state = reduceGameState(this.state, action);
    return this.state;
  }

  getGravityMs(): number {
    return gravityMsForLevel(this.state.scoreState.level);
  }
}
