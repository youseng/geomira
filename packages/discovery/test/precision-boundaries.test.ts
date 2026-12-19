/** ADR-0129. Finite samples cannot disambiguate an error shared by all samples. */
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { screenFigure } from '@geomira/claims/screen';
import { precisionSteps } from '../src/precision';
import { drain } from '../src/ticking';
import { expect, it } from 'vitest';
import { c, Figure, n } from '../../claims/test/helpers/build';
import { find } from '../src/find';
import { REGISTRY as registry, show } from './helpers';

function findings(f: Figure) {
  const r = find({ kind: 'find', doc: f.doc, seed: 265 }, { registry });
  if (r.kind !== 'found') throw new Error(r.kind);
  const lists = [
    r.construction,
    ...r.facts.flatMap((x) => (x.consequences ? [x.consequences] : [])),
  ];
  const hidden = lists.flatMap((x) => [...x.shown, ...(x.remaining ?? [])]);
  const shown = r.facts.flatMap((x) => x.chain ?? [x]);
  return [...shown, ...hidden].map((x) => show(f.doc, x));
}
const point = (r: string) =>
  new Figure().point('O', 0, 0).def('A', 'condition_member', c('circle', 'O', n(r)), n('1/7'));

it.each([95, 100])('withholds unequal radii at decimal place %i', (i) => {
  const f = new Figure()
    .point('O', 0, 0)
    .def('A', 'on', c('circle', 'O', n(1)), n(60))
    .def('B', 'on', c('circle', 'O', n('1.' + '0'.repeat(i - 1) + '1')), n(70));
  expect(findings(f).filter((x) => x.startsWith('length('))).toEqual([]);
});

it('an unresolved condition member cannot supply a false circle incidence', () => {
  const f = point('1').def('C', 'circle', 'O', n('1.000000001')).point('Z', 500000, 0);
  expect(findings(f)).not.toContain('on(A, C)');
});

it('rejects a false radius comparison without any distant mark', () => {
  const f = point('1').def('B', 'on', c('circle', 'O', n('1.000000000000001')), n(70));
  expect(findings(f).filter((x) => x.startsWith('length('))).toEqual([]);
});

it.each(['0.999999999', '1.000000001'])('distinguishes external tangency near radius %s', (r) => {
  const f = point('2')
    .def('C', 'circle', 'O', n(1))
    .def('D', 'circle', 'A', n(r))
    .point('Z', 500000, 0);
  expect(findings(f).filter((x) => x.startsWith('tangent('))).toEqual([]);
});

it('a near midpoint cannot justify three false length consequences', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 1, 0)
    .point('C', 0, 1)
    .def('X', 'condition_member', c('segment', 'A', 'B'), n('0.500000000000001'));
  const all = findings(f);
  expect(all.filter((x) => x.startsWith('equal(') && x.includes('X'))).toEqual([]);
  expect(all.filter((x) => x.startsWith('length(') && x.includes('X'))).toEqual([]);
});

it('preserves a nonzero segment parameter after translation beyond double resolution', () => {
  const a = '10000000000000000',
    b = '10000000000000010';
  const f = new Figure()
    .point('A', a, a)
    .point('B', b, a)
    .def('X', 'condition_member', c('segment', 'A', 'B'), n('0.01'));
  const all = findings(f);
  expect(all).not.toContain('equal(A, X)');
  expect(all.filter((x) => x.startsWith('length('))).toEqual([]);
});

it('a straight angle still gives a nonzero displacement when the origin is far away', () => {
  const a = '10000000000000000';
  const f = new Figure()
    .point('A', a, a)
    .def('P', 'on', c('circle', 'A', n(10)), n(35))
    .def('X', 'on', c('circle', 'A', n('0.1')), c('angle', 'P', 'A', c('reflect', 'P', 'A')));
  const all = findings(f);
  expect(all).not.toContain('equal(A, X)');
  expect(all.filter((x) => x.startsWith('length('))).toEqual([]);
});

function rotatedMedian(d: number, angle: string) {
  return new Figure()
    .point('A', 0, 0)
    .point('B', 4 * d, 0)
    .point('C', d, 3 * d)
    .def('X', 'isogonal', c('rotate', c('centroid', 'A', 'B', 'C'), 'A', n(angle)), 'A', 'B', 'C');
}

it.each([1e15, 1e20])('withholds a displaced isogonal image at scale %i', (d) => {
  const f = rotatedMedian(d, '0.00000000001');
  const screen = screenFigure(f.doc, registry, 265);
  const equal = claimKindRegistry().get('equal');
  if ('reason' in screen || !equal) throw new Error('missing screen');
  const p = drain(precisionSteps(f.doc, registry, screen.ctx));
  expect(p.rejection(equal, [f.expr('X'), f.expr(c('symmedian_point', 'A', 'B', 'C'))])).toBe(
    'separated at higher precision',
  );
  expect(findings(f).filter((x) => x.startsWith('equal(') && x.includes('X'))).toEqual([]);
});

it.each([1e15, 1e20])(
  'withholds incidence on a symmedian after a small rotation at scale %i',
  (d) => {
    const f = rotatedMedian(d, '0.0000001').def('s', 'symmedian', 'A', 'B', 'C');
    expect(findings(f)).not.toContain('on(X, s)');
  },
);

it('withholds a radius displaced by a calculated fraction beyond the field precision', () => {
  const e = n('1/1' + '0'.repeat(32));
  const radius = c('add', n(1), c('mul', e, c('mul', e, e)));
  const f = new Figure()
    .point('O', 0, 0)
    .def('A', 'on', c('circle', 'O', n(1)), n(60))
    .def('B', 'on', c('circle', 'O', radius), n(70));
  expect(findings(f).filter((x) => x.startsWith('length('))).toEqual([]);
});

it.each([1, 1e10, 1e15, 1e20])(
  'keeps the true isogonal image and its direction at scale %i',
  (d) => {
    const f = rotatedMedian(d, '0').def('s', 'symmedian', 'A', 'B', 'C');
    const screen = screenFigure(f.doc, registry, 265);
    const kinds = claimKindRegistry();
    const equal = kinds.get('equal'),
      on = kinds.get('on');
    if ('reason' in screen || !equal || !on) throw new Error('missing screen');
    const p = drain(precisionSteps(f.doc, registry, screen.ctx));
    expect(p.test(equal, [f.expr('X'), f.expr(c('symmedian_point', 'A', 'B', 'C'))])).toBe(
      'consistent',
    );
    expect(p.test(on, [f.expr('X'), f.expr('s')])).toBe('consistent');
  },
);

function straight(theta: number, r: string) {
  return new Figure()
    .point('O', 0, 0)
    .def('P', 'on', c('circle', 'O', n(1)), n(theta))
    .def('A', 'on', c('circle', 'O', n(r)), c('angle', 'P', 'O', c('reflect', 'P', 'O')));
}

it.each([-35, 35])(
  'avoids a false equality even with a straight angle measured from %i degrees',
  (theta) => {
    expect(
      findings(straight(theta, '1.000000000000001')).filter((x) => x.startsWith('length(')),
    ).toEqual([]);
  },
);

it.each([-35, 35])(
  'withholds false tangency on both sides after an angle of %i degrees',
  (theta) => {
    for (const radius of ['0.999999999', '1.000000001']) {
      const f = straight(theta, '2')
        .def('C', 'circle', 'O', n(1))
        .def('D', 'circle', 'A', n(radius))
        .point('Z', 500000, 0);
      expect(findings(f)).not.toContain('tangent(C, D)');
    }
  },
);
