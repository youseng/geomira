/** ADR-0312. Check slider positions against the hypotheses independently of the conclusion. */
import { expect, it } from 'vitest';
import { createEditor } from '@geomira/editor/state';
import { viewPreviews } from '@geomira/editor/views';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { CONTEST_EXAMPLES, WALKTHROUGHS } from '../src/examples';
import { figureOf } from '../src/figure';
import { registry } from './helpers';
import { pentagonSetting } from './imo-controls';
import { diagram } from './imo-geometry';

function samples(id: string, run: (d: ReturnType<typeof diagram>, degrees: number) => void) {
  const example = [...CONTEST_EXAMPLES, ...WALKTHROUGHS].find((e) => e.id === id);
  if (!example) throw new Error('Missing ' + id);
  // ADR-0316. Keep all nine original angles and add valid points past the old bounds.
  // Both intervals now adapt to the inputs. Invert each map on the saved base.
  const triangle = id.includes('2006');
  const slider = /param\((-?\d+), (\d+), (-?[\d.]+)\)/u.exec(example.text);
  if (!slider) throw new Error('Missing angle slider in ' + id);
  const low = Number(slider[1]);
  const high = Number(slider[2]);
  expect(low).toBeLessThan(Number(slider[3]));
  expect(high).toBeGreaterThan(Number(slider[3]));
  expect([low, high]).toEqual(triangle ? [-1, 1] : [0, 1]);
  const beta = (Math.atan2(6, 3) * 180) / Math.PI;
  const gamma = (Math.atan2(6, 5) * 180) / Math.PI;
  const original = Array.from({ length: 9 }, (_, i) =>
    triangle ? 10 + (35 * i) / 8 : 40 + (25 * i) / 8,
  );
  const extra = triangle ? [8, beta / 2, 55] : [25, 39, 66, 67, 74];
  for (const angle of [...original, ...extra]) {
    const value = triangle ? (2 * angle - beta) / Math.min(beta, gamma) : pentagonSetting(angle);
    const text = example.text.replace(slider[0], 'param(' + [low, high, value].join(', ') + ')');
    const parsed = parsePortable(text, registry);
    expect(parsed.diagnostics).toEqual([]);
    const saved = printPortable(parsed.doc);
    const reopened = parsePortable(saved, registry);
    expect(reopened.diagnostics).toEqual([]);
    run(diagram(id, figureOf(reopened.doc, registry)), angle);
  }
}

function both(imo: string, isl: string) {
  return [imo, isl, 'walk-' + imo, 'walk-' + isl];
}

it.each(both('imo-2006-p1', 'isl-2006-g1'))('keeps P inside ABC on the saved %s triangle', (id) => {
  samples(id, (d, angle) => {
    d.convex(['A', 'B', 'C'], 'P');
    expect(d.angle('P', 'B', 'C')).toBeCloseTo(angle, 8);
    expect(d.angle('P', 'B', 'A') + d.angle('P', 'C', 'A')).toBeCloseTo(
      d.angle('P', 'B', 'C') + d.angle('P', 'C', 'B'),
      8,
    );
  });
});

it.each(both('imo-2022-p4', 'isl-2022-g1'))(
  'keeps the inside point and both ray orders in %s',
  (id) => {
    samples(id, (d, angle) => {
      d.convex(['A', 'B', 'C', 'D', 'E'], 'T');
      d.ordered('P', 'B', 'A', 'Q');
      d.ordered('R', 'E', 'A', 'S');
      expect(d.angle('A', 'B', 'T')).toBeCloseTo(angle, 8);
      expect(d.angle('T', 'E', 'A')).toBeCloseTo(angle, 8);
    });
  },
);

it.each(['walk-imo-2006-p6', 'walk-isl-2006-g10'])(
  'invites a prediction before highlighting the maximum and shows opposite slices of S in %s',
  (id) => {
    const e = WALKTHROUGHS.find((item) => item.id === id);
    if (!e) throw new Error('Missing lesson ' + id);
    const { doc } = parsePortable(e.text, registry);
    const views = viewPreviews(createEditor(doc, { registry }));
    const winner = doc.objects.find((o) => o.name === 'u_1');
    if (!winner) throw new Error('Missing triangle ABD');
    expect(views[0]?.scene.primitives.some((p) => p.id === winner.id)).toBe(false);
    expect(views[1]?.scene.primitives.some((p) => p.id === winner.id)).toBe(true);

    const d = diagram(id, figureOf(doc, registry));
    const { p, d: v, lo, hi } = d.line('E_1');
    if (lo === null || hi === null) throw new Error('Expected a bounded slice');
    const o = d.point('O');
    for (const [t, name] of [
      [lo, 'X'],
      [hi, 'Y'],
    ] as const) {
      const other = d.point(name);
      expect(p.x + t * v.x + other.x).toBeCloseTo(2 * o.x, 8);
      expect(p.y + t * v.y + other.y).toBeCloseTo(2 * o.y, 8);
    }
  },
);
