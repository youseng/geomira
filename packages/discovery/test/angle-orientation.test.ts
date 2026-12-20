/** ADR-0160. A large displacement, even inside an unnamed term,
 * cannot decide a sign or supply a second intersection. */
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalClaim } from '@geomira/claims/eval-claim';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, n, q, REGISTRY } from '../../claims/test/helpers/build';
import type { FactData } from '../src/closure';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';

const kinds = claimKindRegistry();
const far = 18_000_000_000_000_000;
function read(f: Figure, extra: FactData[] = []) {
  return drain(knowledgeSteps(f.doc, REGISTRY, kinds, { extra }));
}
function check(f: Figure, kind: string, names: string, value = 'false'): FactData {
  const points = names.split(' ').map((x) => ({ id: f.id(x) }));
  const t = { kind, args: kind === 'dangle' ? [{ lit: q(1) }, ...points] : points };
  const w = withFact(f.doc, t);
  expect(evalClaim(w.doc, w.id, REGISTRY)).toEqual({ value, rung: 'exact over Q' });
  return t;
}
function refused(k: ReturnType<typeof read>, t: FactData) {
  expect(k.derives(t)).toBeUndefined();
  expect(k.explain(t)).toBeUndefined();
}

it('distinguishes opposite rays along one line after translation and reflection', () => {
  for (const d of [0, far, 20_000_000_000_000_000])
    for (const sign of [1, -1]) {
      const f = new Figure()
        .point('B', d, d)
        .point('A', d + 32, d + 20 * sign)
        .point('C', d + 40, d + 24 * sign)
        .def('D', 'homothety', 'C', 'B', n('-1/3'));
      refused(read(f), check(f, 'angle_eq', 'A B C A B D'));
    }
});

it('a cancelled inline displacement cannot reverse a directed angle', () => {
  for (const h of [100, far]) {
    const f = new Figure()
      .point('A', 400, 500)
      .point('B', 3600, 2500)
      .point('C', 6780, 4532)
      .point('D', 0, 0)
      .point('E', 32, 20)
      .point('J', 1, 1)
      .point('P', '107/5', '992/75');
    const H = c('homothety', 'J', 'D', n(h));
    f.def('F', 'translate', c('translate', 'P', 'D', H), H, 'D');
    const k = read(f, [check(f, 'angle_eq', 'B A C E D F', 'true')]);
    refused(k, check(f, 'dangle', 'B A C E D F'));
    if (h === 100)
      expect(k.explain(check(f, 'dangle', 'B A C F D E', 'true'))?.rule).toBe('angles');
  }
});

