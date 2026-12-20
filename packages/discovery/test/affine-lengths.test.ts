/** ADR-0121. Exact vector identities certify a proportional length, including reversed arrows. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { evalContextFor } from '@geomira/kernel/context';
import { evaluate } from '@geomira/kernel/evaluate';
import { FloatField } from '@geomira/num/float-field';
import { ONE, neg, rational, type Rational } from '@geomira/num/rational';
import { createRng } from '@geomira/num/rng';
import { bandThreshold } from '@geomira/num/tolerance';
import { Figure } from '../../claims/test/helpers/build';
import { AffineIncidence } from '../src/affine';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { REGISTRY } from './helpers';

function read(f: Figure) {
  const c = evalContextFor(f.doc);
  if (!c.ok) throw new Error(c.reason);
  const { values } = evaluate(f.doc, REGISTRY, FloatField, c.ctx);
  const rules = new AffineIncidence(f.doc, values, bandThreshold('length', c.ctx));
  const k = drain(knowledgeSteps(f.doc, REGISTRY, claimKindRegistry()));
  return (s: string, lit: Rational, expected = true) => {
    const goal = {
      kind: 'length',
      key: 'length(' + s + ')',
      args: [...Array.from(s, (x) => ({ id: f.id(x) })), { lit }],
    };
    const d = rules.explain(goal);
    expect(d !== undefined, s).toBe(expected);
    if (!expected) return;
    const w = withFact(f.doc, goal);
    expect(evalClaim(w.doc, w.id, REGISTRY)).toEqual({ value: 'true', rung: 'exact over Q' });
    expect(d?.steps.at(-1)?.output).toBe(goal.key);
    expect(d?.steps.at(-1)?.rule).toContain('multiplier');
    expect(k.explain(goal)?.cost).toBeLessThanOrEqual(1);
    expect(k.explainCurrent(goal)?.cost).toBeLessThanOrEqual(1);
    expect(k.derives(goal)).toBeDefined();
  };
}
it('compares every coefficient and honours the orientation and the literal', () => {
  const rng = createRng(12340);
  for (let i = 0; i < 60; i++) {
    const f = new Figure()
      .point('A', -2 - rng.nextInt(7), 0)
      .point('B', 1 + rng.nextInt(7), 1)
      .point('C', rng.nextInt(8), 4 + rng.nextInt(9))
      .def('T', 'translate', 'A', 'B', 'C')
      .def('M', 'midpoint', 'C', 'T')
      .def('G', 'centroid', 'A', 'B', 'C')
      .def('D', 'midpoint', 'B', 'C');
    const check = read(f);
    check('CTAB', ONE);
    check('ABTC', ONE);
    check('CBTA', ONE);
    check('CMBA', rational(1n, 2n));
    check('ABTM', rational(2n));
    check('DGAD', rational(1n, 3n));
    check('ABTC', neg(ONE), false);
    check('ABTC', rational(2n), false);
    check('ABTT', ONE, false);
    check('CCAC', ONE, false);
  }
});
it('does not use measured equality or a near match as an affine equation', () => {
  const f = new Figure()
    .point('A', 0, 0)
    .point('B', 4, 0)
    .point('C', 0, 1)
    .point('D', 4, 1)
    .point('P', '4000001/1000000', 1);
  const check = read(f);
  check('ABCD', ONE, false);
  check('ABCP', ONE, false);
});
