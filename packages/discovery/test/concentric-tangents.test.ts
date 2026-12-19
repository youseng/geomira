/** ADR-0211. Ordinary angles cut by two tangents at an outer vertex. */
import { expect, it } from 'vitest';
import { createRng } from '@geomira/num/rng';
import { c, Figure, n, orient } from '../../claims/test/helpers/build';
import { checkEntry, checkHidden, proposals } from './configuration-library-helpers';

const title = 'Tangents between concentric circles';
const angle = ['angle_eq', 'B', 'A', 'C', 'D', 'E', 'F'] as const;
function figure(a: number, b: number, sides: number, outer = 'O', second = 'w') {
  const f = new Figure()
    .point('O', -3, 1)
    .point('T', -2, 1)
    .def('u', 'circle', 'O', n(2))
    .def('w', 'circle', outer, n(5))
    .def('v', 'circle', outer, n(5))
    .point('R', 2, 1)
    .def('other', 'circle', outer, 'R')
    .def('A', 'on', 'w', n(a))
    .def('E', 'on', second, n(b));
  function mark(p: string, apex: string, sign: -1 | 1, away: boolean) {
    const axis = c('line', apex, 'O');
    const perpendicular = c('perp', away ? c('reflect', 'O', apex) : 'O', axis);
    f.def(p, 'intersect', perpendicular, c('tangent_from', apex, 'u', orient(sign)));
  }
  mark('B', 'A', -1, (sides & 1) !== 0);
  mark('C', 'A', 1, (sides & 2) !== 0);
  mark('D', 'E', -1, (sides & 4) !== 0);
  mark('F', 'E', 1, (sides & 8) !== 0);
  return f;
}

it('requires the same ordinary angle for the two pairs, across all ray orientations', () => {
  const rng = createRng(21101);
  for (let i = 0; i < 16; i++) {
    const mismatch = (i & 1) ^ ((i >> 1) & 1) ^ ((i >> 2) & 1) ^ ((i >> 3) & 1);
    for (const sign of [-1, 1]) {
      const f = figure(sign * (11 + rng.nextInt(56)), sign * (119 + rng.nextInt(36)), i);
      if (mismatch) expect(proposals(f, title)).toEqual([]);
      else checkEntry(f, title, [angle], 'numeric');
    }
  }
}, 60_000);

it('requires a common outer circle with the actual center and two distinct exterior points', () => {
  for (const f of [figure(30, -30, 0, 'T'), figure(30, -30, 0, 'O', 'other'), figure(30, 30, 0)])
    expect(proposals(f, title)).toEqual([]);
  const f = figure(17, 142, 0);
  checkHidden(f, checkEntry(f, title, [angle], 'numeric'));
  // A second name for the very same circle does supply the common radius.
  checkEntry(figure(30, -30, 0, 'O', 'v'), title, [angle], 'numeric');
});
