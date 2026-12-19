import { describe, expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { c, Figure, n, other, REGISTRY } from '../../claims/test/helpers/build';
import { configurationLibrary } from '../src/configuration-library';
import { drain } from '../src/ticking';
import {
  checkEntry,
  checkHidden,
  environment,
  figures,
  proposals,
} from './configuration-library-helpers';

const NAME = 'Miquel point';
const CYCLIC = ['concyclic', 'M', 'C', 'D', 'E'] as const;
const BOTH = [CYCLIC, ['on', 'M', 't']] as const;

function triangle(): Figure {
  return new Figure().point('A', 0, 0).point('B', 4, 0).point('C', 0, 3);
}

function sides(f: Figure): Figure {
  return f
    .def('D', 'on', c('line', 'B', 'C'), n('1/3'))
    .def('E', 'divide', 'C', 'A', n('5/4'))
    .def('F', 'midpoint', 'A', 'B');
}

function circles(f: Figure): Figure {
  return f
    .def('r', 'circle', 'A', 'E', 'F')
    .def('s', 'circle', 'F', 'D', 'B')
    .def('t', 'circumcircle', 'D', 'C', 'E');
}

describe('Miquel point (ADR-0113)', () => {
  it('checks the fourth point and incidence on random mirrored triangles with an exterior side point', () => {
    for (const f of figures(373)) {
      circles(sides(f)).def('M', 'other', 's', 'r', 'F');
      checkEntry(f, NAME, BOTH);
    }
  });

  it('takes any of the three pairs in either vertex order and keeps the group triangle', () => {
    const f = circles(sides(triangle())).def('M', 'intersect', 's', 't', other('D'));
    for (const base of [
      [f.id('C'), f.id('B'), f.id('A')],
      [f.id('A'), f.id('B'), f.id('C')],
    ] as const) {
      const env = environment(f, [base]);
      checkEntry(
        f,
        NAME,
        [
          ['concyclic', 'A', 'E', 'F', 'M'],
          ['on', 'M', 'r'],
        ],
        'exact mod p',
        env,
      );
      expect(
        drain(configurationLibrary(env)).facts.find((x) => x.source.name === NAME)?.source.triangle,
      ).toEqual(base);
    }
  });

  it('needs no named circles and only explains true inscribed angles', () => {
    const f = sides(triangle()).def(
      'M',
      'other',
      c('circle', 'A', 'E', 'F'),
      c('circle', 'B', 'F', 'D'),
      'F',
    );
    const facts = checkEntry(f, NAME, [CYCLIC]);
    checkHidden(f, facts, [['dangle', 1, 'D', 'M', 'E', 'D', 'C', 'E']]);
  });

  it('rejects tangent corner circles with the same double point, and collapsed corners', () => {
    const tangent = triangle()
      .def('D', 'divide', 'B', 'C', n('1/5'))
      .def('E', 'divide', 'A', 'C', n('1/3'))
      .def('F', 'midpoint', 'A', 'B');
    const collapsed = triangle()
      .def('D', 'midpoint', 'B', 'C')
      .def('E', 'midpoint', 'A', 'C')
      .def('F', 'divide', 'A', 'B', n(1));
    for (const f of [tangent, collapsed]) {
      circles(f).def('M', 'other', 'r', 's', 'F');
      expect(proposals(f, NAME)).toEqual([]);
    }
    const id = tangent.claim('equal', 'M', 'F');
    expect(evalClaim(tangent.doc, id, REGISTRY).value).toBe('true');
  });

  it('requires both circle memberships and every side incidence, even for a perfect visual match', () => {
    const one = circles(sides(triangle())).def('M', 'on', 'r', n(3), n(2));
    expect(proposals(one, NAME)).toEqual([]);
    for (const y of [1, '1.000000001', 2]) {
      const free = triangle()
        .point('D', '8/3', y)
        .def('E', 'divide', 'C', 'A', n('5/4'))
        .def('F', 'midpoint', 'A', 'B');
      circles(free).def('M', 'other', 'r', 's', 'F');
      free.claim('collinear', 'D', 'B', 'C');
      const id = free.claim('on', 'M', 't');
      if (y === 1) expect(evalClaim(free.doc, id, REGISTRY).value).toBe('true');
      expect(proposals(free, NAME)).toEqual([]);
    }
  });
});
