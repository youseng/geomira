/** ADR-0109. Altitudes as directed, possibly external bisector lines. */
import { describe, expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { c, Figure, REGISTRY } from '../../claims/test/helpers/build';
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

function orthic(f: Figure): LibraryEnv {
  f.def('D', 'foot', 'A', 'B', 'C')
    .def('E', 'foot', 'B', c('line', 'C', 'A'))
    .def('F', 'foot', 'C', 'B', 'A');
  return environment(f, [
    role(f, 'D', 'foot', 'A'),
    role(f, 'E', 'foot', 'B'),
    role(f, 'F', 'foot', 'C'),
  ]);
}

describe('orthic triangle', () => {
  it('states all three directed bisectors without needing an orthocenter object', () => {
    expect(statements(orthic(base()))).toEqual([
      'dangle(1, E, D, A, A, D, F)',
      'dangle(1, F, E, B, B, E, D)',
      'dangle(1, D, F, C, C, F, E)',
    ]);
  });

  it('holds for random triangles and both orientations, over Q and mod p', () => {
    onTriangles(orthic);
    localChecks(orthic(base()));
  });

  it('covers an external bisector without claiming equal ordinary angles', () => {
    const f = new Figure().point('A', 1, 1).point('B', 0, 0).point('C', 4, 0);
    const env = orthic(f);
    const angles = proposals(env);
    expect(angles).toHaveLength(3);
    const k = checkHiding(env);
    let external = 0;
    for (const { fact } of angles) {
      const directed = withFact(env.doc, fact);
      expect(evalClaim(directed.doc, directed.id, REGISTRY).value).toBe('true');
      const ordinary = { kind: 'angle_eq', args: fact.args.slice(1) };
      const w = withFact(env.doc, ordinary);
      if (evalClaim(w.doc, w.id, REGISTRY).value === 'false') {
        expect(k.derives(ordinary), show(env.doc, ordinary)).toBeUndefined();
        external++;
      }
    }
    expect(external).toBeGreaterThan(0);
  });

  it('uses all the tested foot identities in the bisectors and only the relevant one in each altitude', () => {
    const f = base()
      .def('D', 'intersect', c('line', 'C', 'B'), c('perp', 'A', c('line', 'B', 'C')))
      .def('E', 'foot', 'B', 'A', 'C')
      .def('F', 'intersect', c('line', 'A', 'B'), c('perp', 'C', c('line', 'B', 'A')))
      .def('H', 'orthocenter', 'A', 'B', 'C');
    const env = environment(f, [
      role(f, 'D', 'foot', 'A', c('foot', 'A', 'B', 'C')),
      role(f, 'E', 'foot', 'B'),
      role(f, 'F', 'foot', 'C', c('foot', 'C', 'A', 'B')),
      role(f, 'H', 'orthocenter'),
    ]);
    const rows = proposals(env);
    const angles = rows.filter((s) => s.fact.kind === 'dangle');
    expect(angles).toHaveLength(3);
    for (const s of angles) expect(s.source.parents.slice().sort()).toEqual(['known-D', 'known-F']);
    const ad = rows.find((s) => show(env.doc, s.fact) === 'collinear(A, D, H)');
    expect(ad?.source.parents).toEqual(['known-D']);
    const k = checkHiding(env);
    const args = ['E', 'D', 'H', 'H', 'D', 'F'].map((s) => ({ id: f.id(s) }));
    const reflected = { kind: 'dangle', args: [{ lit: { num: 1n, den: 1n } }, ...args] };
    expect(k.derives(reflected)).toBeDefined();
    const w = withFact(env.doc, reflected);
    expect(evalClaim(w.doc, w.id, REGISTRY).value).toBe('true');
  });

  it('skips a collapsed orthic triangle and a missing foot', () => {
    expect(proposals(orthic(right()))).toEqual([]);
    const env = orthic(base());
    expect(proposals({ ...env, points: env.points.slice(1) })).toEqual([]);
  });
});
