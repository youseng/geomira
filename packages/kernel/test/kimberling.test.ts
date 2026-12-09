import { describe, expect, it } from 'vitest';
import { FloatField } from '@geomira/num/float-field';
import { RationalField } from '@geomira/num/rational-field';
import { REGISTRY, must, num, pt } from './helpers/doc';
import { at, reason } from './helpers/degenerate';
import { ETC_KEYS } from './helpers/kimberling-reference';
import { numOf, pointOf } from '../src/value';

// BC lies on the horizontal axis. The altitude is the first normalized trilinear.
function searchKey(index: number, a: number, b: number, c: number) {
  const x = (a * a + c * c - b * b) / (2 * a);
  const h = Math.sqrt(c * c - x * x);
  const v = must(REGISTRY.get('kimberling')).compute(
    FloatField,
    [pointOf(x, h), pointOf(0, 0), pointOf(a, 0), numOf(index)],
    { scale: 13 },
  );
  if (v.kind === 'point') return v.y;
  if (v.kind !== 'ideal_point') throw new Error(reason(v));
  // Homogeneous barycentrics (u,v,w) of a direction sum to zero.
  const u = v.d.y / h;
  const w = (v.d.x - u * x) / a;
  const t = u / a;
  return t * (1 / t + b / (-u - w) + c / w);
}

describe('Kimberling centers against both ETC Search tables', () => {
  it('commutes with rotating a right triangle, including its orthic centers', () => {
    const spec = must(REGISTRY.get('kimberling'));
    const cos = Math.cos(0.29),
      sin = Math.sin(0.29);
    const rotate = (x: number, y: number) => pointOf(cos * x - sin * y, sin * x + cos * y);
    for (let i = 1; i <= 200; i++) {
      const n = numOf(i),
        ctx = { scale: 10 };
      const base = spec.compute(FloatField, [pointOf(0, 0), pointOf(5, 0), pointOf(0, 2), n], ctx);
      const moved = spec.compute(FloatField, [rotate(0, 0), rotate(5, 0), rotate(0, 2), n], ctx);
      expect(moved.kind, `X(${String(i)})`).toBe(base.kind);
      if (base.kind === 'point' && moved.kind === 'point') {
        const target = rotate(base.x, base.y);
        expect(moved.x).toBeCloseTo(target.x, 8);
        expect(moved.y).toBeCloseTo(target.y, 8);
      } else if (base.kind === 'ideal_point' && moved.kind === 'ideal_point') {
        const target = rotate(base.d.x, base.d.y);
        expect(moved.d.x * target.y - moved.d.y * target.x).toBeCloseTo(0, 8);
      }
    }
  });
  it.each(ETC_KEYS.map(([first, second], i) => [i + 1, first, second] as const))(
    'X(%i) matches the published coordinates',
    (n, first, second) => {
      expect(searchKey(n, 13, 6, 9)).toBeCloseTo(first, 8);
      expect(searchKey(n, 6, 9, 13)).toBeCloseTo(second, 8);
    },
  );
  it('preserves exact classical constructions and reports numerical formulas as inexact over Q', () => {
    const abc = [pt(0, 0), pt(4, 0), pt(0, 3)];
    expect(at(RationalField, 'kimberling', ...abc, num(1))).toEqual(
      at(RationalField, 'incenter', ...abc),
    );
    expect(at(RationalField, 'kimberling', ...abc, num(200)).kind).toBe('inexact');
  });
  it('distinguishes a single vanishing denominator from a singular center', () => {
    // X(92) has barycentrics sec A : sec B : sec C. At a right angle it is that vertex.
    expect(at(FloatField, 'kimberling', pt(0, 0), pt(4, 0), pt(0, 3), num(92))).toEqual(
      pointOf(0, 0),
    );
    expect(
      at(FloatField, 'kimberling', pt(0, 0), pt(2, 0), pt(1, Math.sqrt(3)), num(11)).kind,
    ).toBe('undefined');
  });
});
