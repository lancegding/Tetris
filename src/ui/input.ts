import type { Action } from "../game/types";

type Dispatch = (action: Action) => void;

export function bindControls(dispatch: Dispatch): () => void {
  const onKeyDown = (event: KeyboardEvent): void => {
    const key = event.key.toLowerCase();
    const action = keyToAction(key);
    if (!action) return;
    event.preventDefault();
    dispatch(action);
  };

  window.addEventListener("keydown", onKeyDown);
  return () => window.removeEventListener("keydown", onKeyDown);
}

function keyToAction(key: string): Action | null {
  switch (key) {
    case "arrowleft":
      return { type: "moveLeft" };
    case "arrowright":
      return { type: "moveRight" };
    case "arrowdown":
      return { type: "softDrop" };
    case "arrowup":
    case "x":
      return { type: "rotateCW" };
    case " ":
      return { type: "hardDrop" };
    case "c":
      return { type: "hold" };
    case "p":
      return { type: "togglePause" };
    case "r":
      return { type: "restart" };
    default:
      return null;
  }
}
