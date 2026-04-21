const HIGH_SCORE_KEY = "tetris.highScore";

export function loadHighScore(): number {
  const raw = localStorage.getItem(HIGH_SCORE_KEY);
  const value = raw ? Number(raw) : 0;
  return Number.isFinite(value) ? Math.max(0, value) : 0;
}

export function saveHighScore(score: number): void {
  localStorage.setItem(HIGH_SCORE_KEY, String(Math.max(0, Math.floor(score))));
}
