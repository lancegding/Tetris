import { getShape } from "../game/tetrominoes";
import { pieceCells } from "../game/rules";
import { BOARD_HEIGHT, BOARD_WIDTH } from "../game/types";
import type { Board, GameState, TetrominoType } from "../game/types";

const COLORS: Record<TetrominoType, string> = {
  I: "#38bdf8",
  O: "#facc15",
  T: "#c084fc",
  S: "#4ade80",
  Z: "#f87171",
  J: "#60a5fa",
  L: "#fb923c"
};

const EMPTY_COLOR = "#0f172a";
const GRID_COLOR = "#1e293b";

export interface RendererRefs {
  boardCanvas: HTMLCanvasElement;
  nextCanvas: HTMLCanvasElement;
  holdCanvas: HTMLCanvasElement;
  scoreEl: HTMLElement;
  levelEl: HTMLElement;
  linesEl: HTMLElement;
  highScoreEl: HTMLElement;
  statusEl: HTMLElement;
}

export class Renderer {
  private cellSize = 30;

  constructor(private refs: RendererRefs) {}

  render(state: GameState): void {
    this.drawBoard(state.board, state);
    this.drawPreview(this.refs.nextCanvas, state.nextQueue[0] ?? null);
    this.drawPreview(this.refs.holdCanvas, state.holdPiece);
    this.refs.scoreEl.textContent = String(state.scoreState.score);
    this.refs.levelEl.textContent = String(state.scoreState.level);
    this.refs.linesEl.textContent = String(state.scoreState.lines);
    this.refs.highScoreEl.textContent = String(state.highScore);
    this.refs.statusEl.textContent =
      state.phase === "playing" ? "Playing" : state.phase === "paused" ? "Paused — press P to resume" : "Game Over";
    this.refs.statusEl.className =
      state.phase === "paused" ? "is-paused" : state.phase === "gameOver" ? "is-game-over" : "";
  }

  private drawBoard(board: Board, state: GameState): void {
    const ctx = this.refs.boardCanvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = EMPTY_COLOR;
    ctx.fillRect(0, 0, this.refs.boardCanvas.width, this.refs.boardCanvas.height);

    for (let y = 0; y < BOARD_HEIGHT; y += 1) {
      for (let x = 0; x < BOARD_WIDTH; x += 1) {
        this.drawCell(ctx, x, y, board[y][x] === 0 ? null : board[y][x]);
      }
    }

    for (const cell of pieceCells(state.activePiece)) {
      if (cell.y >= 0) {
        this.drawCell(ctx, cell.x, cell.y, state.activePiece.type);
      }
    }

    if (state.phase === "paused") {
      const w = this.refs.boardCanvas.width;
      const h = this.refs.boardCanvas.height;
      ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "bold 22px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("PAUSED", w / 2, h / 2 - 12);
      ctx.font = "14px system-ui, sans-serif";
      ctx.fillStyle = "#94a3b8";
      ctx.fillText("Press P to continue", w / 2, h / 2 + 14);
    }
  }

  private drawCell(ctx: CanvasRenderingContext2D, x: number, y: number, type: TetrominoType | null): void {
    const px = x * this.cellSize;
    const py = y * this.cellSize;
    ctx.fillStyle = type ? COLORS[type] : EMPTY_COLOR;
    ctx.fillRect(px, py, this.cellSize, this.cellSize);
    ctx.strokeStyle = GRID_COLOR;
    ctx.strokeRect(px, py, this.cellSize, this.cellSize);
  }

  private drawPreview(canvas: HTMLCanvasElement, piece: TetrominoType | null): void {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = EMPTY_COLOR;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (!piece) return;

    const shape = getShape(piece, 0);
    const size = 24;
    for (let y = 0; y < shape.length; y += 1) {
      for (let x = 0; x < shape[y].length; x += 1) {
        if (!shape[y][x]) continue;
        ctx.fillStyle = COLORS[piece];
        ctx.fillRect(x * size + 12, y * size + 12, size, size);
        ctx.strokeStyle = GRID_COLOR;
        ctx.strokeRect(x * size + 12, y * size + 12, size, size);
      }
    }
  }
}
