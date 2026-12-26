import { expect, it } from 'vitest';
import { crossings } from '../src/condition/domains';
import { allowed, circle } from '../src/condition/geometry';

const ctx = { scale: 4 };
const p = { x: 1, y: 1 };
const q = { x: -1, y: 1 };
const a = { ...circle({ x: 0, y: 0 }, Math.SQRT2), arc: { from: p, to: q } };
const b = { ...circle({ x: 0, y: 2 }, Math.SQRT2), arc: { from: { x: 1, y: 3 }, to: { ...p } } };

it('keeps the structural side of the other root when the known endpoint is excluded', () => {
  expect(crossings(a, { ...b, excluded: [p] }, ctx)).toEqual([{ p: q, side: 1 }]);
  expect(crossings(b, { ...a, excluded: [p] }, ctx)).toEqual([{ p: q, side: -1 }]);
  // Ordinary closed arcs and merely nearby endpoints still use the general solver.
  expect(crossings(a, b, ctx)).toHaveLength(2);
  const near = { x: 1 + Number.EPSILON, y: 1 };
  expect(crossings(a, { ...b, arc: { ...b.arc, to: near }, excluded: [near] }, ctx)).toHaveLength(
    2,
  );
});

it('two excluded common endpoints and an exact tangency leave no admissible solution', () => {
  const shared = { ...b, arc: { from: q, to: p }, excluded: [p, q] };
  const tangent = {
    ...circle({ x: 2, y: 2 }, Math.SQRT2),
    arc: { from: p, to: { x: 3, y: 1 } },
    excluded: [p],
  };
  for (const other of [shared, tangent]) {
    const roots = crossings(a, other, ctx);
    if (typeof roots === 'string') throw new Error(roots);
    expect(roots.filter((r) => allowed(other, r.p, ctx))).toEqual([]);
  }
});
