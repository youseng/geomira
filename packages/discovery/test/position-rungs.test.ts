/** ADR-0191. Nearby alignments on the same drawing can require different evidence. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { expect, it } from 'vitest';
import { Figure, REGISTRY as registry } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { hunt } from '../src/hunt';

it('retains each target verdict on a mixed special position', () => {
  const f = new Figure()
    .point('A', 0, 4)
    .point('B', -3, 0)
    .point('C', 4, 0)
    .def('I', 'incenter', 'A', 'B', 'C')
    .def('O', 'circumcenter', 'A', 'B', 'C')
    .def('H', 'orthocenter', 'A', 'B', 'C')
    .def('M', 'midpoint', 'B', 'C');
  const r = hunt({ kind: 'hunt', doc: f.doc, seed: 1 }, { registry });
  if (r.kind !== 'positions') throw Error(r.kind);
  let mixed = false;
  for (const p of r.positions) {
    const seen = new Set<string>();
    for (const fact of p.facts) {
      const w = withFact(p.doc, fact);
      const v = evalClaim(w.doc, w.id, registry);
      if (v.value !== 'true') throw Error('Position fact did not hold');
      seen.add(v.rung);
      expect(fact).toMatchObject({ rung: v.rung });
      if (fact.key === p.target.key) expect(p.rung).toBe(v.rung);
    }
    if (seen.size > 1) mixed = true;
  }
  expect(mixed).toBe(true);
}, 60000);
