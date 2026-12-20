/** ADR-0155. Unsigned lengths alone do not imply contact. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, n, near, other, REGISTRY } from '../../claims/test/helpers/build';
import type { FactData } from '../src/closure';
import { withFact } from '../src/confirm';
import { LONG_DERIVATION_COST } from '../src/explain';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';

const kinds = claimKindRegistry();
type Variant =
  | 'ordinary'
  | 'opposite'
  | 'free'
  | 'unmarked'
  | 'repeated'
  | 'moved'
  | 'without'
  | 'radius'
  | 'different';
function pair(x: number, y: number, k: number, v: Variant = 'ordinary') {
  const f = new Figure()
    .point('B', x, y)
    .point('A', x + 9 * k, y)
    .point('T', x, y + 12 * k);
  if (v === 'free') f.point('F', x + 4 * k, y);
  else f.def('F', 'homothety', 'A', 'B', n(v === 'opposite' ? '-4/9' : '4/9'));
  const s = c('dist', 'B', 'A'),
    t = c('dist', 'F', 'B');
  const r = c('sqrt', k < 0 ? c('mul', t, s) : c('mul', s, t));
  if (v === 'moved') f.point('U', x + k, y);
  f.def('w', 'circle', v === 'moved' ? 'U' : 'B', v === 'radius' ? n(6 * Math.abs(k)) : r)
    .def('l', 'line', 'T', 'B')
    .def('P', 'intersect', 'w', 'l', near('T'))
    .def('Q', 'intersect', 'w', 'l', other('P'))
    .def('s', 'segment', 'Q', 'B')
    .def('u', 'circumcircle', 'A', 'F', 'P');
  if (v === 'unmarked') f.point('R', x, y - 6 * k);
  if (v !== 'without')
    f.def(
      'v',
      'circumcircle',
      'A',
      v === 'different' ? 'B' : 'F',
      v === 'repeated' ? 'P' : v === 'unmarked' ? 'R' : 'Q',
    );
  return f;
}
function relation(f: Figure, kind: string, ...labels: string[]): FactData {
  return { kind, args: labels.map((a) => ({ id: f.id(a) })) };
}
function at(f: Figure, t: FactData) {
  const test = withFact(f.doc, t);
  return evalClaim(test.doc, test.id, REGISTRY);
}
function read(f: Figure, extra: FactData[] = []) {
  return drain(knowledgeSteps(f.doc, REGISTRY, kinds, { extra }));
}

it('recognizes the two tangents in either order on the same carrier, with all premises', () => {
  const rng = createRng(15501);
  for (let i = 0; i < 60; i++) {
    const k = (i % 2 ? -1 : 1) * (1 + rng.nextInt(15));
    const f = pair(rng.nextInt(33) - 16, rng.nextInt(27) - 13, k);
    const known = read(f);
    for (const [a, b] of [
      ['l', 'u'],
      ['v', 'l'],
      ['u', 's'],
      ['s', 'v'],
    ] as const) {
      const goal = relation(f, 'tangent', a, b);
      expect(at(f, goal)).toEqual({ value: 'true', rung: 'exact over Q' });
      const d = known.explain(goal);
      expect(known.derives(goal)).toBe('incidence');
      expect(d?.parents).toEqual([]);
      expect(d?.steps.at(-1)?.rule).toMatch(/secant/i);
      expect(d?.steps.some((s) => s.rule.includes('distinct circles'))).toBe(true);
      expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
    }
  }
}, 60000);

it('uses actual secant collinearity with its shown source even if a free point happens to lie on it', () => {
  const f = pair(3, 6, -1, 'free');
  const goal = relation(f, 'tangent', 'l', 'u');
  const line = { ...relation(f, 'collinear', 'A', 'B', 'F'), key: 'secant' };
  expect(at(f, goal).value).toBe('true');
  expect(at(f, line).value).toBe('true');
  expect(read(f).explain(goal)).toBeUndefined();
  expect(read(f, [line]).explain(goal)?.parents).toEqual(['secant']);
});
it('the absolute product across opposite rays gives one circle, with a chord instead of a tangent', () => {
  const rng = createRng(15502);
  for (let i = 0; i < 36; i++) {
    const f = pair(
      rng.nextInt(9),
      rng.nextInt(9),
      (1 + rng.nextInt(15)) * (i % 2 ? 1 : -1),
      'opposite',
    );
    const known = read(f);
    for (const w of ['u', 'v']) {
      const goal = relation(f, 'tangent', 's', w);
      expect(at(f, goal)).toEqual({ value: 'false', rung: 'exact over Q' });
      expect(known.explain(goal)).toBeUndefined();
      expect(known.derives(goal)).toBeUndefined();
    }
  }
});
it('requires the product, its center, both intersections and both circles with the same chord', () => {
  for (const v of ['unmarked', 'repeated', 'moved', 'without', 'radius', 'different'] as const) {
    const f = pair(3, 4, 2, v);
    const goal = relation(f, 'tangent', 's', 'u');
    expect(at(f, goal).value).toBe(v === 'moved' ? 'false' : 'true');
    expect(read(f).explain(goal)).toBeUndefined();
  }
});

it('keeps the direct secant and center premises when another name becomes the representative', () => {
  const f = new Figure()
    .point('A', 9, 0)
    .point('B', 0, 0)
    .point('T', 0, 12)
    .point('C', 4, 4)
    .point('X', 7, 2)
    .point('Y', 3, 7)
    .point('Z', 4, 8)
    .def('F', 'foot', 'C', 'A', 'B')
    .def('w', 'circle', 'B', c('sqrt', c('mul', c('dist', 'B', 'A'), c('dist', 'B', 'F'))))
    .def('P', 'intersect', 'w', c('line', 'B', 'T'), near('T'))
    .def('Q', 'intersect', 'w', c('line', 'B', 'T'), other('P'))
    .def('s', 'segment', 'Q', 'B')
    .def('u', 'circumcircle', 'A', 'F', 'P')
    .def('v', 'circumcircle', 'A', 'F', 'Q')
    .def('M', 'midpoint', 'P', 'Q')
    .def('l', 'line', 'B', 'T')
    .def('z', 'line', 'A', 'B');
  const k = read(f);
  for (const l of ['l', 's'])
    for (const w of ['u', 'v']) {
      const goal = relation(f, 'tangent', l, w);
      expect(at(f, goal)).toEqual({ value: 'true', rung: 'exact over Q' });
      expect(k.explain(goal)?.cost).toBeLessThan(LONG_DERIVATION_COST);
    }
});

/** Reflect just the vertical coordinate. Vary the rational secant angle
 * and the ratio of the two distances independently (ADR-0179). */
