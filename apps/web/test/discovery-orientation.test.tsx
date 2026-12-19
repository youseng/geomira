/** ADR-0225. A sign used to lift an angle is local to the drawing. */
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { Replay } from '../src/panels/DiscoveryDerivation';
import { checked, fact, finder } from './discovery-card-fixture';

function replay(outputs: string[]) {
  const result = checked(fact('collinear', 4, 5, 6));
  const steps = outputs.map((output) => ({ rule: 'In this drawing', inputs: [], output }));
  const claim = { ...result, derivation: { rule: 'angles' as const, cost: 2, parents: [], steps } };
  const { run } = finder({ facts: [claim] });
  return renderToStaticMarkup(<Replay run={run} fact={claim} />);
}

it('explains positive and negative turns once before the first step', () => {
  const html = replay(['orientation(#1,#2,#3)=1', 'orientation(#3,#2,#1)=-1']);
  expect(html).toContain('from BA to BC');
  expect(html).toContain('counterclockwise');
  expect(html).toContain('−1');
  expect(html).toContain('Moving a point can change the sign');
  expect(html.split('counterclockwise')).toHaveLength(2);
  expect(html.indexOf('counterclockwise')).toBeLessThan(html.indexOf('derivation-steps'));
});

it('does not add turn notation to unrelated steps', () => {
  expect(replay(['on(#4,perp_bisector(#2,#3;))'])).not.toContain('counterclockwise');
});
