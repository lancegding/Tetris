export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;

export type CellValue = 0 | TetrominoType;
export type Board = CellValue[][];

export type TetrominoType = "I" | "O" | "T" | "S" | "Z" | "J" | "L";
export type Rotation = 0 | 1 | 2 | 3;

export interface Position {
  x: number;
  y: number;
}

export interface ActivePiece {
  type: TetrominoType;
  rotation: Rotation;
  position: Position;
}

export type GamePhase = "playing" | "paused" | "gameOver";

export interface ScoreState {
  score: number;
  level: number;
  lines: number;
}

export interface GameState {
  board: Board;
  activePiece: ActivePiece;
  nextQueue: TetrominoType[];
  holdPiece: TetrominoType | null;
  holdUsed: boolean;
  phase: GamePhase;
  scoreState: ScoreState;
  highScore: number;
}

export type Action =
  | { type: "tick" }
  | { type: "moveLeft" }
  | { type: "moveRight" }
  | { type: "softDrop" }
  | { type: "hardDrop" }
  | { type: "rotateCW" }
  | { type: "hold" }
  | { type: "togglePause" }
  | { type: "restart" };

export function createEmptyBoard(): Board {
  return Array.from({ length: BOARD_HEIGHT }, () => Array.from({ length: BOARD_WIDTH }, () => 0 as CellValue));
}
