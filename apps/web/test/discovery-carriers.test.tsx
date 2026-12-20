/** A full-line claim can be true without an intersection of the finite segments. */
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { parse } from '@geomira/lang/parse';
import { FactCard } from '../src/panels/DiscoveryFacts';
import { checked, fact, finder } from './discovery-card-fixture';
import { registry } from './helpers';

const doc = parse(
  `@version 2
A=(0,1)
B=(2,1)
C=(3,1)
O=(0,0)
s=segment(B,C)
w=circle(O,A)
m=line(A,O)
n=line(A,C)
D=(1,0)
E=(0,-1)
F=(-1,0)
p=line(A,D)`,
  registry,
).doc;

function card(kind: string, ...ids: number[]) {
  const f = checked(fact(kind, ...ids));
  const ctx = finder({ facts: [f] }, doc);
  return renderToStaticMarkup(<FactCard {...ctx} fresh claims={[]} fact={f} />);
}

it('explains the scope of a tangent or concurrence on a ranged argument', () => {
  const a = card('tangent', 5, 6);
  expect(a).toContain('claim tangent(s, w)');
  expect(a).toContain('Tangency uses the full supporting lines and circles.');
  expect(card('concurrent', 5, 7, 12)).toContain('Concurrence uses the full supporting lines.');
  expect(card('concurrent', 8, 7, 12)).not.toContain('supporting');
  expect(card('on', 2, 5)).not.toContain('supporting');
});

it('explains the harmonic convention for concyclic points', () => {
  const text = card('harmonic', 1, 10, 9, 11);
  expect(text).toContain('The cross ratio is −1. The four points can be collinear or concyclic.');
});

it('states when only the position on the supporting curve is new', () => {
  const f = { ...checked(fact('on', 2, 5)), carrierKnown: true as const };
  const ctx = finder({ facts: [f] }, doc);
  const html = renderToStaticMarkup(<FactCard {...ctx} fresh claims={[]} fact={f} />);
  expect(html).toContain(
    'The construction puts the point on the supporting curve. Its position within the drawn range was checked locally.',
  );
  expect(html).toContain('claim on(B, s)');
  expect(html).toContain('200/200');
  expect(card('on', 2, 5)).not.toContain('position within the drawn range');
});
