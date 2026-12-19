/** ADR-0159. The point predicate also represents ratios on circles,
 * where a general plane projectivity need not preserve them. */
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalClaim } from '@geomira/claims/eval-claim';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, n, q, REGISTRY } from '../../claims/test/helpers/build';
import type { FactData } from '../src/closure';
import { find } from '../src/find';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';

const kinds = claimKindRegistry();
const names = ['A', 'B', 'C', 'D'];
const images = ['X', 'Y', 'Z', 'W'];
function quad(f: Figure, kind: string, points: string[], k = '-1'): FactData {
  const args = points.map((p) => ({ id: f.id(p) }));
  return { kind, args: kind === 'harmonic' ? args : [...args, { lit: q(k) }] };
}
function check(f: Figure, t: FactData, expected = 'true') {
  const w = withFact(f.doc, t);
  expect(evalClaim(w.doc, w.id, REGISTRY)).toEqual({ value: expected, rung: 'exact over Q' });
}
function stretch(x: number, y: number, k: number) {
  return new Figure()
    .point('A', x + 1, y + 1)
    .point('B', x - 1, y - 1)
    .point('C', x + 1, y - 1)
    .point('D', x - 1, y + 1)
    .point('E', x + k, y + 1)
    .point('F', x - k, y - 1)
    .point('G', x + k, y - 1)
    .point('H', x - k, y + 1)
    .def('T', 'projective', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H');
}
function send(f: Figure, points: string[]) {
  for (const [i, x] of points.entries()) f.def(images[i] ?? '', 'apply', 'T', x);
  return f;
}

it('rejects circular transport even if all four images are themselves concyclic', () => {
  const rng = createRng(15901);
  for (let i = 0; i < 42; i++) {
    const k = 2 + rng.nextInt(9);
    const f = send(stretch(rng.nextInt(9), rng.nextInt(7), k), names);
    check(f, quad(f, 'cross_ratio', images, '-1/' + String(k * k)));
    for (const kind of ['harmonic', 'cross_ratio']) {
      const src = quad(f, kind, names),
        dst = quad(f, kind, images);
      check(f, src);
      check(f, dst, 'false');
      const known = drain(knowledgeSteps(f.doc, REGISTRY, kinds, { extra: [src] }));
      expect(known.explain(dst)).toBeUndefined();
      expect(known.derives(dst)).toBeUndefined();
    }
  }
});
it('requires the common line as an actual premise in both transport paths', () => {
  const rng = createRng(15902);
  for (let i = 0; i < 24; i++) {
    const f = stretch(0, 0, 2 + rng.nextInt(9))
      .point('R', 0, 7)
      .point('S', 6, 7)
      .point('U', 2, 7)
      .point('V', -6, 7);
    const points = ['R', 'S', 'U', 'V'];
    send(f, points);
    const line = { ...quad(f, 'harmonic', points), kind: 'collinear', key: 'line' };
    check(f, line);
    for (const kind of ['harmonic', 'cross_ratio']) {
      const src = { ...quad(f, kind, points), key: 'ratio' },
        dst = quad(f, kind, images);
      check(f, src);
      check(f, dst);
      const seen = drain(knowledgeSteps(f.doc, REGISTRY, kinds, { extra: [src, line] }));
      expect(seen.explain(dst)?.parents.slice().sort()).toEqual(['line', 'ratio']);
      expect(seen.derives(dst)).toBe('transport');
      const missing = drain(knowledgeSteps(f.doc, REGISTRY, kinds, { extra: [src] }));
      expect(missing.explain(dst)).toBeUndefined();
      expect(missing.derives(dst)).toBeUndefined();
    }
  }
});
it('keeps a harmonic range with a constructed point at infinity', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 5, 1)
    .def('m', 'line', 'A', 'B')
    .def('T', 'send_to_infinity', 'm')
    .point('C', 1, 3)
    .point('D', 4, 5)
    .def('M', 'midpoint', 'C', 'D')
    .def('U', 'harmonic_conjugate', 'C', 'D', 'M');
  send(f, ['C', 'D', 'M', 'U']);
  const dst = quad(f, 'harmonic', images);
  check(f, dst);
  const d = drain(knowledgeSteps(f.doc, REGISTRY, kinds)).explain(dst);
  expect(d?.rule).toBe('transport');
  expect(d?.steps.some((s) => s.rule.includes('one line'))).toBe(true);
});

function invariant(k: string) {
  const f = new Figure()
    .point('P', 0, 0)
    .point('Q', 4, 0)
    .def('l', 'line', 'P', 'Q')
    .def('O', 'homothety', c('rotate', 'Q', 'P', n(90)), 'P', n(k))
    .def('w', 'circle', 'O', c('translate', 'O', 'P', c('homothety', 'Q', 'P', n('3/4'))))
    .def('A', 'on', 'w', n(3), n(2))
    .def('B', 'reflect', 'A', 'O')
    .def('C', 'on', 'w', n(1), n(4))
    .def('D', 'reflect', 'C', c('line', 'A', 'B'))
    .def('T', 'send_to_infinity', 'l');
  return send(f, names);
}

it('displays both harmonic relations when circle invariance has no witness', () => {
  for (const k of ['4/3', '5/4']) {
    const f = invariant(k);
    const source = quad(f, 'harmonic', names),
      image = quad(f, 'harmonic', images);
    check(f, source);
    check(f, image, k === '5/4' ? 'true' : 'false');
    const known = drain(knowledgeSteps(f.doc, REGISTRY, kinds, { extra: [source] }));
    expect(known.explain(image)).toBeUndefined();
  }
  const f = invariant('5/4');
  const result = find(
    {
      kind: 'find',
      doc: f.doc,
      seed: 11,
      budget: {
        n: 6,
        tests: 60,
        inlineLimit: 0,
        probeLimit: 0,
        centerLimit: 0,
        patternLimit: 0,
        candidatesPerKind: 1800,
      },
    },
    { registry: REGISTRY },
  );
  if (result.kind !== 'found') throw Error(result.kind);
  for (const points of [names, images])
    expect(
      result.facts.some(
        (x) => x.kind === 'harmonic' && points.every((p) => x.objects.includes(f.id(p))),
      ),
    ).toBe(true);
}, 60000);
