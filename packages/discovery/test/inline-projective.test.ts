import { expect, it } from 'vitest';
import { createRng } from '@geomira/num/rng';
import { c, Figure, n } from '../../claims/test/helpers/build';
import { ask } from './inline-check';

const line = (a: string, b: string) => c('line', a, b);
it('three distinct nonfixed image joins of a projective involution have a common center', () => {
  const rng = createRng(5846);
  for (let i = 0; i < 50; i++) {
    const f = new Figure()
      .point('O', 0, 0)
      .point('T', 1, 0)
      .def('l', 'line', 'O', 'T')
      .def('g', 'send_to_infinity', 'l')
      .point('U', -1 - rng.nextInt(6), rng.nextInt(9) + 2)
      .point('V', 0, rng.nextInt(7) + 2)
      .point('W', 1 + rng.nextInt(6), rng.nextInt(5) + 2)
      .def('A', 'apply', 'g', 'U')
      .def('B', 'apply', 'g', 'V')
      .def('C', 'apply', 'g', 'W');
    const a = line('A', 'U'),
      b = line('V', 'B'),
      d = line('W', 'C');
    expect(ask(f, 'concurrent', a, b, d)?.steps.at(-1)?.rule).toBe(
      'Image joins of a projective involution',
    );
    expect(ask(f, 'concurrent', a, b, line('W', 'U'))).toBeUndefined();
    expect(ask(f, 'concurrent', a, b, line('B', 'V'))).toBeUndefined();
  }
});

function translate(m: number, r: number, t: number, u: number) {
  return new Figure()
    .point('O', 0, 0)
    .point('F', r, 0)
    .def('w', 'circle', 'O', 'F')
    .point('M', m, 0)
    .def('g', 'circle_to_centre', 'w', 'M')
    .def('S', 'on', 'w', n(1), n(t))
    .def('R', 'on', 'w', n(1), n(u))
    .def('A', 'apply', 'g', 'R')
    .def('B', 'apply', 'g', 'S')
    .point('U', -2, 1)
    .def('V', 'apply', 'g', 'U');
}
it('the crossed chords of a circle translation meet on its axis', () => {
  const rng = createRng(20825);
  for (let i = 0; i < 50; i++) {
    const k = rng.nextInt(9) + 1;
    const f = translate(3 * k, 5 * k, rng.nextInt(15) + 1, -rng.nextInt(11) - 1);
    const a = line('O', 'M'),
      b = line('A', 'S'),
      d = line('R', 'B');
    expect(ask(f, 'concurrent', a, b, d)?.steps.at(-1)?.rule).toBe(
      'Crossed chords of the circle translation',
    );
    expect(ask(f, 'concurrent', d, b, a)).toBeDefined();
    expect(ask(f, 'concurrent', a, line('R', 'V'), line('B', 'U'))).toBeUndefined();
    expect(ask(f, 'concurrent', line('S', 'M'), b, d)).toBeUndefined();
  }
});
it('does not use singular axes, coincident chords, invalid maps or one unmarked endpoint', () => {
  for (const f of [translate(0, 5, 1, 2), translate(3, 5, 1, 1), translate(5, 5, 1, 2)]) {
    expect(ask(f, 'concurrent', line('O', 'M'), line('R', 'B'), line('S', 'A'))).toBeUndefined();
  }
  const x = translate(3, 5, 1, -2);
  expect(ask(x, 'concurrent', line('O', 'M'), line('S', 'V'), line('U', 'B'))).toBeUndefined();
});
