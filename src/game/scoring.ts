import type { ScoreState } from "./types";

/** Base points for 0–4 lines cleared in one lock (index = line count). */
const LINE_CLEAR_POINTS = [0, 100, 300, 500, 800];

export function createInitialScoreState(): ScoreState {
  return { score: 0, level: 1, lines: 0 };
}

/**
 * Updates cumulative lines, level, and score after a clear.
 * Level rises every 10 total lines; points use the level *before* this clear.
 */
export function applyLineClear(scoreState: ScoreState, clearedLines: number): ScoreState {
  const safeClears = Math.max(0, Math.min(4, clearedLines));
  const lines = scoreState.lines + safeClears;
  const level = Math.floor(lines / 10) + 1;
  const score = scoreState.score + LINE_CLEAR_POINTS[safeClears] * scoreState.level;
  return { score, level, lines };
}

/** Milliseconds between gravity steps; speeds up with level, floored at 90ms. */
export function gravityMsForLevel(level: number): number {
  const next = Math.max(1, level);
  return Math.max(90, 850 - (next - 1) * 70);
}
