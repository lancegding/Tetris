import { createShuffledBag, getShape } from "./tetrominoes";
import { applyLineClear, createInitialScoreState } from "./scoring";
import { BOARD_WIDTH, createEmptyBoard } from "./types";
import type { ActivePiece, Board, GameState, Position, Rotation, TetrominoType } from "./types";

function cloneBoard(board: Board): Board {
  return board.map((row) => [...row]);
}

function spawnPosition(): Position {
  return { x: 3, y: 0 };
}

function nextRotation(rotation: Rotation): Rotation {
  return ((rotation + 1) % 4) as Rotation;
}

function ensureQueue(queue: TetrominoType[], random = Math.random): TetrominoType[] {
  if (queue.length >= 7) {
    return queue;
  }
  return [...queue, ...createShuffledBag(random)];
}

export function pieceCells(piece: ActivePiece): Position[] {
  const shape = getShape(piece.type, piece.rotation);
  const cells: Position[] = [];
  for (let y = 0; y < shape.length; y += 1) {
    for (let x = 0; x < shape[y].length; x += 1) {
      if (shape[y][x]) {
        cells.push({ x: piece.position.x + x, y: piece.position.y + y });
      }
    }
  }
  return cells;
}

export function collides(board: Board, piece: ActivePiece): boolean {
  return pieceCells(piece).some((cell) => {
    if (cell.x < 0 || cell.x >= BOARD_WIDTH) return true;
    if (cell.y >= board.length) return true;
    if (cell.y < 0) return false;
    return board[cell.y][cell.x] !== 0;
  });
}

function spawnPiece(queue: TetrominoType[]): { piece: ActivePiece; queue: TetrominoType[] } {
  const [type, ...rest] = queue;
  return {
    piece: { type, rotation: 0, position: spawnPosition() },
    queue: rest
  };
}

function lockPiece(board: Board, piece: ActivePiece): Board {
  const copy = cloneBoard(board);
  for (const cell of pieceCells(piece)) {
    if (cell.y >= 0 && cell.y < copy.length && cell.x >= 0 && cell.x < copy[cell.y].length) {
      copy[cell.y][cell.x] = piece.type;
    }
  }
  return copy;
}

function clearLines(board: Board): { board: Board; cleared: number } {
  const keptRows = board.filter((row) => row.some((cell) => cell === 0));
  const cleared = board.length - keptRows.length;
  while (keptRows.length < board.length) {
    keptRows.unshift(Array.from({ length: BOARD_WIDTH }, () => 0));
  }
  return { board: keptRows, cleared };
}

export function createInitialState(highScore = 0): GameState {
  const seededQueue = createShuffledBag();
  const { piece, queue } = spawnPiece(seededQueue);
  return {
    board: createEmptyBoard(),
    activePiece: piece,
    nextQueue: ensureQueue(queue),
    holdPiece: null,
    holdUsed: false,
    phase: "playing",
    scoreState: createInitialScoreState(),
    highScore
  };
}

export function tryMove(state: GameState, delta: Position): GameState {
  const candidate: ActivePiece = {
    ...state.activePiece,
    position: {
      x: state.activePiece.position.x + delta.x,
      y: state.activePiece.position.y + delta.y
    }
  };
  if (collides(state.board, candidate)) {
    return state;
  }
  return { ...state, activePiece: candidate };
}

export function tryRotate(state: GameState): GameState {
  const rotated: ActivePiece = { ...state.activePiece, rotation: nextRotation(state.activePiece.rotation) };
  const kicks = [0, -1, 1, -2, 2];
  for (const kick of kicks) {
    const candidate = { ...rotated, position: { x: rotated.position.x + kick, y: rotated.position.y } };
    if (!collides(state.board, candidate)) {
      return { ...state, activePiece: candidate };
    }
  }
  return state;
}

export function stepAndLockIfNeeded(state: GameState): GameState {
  const descended = tryMove(state, { x: 0, y: 1 });
  if (descended !== state) {
    return descended;
  }

  const lockedBoard = lockPiece(state.board, state.activePiece);
  const { board, cleared } = clearLines(lockedBoard);
  const scoreState = applyLineClear(state.scoreState, cleared);
  const queue = ensureQueue(state.nextQueue);
  const { piece, queue: afterSpawn } = spawnPiece(queue);
  const gameOver = collides(board, piece);

  return {
    ...state,
    board,
    activePiece: piece,
    nextQueue: ensureQueue(afterSpawn),
    holdUsed: false,
    phase: gameOver ? "gameOver" : state.phase,
    scoreState,
    highScore: Math.max(state.highScore, scoreState.score)
  };
}

export function hardDrop(state: GameState): GameState {
  let next = state;
  for (;;) {
    const moved = tryMove(next, { x: 0, y: 1 });
    if (moved === next) break;
    next = moved;
  }
  return stepAndLockIfNeeded(next);
}

export function holdSwap(state: GameState): GameState {
  if (state.holdUsed) return state;

  if (state.holdPiece === null) {
    const queue = ensureQueue(state.nextQueue);
    const { piece, queue: afterSpawn } = spawnPiece(queue);
    return {
      ...state,
      holdPiece: state.activePiece.type,
      activePiece: piece,
      nextQueue: ensureQueue(afterSpawn),
      holdUsed: true
    };
  }

  const swapped: ActivePiece = {
    type: state.holdPiece,
    rotation: 0,
    position: spawnPosition()
  };
  if (collides(state.board, swapped)) {
    return state;
  }
  return {
    ...state,
    holdPiece: state.activePiece.type,
    activePiece: swapped,
    holdUsed: true
  };
}
