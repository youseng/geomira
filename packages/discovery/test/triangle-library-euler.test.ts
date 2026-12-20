/** ADR-0109. The Euler line, isogonality and both kinds of orthocenter reflection. */
import { describe, expect, it, vi } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { c, Figure, REGISTRY } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import type { LibraryEnv } from '../src/patterns';
import { drain } from '../src/ticking';
import { triangleLibrary } from '../src/triangle-library';
import { show } from './helpers';
import {
  abc,
  base,
  CYCLES,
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
  f.def('O', 'circumcenter', 'B', 'C', 'A')
    .def('G', 'centroid', 'C', 'A', 'B')
    .def('H', 'orthocenter', 'A', 'B', 'C')
    .def('N', 'ninepoint_center', 'C', 'B', 'A');
  const roles = [
    role(f, 'O', 'circumcenter'),
    role(f, 'G', 'centroid'),
    role(f, 'H', 'orthocenter'),
    role(f, 'N', 'ninepoint_center'),
  ];
  for (const [a, b, d] of CYCLES) {
    const name = `M_${a.toLowerCase()}`;
    f.def(name, 'midpoint', d, b);
    roles.push(role(f, name, 'midpoint', a));
  }
  return roles;
}

function euler(f: Figure): LibraryEnv {
  const points = centers(f);
  f.def('l', 'line', 'B', 'C')
    .def('t', 'reflect', c('line', 'B', 'A'))
    .def('D', 'reflect', 'H', 'l')
    .def('E', 'reflect', 'H', c('line', 'C', 'A'))
    .def('F', 'apply', 't', 'H')
    .def('X', 'reflect', 'H', 'M_a')
    .def('Y', 'reflect', 'H', c('midpoint', 'C', 'A'))
    .def('Z', 'reflect', 'H', 'M_c')
    .def('P', 'isogonal', 'O', 'C', 'B', 'A')
    .def('Q', 'isogonal', 'H', 'A', 'B', 'C');
  return environment(f, points);
}

