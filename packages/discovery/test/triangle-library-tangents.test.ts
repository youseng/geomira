/** ADR-0109. Both touch points must belong to the same circle and vertex. */
import { describe, expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { c, Figure, orient, REGISTRY } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import type { LibraryEnv } from '../src/patterns';
import { show } from './helpers';
import {
  base,
  checkHiding,
  environment,
  localChecks,
  onTriangles,
  proposals,
  right,
  role,
} from './triangle-library-helpers';

function fromFeet(f: Figure): LibraryEnv {
  f.def('I', 'incenter', 'A', 'C', 'B')
    .def('J', 'excenter', 'A', 'C', 'B')
    .def('K', 'excenter', 'B', 'C', 'A')
    .def('L', 'excenter', 'C', 'A', 'B')
    .def('s', 'line', 'B', 'A');
  for (const [i, center] of ['I', 'J', 'K', 'L'].entries()) {
    f.def(`D${String(i)}`, 'foot', center, 'B', 'C')
      .def(`E${String(i)}`, 'foot', center, c('line', 'C', 'A'))
      .def(`F${String(i)}`, 'foot', center, 's');
  }
  return environment(f, [
    role(f, 'I', 'incenter'),
    role(f, 'J', 'excenter', 'A'),
    role(f, 'K', 'excenter', 'B'),
    role(f, 'L', 'excenter', 'C'),
  ]);
}

function fromCircles(f: Figure): LibraryEnv {
  f.def('i', 'incircle', 'B', 'C', 'A')
    .def('e', 'excircle', 'A', 'C', 'B')
    .def('m', 'line', 'A', 'B')
    .def('D', 'intersect', c('line', 'B', 'C'), 'i')
    .def('E', 'intersect', 'i', c('line', 'A', 'C'))
    .def('F', 'intersect', 'm', 'i')
    .def('G', 'tangent_point', 'A', 'e', orient(1))
    .def('X', 'tangent_point', 'A', c('excircle', 'A', 'B', 'C'), orient(-1))
    .def('R', 'foot', c('center', c('excircle', 'B', 'C', 'A')), c('line', 'A', 'C'))
    .def('S', 'foot', c('excenter', 'B', 'A', 'C'), 'A', 'B');
  return environment(f, []);
}

function tangencies(env: LibraryEnv) {
  return proposals(env).filter((s) => s.source.name === 'Equal tangent lengths');
}

describe('incircle and excircle tangent lengths', () => {
  it('gets the two lengths at each vertex for all four centers', () => {
    const env = fromFeet(base());
    const list = tangencies(env).map((s) => show(env.doc, s.fact));
    expect(list).toHaveLength(12);
    for (const i of ['0', '1', '2', '3']) {
      expect(list).toContain(`length(A, E${i}, A, F${i}, 1)`);
      expect(list).toContain(`length(B, D${i}, B, F${i}, 1)`);
      expect(list).toContain(`length(C, D${i}, C, E${i}, 1)`);
    }
  });

  it('checks all centers, side extensions and orientations on random triangles', () => {
    onTriangles(fromFeet);
  });

  it('runs fresh local tests at the numeric rung for radical constructions', () => {
    localChecks(fromFeet(base()), () => 'numeric');
  });

  it('checks the double intersections, inline centers and chosen touch points without named centers', () => {
    const env = fromCircles(base());
    expect(
      tangencies(env)
        .map((x) => show(env.doc, x.fact))
        .sort(),
    ).toEqual([
      'length(A, E, A, F, 1)',
      'length(A, G, A, X, 1)',
      'length(A, R, A, S, 1)',
      'length(B, D, B, F, 1)',
      'length(C, D, C, E, 1)',
    ]);
    onTriangles(fromCircles);
    localChecks(env, () => 'numeric');
  });

  it('hides no false mutants and checks every contact length exactly on a right triangle', () => {
    const env = fromFeet(right());
    expect(tangencies(env)).toHaveLength(12);
    for (const { fact } of tangencies(env)) {
      const w = withFact(env.doc, fact);
      expect(evalClaim(w.doc, w.id, REGISTRY)).toEqual({ value: 'true', rung: 'exact over Q' });
    }
    checkHiding(env);
    checkHiding(fromCircles(base()));
  });

  it('uses a confirmed center only where needed and ignores a free point on a side today', () => {
    const f = base()
      .def('P', 'center', c('incircle', 'A', 'B', 'C'))
      .def('U', 'foot', 'P', 'A', 'B')
      .def('V', 'foot', 'P', 'A', 'C')
      .point('X', 4, 1)
      .def('W', 'foot', 'P', 'A', 'X')
      .def('T', 'foot', c('excenter', 'C', 'A', 'B'), 'A', 'B');
    const i = role(f, 'P', 'incenter', undefined, c('incenter', 'A', 'B', 'C'));
    const env = environment(f, [i]);
    const rows = tangencies(env);
    expect(rows.map((s) => show(f.doc, s.fact))).toEqual(['length(A, U, A, V, 1)']);
    expect(rows[0]?.source.parents).toEqual(['known-P']);
    expect(tangencies(environment(f, []))).toEqual([]);
  });

  it('rejects repeated contacts, different circles, the wrong triangle and a collinear base', () => {
    const f = base()
      .point('X', 2, 3)
      .def('i', 'incircle', 'A', 'B', 'C')
      .def('S', 'tangent_point', 'A', 'i', orient(1))
      .def('T', 'tangent_point', 'A', 'i', orient(1))
      .def('U', 'tangent_point', 'A', c('excircle', 'B', 'A', 'C'), orient(-1))
      .def('V', 'tangent_point', 'A', c('incircle', 'A', 'B', 'X'), orient(-1));
    expect(tangencies(environment(f, []))).toEqual([]);
    const flat = new Figure().point('A', 0, 0).point('B', 1, 0).point('C', 2, 0);
    expect(proposals(fromFeet(flat))).toEqual([]);
  });
});
