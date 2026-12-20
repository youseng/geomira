/** ADR-0180. A degree-valued argument incurs the conversion even
 * when it is a named expression instead of a literal. */
import { expect, it } from 'vitest';
import { c, Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { find } from '../src/find';
import { statement } from './configuration-library-helpers';

it('cannot hide sub-degree convergence behind a named cosine', () => {
  const f = new Figure();
  const names = new Map<number, string>();
  const scalar = (a: number) => {
    const old = names.get(a);
    if (old) return old;
    const id = 'v' + String(names.size);
    names.set(a, id);
    f.def(id, 'add', n(a), n(0));
    return id;
  };
  const pt = (a: number, b: number) =>
    Math.abs(a) <= Math.abs(b) ? c('point', scalar(a), n(b)) : c('point', n(a), scalar(b));
  const one = scalar(1);
  let x = c('point', scalar(0), c('neg', c('cos', c('sub', one, c('cos', one)))));
  // For δ=1−cos(1−cos(1°))>0 the first signed offset is
  // δ²/(30+8δ), then −t²/(2r) with r=4,−2,−3. YX²−OP²=25t²>0.
  for (const [a, b, d, e] of [
    [1, -4, 9, 2],
    [1, -29, -23, 3],
    [3, -15, -13, -27],
    [-2, 0, 16, -24],
  ] as const)
    x = c('circumcenter', pt(a, b), pt(d, e), x);
  f.point('A', 12, 21).point('B', 15, 26);
  for (let i = 0; i < 3; i++) x = c('translate', c('translate', x, 'A', 'B'), 'B', 'A');
  f.add('O', pt(2, 3)).add('P', pt(5, 7)).add('Y', pt(4, -8)).add('X', x);
  const r = find({ kind: 'find', doc: f.doc, seed: 70696 }, { registry });
  if (r.kind !== 'found') throw Error(r.kind);
  expect(r.facts.flatMap((y) => y.chain ?? [y]).map((z) => z.key)).not.toContain(
    statement(f, ['length', 'O', 'P', 'Y', 'X', 1]).key,
  );
}, 60000);
