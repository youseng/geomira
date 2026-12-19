/** ADR-0109. Incidences, center, radius and three diameters of the nine-point circle. */
import { describe, expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { c, Figure, n, REGISTRY } from '../../claims/test/helpers/build';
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
  statements,
} from './triangle-library-helpers';

function nine(f: Figure, includeCenters = true): LibraryEnv {
  f.def('H', 'orthocenter', 'A', 'B', 'C')
    .def('M_a', 'midpoint', 'C', 'B')
    .def('M_b', 'midpoint', 'C', 'A')
    .def('M_c', 'midpoint', 'B', 'A')
    .def('D', 'foot', 'A', 'B', 'C')
    .def('E', 'foot', 'B', 'C', 'A')
    .def('F', 'foot', 'C', c('line', 'A', 'B'))
    .def('K_a', 'midpoint', 'A', 'H')
    .def('K_b', 'midpoint', 'H', 'B')
    .def('K_c', 'divide', 'C', 'H', n('1/2'));
  if (includeCenters)
    f.def('O', 'circumcenter', 'A', 'B', 'C').def('N', 'ninepoint_center', 'A', 'B', 'C');
  return environment(f, [
    role(f, 'H', 'orthocenter'),
    ...(includeCenters ? [role(f, 'O', 'circumcenter'), role(f, 'N', 'ninepoint_center')] : []),
    role(f, 'M_a', 'midpoint', 'A'),
    role(f, 'M_b', 'midpoint', 'B'),
    role(f, 'M_c', 'midpoint', 'C'),
    role(f, 'D', 'foot', 'A'),
    role(f, 'E', 'foot', 'B'),
    role(f, 'F', 'foot', 'C'),
  ]);
}

function withoutCenters(f: Figure): LibraryEnv {
  return nine(f, false);
}

describe('nine-point circle', () => {
  it('gives the full circle, its center and radius, and each pair of opposite points', () => {
    const list = statements(nine(base()));
    expect(list).toEqual(
      expect.arrayContaining([
        'concyclic(M_a, M_b, M_c, D, E, F, K_a, K_b, K_c)',
        'length(O, A, N, M_a, 2)',
        'length(N, M_a, N, M_b, 1)',
        'length(N, M_a, N, M_c, 1)',
        'collinear(M_a, N, K_a)',
        'collinear(M_b, N, K_b)',
        'collinear(M_c, N, K_c)',
        'length(M_a, K_a, O, A, 1)',
        'length(M_b, K_b, O, B, 1)',
        'length(M_c, K_c, O, C, 1)',
      ]),
    );
    expect(statements(withoutCenters(base()))).toEqual(
      expect.arrayContaining(['length(M_a, K_a, M_b, K_b, 1)', 'length(M_a, K_a, M_c, K_c, 1)']),
    );
  });

  it('checks every statement on random and mirrored triangles and fresh local samples', () => {
    onTriangles(nine);
    localChecks(nine(base()));
  });

  it('checks equal diameters without either circle center drawn', () => {
    onTriangles(withoutCenters);
    localChecks(withoutCenters(base()));
  });

  it('all nine radii follow, while false mutants remain unexplained', () => {
    const f = base();
    const env = nine(f);
    const k = checkHiding(env);
    for (const x of ['M_b', 'M_c', 'D', 'E', 'F', 'K_a', 'K_b', 'K_c']) {
      const args = ['N', 'M_a', 'N', x].map((s) => ({ id: f.id(s) }));
      const fact = { kind: 'length', args: [...args, { lit: n(1).value }] };
      expect(k.derives(fact), show(env.doc, fact)).toBe('incidence');
      const w = withFact(env.doc, fact);
      expect(evalClaim(w.doc, w.id, REGISTRY).value).toBe('true');
    }
  });

  it('keeps only separated points on right and isosceles triangles', () => {
    const isosceles = new Figure().point('A', 0, 5).point('B', -3, 0).point('C', 3, 0);
    for (const f of [right(), isosceles]) {
      const env = nine(f);
      const rows = proposals(env).filter((x) => x.source.name === 'Nine-point circle');
      const circle = rows.find((x) => x.fact.kind === 'concyclic');
      expect(circle?.fact.objects.length).toBeLessThan(9);
      for (const { fact } of rows) {
        const w = withFact(env.doc, fact);
        expect(evalClaim(w.doc, w.id, REGISTRY).value, show(env.doc, fact)).toBe('true');
      }
    }
  });

  it('uses a tested altitude foot, inline orthocenter and named circle even without four points', () => {
    const f = base()
      .point('P', 1, 1)
      .def('s', 'line', 'B', 'C')
      .def('D', 'intersect', 's', c('perp', 'A', 's'))
      .def('k', 'ninepoint_circle', 'B', 'A', 'C')
      .def('L', 'midpoint', c('orthocenter', 'B', 'C', 'A'), 'A')
      .def('R', 'divide', 'B', 'P', n('1/2'))
      .def('Q', 'midpoint', 'B', 'P');
    const env = environment(f, [role(f, 'D', 'foot', 'A', c('foot', 'A', 'B', 'C'))]);
    const rows = proposals(env);
    expect(rows.map((s) => show(env.doc, s.fact))).toEqual(['on(D, k)', 'on(L, k)']);
    expect(rows.map((s) => s.source.parents)).toEqual([['known-D'], []]);
    localChecks(env);
    checkHiding(env);
  });

  it('links the correct identification for each endpoint in a partial circle', () => {
    const f = base()
      .def(
        'X',
        'intersect',
        c('perp', 'A', c('line', 'B', 'C')),
        c('perp', 'B', c('line', 'C', 'A')),
      )
      .def('Y', 'midpoint', 'X', 'C')
      .def('Z', 'divide', 'A', 'B', n('1/2'))
      .def('N', 'midpoint', 'X', c('circumcenter', 'A', 'B', 'C'))
      .def('D', 'foot', 'A', 'B', 'C')
      .def('U', 'reflect', 'X', 'D')
      .def('k', 'ninepoint_circle', 'A', 'B', 'C')
      .def('V', 'divide', 'A', 'X', n('1/3'));
    const env = environment(f, [
      role(f, 'X', 'orthocenter', undefined, c('orthocenter', 'A', 'B', 'C')),
      role(f, 'Z', 'midpoint', 'C', c('midpoint', 'A', 'B')),
      role(f, 'N', 'ninepoint_center', undefined, c('ninepoint_center', 'A', 'B', 'C')),
      role(f, 'D', 'foot', 'A'),
    ]);
    const parents = (label: string) =>
      proposals(env).find((s) => show(env.doc, s.fact) === label)?.source.parents;
    expect(parents('collinear(Z, N, Y)')?.slice().sort()).toEqual([
      'known-N',
      'known-X',
      'known-Z',
    ]);
    expect(parents('on(Y, k)')).toEqual(['known-X']);
    expect(parents('on(V, k)')).toBeUndefined();
    expect(parents('concyclic(A, B, C, U)')).toEqual(['known-X']);
  });
});
