/** ADR-0109. The intersection of two tangents and the pole of their chord. */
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
  statements,
} from './triangle-library-helpers';

function meets(f: Figure): LibraryEnv {
  f.def('w', 'circumcircle', 'B', 'A', 'C')
    .def('M', 'midpoint', 'B', 'C')
    .def('K', 'symmedian_point', 'A', 'B', 'C')
    .def('s', 'symmedian', 'A', 'C', 'B')
    .def('b', 'tangent', 'B', 'w')
    .def('c', 'tangent', 'C', 'w')
    .def('P', 'intersect', 'c', 'b')
    .def('Q', 'pole', c('line', 'C', 'B'), 'w')
    .def('R', 'intersect', c('tangent', 'A', c('circle', 'C', 'B', 'A')), 'c')
    .def('T', 'intersect', 'b', c('tangent', 'A', 'w'));
  return environment(f, [role(f, 'M', 'midpoint', 'A'), role(f, 'K', 'symmedian_point')]);
}

function namedLines(f: Figure): LibraryEnv {
  f.def('w', 'circle', 'A', 'B', 'C')
    .def('u', 'tangent', 'B', 'w')
    .def('v', 'tangent', 'C', 'w')
    .def('d', 'line', 'A', 'B')
    .def('s', 'symmedian', 'A', 'B', 'C');
  return environment(f, []);
}

function reverse(f: Figure): LibraryEnv {
  f.def('s', 'symmedian', 'A', 'B', 'C').def('K', 'symmedian_point', 'B', 'C', 'A');
  return environment(f, [role(f, 'K', 'symmedian_point')]);
}

describe('tangents and symmedians', () => {
  it('places a named intersection and a pole on the correct symmedian, with the angle row', () => {
    const list = statements(meets(base()));
    expect(list).toEqual(
      expect.arrayContaining([
        'on(P, s)',
        'collinear(A, P, K)',
        'dangle(1, B, A, P, M, A, C)',
        'on(Q, s)',
        'collinear(A, Q, K)',
        'dangle(1, B, A, Q, M, A, C)',
        'collinear(B, R, K)',
        'collinear(C, T, K)',
      ]),
    );
  });

  it('checks the line, point and angle statements over Q and mod p on random triangles', () => {
    onTriangles(meets);
    localChecks(meets(base()));
    onTriangles(namedLines);
    localChecks(namedLines(base()));
  });

  it('ties the named tangents to a symmedian even without a named meet', () => {
    const env = namedLines(base());
    expect(statements(env)).toEqual(['concurrent(u, v, s)']);
    checkHiding(env);
  });

  it('only hides true consequences of the meet, including concurrency', () => {
    const f = base();
    const env = meets(f);
    const k = checkHiding(env);
    const concurrent = { kind: 'concurrent', args: ['b', 'c', 's'].map((x) => ({ id: f.id(x) })) };
    expect(k.derives(concurrent)).toBe('incidence');
    const w = withFact(f.doc, concurrent);
    expect(evalClaim(w.doc, w.id, REGISTRY)).toEqual({ value: 'true', rung: 'exact over Q' });
  });

  it('ignores the parallel tangents at a diameter without losing the other two symmedians', () => {
    const env = meets(right());
    const list = statements(env);
    expect(list).toContain('collinear(B, R, K)');
    expect(list).toContain('collinear(C, T, K)');
    expect(list.some((s) => s.includes('P') || s.includes('Q'))).toBe(false);
    expect(proposals(namedLines(right()))).toEqual([]);
  });

  it.each([false, true])(
    'uses tested centers behind radius perpendiculars, the centroid and the symmedian point (explicit bisectors %s)',
    (explicit) => {
      const axis = (a: string, b: string) =>
        explicit ? c('perp_bisector', a, b) : c('perp', c('midpoint', a, b), c('line', a, b));
      const f = base()
        .def('O', 'intersect', axis('B', 'C'), axis('A', 'B'))
        .def('G', 'centroid', 'A', 'B', 'C')
        .def('U', 'isogonal', 'G', 'A', 'B', 'C')
        .def(
          'P',
          'intersect',
          c('perp', 'B', c('line', 'O', 'B')),
          c('perp', 'C', c('line', 'O', 'C')),
        )
        .def(
          'Q',
          'intersect',
          c('tangent', 'B', c('circle', 'O', 'B')),
          c('tangent', 'C', c('circle', 'O', 'C')),
        );
      const g = role(f, 'G', 'centroid');
      const k = role(f, 'U', 'symmedian_point', undefined, c('symmedian_point', 'A', 'B', 'C'));
      const o = role(f, 'O', 'circumcenter', undefined, c('circumcenter', 'A', 'B', 'C'));
      const before = proposals(environment(f, [g, k]));
      if (explicit) {
        // ADR-0182. The circle through B is already known to contain A and C.
        expect(before.map((x) => [show(f.doc, x.fact), x.source.parents])).toEqual([
          ['collinear(A, Q, U)', ['known-U']],
          ['dangle(1, B, A, Q, G, A, C)', []],
        ]);
      } else expect(before).toEqual([]);
      const env = environment(f, [g, k, o]);
      const rows = proposals(env);
      const parents = (s: string) => rows.find((x) => show(f.doc, x.fact) === s)?.source.parents;
      for (const p of ['P', 'Q']) {
        const center = p === 'Q' && explicit ? [] : ['known-O'];
        expect(parents(`collinear(A, ${p}, U)`)?.slice().sort()).toEqual([...center, 'known-U']);
        expect(parents(`dangle(1, B, A, ${p}, G, A, C)`)).toEqual(center);
      }
      localChecks(env);
    },
  );

  it('recognizes the reverse construction via two distinct contact points from P', () => {
    const f = new Figure()
      .point('O', 0, 0)
      .point('A', 0, 5)
      .def('w', 'circle', 'O', 'A')
      .point('P', 8, 1)
      .def('B', 'tangent_point', 'P', 'w', orient(1))
      .def('C', 'tangent_point', 'P', 'w', orient(-1));
    const env = reverse(f);
    expect(statements(env)).toEqual(['on(P, s)', 'collinear(A, P, K)']);
    localChecks(env, () => 'numeric');
    checkHiding(env);
  });

  it('rejects a second circle through B and C, tangents at the wrong points, and an accidental coincidence', () => {
    const f = base()
      .point('X', 1, 5)
      .def('w', 'circle', 'A', 'B', 'C')
      .def('k', 'circle', 'X', 'B', 'C')
      .def('P', 'intersect', c('tangent', 'B', 'k'), c('tangent', 'C', 'k'))
      .def('Q', 'intersect', c('tangent', 'B', 'k'), c('tangent', 'C', 'w'))
      .def('R', 'intersect', c('tangent', 'B', 'w'), c('tangent', 'X', 'k'))
      .def('S', 'pole', c('line', 'B', 'C'), 'k');
    expect(proposals(reverse(f))).toEqual([]);
  });
});
