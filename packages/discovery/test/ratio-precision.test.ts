/** ADR-0112. An unresolved orientation or separation cannot justify a metric step. */
import { expect, it } from 'vitest';
import { c, Figure, n } from '../../claims/test/helpers/build';
import type { FactData } from '../src/closure';
import { checked, excluded, fact, read, trace } from './ratio-helpers';

const offsetSize = 18_000_000_000_000_000n;

function translated(offset: bigint) {
  return (x: bigint, d = 1n) => String(offset * d + x) + '/' + String(d);
}

function reject(f: Figure, goal: FactData, parents: FactData[] = []) {
  for (const p of parents) expect(checked(f, p)).toEqual({ value: 'true', rung: 'exact over Q' });
  expect(checked(f, goal)).toEqual({ value: 'false', rung: 'exact over Q' });
  excluded(read(f, parents), goal);
}

function supplementary(f: Figure) {
  reject(f, fact(f, 'ratio', 'A B A C D E D F'), [
    fact(f, 'angle_eq', 'B A C E D F'),
    fact(f, 'dangle', 'A B C D E F', 1),
  ]);
}

for (const offset of [0n, offsetSize])
  it('rejects supplementary angles after translating both triangles by ' + String(offset), () => {
    // The exact triangles have opposite orientations. Rounding the translated
    // coordinates before subtracting can reverse the orientation of DEF.
    const moved = translated(offset);
    const f = new Figure()
      .point('A', moved(400n), moved(500n))
      .point('B', moved(3600n), moved(2500n))
      .point('C', moved(6780n), moved(4532n))
      .point('D', moved(0n), moved(0n))
      .point('E', moved(32n), moved(20n))
      .point('F', moved(107n, 5n), moved(992n, 75n));
    supplementary(f);
  });

it('retains AA when all coordinates of the translated triangles are exactly representable', () => {
  const moved = translated(offsetSize);
  const f = new Figure()
    .point('A', moved(0n), moved(0n))
    .point('B', moved(32n), moved(20n))
    .point('C', moved(16n), moved(24n))
    .point('D', moved(80n), moved(40n))
    .point('E', moved(144n), moved(80n))
    .point('F', moved(112n), moved(88n));
  const parents = [fact(f, 'angle_eq', 'B A C E D F'), fact(f, 'dangle', 'A B C D E F', 1)];
  const goal = fact(f, 'ratio', 'A B A C D E D F');
  for (const p of [...parents, goal])
    expect(checked(f, p)).toEqual({ value: 'true', rung: 'exact over Q' });
  expect(trace(read(f, parents), goal).steps.map((step) => step.rule)).toContain('AA similarity');
});

it('rejects a false orientation even with small final coordinates after undoing a translation', () => {
  const h = c('homothety', 'J', 'D', n(String(offsetSize)));
  const f = new Figure()
    .point('A', 400, 500)
    .point('B', 3600, 2500)
    .point('C', 6780, 4532)
    .point('D', 0, 0)
    .point('E', 32, 20)
    .point('J', 1, 1)
    .point('P', '107/5', '992/75')
    .def('F', 'translate', c('translate', 'P', 'D', h), h, 'D');
  expect(checked(f, fact(f, 'equal', 'F P'))).toEqual({ value: 'true', rung: 'exact over Q' });
  supplementary(f);
});

it('rejects two exactly collinear triples that round to proper triangles', () => {
  const moved = translated(offsetSize);
  // Both triples lie on lines of slope 5/8. The displacement vectors
  // (107/5, 107/8) and (267/5, 267/8) lose this relation when rounded.
  const f = new Figure()
    .point('A', moved(0n), moved(0n))
    .point('B', moved(32n), moved(20n))
    .point('C', moved(107n, 5n), moved(107n, 8n))
    .point('D', moved(100n), moved(120n))
    .point('E', moved(132n), moved(140n))
    .point('F', moved(767n, 5n), moved(1227n, 8n));
  for (const names of ['A B C', 'D E F'])
    expect(checked(f, fact(f, 'collinear', names))).toEqual({
      value: 'true',
      rung: 'exact over Q',
    });
  reject(f, fact(f, 'ratio', 'A B A C D E D F'), [
    fact(f, 'dangle', 'B A C E D F', 1),
    fact(f, 'dangle', 'A B C D E F', 1),
  ]);
});

// Both lines pass through the given origin. Their intersection B supplies no
// second common point to justify merging the lines.
function meet(f: Figure, origin: string, end = 'H') {
  f.def('l', 'line', 'G', origin).def('m', 'line', end, origin).def('B', 'intersect', 'l', 'm');
  expect(checked(f, fact(f, 'equal', origin + ' B'))).toEqual({
    value: 'true',
    rung: 'exact over Q',
  });
}

it('does not turn perpendicular radii into a diameter after cancellation in a remote line', () => {
  const f = new Figure()
    .point('A', 3, 4)
    .point('X', 4, 4)
    .def('Y', 'rotate', 'X', 'A', n(90))
    .def('G', 'homothety', 'X', 'A', n(String(offsetSize)));
  meet(f, 'A', 'Y');
  reject(f, fact(f, 'length', 'X Y A X', 2));
});

it('does not turn two close radii into opposite radii at a narrow crossing', () => {
  const f = new Figure()
    .point('A', 3, 4)
    .point('X', 4, 5)
    .def('w', 'circle', 'A', 'X')
    .def('Y', 'on', 'w', n(1), n('1/12000000'))
    .def('G', 'homothety', 'X', 'A', n(200))
    .def('H', 'homothety', 'Y', 'A', n(-200));
  meet(f, 'A');
  reject(f, fact(f, 'length', 'X Y A X', 2));
});

it('does not use two close secants as a single chord for the product of distances', () => {
  const f = new Figure()
    .point('P', 3, 4)
    .point('X', 4, 5)
    .point('O', 3, 3)
    .def('w', 'circle', 'O', 'X')
    .def('Y', 'on', 'w', n(1), n('1/12000000'))
    .def('G', 'homothety', 'X', 'P', n(1000))
    .def('H', 'homothety', 'Y', 'P', n(-1000));
  meet(f, 'P');
  f.def('D', 'on', 'w', n(3), n(2)).def('E', 'other', c('line', 'P', 'D'), 'w', 'D');
  reject(f, fact(f, 'length_product', 'P X P Y P D P E'));
});
