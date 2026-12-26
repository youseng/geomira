import type { View } from './document';

/** Shared by opening a file, individual edits and the I7 invariant (ADR-0282). */
export function viewProblem({ viewport, frame, ask, note }: View): string | undefined {
  if (viewport !== undefined) {
    const { cx, cy, zoom } = viewport;
    if (![cx, cy, zoom].every(Number.isFinite) || zoom <= 0)
      return 'a viewport needs finite coordinates and a zoom > 0';
  }
  if (frame !== undefined) {
    if (viewport === undefined) return 'a view frame needs a viewport';
    if (![frame.width, frame.height].every((n) => Number.isFinite(n) && n > 0))
      return 'a view frame needs two finite sizes greater than zero';
  }
  // Count Unicode code points, including characters represented by a surrogate pair.
  if (ask !== undefined && Array.from(ask).length > 400)
    return 'a question can have at most 400 characters';
  if (note !== undefined && Array.from(note).length > 4000)
    return 'a private note can have at most 4000 characters';
  return undefined;
}
