/** ADR-0165. The midline argument does not require named vertices. */
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, n } from '../../claims/test/helpers/build';
import { LONG_DERIVATION_COST } from '../src/explain';
import { ask } from './inline-check';

const mid = (x: string, y: string) => c('midpoint', x, y);
const line = (x: string, y: string) => c('line', x, y);

function base(x: number, y: number, s: number) {
  return new Figure()
    .point('P', x, y)
    .point('Q', x + 5 * s, y + 2 * s)
    .point('A', x - 3 * s, y + 6 * s)
    .def('l', 'line', 'P', 'Q');
}
it('the parallel to the third side through one midpoint contains the other midpoint', () => {
  const rng = createRng(16501);
  for (let i = 0; i < 50; i++) {
    const s = (i % 2 ? -1 : 1) * (rng.nextInt(6) + 1);
    const f = base(rng.nextInt(12), rng.nextInt(12), s);
    const r = c('reflect', 'A', 'P');
    if (i % 3 === 0) f.add('R', r);
    f.def('Y', 'on', c('parallel', i % 3 === 0 ? 'R' : r, 'l'), n(2 + rng.nextInt(7))).def(
      'Z',
      'on',
      c('perp', r, 'l'),
      n(3),
    );
    const d = ask(f, 'on', i % 2 ? mid('A', 'Y') : mid('Y', 'A'), i % 4 ? 'l' : line('P', 'Q'));
    expect(d?.cost).toBeLessThan(LONG_DERIVATION_COST);
    expect(ask(f, 'on', mid('A', 'Z'), 'l')).toBeUndefined();
  }
});
it('the extension does not imply any ordering, numerical parallelism or a point on another carrier', () => {
  const f = base(0, 0, 1)
    .point('Y', 23, 2)
    .point('R', 3, -6)
    .def('r', 'line', 'R', 'Y')
    .def('m', 'segment', 'P', 'Q')
    .def('B', 'on', c('parallel', c('reflect', 'A', 'P'), 'l'), n(6));
  expect(ask(f, 'on', mid('A', 'Y'), 'l')).toBeUndefined();
  expect(ask(f, 'on', mid('A', 'B'), 'm')).toBeUndefined();
  expect(ask(f, 'on', mid('A', 'B'), 'r')).toBeUndefined();
});

it('equal translations on either side of an unnamed midpoint put their average on the original line', () => {
  const rng = createRng(16502);
  for (let i = 0; i < 60; i++) {
    const f = base(rng.nextInt(22), rng.nextInt(17), i % 2 ? 1 : -1)
      .point('T', 90 + rng.nextInt(24), rng.nextInt(12))
      .def('C', 'translate', 'P', 'T', 'A')
      .def('D', 'translate', mid('Q', 'P'), 'A', 'T')
      .def('E', 'translate', mid('Q', 'P'), 'T', 'A');
    const d = ask(f, 'on', mid('C', 'D'), 'l');
    expect(d?.cost).toBe(1);
    expect(d?.steps.filter((x) => x.rule.includes('Midpoint'))).toHaveLength(2);
    expect(ask(f, 'on', mid('C', 'E'), 'l')).toBeUndefined();
  }
});

it('keeps the midline witness when only one coordinate changes sign', () => {
  const rng = createRng(17902);
  for (let i = 0; i < 15; i++) {
    const x = rng.nextInt(20),
      y = rng.nextInt(16),
      k = 1 + rng.nextInt(7);
    for (const sign of [-1, 1]) {
      const f = new Figure()
        .point('P', x, y)
        .point('Q', x + 5 * k, y + 2 * sign * k)
        .point('A', x - 3 * k, y + 6 * sign * k)
        .def('l', 'line', 'P', 'Q');
      const r = c('reflect', 'A', 'P');
      f.def('Y', 'on', c('parallel', r, 'l'), n(2)).def('Z', 'on', c('perp', r, 'l'), n(3));
      expect(ask(f, 'on', mid('A', 'Y'), 'l')?.cost).toBeLessThan(LONG_DERIVATION_COST);
      expect(ask(f, 'on', mid('A', 'Z'), 'l')).toBeUndefined();
    }
  }
});
