/** ADR-0169. Reflect a tangent at one intersection, then use the new tangent at another. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { Figure, REGISTRY } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { LONG_DERIVATION_COST } from '../src/explain';
import { statement } from './configuration-library-helpers';
import { read } from './ratio-helpers';

function threeLines(h: number, k: number, s: number, a: number, b: number, tilt = 0) {
  const f = new Figure();
  const point = (name: string, x: number, y: number) =>
    f.point(name, h + a * x - b * y, k + s * (b * x + a * y));
  point('O', 0, 0);
  point('R', 0, 3);
  point('A', -1, 3);
  point('P', 3, 3);
  point('Q', 3, -6);
  point('B', -1, -3 + tilt);
  f.def('w', 'circle', 'O', 'R')
    .def('l', 'line', 'A', 'P')
    .def('m', 'line', 'P', 'Q')
    .def('n', 'line', 'Q', 'B');
  const top = statement(f, ['tangent', 'l', 'w']);
  const bottom = statement(f, ['tangent', 'n', 'w']);
  const bisector = statement(f, ['dangle', 1, 'A', 'P', 'O', 'O', 'P', 'Q']);
  const goal = statement(f, ['dangle', 1, 'P', 'Q', 'O', 'O', 'Q', 'B']);
  return { f, top, bottom, bisector, goal };
}

it('uses three displayed hypotheses in both orientations, including oblique supporting lines', () => {
  const rng = createRng(16901);
  for (let i = 0; i < 48; i++) {
    const { f, top, bottom, bisector, goal } = threeLines(
      rng.nextInt(23),
      rng.nextInt(9),
      i % 2 ? 1 : -1,
      1 + rng.nextInt(6),
      rng.nextInt(10),
    );
    const extra = [top, bottom, bisector];
    for (const f0 of [...extra, goal]) {
      const w = withFact(f.doc, f0);
      expect(evalClaim(w.doc, w.id, REGISTRY)).toEqual({ value: 'true', rung: 'exact over Q' });
    }
    const d = read(f, extra).explain(goal);
    if (!d) throw Error('No second bisector');
    expect(d.cost).toBeLessThan(LONG_DERIVATION_COST);
    expect(new Set(d.parents)).toEqual(new Set(extra.map((x) => x.key)));
    const seen = new Set(d.parents);
    for (const row of d.steps) {
      for (const x of row.inputs) expect(seen.has(x)).toBe(true);
      expect(seen.has(row.output)).toBe(false);
      seen.add(row.output);
    }
    expect(d.steps.at(-1)?.output).toBe(goal.key);
    expect(d.steps.map((x) => x.rule)).toContain('Reflection in a bisector through the center');
  }
});
it('requires both original tangencies and a bisector through the actual center', () => {
  const { f, top, bottom, bisector, goal } = threeLines(0, 0, 1, 2, 3);
  const extra = [top, bottom, bisector];
  for (const e of extra)
    expect(
      read(
        f,
        extra.filter((x) => x !== e),
      ).explain(goal),
    ).toBeUndefined();
  // Z is numerically a point of the bisector line but is an independent
  // input. Its statement is true here and gives no fact about the center.
  f.point('Z', -6, 30);
  const wrong = statement(f, ['dangle', 1, 'A', 'P', 'Z', 'Z', 'P', 'Q']);
  const drawing = withFact(f.doc, wrong);
  expect(evalClaim(drawing.doc, drawing.id, REGISTRY).value).toBe('true');
  expect(read(f, [top, bottom, wrong]).explain(goal)).toBeUndefined();
  const bad = threeLines(0, 0, 1, 2, 3, 1);
  const test = withFact(bad.f.doc, bad.goal);
  expect(evalClaim(test.doc, test.id, REGISTRY).value).toBe('false');
  expect(read(bad.f, [bad.top, bad.bisector]).explain(bad.goal)).toBeUndefined();
});
