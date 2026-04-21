import { describe, expect, it } from "vitest";

import { applyLineClear, gravityMsForLevel } from "../scoring";
import { createInitialState, holdSwap, tryMove } from "../rules";

describe("rules", () => {
  it("moves piece left when space exists", () => {
    const state = createInitialState();
    const moved = tryMove(state, { x: -1, y: 0 });
    expect(moved.activePiece.position.x).toBe(state.activePiece.position.x - 1);
  });

  it("allows hold once until lock", () => {
    const state = createInitialState();
    const held = holdSwap(state);
    expect(held.holdPiece).toBe(state.activePiece.type);
    const second = holdSwap(held);
    expect(second).toBe(held);
  });
});

describe("scoring", () => {
  it("updates line clears and score", () => {
    const next = applyLineClear({ score: 0, level: 1, lines: 0 }, 2);
    expect(next.lines).toBe(2);
    expect(next.score).toBe(300);
    expect(next.level).toBe(1);
  });

  it("increases speed by level", () => {
    expect(gravityMsForLevel(5)).toBeLessThan(gravityMsForLevel(1));
  });
});
