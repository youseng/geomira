/** ADR-0222. A doubled direction alone does not identify the perpendicular. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { Figure, REGISTRY } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { statement } from './configuration-library-helpers';

const kinds = claimKindRegistry();

function crossing(x: number, y: number, s: number, u: number, v: number) {
  const f = new Figure()
    .point('X', x, y)
    .point('A', x + 3 * s, y + 4 * s)
    .point('B', x + 3 * s, y - 4 * s)
    .point('P', x + 7 * s, y)
    .point('Q', x + u * s, y + v * s)
    .def('l', 'line', 'P', 'X')
    .def('m', 'line', 'X', 'Q');
  const bisects = (a: string) => statement(f, ['dangle', 1, 'A', 'X', a, a, 'X', 'B']);
  const left = bisects('P'),
    right = bisects('Q');
  const target = statement(f, ['perpendicular', 'l', 'm']);
  const known = (...extra: (typeof left)[]) =>
    drain(knowledgeSteps(f.doc, REGISTRY, kinds, { extra }));
  const verify = (fact: typeof left) => {
    const w = withFact(f.doc, fact);
    return evalClaim(w.doc, w.id, REGISTRY);
  };
  return { f, known, verify, left, right, target };
}

it('distinguishes two bisector lines by a witnessed crossing in either orientation', () => {
  const rng = createRng(31797);
  for (let i = 0; i < 48; i++) {
    const d = i % 2 === 0 ? -1 : 1;
    const { known, verify, left, right, target } = crossing(
      rng.nextInt(25),
      rng.nextInt(25),
      1 + rng.nextInt(7),
      0,
      d * (1 + rng.nextInt(12)),
    );
    expect(verify(left).value).toBe('true');
    expect(verify(right).value).toBe('true');
    expect(verify(target)).toEqual({ value: 'true', rung: 'exact over Q' });
    const k = known(right, left);
    const route = k.explain(target);
    expect(route?.parents.slice().sort()).toEqual([left.key, right.key].sort());
    expect(route?.steps.map((x) => x.rule)).toContain('Orientation in this drawing');
    expect(k.derives(target)).toBe('angles');
    expect(known(left).explain(target)).toBeUndefined();
    expect(known(right).explain(target)).toBeUndefined();
  }
});

it('refuses two parallel bisectors even with two correct doubled-angle rows', () => {
  for (const x of [12, -4]) {
    const { known, verify, left, right, target } = crossing(6, 2, 1, x, 0);
    expect(verify(left).value).toBe('true');
    expect(verify(right).value).toBe('true');
    expect(verify(target).value).toBe('false');
    const k = known(left, right);
    expect(k.derives(target)).toBeUndefined();
    expect(k.explain(target)).toBeUndefined();
  }
});

it('uses the strict half-turn of a sum or difference to select the right angle', () => {
  const rng = createRng(63591);
  for (let i = 0; i < 36; i++) {
    const u = 2 + rng.nextInt(15),
      v = 1 + rng.nextInt(15);
    const large = i % 2 === 0;
    const f = new Figure()
      .point('X', 0, 0)
      .point('A', u, v)
      .point('B', u, -v)
      .point('P', large ? -5 : 5, 0)
      .point('Q', 0, large ? -7 : 7);
    const extra = ['P', 'Q'].map((a) => statement(f, ['dangle', 1, 'A', 'X', a, a, 'X', 'B']));
    const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds, { extra }));
    function check(kind: string, last: string, n: number, holds: boolean) {
      const t = statement(f, [kind, 'A', 'X', 'P', last, 'X', 'Q', n]);
      const w = withFact(f.doc, t);
      expect(evalClaim(w.doc, w.id, REGISTRY).value).toBe(holds ? 'true' : 'false');
      expect(!!k.derives(t)).toBe(holds);
      const d = k.explain(t);
      expect(!!d).toBe(holds);
      if (holds) {
        expect(d?.parents.slice().sort()).toEqual(extra.map((x) => x.key).sort());
        expect(d?.steps.map((s) => s.rule)).toContain('Choose the half-turn in this drawing');
      }
    }
    check('angle_sum', 'A', 90, !large);
    check('angle_sum', 'A', 270, large);
    check('angle_diff', 'B', 90, large);
    check('angle_diff', 'B', -90, !large);
  }
});

it('uses two angle bisectors and excludes a right angle before inferring alignment', () => {
  const rng = createRng(22907);
  for (let i = 0; i < 36; i++) {
    const d = i % 2 === 0 ? -1 : 1;
    const { f, known, verify, left, right } = crossing(
      rng.nextInt(31),
      rng.nextInt(31),
      d * (1 + rng.nextInt(7)),
      i % 3 === 0 ? -4 : 11,
      0,
    );
    for (const input of [left, right]) expect(verify(input).value).toBe('true');
    const k = known(left, right);
    const names = ['P', 'Q', 'X'];
    for (const first of names) {
      const goal = statement(f, ['collinear', first, ...names.filter((x) => x !== first)]);
      expect(verify(goal)).toEqual({ value: 'true', rung: 'exact over Q' });
      const route = k.explain(goal);
      expect(route?.parents.slice().sort()).toEqual([left.key, right.key].sort());
      expect(route?.steps.map((x) => x.rule)).toContain('Not a right angle in this drawing');
      expect(k.derives(goal)).toBe('angles');
    }
    const goal = statement(f, ['collinear', 'X', 'P', 'Q']);
    expect(known(left).explain(goal)).toBeUndefined();
    expect(known(right).explain(goal)).toBeUndefined();
  }
});

it('rejects the other bisector, collapsed rays and a displaced endpoint', () => {
  for (const [u, v] of [
    [0, 3],
    [0, -3],
    [0, 0],
    [1, 1],
  ] as const) {
    const { f, known, verify, left, right } = crossing(4, 7, 2, u, v);
    const goal = statement(f, ['collinear', 'X', 'P', 'Q']);
    const k = known(...(u === 0 && v !== 0 ? [left, right] : [left]));
    if (v) expect(verify(goal).value).toBe('false');
    expect(k.explain(goal)).toBeUndefined();
    expect(k.derives(goal)).toBeUndefined();
  }
});
