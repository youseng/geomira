/** ADR-0124. Independent reader cases, using the default job and its full budget. */
import { expect, it } from 'vitest';
import { createRegistry } from '../../packages/kernel/src/registry';
import { printClaim } from '../../packages/lang/src/print-claim';
import { claimArgsOf, type Fact } from '../../packages/discovery/src/types';
import { readFigure, run } from './measure';

const registry = createRegistry();

function findings(source: string) {
  const { doc } = readFigure(source, registry);
  const { result: r } = run(doc, registry);
  const print = (f: Fact) => printClaim(doc, f.kind, claimArgsOf(f));
  const shown = r.facts.flatMap((f) => f.chain ?? [f]).map(print);
  const hidden = [
    ...r.construction.shown,
    ...(r.construction.remaining ?? []),
    ...r.facts.flatMap((f) => [
      ...(f.consequences?.shown ?? []),
      ...(f.consequences?.remaining ?? []),
    ]),
  ].map(print);
  return { shown, hidden };
}

function circles(radius: string) {
  return findings(
    'O=(0,0)\nF=(1000,0)\nc=circle(O,0.01)\nd=circle(O,' + radius + ')\nA=on(c,60)\nl=tangent(A,c)',
  );
}
it('a line cutting the slightly larger circle twice is not its tangent', () => {
  const { shown, hidden } = circles('0.01002');
  expect([...shown, ...hidden]).not.toContain('tangent(d, l)');
  expect(hidden).toContain('tangent(c, l)');
});
it('a point on one tiny circle is not on the other and grants no hidden tangent', () => {
  const { shown, hidden } = circles('0.0100001');
  expect(shown).not.toContain('on(A, d)');
  expect(hidden).not.toContain('tangent(d, l)');
  expect(hidden).toContain('on(A, c)');
});
it('separates close fixed lengths with nonrational endpoints', () => {
  const result = findings('O=(0,0)\nA=on(circle(O,1),60)\nB=on(circle(O,1.000000000001),75)');
  expect([...result.shown, ...result.hidden]).not.toContain('OB = OA');
});
it('withholds a homothetic near-incenter and its angle relation', () => {
  const { shown, hidden } = findings(
    'A=(0,0)\nB=(6,0)\nC=(2,4)\nP=homothety(incenter(A,B,C),A,1.000000000001)',
  );
  expect([...shown, ...hidden]).not.toContain('P = incenter(A, B, C)');
  expect([...shown, ...hidden]).not.toContain('∠APB - ∠BCP = 90');
});
it('distinguishes a nearly special rotation from the exact angle', () => {
  const { shown, hidden } = findings(
    'O=(0,0)\nA=(3,7)\nX=rotate(A,O,60.000000000001)\nl=line(O,A)\nm=line(O,X)',
  );
  expect([...shown, ...hidden]).not.toContain('OA = AX');
  expect([...shown, ...hidden]).not.toContain('∡(l, m) = 60');
});

it('withholds contacts through an exactly off-circle base point accepted by the drawing band', () => {
  const { shown, hidden } = findings(
    'O=(0,0)\nF=(1000,0)\nc=circle(O,0.01)\nd=circle(O,0.0100001)\nA=on(c,60)\nl=tangent(A,d)',
  );
  expect([...shown, ...hidden]).not.toContain('tangent(d, l)');
  expect([...shown, ...hidden]).not.toContain('tangent(c, l)');
  expect(hidden).toContain('on(A, c)');
});

it.each([7, 110])('rejects a displaced numeric center X(%i)', (index) => {
  const name = 'kimberling(A, B, C, ' + String(index) + ')';
  const { shown, hidden } = findings(
    'A=(0,0)\nB=(6,0)\nC=(2,4)\nP=homothety(' + name + ',A,1.000000000001)',
  );
  expect([...shown, ...hidden]).not.toContain('P = ' + name);
});

it.each([7, 110])(
  'uses exact input even when a homothety rounds to the identity near X(%i)',
  (index) => {
    const name = 'kimberling(A, B, C, ' + String(index) + ')';
    const input = 'A=(0,0)\nB=(6,0)\nC=(2,4)\nP=homothety(' + name + ',A,';
    const { shown, hidden } = findings(input + '1.00000000000000001)');
    expect([...shown, ...hidden]).not.toContain('P = ' + name);
    expect([...shown, ...hidden]).not.toContain('concyclic(A, B, C, P)');
    const exact = findings(input + '1)');
    expect(exact.shown).toContain('P = ' + name);
  },
);
