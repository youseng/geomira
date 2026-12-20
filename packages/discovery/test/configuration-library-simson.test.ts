import { describe, expect, it } from 'vitest';
import { c, Figure, n } from '../../claims/test/helpers/build';
import { configurationLibrary } from '../src/configuration-library';
import { drain } from '../src/ticking';
import {
  checkEntry,
  checkHidden,
  environment,
  figures,
  proposals,
} from './configuration-library-helpers';

const NAME = 'Simson line';
const FEET = [['collinear', 'X', 'Y', 'Z']] as const;

function right(): Figure {
  return new Figure().point('A', 0, 0).point('B', 4, 0).point('C', 0, 3);
}

function projections(f: Figure): Figure {
  return f
    .def('s', 'line', 'B', 'C')
    .def('X', 'foot', 'P', 's')
    .def('Y', 'foot', 'P', 'A', 'C')
    .def('Z', 'intersect', c('line', 'B', 'A'), c('perp', 'P', c('line', 'A', 'B')));
}

describe('Simson line (ADR-0113)', () => {
  it('matches feet by incidence and perpendicularity on random triangles and their reflections', () => {
    for (const f of figures(125)) {
      f.def('P', 'on', c('circumcircle', 'C', 'A', 'B'), n(3), n(2));
      checkEntry(projections(f), NAME, FEET);
    }
  });

  it('groups by the base triangle and only supplies true consequences', () => {
    const f = projections(
      right().def('w', 'circle', 'A', 'B', 'C').def('P', 'on', 'w', n(5), n(2)),
    );
    const env = environment(f, [[f.id('C'), f.id('A'), f.id('B')]]);
    const facts = checkEntry(f, NAME, FEET, 'exact mod p', env);
    const entry = drain(configurationLibrary(env)).facts.find((x) => x.source.name === NAME);
    expect(entry?.source.triangle).toEqual(env.triangles[0]);
    checkHidden(f, facts, [['dangle', 1, 'X', 'Y', 'P', 'Z', 'Y', 'P']]);
  });

  it('allows a foot at a vertex and respects the supplied base triangles', () => {
    const f = projections(right().def('P', 'on', c('circle', 'A', 'B', 'C'), n(0), n(1)));
    checkEntry(f, NAME, FEET);
    expect(proposals(f, NAME, environment(f, []))).toEqual([]);
  });

  it('rejects a vertex, a collapsed base and an undefined input', () => {
    const collapsed = new Figure().point('A', 0, 0).point('B', 4, 0).point('C', 7, 0);
    for (const f of [right(), collapsed]) {
      f.def('w', 'circle', 'A', 'B', 'C').def('P', 'on', 'w', n(1), n(0));
      expect(proposals(projections(f), NAME)).toEqual([]);
    }
    expect(proposals(projections(right().def('P', 'midpoint', 'A', 'A')), NAME)).toEqual([]);
    const undefinedPoint = right().def('P', 'on', c('circle', 'A', 'B', 'C'), n(0), n(0));
    expect(proposals(projections(undefinedPoint), NAME)).toEqual([]);
  });

  it('never infers circumcircle membership from the current position or an existing claim', () => {
    for (const x of [4, '4.000000001', 6]) {
      const f = projections(right().def('w', 'circle', 'A', 'B', 'C').point('P', x, 3));
      f.claim('on', 'P', 'w');
      expect(proposals(f, NAME)).toEqual([]);
    }
  });

  it('does not accept an arbitrary point on the last side, or two feet on the same side', () => {
    for (const z of [c('midpoint', 'A', 'B'), c('foot', 'P', 'B', 'C')]) {
      const f = right()
        .def('P', 'on', c('circle', 'A', 'B', 'C'), n(5), n(2))
        .def('X', 'foot', 'P', 'B', 'C')
        .def('Y', 'foot', 'P', c('line', 'C', 'A'))
        .add('Z', z);
      expect(proposals(f, NAME)).toEqual([]);
    }
  });
});
