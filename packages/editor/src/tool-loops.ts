/** Repeating rows of a tool's form (ADR-0281): `repeat n` around rows that stand together. */
import type { DraftLoop, DraftStep, ToolDraft } from './tool-maker';

/** The rows with those after `at` in the same loop given a loop of their own. */
function split(steps: readonly DraftStep[], at: number): DraftStep[] {
  const key = steps[at]?.loop?.key;
  const free = Math.max(0, ...steps.map((s) => s.loop?.key ?? 0)) + 1;
  return steps.map((s, i) =>
    i > at && s.loop !== undefined && s.loop.key === key
      ? { ...s, loop: { key: free, times: s.loop.times } }
      : s,
  );
}

/**
 * Puts row `at` in a loop, that of the row beside it if it has one, or takes it out of its loop.
 * Taking out a row in the middle leaves two loops.
 */
export function toggleRepeat(d: ToolDraft, at: number): ToolDraft {
  const { steps } = d;
  const here = steps[at];
  if (here === undefined) return d;
  if (here.loop !== undefined) {
    const { loop, ...plain } = here;
    const apart = steps[at - 1]?.loop?.key === loop.key ? split(steps, at) : [...steps];
    return { ...d, steps: apart.map((s, i) => (i === at ? plain : s)) };
  }
  const key = Math.max(-1, ...steps.map((s) => s.loop?.key ?? -1)) + 1;
  const loop: DraftLoop = steps[at - 1]?.loop ?? steps[at + 1]?.loop ?? { key, times: '3' };
  return { ...d, steps: steps.map((s, i) => (i === at ? { ...s, loop } : s)) };
}

/** Changes how many times a loop runs. */
export function setTimes(d: ToolDraft, key: number, times: string): ToolDraft {
  return {
    ...d,
    steps: d.steps.map((s) => (s.loop?.key === key ? { ...s, loop: { ...s.loop, times } } : s)),
  };
}
