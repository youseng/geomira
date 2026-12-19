/** ADR-0130. Drawings, exact references and near misses for the interval veto. */
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalContextFor } from '@geomira/kernel/context';
import type { Expr } from '@geomira/kernel/expr';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { type Arg, c, Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { precisionSteps } from '../src/precision';
import { drain } from '../src/ticking';

const kinds = claimKindRegistry();

function testValue(f: Figure) {
  const ctx = evalContextFor(f.doc);
  if (!ctx.ok) throw new Error(ctx.reason);
  const p = drain(precisionSteps(f.doc, registry, ctx.ctx));
  const k = kinds.get('equal');
  if (!k) throw new Error('Missing equality');
  return (x: Arg, y: Arg) => p.test(k, [f.expr(x), f.expr(y)]);
}

const str = (value: string): Expr => ({ kind: 'str', value });
function nearest(kind: string, k: Arg, host: Arg, anchor: string) {
  return c(
    'condition_path',
    str(kind + '/near/all'),
    'A',
    'B',
    k,
    host,
    n(0),
    'A',
    'A',
    'B',
    anchor,
  );
}

it('keeps a bisector with a cancelling coordinate without rounding away a displacement', () => {
  const rng = createRng(5307);
  for (let i = 0; i < 32; i++) {
    const x = rng.nextInt(100);
    const y = rng.nextInt(100);
    const r = (1 + rng.nextInt(70)) * (i % 2 ? 1 : -1);
    const f = new Figure()
      .point('A', x - r, y)
      .point('B', x + r, y)
      .point('P', x, y + 3 * r)
      .point('M', x, y)
      .point('D', String(x) + '.00000000000000000001', y)
      .def('X', 'intersect', c('bisector', 'A', 'P', 'B'), c('segment', 'A', 'B'));
    const test = testValue(f);
    expect(test('X', 'M')).toBe('consistent');
    expect(test('X', 'D')).toBe('excluded');
  }
});

it('uses relative positions on finite ranges and turns on full circles', () => {
  const f = new Figure().point('A', -2, 1).point('B', 6, 1).point('M', 2, 1).point('D', 2, 5);
  const test = testValue(f);
  const seg = c('segment', 'B', 'A');
  const circle = c('circle', 'M', 'B');
  expect(test(c('condition_member', seg, n('1/2')), 'M')).toBe('consistent');
  expect(test(c('condition_member', seg, n('0.50000000000000000001')), 'M')).toBe('excluded');
  expect(test(c('condition_member', circle, n('1/4')), 'D')).toBe('consistent');
  expect(test(c('condition_member', circle, n('-3/4'), str('0')), 'D')).toBe('consistent');
  expect(test(c('condition_member', circle, n('1/4'), str('ratio')), 'D')).toBe('unavailable');
  expect(test(c('condition_member', circle, n('1/4'), str('1')), 'D')).toBe('unavailable');
  expect(test(c('condition_member', seg, n(2)), c('homothety', 'A', 'B', n(2)))).not.toBe(
    'consistent',
  );
});

it('distinguishes both arcs and rays, even when one misses the host', () => {
  const rng = createRng(1836);
  for (let i = 0; i < 32; i++) {
    const x = rng.nextInt(110);
    const y = rng.nextInt(110);
    const r = (1 + rng.nextInt(30)) * (i % 2 ? 1 : -1);
    const b = (1 + rng.nextInt(13)) * r;
    const f = new Figure()
      .point('A', x - 2 * r, y)
      .point('B', x + 2 * r, y)
      .point('O', x, y)
      .point('P', x, y + b)
      .point('Q', x, y - b)
      .point('U', x, y + 16 * r)
      .point('V', x, y - 16 * r);
    const test = testValue(f);
    for (const name of ['angle', 'vertex']) {
      const k = name === 'angle' ? c('angle', 'A', 'P', 'B') : c('angle', 'P', 'A', 'B');
      const host = c('segment', 'U', 'V');
      expect(test(nearest(name, k, host, 'U'), 'P')).toBe('consistent');
      expect(test(nearest(name, k, host, 'V'), 'P')).toBe('excluded');
      expect(test(nearest(name, k, host, 'O'), 'P')).not.toBe('consistent');
      expect(test(nearest(name, k, c('segment', 'O', 'U'), 'V'), 'P')).toBe('consistent');
    }
  }
});

it('excludes the chord ends and rejects false right angles on a circle', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 4, 0)
    .point('P', 2, 2)
    .point('Q', 2, -2)
    .point('C', 0, 2)
    .point('D', 2, '2.0000000000000000001');
  const test = testValue(f);
  const x = nearest('angle', n(90), c('circle', 'C', 'A'), 'A');
  expect(test(x, 'P')).toBe('consistent');
  expect(test(x, 'D')).toBe('excluded');
  expect(test(x, 'Q')).toBe('excluded');
  const coincident = nearest('angle', n(90), c('circle', c('midpoint', 'A', 'B'), 'A'), 'P');
  expect(test(coincident, 'P')).not.toBe('consistent');
});

it('checks the unique closest root of a radius or bisector constraint', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 4, 0)
    .point('P', 2, 2)
    .point('Q', 2, -2)
    .point('E', 2, 0)
    .point('C', 2, 4)
    .point('D', 2, -4);
  const test = testValue(f);
  const x = nearest('equal', n(1), c('circle', 'E', 'P'), 'C');
  expect(test(x, 'P')).toBe('consistent');
  expect(test(x, 'Q')).toBe('excluded');
  const z = nearest('radius', n(2), c('line', 'A', 'B'), 'B');
  expect(test(z, 'E')).toBe('consistent');
  expect(test(z, 'P')).toBe('excluded');
});

it('declines degenerate angles and ambiguous selections, retaining an exact double root', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 4, 0)
    .point('P', 0, 2)
    .point('Q', 4, 2)
    .point('M', 2, 0)
    .point('E', 2, 2)
    .point('L', 2, '0.0000000000000001');
  const test = testValue(f);
  const host = c('line', 'P', 'Q');
  expect(test(nearest('radius', n(2), host, 'P'), 'P')).toBe('consistent');
  expect(test(nearest('angle', n(0), host, 'P'), 'P')).toBe('unavailable');
  expect(test(nearest('angle', n(180), host, 'P'), 'Q')).toBe('unavailable');
  expect(test(nearest('angle', n(90), c('line', 'E', 'M'), 'L'), 'E')).toBe('unavailable');
  expect(test(nearest('radius', n('1.999999999999999999999999'), host, 'P'), 'P')).toBe(
    'unavailable',
  );
  // The first secant has two roots within the selection band. The second separates them.
  expect(test(nearest('radius', n('2.000000000000000001'), host, 'Q'), 'P')).toBe('unavailable');
  expect(test(nearest('radius', n('2.00000000001'), host, 'Q'), 'P')).toBe('excluded');
  expect(test(nearest('equal', n(1), c('line', 'E', 'M'), 'M'), 'M')).toBe('unavailable');
});
