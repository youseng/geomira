import { describe, expect, it } from 'vitest';
import { LOCAL_SIGMA } from '@geomira/claims/constants';
import { readFree } from '@geomira/claims/free';
import { screenFigure } from '@geomira/claims/screen';
import { toNumber } from '@geomira/num/rational';
import { c, Figure, n, REGISTRY } from '../../claims/test/helpers/build';
import { challenges } from '../src/challenges';

function setup() {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 6, 8)
    .def('w', 'circle', 'A', n(3))
    .def('M', 'on', c('line', 'A', 'B'), n('1/2'))
    .def('P', 'on', 'w', n(1), n(0))
    .def('Q', 'on', 'w', n(30))
    .def('x', 'param', n(1), n(11), n('1.5'))
    .def('y', 'param', n(1), n(11), n('10.5'));
  const { doc } = f;
  const s = screenFigure(doc, REGISTRY, 105);
  if ('reason' in s) throw new Error(s.reason);
  const draws = (key: string) => {
    const id = f.id(key);
    const v = s.free.find((x) => x.id === id);
    if (!v) throw new Error('missing input');
    return Array.from(challenges(doc, s, new Set([id])), (d) => {
      for (const o of doc.objects)
        if (o.id !== id) expect(d.objects.find((p) => p.id === o.id)).toBe(o);
      return readFree(d, v)?.map(toNumber);
    });
  };
  return { draws, s, f, doc };
}
const distance = 4 * LOCAL_SIGMA * 10;
describe('branch challenges in the local charts', () => {
  it('moves one relevant point at a time, leaving fixed lengths intact', () => {
    const { draws } = setup();
    expect(draws('w')).toEqual([]);
    const radii = draws('A');
    expect(radii).toHaveLength(8);
    for (const p of radii) expect(Math.hypot(...(p ?? []))).toBeCloseTo(distance, 12);
  });
  it('scales line parameters by direction length', () => {
    const { draws } = setup();
    expect(draws('M')).toEqual([
      [expect.closeTo(0.5 + distance / 10, 12)],
      [expect.closeTo(0.5 - distance / 10, 12)],
    ]);
  });
  it('moves both circle charts the same signed arc length', () => {
    const { draws } = setup();
    const p = draws('P'),
      q = draws('Q');
    for (const i of [0, 1]) {
      const a = ((i === 0 ? 1 : -1) * distance) / 3;
      expect(p[i]).toEqual([
        expect.closeTo(Math.cos(a / 2), 12),
        expect.closeTo(Math.sin(a / 2), 12),
      ]);
      expect(q[i]).toEqual([expect.closeTo(30 + (a * 180) / Math.PI, 12)]);
    }
  });
  it('retains both slider bounds and clamps at either endpoint', () => {
    const { draws } = setup();
    expect(draws('x')).toEqual([
      [1, 11, 2.3],
      [1, 11, 1],
    ]);
    expect(draws('y')).toEqual([
      [1, 11, 11],
      [1, 11, 9.7],
    ]);
  });
  it('ignores missing carriers and does not invent a draw', () => {
    const { f, doc, s } = setup();
    const missing = { ...s, glider: () => undefined };
    expect([...challenges(doc, missing, new Set(['M', 'P', 'Q'].map((k) => f.id(k))))]).toEqual([]);
    expect([...challenges(doc, s, new Set())]).toEqual([]);
  });
  it('bounds both groups independently', () => {
    const f = new Figure();
    for (let i = 0; i < 10; i++)
      f.point('P' + String(i), i, i).def('x' + String(i), 'param', n(0), n(1), n('1/2'));
    const { doc } = f;
    const s = screenFigure(doc, REGISTRY, 4);
    if ('reason' in s) throw new Error(s.reason);
    expect([...challenges(doc, s, new Set(doc.objects.map((o) => o.id)))]).toHaveLength(
      8 * (8 + 2),
    );
  });
});
