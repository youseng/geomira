/** ADR-0147. Unmarked circle centers and points of contact. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { exprEquals } from '@geomira/kernel/expr';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, n, type Arg, REGISTRY } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { scan } from './auxiliary-check';

function seek(f: Figure, kind: string, terms: Arg[]) {
  const args = terms.map((a) => f.expr(a));
  const fact = scan(f).find(
    (g) =>
      g.kind === kind &&
      g.expressions?.length === args.length &&
      g.expressions.every((e, i) => {
        const term = args[i];
        return term !== undefined && exprEquals(e, term);
      }),
  );
  if (!fact) return undefined;
  expect(fact.objects.every((id) => f.doc.objects.some((o) => o.id === id))).toBe(true);
  const w = withFact(f.doc, fact);
  return evalClaim(w.doc, w.id, REGISTRY);
}

function base(x: number, y: number, h: number) {
  return new Figure().point('A', x - 4 * h, y).point('C', x + 4 * h, y);
}
const center = c('center', 'w');
const through = ['D', center, 'P', 'Q'];
function cyclic(x: number, y: number, h: number) {
  return base(x, y, h)
    .def('w', 'diameter_circle', 'A', 'C')
    .def('P', 'on', 'w', n(2), n(3))
    .def('Q', 'on', 'w', n(-1), n(1));
}
it('looks for cyclic quadrilaterals through an unmarked center and two points of the circle', () => {
  const rng = createRng(14703);
  for (let i = 0; i < 20; i++) {
    const x = rng.nextInt(20),
      y = rng.nextInt(20),
      h = (i % 2 ? 1 : -1) * (1 + rng.nextInt(6));
    const f = cyclic(x, y, h).def('D', 'on', c('circumcircle', center, 'P', 'Q'), n(i + 7), n(1));
    expect(seek(f, 'concyclic', through)).toEqual({ value: 'true', rung: 'exact over Q' });
    expect(
      seek(cyclic(x, y, h).point('D', x + 9 * h, y - 5 * h), 'concyclic', through),
    ).toBeUndefined();
  }
}, 60000);
const foot = (w: string) => c('foot', c('center', w), 'A', 'C');
const sides = ['A', foot('w'), 'C', foot('u'), n(1)];
function tangents(x: number, y: number, h: number) {
  return base(x, y, h)
    .point('B', x - 2 * h, y + 6 * h)
    .def('D', 'reflect', 'B', c('midpoint', 'A', 'C'))
    .def('s', 'segment', 'A', 'C')
    .def('w', 'incircle', 'A', 'B', 'C')
    .def('u', 'incircle', 'A', 'D', 'C');
}
it('compares the two tangent lengths on a shared side with an exact ratio literal', () => {
  const rng = createRng(14704);
  for (let i = 0; i < 20; i++) {
    const x = rng.nextInt(32),
      y = rng.nextInt(32),
      h = (i % 2 ? -1 : 1) * (1 + rng.nextInt(7));
    const f = tangents(x, y, h);
    expect(seek(f, 'length', sides)?.value).toBe('true');
    const g = base(x, y, h)
      .point('B', x - 2 * h, y + 6 * h)
      .point('D', x + 3 * h, y - 6 * h)
      .def('s', 'segment', 'A', 'C')
      .def('w', 'incircle', 'A', 'B', 'C')
      .def('u', 'incircle', 'A', 'D', 'C');
    expect(seek(g, 'length', sides)).toBeUndefined();
  }
}, 60000);
it('omits a marked center, a marked foot and a nontangent carrier', () => {
  const marked = cyclic(0, 0, 1)
    .def('O', 'center', 'w')
    .def('D', 'on', c('circumcircle', center, 'P', 'Q'), n(6), n(1));
  expect(seek(marked, 'concyclic', through)).toBeUndefined();
  expect(
    seek(tangents(1, 4, -2).def('F', 'foot', center, 'A', 'C'), 'length', sides),
  ).toBeUndefined();
  const plain = base(0, 0, 1)
    .point('B', -2, 6)
    .def('D', 'reflect', 'B', c('midpoint', 'A', 'C'))
    .def('s', 'segment', 'A', 'C')
    .def('w', 'circle', 'B', n(1))
    .def('u', 'circle', 'D', n(2));
  expect(seek(plain, 'length', sides)).toBeUndefined();
});

it('rejects an extra mark that coincides with one endpoint', () => {
  const f = cyclic(9, 13, -6).def('D', 'on', c('circumcircle', center, 'P', 'Q'), n(5), n(1));
  const doc = {
    ...f.doc,
    claims: [{ id: f.doc.nextId, kind: 'concyclic', args: through.map((a) => f.expr(a)) }],
    nextId: f.doc.nextId + 1,
  };
  expect(evalClaim(doc, f.doc.nextId, REGISTRY)).toMatchObject({
    value: 'undefined',
    status: 'degenerate',
  });
  expect(seek(f, 'concyclic', through)).toBeUndefined();
});
