import { describe, expect, it } from 'vitest';
import { c, Figure, n, orient } from '../../claims/test/helpers/build';
import { checkEntry, checkHidden, figures, proposals } from './configuration-library-helpers';

const NAME = 'Radical axis';
const CHORD = ['perpendicular', 'chord', 'centers'] as const;
const SHARED = [
  ['on', 'C', 'axis'],
  ['on', 'Q', 'axis'],
] as const;
const ALL = [...SHARED, CHORD, ['collinear', 'C', 'Q', 'R']] as const;

function triangle(): Figure {
  return new Figure().point('A', -2, 0).point('B', 2, 0).point('C', 1, 3);
}

function chord(f: Figure): Figure {
  return f
    .def('r', 'circle', 'A', 'C')
    .def('s', 'circle', 'B', 'C')
    .def('Q', 'other', 'r', 's', 'C')
    .def('chord', 'line', 'Q', 'C')
    .def('centers', 'line', 'A', 'B');
}

function withAxis(f: Figure): Figure {
  return chord(f).def('axis', 'radical_axis', 's', 'r').def('R', 'intersect', 'centers', 'axis');
}

describe('radical axis (ADR-0113)', () => {
  it('checks incidence, common chord and collinearity on mirrored random triangles', () => {
    for (const f of figures(317)) checkEntry(withAxis(f), NAME, ALL);
  });

  it('uses two distinct circle intersections even without a drawn radical axis', () => {
    const f = chord(triangle());
    checkEntry(f, NAME, [CHORD]);
    const g = withAxis(triangle()).def('l', 'line', 'A', 'C');
    checkHidden(g, checkEntry(g, NAME, ALL), [['on', 'R', 'chord']]);
  });

  it('supports an inline radical axis with a named point on it', () => {
    const f = chord(triangle()).def('R', 'foot', 'A', c('radical_axis', 'r', 's'));
    checkEntry(f, NAME, [CHORD, ['collinear', 'R', 'C', 'Q']]);
  });

  it('matches inline circles by term identity and still names only existing objects', () => {
    const r = c('circle', 'A', 'C');
    const s = c('circle', 'B', 'C');
    const f = triangle()
      .def('Q', 'other', r, s, 'C')
      .def('chord', 'line', 'Q', 'C')
      .def('centers', 'line', 'A', 'B')
      .def('axis', 'radical_axis', s, r)
      .def('R', 'intersect', 'centers', 'axis');
    checkEntry(f, NAME, ALL);
  });

  it('keeps the common point at tangency and drops a collapsed chord', () => {
    const f = new Figure().point('A', -2, 0).point('B', 2, 0).point('C', 0, 0);
    checkEntry(withAxis(f), NAME, SHARED);
  });

  it('handles a square-root branch with the standard numeric rung', () => {
    const f = triangle()
      .def('r', 'circle', 'A', n(4))
      .def('s', 'circle', 'B', n(3))
      .def('U', 'intersect', 'r', 's', orient(1))
      .def('V', 'other', 'r', 's', 'U')
      .def('chord', 'line', 'U', 'V')
      .def('centers', 'line', 'B', 'A')
      .def('axis', 'radical_axis', 'r', 's');
    checkEntry(f, NAME, [CHORD, ['on', 'U', 'axis'], ['on', 'V', 'axis']], 'numeric');
  });

  it('rejects concentric and indistinguishably close centers', () => {
    for (const y of [0, '0.0000001']) {
      const f = new Figure().point('A', 0, 0).point('B', 0, y).point('C', 2, 1);
      expect(proposals(withAxis(f), NAME)).toEqual([]);
    }
  });

  it('requires two memberships, even when two free points define an apparent common chord', () => {
    const f = new Figure()
      .point('A', -2, 0)
      .point('B', 2, 0)
      .point('C', 0, 3)
      .point('D', 0, -3)
      .def('r', 'circle', 'A', 'C')
      .def('s', 'circle', 'B', 'D')
      .def('chord', 'line', 'C', 'D')
      .def('centers', 'line', 'A', 'B')
      .def('axis', 'radical_axis', 's', 'r');
    f.claim('on', 'C', 's');
    f.claim('on', 'D', 'r');
    expect(proposals(f, NAME)).toEqual([]);
  });
});