it('checks oblique signed power in both orientations', () => {
  const rng = createRng(17901);
  for (const [a, b] of [
    [3, 4],
    [5, 12],
    [-8, 15],
  ] as const)
    for (const sign of [-1, 1])
      for (const direction of [-1, 1])
        for (let i = 0; i < 6; i++) {
          const x = rng.nextInt(7),
            y = rng.nextInt(17);
          const v = 1 + rng.nextInt(4),
            u = v + 1 + i;
          const f = new Figure()
            .point('B', x, y)
            .point('A', x + u * u, y)
            .point('T', x + a, y + sign * b)
            .def('F', 'homothety', 'A', 'B', n(String(direction * v * v) + '/' + String(u * u)))
            .def('w', 'circle', 'B', c('sqrt', c('mul', c('dist', 'B', 'A'), c('dist', 'F', 'B'))))
            .def('l', 'line', 'B', 'T')
            .def('P', 'intersect', 'l', 'w', near('T'))
            .def('Q', 'intersect', 'l', 'w', other('P'))
            .def('u', 'circumcircle', 'A', 'F', 'P')
            .def('v', 'circumcircle', 'A', 'F', 'Q');
          const k = read(f);
          for (const w of ['u', 'v']) {
            const goal = relation(f, 'tangent', 'l', w);
            expect(at(f, goal)).toEqual({
              value: direction === 1 ? 'true' : 'false',
              rung: 'exact over Q',
            });
            expect(!!k.explain(goal)).toBe(direction === 1);
            expect(!!k.derives(goal)).toBe(direction === 1);
          }
        }
}, 60000);
