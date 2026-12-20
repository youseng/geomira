/** ADR-0248. A projection can repeat an earlier auxiliary point. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, REGISTRY } from '../../claims/test/helpers/build';
import { asFact, withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { explain, LONG_DERIVATION_COST } from '../src/explain';
import { ProbePool } from '../src/probe-pool';
import { drain } from '../src/ticking';

const kinds = claimKindRegistry();

function check(f: Figure, p: string, a: string, b: string, premises: string[][]) {
  const pool = new ProbePool(f.doc, REGISTRY);
  const spec = kinds.get('on');
  if (!spec) throw new Error('on');
  const x = pool.add(f.expr(c('foot', p, a, b)));
  const args = [{ id: x }, { id: f.id('w') }];
  const target = asFact(pool.candidate(spec, args));
  const extra = premises.map(([kind, ...rest]) => ({
    key: [kind, ...rest].join('-'),
    kind: kind ?? '',
    args: rest.map((k) => ({ id: f.id(k) })),
  }));
  const k = drain(knowledgeSteps(pool.document(), REGISTRY, kinds, { extra }));
  const w = withFact(f.doc, target);
  const result = evalClaim(w.doc, w.id, REGISTRY);
  const d = explain(k, target, new Map([[target.key, args]]));
  if (d) {
    expect(result.value).toBe('true');
    const seen = new Set(d.parents);
    for (const step of d.steps) {
      for (const input of step.inputs) expect(seen.has(input)).toBe(true);
      seen.add(step.output);
    }
    expect(d.steps.at(-1)?.output).toBe(target.key);
  }
  return { d, result };
}

const on = ['on', 'Z', 'w'];
const line = ['collinear', 'H', 'A', 'B'];
function projection(h: number, s: number) {
  return new Figure()
    .point('P', 0, 7 * s)
    .point('O', 0, s)
    .point('K', s, s)
    .point('A', -4 * s, 0)
    .point('B', 3 * s, 0)
    .point('H', 2 * s, h)
    .def('w', 'circle', 'O', 'K')
    .def('Z', 'foot', 'P', 'A', 'B');
}
it('keeps the incidence and the collinearity behind a change of endpoints', () => {
  for (const s of [-8, -2, 1, 3, 11]) {
    const f = projection(0, s);
    const { d, result } = check(f, 'P', 'H', 'A', [on, line]);
    expect(result).toMatchObject({ value: 'true', rung: 'exact over Q' });
    expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
    expect(d?.parents.slice().sort()).toEqual(['collinear-H-A-B', 'on-Z-w']);
    expect(check(f, 'P', 'H', 'A', [on]).d).toBeUndefined();
    expect(check(f, 'P', 'H', 'A', [line]).d).toBeUndefined();
    const off = check(projection(s, s), 'P', 'H', 'A', [on]);
    expect(off.result.value).toBe('false');
    expect(off.d).toBeUndefined();
  }
});

function crossing(s: number, mirror: boolean, end = false) {
  const f = new Figure()
    .point('A', -5 * s, 0)
    .point('S', 11 * s, 8 * s)
    .point('T', end ? -2 * s : s, end ? 0 : 8 * s);
  if (mirror)
    f.point('U', 0, 5 * s)
      .point('V', 0, -5 * s)
      .def('w', 'circumcircle', 'A', 'U', 'V')
      .def('B', 'reflect', 'A', c('center', 'w'));
  else f.point('B', 5 * s, 0).def('w', 'diameter_circle', 'A', 'B');
  return f.def('Z', 'intersect', c('line', 'S', 'A'), c('line', 'B', 'T'));
}

it('reuses a crossing on a diameter circle in either order, including an antipodal reflection', () => {
  const rng = createRng(248);
  for (let i = 0; i < 48; i++) {
    const f = crossing((i % 2 ? -1 : 1) * (1 + rng.nextInt(11)), i % 4 < 2);
    for (const [p, a, b] of [
      ['T', 'A', 'S'],
      ['S', 'T', 'B'],
    ] as const) {
      const { d, result } = check(f, p, a, b, [on]);
      expect(result).toMatchObject({ value: 'true', rung: 'exact over Q' });
      expect(d?.parents).toEqual(['on-Z-w']);
      expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
      expect(check(f, p, a, b, []).d).toBeUndefined();
    }
  }
}, 60_000);

it('does not use a diameter endpoint or an unrelated point of the circle', () => {
  for (const f of [crossing(1, false, true), crossing(2, true, true)]) {
    const { d, result } = check(f, 'T', 'A', 'S', [on]);
    expect(result.value).toBe('false');
    expect(d).toBeUndefined();
  }
  const f = crossing(2, false).point('Q', 3, 6);
  expect(check(f, 'Q', 'A', 'S', [on]).d).toBeUndefined();
  expect(check(f, 'T', 'A', 'A', [on]).d).toBeUndefined();
});

it('requires the correct diameter, including actual membership of the reflected endpoint', () => {
  // A crossing (3,4) on the circle with center O and radius 5. The reflected
  // pair A, B is inside it. Their two lines therefore have no right angle.
  const f = new Figure()
    .point('O', 0, 0)
    .point('V', 0, 5)
    .point('A', -4, 0)
    .point('S', 10, 8)
    .point('T', 2, 8)
    .def('w', 'circle', 'O', 'V')
    .def('B', 'reflect', 'A', c('center', 'w'))
    .def('Z', 'intersect', c('line', 'S', 'A'), c('line', 'B', 'T'));
  const { d, result } = check(f, 'T', 'A', 'S', [on]);
  expect(result.value).toBe('false');
  expect(d).toBeUndefined();
});

it('cites the incidence with a named line when it changes the endpoints of a projection', () => {
  const incident = ['on', 'H', 'a'];
  for (const s of [-2, 1, 5]) {
    const f = projection(0, s).def('a', 'line', 'A', 'B');
    const { d, result } = check(f, 'P', 'H', 'A', [on, incident]);
    expect(result).toEqual({ value: 'true', rung: 'exact over Q' });
    expect(d?.parents.slice().sort()).toEqual(['on-H-a', 'on-Z-w']);
    expect(d?.steps.map((step) => step.rule)).toContain('Three points on one line');
    // H remains at the same position. The other incidence alone is not a reason.
    expect(check(f, 'P', 'H', 'A', [on]).d).toBeUndefined();
    expect(check(f, 'P', 'H', 'A', [incident]).d).toBeUndefined();
  }
});