describe('orthocenter and circumcenter (ADR-0109)', () => {
  it('states complete line, ratios, midpoint, isogonality and reflection facts', () => {
    const env = euler(base());
    const list = statements(env);
    expect(list).toEqual(
      expect.arrayContaining([
        'collinear(O, G, H, N)',
        'length(G, H, O, G, 2)',
        'length(O, N, N, H, 1)',
        'length(A, H, O, M_a, 2)',
        'length(B, H, O, M_b, 2)',
        'length(C, H, O, M_c, 2)',
        'length(A, G, G, M_a, 2)',
        'dangle(1, B, A, H, O, A, C)',
        'dangle(1, C, B, H, O, B, A)',
        'dangle(1, A, C, H, O, C, B)',
        'equal(P, H)',
        'equal(Q, O)',
        'collinear(A, O, X)',
        'collinear(B, O, Y)',
        'collinear(C, O, Z)',
      ]),
    );
    const circle = proposals(env).find((x) => x.fact.kind === 'concyclic');
    expect(circle?.fact.objects.slice().sort()).toEqual(
      ['A', 'B', 'C', 'D', 'E', 'F', 'X', 'Y', 'Z']
        .map((s) => env.doc.objects.find((o) => o.name === s)?.id)
        .sort(),
    );
    expect(proposals(env).every((s) => s.source.parents.length === 0)).toBe(true);
  });

  it('checks each statement on random triangles, including their mirrors', () => {
    onTriangles(euler);
  });

  it('holds locally and over the prime field for every entry', () => {
    localChecks(euler(base()));
  });

  it('only hides true facts, including each reflected point on the constructed circle', () => {
    const f = base().def('w', 'circumcircle', 'A', 'B', 'C');
    const env = euler(f);
    const k = checkHiding(env);
    for (const name of 'DEFXYZ') {
      const args = [name, 'w'].map((s) => ({ id: f.id(s) }));
      const fact = { kind: 'on', args };
      expect(k.derives(fact)).toBe('incidence');
      const w = withFact(env.doc, fact);
      expect(evalClaim(w.doc, w.id, REGISTRY).value).toBe('true');
    }
  });

  it('keeps valid right-triangle facts and never calls a collapsed arm isogonal', () => {
    const env = euler(right());
    const list = statements(env);
    expect(list).toContain('collinear(O, G, H, N)');
    expect(list).not.toContain('length(A, H, O, M_a, 2)');
    expect(list.every((s) => !s.startsWith('dangle') && !s.startsWith('equal'))).toBe(true);
    for (const { fact } of proposals(env)) {
      const w = withFact(env.doc, fact);
      expect(evalClaim(w.doc, w.id, REGISTRY).value, show(env.doc, fact)).toBe('true');
    }
  });

  it('attributes a constructed altitude intersection and side midpoint only when tested', () => {
    const f = base()
      .def(
        'P',
        'intersect',
        c('perp', 'A', c('line', 'B', 'C')),
        c('perp', 'B', c('line', 'C', 'A')),
      )
      .def('T', 'divide', 'B', 'C', { kind: 'lit', value: { num: 1n, den: 2n } })
      .def('U', 'circumcenter', 'A', 'B', 'C')
      .def('V', 'reflect', 'P', 'T');
    const o = role(f, 'U', 'circumcenter');
    const h = role(f, 'P', 'orthocenter', undefined, c('orthocenter', 'A', 'B', 'C'));
    const m = role(f, 'T', 'midpoint', 'A', c('midpoint', 'B', 'C'));
    expect(proposals(environment(f, [o]))).toEqual([]);
    const env = environment(f, [h, o, m]);
    const rows = proposals(env);
    for (const prefix of ['length(A, P, U, T, 2)', 'concyclic(A, B, C, V)', 'collinear(A, U, V)']) {
      const row = rows.find((s) => show(env.doc, s.fact) === prefix);
      expect(row?.source.parents.slice().sort()).toEqual(['known-P', 'known-T']);
      expect(row?.source.triangle).toEqual(abc(f));
    }
    const angle = rows.find((s) => s.fact.kind === 'dangle');
    expect(angle?.source.parents).toEqual(['known-P']);
  });

  it('refuses collinear and repeated base vertices, mismatched triangles and unrelated mirrors', () => {
    const flat = new Figure().point('A', 0, 0).point('B', 3, 0).point('C', 5, 0);
    expect(proposals(euler(flat))).toEqual([]);
    const f = base().point('D', 1, 1);
    const points = centers(f);
    f.def('R', 'reflect', 'H', c('line', 'A', 'D')).def('S', 'reflect', 'H', 'D');
    const env = environment(f, points);
    expect(statements(env).some((s) => s.startsWith('concyclic'))).toBe(false);
    const [a, b] = abc(f);
    expect(proposals({ ...env, triangles: [[a, b, a]] })).toEqual([]);
    expect(proposals({ ...env, triangles: [[a, b, f.id('D')]] })).toEqual([]);
    expect(statements({ ...env, triangles: [[b, a, f.id('C')]] })).toContain(
      'length(A, H, O, M_a, 2)',
    );
  });

  it('does not borrow a circle or isogonal construction from a triangle overlapping this one', () => {
    const f = base().point('X', 4, 1);
    const points = centers(f);
    f.def('P', 'isogonal', 'O', 'X', 'A', 'B').def('k', 'ninepoint_circle', 'A', 'X', 'B');
    const env = environment(f, points);
    // Both false premises would pass the screen in the initial drawing.
    for (const [kind, first, second] of [
      ['equal', 'P', 'H'],
      ['on', 'M_a', 'k'],
    ] as const) {
      const spec = env.kinds.get(kind);
      if (spec === undefined) throw new Error(kind);
      const args = [first, second].map((name) => ({ id: f.id(name) }));
      expect(env.screen.decide(spec, args).kind).toBe('true');
    }
    const rows = proposals(env);
    expect(rows.some(({ fact }) => fact.kind === 'dangle')).toBe(true);
    expect(
      rows.every(
        ({ fact }) => !fact.objects.includes(f.id('P')) && !fact.objects.includes(f.id('k')),
      ),
    ).toBe(true);
  });

  it('omits the Euler line and ratios at band-coincident centers', () => {
    const f = new Figure()
      .point('A', 0, '1732050807568877/1000000000000000')
      .point('B', -1, 0)
      .point('C', 1, 0);
    const env = environment(f, centers(f));
    const rows = proposals(env);
    expect(rows.some((s) => s.source.name === 'Euler line')).toBe(false);
    expect(statements(env)).toContain('length(A, H, O, M_a, 2)');
  });

  it('does not screen an extra proposal after exhausting the pattern budget', () => {
    const env = euler(base());
    const decide = vi.fn(env.screen.decide.bind(env.screen));
    const report = drain(
      triangleLibrary({ ...env, patternLimit: 2, screen: { ...env.screen, decide } }),
    );
    expect(report.caps.join(' ')).toMatch(/2 .*pattern/i);
    expect(report.facts).toEqual([]);
    expect(decide).not.toHaveBeenCalled();
  });

  it('bounds pattern work, unique proposals and the time between yields', () => {
    const env = euler(base());
    const first = drain(triangleLibrary({ ...env, factLimit: 1 }));
    expect(first.facts).toEqual(proposals(env).slice(0, 1));
    expect(first.caps.join(' ')).toMatch(/1 .*fact/i);
    const limited = drain(triangleLibrary({ ...env, patternLimit: 0 }));
    expect(limited.facts).toEqual([]);
    expect(limited.caps.join(' ')).toMatch(/0 .*pattern/i);
    const repeated = { ...env, triangles: [...env.triangles, ...env.triangles] };
    expect(proposals(repeated)).toEqual(proposals(env));
    expect(triangleLibrary(repeated).next().done).toBe(false);
    expect(proposals({ ...env, triangles: [] })).toEqual([]);
  });
});