it('a second name for the intersection cannot identify two transverse carriers', () => {
  for (const h of [100, far]) {
    const f = new Figure()
      .point('O', 0, 0)
      .point('X', 1, 0)
      .point('Y', 0, 1)
      .point('A', 3, 4)
      .def('G', 'homothety', 'X', 'O', n(h))
      .def('H', 'homothety', 'Y', 'O', n(h))
      .def('l', 'line', 'G', 'A')
      .def('m', 'line', 'H', 'A')
      .def('B', 'intersect', 'l', 'm');
    check(f, 'equal', 'A B', 'true');
    const k = read(f);
    refused(k, check(f, 'collinear', 'G A H'));
    expect(k.closure.apart('#' + String(f.id('A')), '#' + String(f.id('B')))).toBe(false);
  }
});
it('the intersection of the two legs of a right angle cannot bisect the hypotenuse', () => {
  for (const h of [100, far]) {
    const f = new Figure()
      .point('A', 3, 4)
      .point('X', 4, 4)
      .def('Y', 'rotate', 'X', 'A', n(90))
      .def('G', 'homothety', 'X', 'A', n(h))
      .def('l', 'line', 'G', 'A')
      .def('m', 'line', 'Y', 'A')
      .def('B', 'intersect', 'l', 'm');
    check(f, 'equal', 'A B', 'true');
    refused(read(f), check(f, 'collinear', 'A X Y'));
  }
});
it('keeps angle transfer on well-resolved copies in both orientations', () => {
  const rng = createRng(16001);
  for (let i = 0; i < 50; i++) {
    const x = rng.nextInt(101),
      y = rng.nextInt(101),
      u = 1 + rng.nextInt(22),
      v = 1 + rng.nextInt(22);
    const f = new Figure()
      .point('A', x, y)
      .point('B', x + u, y)
      .point('C', x + 1, y + v)
      .point('D', x + 100, y)
      .point('E', x + 100 + 2 * u, y)
      .point('F', x + 102, y + (i % 2 === 0 ? 2 : -2) * v);
    const k = read(f, [check(f, 'angle_eq', 'B A C E D F', 'true')]);
    const yes = i % 2 === 0 ? 'E D F' : 'F D E',
      no = i % 2 === 0 ? 'F D E' : 'E D F';
    expect(k.explain(check(f, 'dangle', 'B A C ' + yes, 'true'))?.rule).toBe('angles');
    refused(k, check(f, 'dangle', 'B A C ' + no));
  }
});
it('narrow but transverse directions at a shared point cannot force a common line', () => {
  for (const v of ['1/12000000', '1/14000000'])
    for (const h of [200, 250, 300]) {
      const f = new Figure()
        .point('A', 3, 4)
        .point('X', 4, 5)
        .def('w', 'circle', 'A', 'X')
        .def('Y', 'on', 'w', n(1), n(v))
        .def('G', 'homothety', 'X', 'A', n(h))
        .def('H', 'homothety', 'Y', 'A', n(-h))
        .def('l', 'line', 'G', 'A')
        .def('m', 'line', 'H', 'A')
        .def('B', 'intersect', 'l', 'm');
      check(f, 'equal', 'A B', 'true');
      const k = read(f);
      refused(k, check(f, 'collinear', 'G A H'));
      expect(k.closure.apart('#' + String(f.id('A')), '#' + String(f.id('B')))).toBe(false);
    }
});
it('a synthetic concurrence at an existing mark supplies no second point', () => {
  const f = new Figure()
    .point('A', 3, 4)
    .point('X', 4, 4)
    .point('Z', 2, 2)
    .def('Y', 'rotate', 'X', 'A', n(90))
    .def('G', 'homothety', 'X', 'A', n(far))
    .def('l', 'line', 'G', 'A')
    .def('m', 'line', 'Y', 'A')
    .def('n', 'line', 'Z', 'A');
  const k = read(f, [check(f, 'concurrent', 'l m n', 'true')]);
  refused(k, check(f, 'collinear', 'A X Y'));
});
it('an inline intersection at an existing mark supplies no second point', () => {
  const f = new Figure()
    .point('A', 3, 4)
    .point('X', 4, 4)
    .point('Z', 2, 2)
    .def('Y', 'rotate', 'X', 'A', n(90))
    .def('G', 'homothety', 'X', 'A', n(far))
    .def('l', 'line', 'G', 'A')
    .def('m', 'line', 'Y', 'A')
    .def('n', 'line', 'Z', c('intersect', 'l', 'm'));
  refused(read(f), check(f, 'collinear', 'A X Y'));
});
it('a lost second crossing cannot supply an erroneous secant to a power relation', () => {
  const f = new Figure()
    .point('P', 3, 4)
    .point('X', 4, 5)
    .point('O', 3, 3)
    .def('w', 'circle', 'O', 'X')
    .def('Y', 'on', 'w', n(1), n('1/12000000'))
    .def('G', 'homothety', 'X', 'P', n(1000))
    .def('H', 'homothety', 'Y', 'P', n(-1000))
    .def('l', 'line', 'G', 'P')
    .def('m', 'line', 'H', 'P')
    .def('B', 'intersect', 'l', 'm')
    .def('D', 'on', 'w', n(3), n(2))
    .def('E', 'other', c('line', 'P', 'D'), 'w', 'D');
  check(f, 'equal', 'P B', 'true');
  refused(read(f), check(f, 'collinear', 'G P H'));
});
