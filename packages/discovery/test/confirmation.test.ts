import { describe, expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { testClaim } from '@geomira/claims/job';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { ONE } from '@geomira/num/rational';
import { deriveSeed } from '@geomira/num/rng';
import { c, Figure, near, oppositeSide } from '../../claims/test/helpers/build';
import { makeCandidate, type Candidate } from '../src/candidates';
import { asFact, confirmUnits, withFact } from '../src/confirm';
import type { Unit } from '../src/group';
import { REGISTRY as registry } from './helpers';

const kinds = claimKindRegistry();

function claim(fig: Figure, name: string, points: string): Candidate {
  const spec = kinds.get(name);
  if (spec === undefined) throw new Error(name);
  const args = Array.from(points).map((p) => ({ id: fig.id(p) }));
  return makeCandidate(spec, name === 'length' ? [...args, { lit: ONE }] : [{ lit: ONE }, ...args]);
}

function confirm(f: Figure, c: Candidate, group: Partial<Unit> = {}) {
  const gen = confirmUnits(
    {
      job: { kind: 'find', doc: f.doc, seed: 20 },
      env: { registry },
      kinds,
      n: 200,
      tests: 5,
      tag: () => undefined,
      regroup: () => [],
    },
    [{ ...c, parts: [c], construction: false, ...group }],
  );
  for (;;) {
    const r = gen.next();
    if (r.done === true) return r.value;
  }
}

/** The nearest intersection changes under a small motion even when the two roots stay distinct. */
function movingIntersection() {
  return new Figure()
    .point('A', -1.15, 6.5)
    .point('B', -4, 0)
    .point('C', 4, 0)
    .def('M', 'midpoint', 'A', 'B')
    .def('N', 'midpoint', 'A', 'C')
    .def(
      'T',
      'intersect',
      c('perp_bisector', 'B', 'C'),
      c('circumcircle', 'A', 'B', 'C'),
      oppositeSide('A', c('line', 'B', 'C')),
    )
    .def(
      'Y',
      'intersect',
      c('perp_bisector', 'A', 'B'),
      c('circumcircle', 'A', 'N', 'T'),
      near('M'),
    );
}

describe('confirmation of exactly what is displayed', () => {
  it('rejects an unstable nearest intersection even when 200 random draws miss the other branch', () => {
    const f = movingIntersection();
    const x = claim(f, 'dangle', 'ATNYAT');
    const w = withFact(f.doc, asFact(x));
    const local = testClaim(
      {
        kind: 'testClaim',
        regime: 'local',
        doc: w.doc,
        claim: w.id,
        seed: deriveSeed(20, 1),
        n: 200,
      },
      { registry },
    );
    expect(local.kind === 'verdict' && local.verdict.kind).toBe('holds');
    expect(evalClaim(w.doc, w.id, registry).value).toBe('true');
    const r = confirm(f, x);
    expect(r.found).toHaveLength(0);
    expect(r.unconfirmed.map((t) => t.fact.key)).toContain(x.key);
  });

  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 1, 0)
    .point('C', 1, 4)
    .def('M', 'midpoint', 'A', 'B');
  const a = claim(f, 'length', 'AMMB');
  it('checks every displayed link, including links generated from a spanning forest', () => {
    const b = claim(f, 'length', 'AMBC');
    const r = confirm(f, a, { checks: [a], chain: [a, b] });
    expect(r.found.flatMap((x) => x.chain ?? [x]).map((x) => x.key)).not.toContain(b.key);
    expect(r.unconfirmed.map((t) => t.fact.key)).toContain(b.key);
  });

  it('retains a tested link when a different member fails and no class can be rebuilt', () => {
    const b = claim(f, 'length', 'AMBC');
    const r = confirm(f, a, { key: 'group', checks: [a], chain: [a, b] });
    expect(r.found.map((x) => x.key)).toEqual([a.key]);
    expect(r.found[0]?.verdict.tally.true).toBe(200);
    expect(r.unconfirmed.map((x) => x.fact.key)).toEqual([b.key]);
    expect(r.runs).toBe(2);
  });

  it('keeps local tallies and the current check without retaining sample documents', () => {
    const v = confirm(f, a).found[0]?.verdict;
    expect(v?.current?.value).toBe('true');
    expect(v?.tally.true).toBe(200);
    expect(v).not.toHaveProperty('example');
    expect(v).not.toHaveProperty('counterexample');
  });
});
