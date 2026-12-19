/** ADR-0109. Distinguish the two arc midpoints and their different pairs of centers. */
import { describe, expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { c, Figure, onArc, REGISTRY } from '../../claims/test/helpers/build';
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

function centers(f: Figure) {
  f.def('I', 'incenter', 'A', 'B', 'C')
    .def('J', 'excenter', 'A', 'C', 'B')
    .def('K', 'excenter', 'B', 'C', 'A')
    .def('L', 'excenter', 'C', 'B', 'A');
  return [
    role(f, 'I', 'incenter'),
    role(f, 'J', 'excenter', 'A'),
    role(f, 'K', 'excenter', 'B'),
    role(f, 'L', 'excenter', 'C'),
  ];
}

/** M on the arc not containing A, T on its complement. */
function arcs(f: Figure): LibraryEnv {
  const points = centers(f);
  f.def('w', 'circle', 'A', 'B', 'C')
    .def('s', 'perp_bisector', 'B', 'C')
    .def('M', 'intersect', 's', 'w', onArc('B', 'C', 'A', true))
    .def('T', 'intersect', 's', 'w', onArc('B', 'C', 'A'));
  return environment(f, [
    ...points,
    role(f, 'M', 'arc_midpoint', 'A'),
    role(f, 'T', 'arc_midpoint_other', 'A'),
  ]);
}

function excentral(f: Figure): LibraryEnv {
  const points = centers(f);
  f.def('P', 'orthocenter', 'L', 'K', 'J')
    .def('s', 'line', 'K', 'L')
    .def('l', 'line', 'J', 'I')
    .def('D', 'foot', 'J', 's')
    .def('E', 'foot', 'K', 'L', 'J')
    .def('F', 'foot', 'L', c('line', 'K', 'J'));
  return environment(f, points);
}

describe('incenter–excenter lemma', () => {
  it('states exactly which centers lie on the two circles and which arc each bisector meets', () => {
    const env = arcs(base());
    const list = statements(env);
    expect(list).toEqual(
      expect.arrayContaining([
        'length(M, B, M, C, 1)',
        'length(M, B, M, I, 1)',
        'length(M, B, M, J, 1)',
        'length(T, B, T, C, 1)',
        'length(T, B, T, K, 1)',
        'length(T, B, T, L, 1)',
        'collinear(A, I, M, J)',
        'collinear(A, K, T, L)',
        'concyclic(B, C, I, J)',
        'concyclic(B, C, K, L)',
      ]),
    );
    expect(list).not.toContain('length(T, B, T, I, 1)');
    expect(list).not.toContain('length(M, B, M, K, 1)');
  });

  it('the geometric hypotheses work on random triangles, mirrored and perturbed', () => {
    onTriangles(arcs);
    localChecks(arcs(base()), () => 'numeric');
  });

  it('hides no incorrect equality on either arc of a right triangle', () => {
    const env = arcs(right());
    expect(statements(env)).toContain('length(M, B, M, J, 1)');
    checkHiding(env);
  });

  it('transfers a tested midpoint of two centers to the original circumcircle', () => {
    const f = base()
      .def('I', 'incenter', 'A', 'B', 'C')
      .def('J', 'center', c('excircle', 'A', 'B', 'C'))
      .def('P', 'midpoint', 'I', 'J')
      .def('w', 'circle', 'A', 'B', 'C');
    const env = environment(f, [
      role(f, 'I', 'incenter'),
      role(f, 'J', 'excenter', 'A', c('excenter', 'A', 'B', 'C')),
      role(
        f,
        'P',
        'arc_midpoint',
        'A',
        c('intersect', c('perp_bisector', 'B', 'C'), 'w', onArc('B', 'C', 'A', true)),
      ),
    ]);
    const rows = proposals(env);
    const parents = (label: string) =>
      rows.find((x) => show(env.doc, x.fact) === label)?.source.parents;
    expect(parents('concyclic(A, B, C, P)')).toEqual(['known-P']);
    expect(parents('length(P, B, P, J, 1)')?.slice().sort()).toEqual(['known-J', 'known-P']);
    const k = checkHiding(env);
    const incidence = { kind: 'on', args: [{ id: f.id('P') }, { id: f.id('w') }] };
    expect(k.derives(incidence)).toBe('incidence');
    const w = withFact(f.doc, incidence);
    expect(evalClaim(w.doc, w.id, REGISTRY).value).toBe('true');
    localChecks(env, () => 'numeric');
  });

  it('tests the second-intersection premise and allows a missing excenter', () => {
    const f = base()
      .def('w', 'circumcircle', 'A', 'B', 'C')
      .def('P', 'incenter', 'A', 'B', 'C')
      .def('X', 'other', c('line', 'A', 'P'), 'w', 'A');
    const i = role(f, 'P', 'incenter');
    const m = role(
      f,
      'X',
      'arc_midpoint',
      'A',
      c('intersect', c('perp_bisector', 'B', 'C'), 'w', onArc('B', 'C', 'A', true)),
    );
    const env = environment(f, [i, m]);
    expect(statements(env)).toContain('length(X, B, X, P, 1)');
    expect(proposals(env).every((x) => x.source.parents.includes('known-X'))).toBe(true);
    expect(proposals(environment(f, [i]))).toEqual([]);
    localChecks(env, () => 'numeric');
  });
});

describe('excentral triangle', () => {
  it('states the feet, altitudes, their intersection and the exact ordinary right angles', () => {
    const list = statements(excentral(base()));
    expect(list).toEqual(
      expect.arrayContaining([
        'collinear(A, I, J)',
        'collinear(A, K, L)',
        'perpendicular(l, s)',
        'angle_sum(K, B, L, K, B, L, 180)',
        'angle_sum(L, C, J, L, C, J, 180)',
        'equal(I, P)',
        'equal(A, D)',
        'equal(B, E)',
        'equal(C, F)',
      ]),
    );
  });

  it('every statement holds under reflection and perturbation with the standard floor', () => {
    onTriangles(excentral);
    localChecks(excentral(base()), () => 'numeric');
  });

  it('uses the exact rational rung for the 3–4–5 triangle when available and never hides a false mutant', () => {
    const env = excentral(right());
    checkHiding(env);
    for (const { fact } of proposals(env)) {
      const w = withFact(env.doc, fact);
      expect(evalClaim(w.doc, w.id, REGISTRY), show(env.doc, fact)).toEqual({
        value: 'true',
        rung: 'exact over Q',
      });
    }
  });

  it('refuses a collapsed base and does not use excenters of a different triangle', () => {
    const flat = new Figure().point('A', 0, 0).point('B', 1, 0).point('C', 2, 0);
    expect(proposals(excentral(flat))).toEqual([]);
    const f = base().point('X', 2, 3);
    const points = centers(f);
    f.def('P', 'orthocenter', 'X', 'K', 'L').def('D', 'foot', 'J', 'X', 'K');
    const env = environment(f, points);
    expect(statements(env).some((s) => s.startsWith('equal'))).toBe(false);
    const onlyExcenters = environment(f, points.slice(1));
    expect(statements(onlyExcenters)).toContain('collinear(A, K, L)');
    expect(statements(onlyExcenters)).not.toContain('collinear(A, I, J)');
  });
});
