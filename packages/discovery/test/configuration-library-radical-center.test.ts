import { describe, expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { c, Figure, n, orient, REGISTRY } from '../../claims/test/helpers/build';
import { checkEntry, checkHidden, figures, proposals } from './configuration-library-helpers';

const NAME = 'Radical center';
const THREE = ['concurrent', 'a', 'b', 'd'] as const;
const ON = ['on', 'R', 'a'] as const;
const CHORD = ['collinear', 'R', 'C', 'Q'] as const;

function triangle(): Figure {
  return new Figure().point('A', 0, 0).point('B', 6, 0).point('C', 2, 5);
}

function pairs(f: Figure): Figure {
  return f
    .def('r', 'circle', 'A', n(5))
    .def('s', 'circle', 'B', n(4))
    .def('t', 'circle', 'C', n(3))
    .def('a', 'radical_axis', 'r', 's')
    .def('b', 'radical_axis', 't', 's')
    .def('d', 'radical_axis', 'r', 't');
}

function mixed(f: Figure, radius = 1): Figure {
  return f
    .def('r', 'circle', 'A', 'C')
    .def('s', 'circle', 'B', 'C')
    .def('t', 'circle', 'C', n(radius))
    .def('Q', 'other', 's', 'r', 'C')
    .def('b', 'radical_axis', 's', 't')
    .def('d', 'radical_axis', 'r', 't')
    .def('R', 'intersect', 'b', 'd');
}

function chords(f: Figure): Figure {
  f.def('r', 'circle', 'A', n(19)).def('s', 'circle', 'B', n(18)).def('t', 'circle', 'C', n(17));
  for (const [x, y, u, v, l] of [
    ['r', 's', 'P', 'Q', 'a'],
    ['s', 't', 'U', 'V', 'b'],
    ['t', 'r', 'X', 'Y', 'd'],
  ] as const) {
    f.def(u, 'intersect', x, y, orient(1)).def(v, 'other', x, y, u).def(l, 'line', u, v);
  }
  return f.def('R', 'intersect', 'a', 'b');
}

describe('radical center (ADR-0113)', () => {
  it('checks all three axes and the point defined by just two, even for disjoint circles', () => {
    for (const f of figures(423)) {
      pairs(f).def('R', 'intersect', 'b', 'd');
      checkEntry(f, NAME, [THREE, ON]);
    }
  });

  it('checks a mixed triple and a third chord on random triangles and their reflections', () => {
    for (const f of figures(241)) {
      mixed(f).def('a', 'line', 'C', 'Q');
      checkEntry(f, NAME, [THREE, ON, CHORD]);
    }
  });

  it('checks three common chords through the noise-floor rung', () => {
    for (const f of figures(621)) {
      checkEntry(
        chords(f),
        NAME,
        [THREE, ['on', 'R', 'd'], ['collinear', 'X', 'Y', 'R']],
        'numeric',
      );
    }
  });

  it('requires no named centers, and no named axes when their meet and final chord are present', () => {
    const diameters = triangle()
      .def('r', 'diameter_circle', 'A', 'B')
      .def('s', 'diameter_circle', 'B', 'C')
      .def('t', 'diameter_circle', 'A', 'C')
      .def('a', 'radical_axis', 'r', 's')
      .def('b', 'radical_axis', 's', 't')
      .def('d', 'radical_axis', 'r', 't');
    checkEntry(diameters, NAME, [THREE]);
    const f = triangle()
      .def('a', 'radical_axis', c('circle', 'A', n(2)), c('circle', 'B', n(5)))
      .def('b', 'radical_axis', c('circle', 'C', n(4)), c('circle', 'B', n(5)))
      .def('d', 'radical_axis', c('circle', 'C', n(4)), c('circle', 'A', n(2)));
    checkEntry(f, NAME, [THREE]);
    const g = triangle()
      .def('r', 'circle', 'A', 'C')
      .def('s', 'circle', 'B', 'C')
      .def('t', 'circle', 'C', n(1))
      .def('Q', 'other', 'r', 's', 'C')
      .def('R', 'intersect', c('radical_axis', 's', 't'), c('radical_axis', 'r', 't'));
    checkEntry(g, NAME, [CHORD]);
  });

  it('adds only true facts and treats ranged objects conservatively', () => {
    const f = mixed(triangle()).def('a', 'line', 'C', 'Q').def('otherline', 'line', 'A', 'B');
    checkHidden(f, checkEntry(f, NAME, [THREE, ON, CHORD]));
    checkEntry(mixed(triangle()).def('a', 'ray', 'C', 'Q'), NAME, [CHORD]);
  });

  it('reports collinearity when the radical center lies beyond the common chord segment', () => {
    // Q = (2, −5), R = (2, −47/5). Incidence with the supporting line is insufficient.
    const f = mixed(triangle(), 12).def('a', 'segment', 'C', 'Q');
    checkEntry(f, NAME, [CHORD]);
    const id = f.claim('on', 'R', 'a');
    expect(evalClaim(f.doc, id, REGISTRY)).toEqual({ value: 'false', rung: 'exact over Q' });
  });

  it('rejects repeated or collinear centers, nearly parallel axes and a tangent double chord', () => {
    for (const [x, y] of [
      [0, 0],
      [4, 0],
      [4, '0.00000001'],
    ] as const) {
      const f = new Figure().point('A', 0, 0).point('B', 2, 0).point('C', x, y);
      expect(proposals(pairs(f).def('R', 'intersect', 'a', 'b'), NAME)).toEqual([]);
    }
    const tangent = triangle()
      .def('r', 'circle', 'A', n(3))
      .def('s', 'circle', 'B', n(3))
      .def('t', 'circle', 'C', n(4))
      .def('U', 'intersect', 'r', 's', orient(1))
      .def('V', 'other', 'r', 's', 'U')
      .def('a', 'line', 'U', 'V')
      .def('b', 'radical_axis', 'r', 't')
      .def('d', 'radical_axis', 's', 't');
    expect(proposals(tangent, NAME)).toEqual([]);
  });

  it('does not use a point or line placed at the right coordinates as an axis premise', () => {
    const f = new Figure()
      .point('A', 0, 0)
      .point('B', 4, 0)
      .point('C', 0, 4)
      .def('r', 'circle', 'A', n(5))
      .def('s', 'circle', 'B', n(5))
      .def('t', 'circle', 'C', n(5))
      .def('b', 'radical_axis', 's', 't')
      .def('d', 'radical_axis', 'r', 't')
      .point('R', 2, 2)
      .point('Z', 2, 0)
      .def('same', 'line', 'Z', 'R');
    expect(proposals(f, NAME)).toEqual([]);
    checkEntry(f.def('a', 'radical_axis', 'r', 's'), NAME, [THREE]);
  });
});
