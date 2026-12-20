/** ADR-0217. Leave half the precision for further nonlinear operations. */
import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { screenFigure } from '@geomira/claims/screen';
import { createRng } from '@geomira/num/rng';
import { c, Figure, n, REGISTRY as registry } from '../../claims/test/helpers/build';
import { precisionSteps } from '../src/precision';
import { drain } from '../src/ticking';

function cuts(x: number, y: number, levels: number) {
  const f = new Figure().point('O', x, y).point('A', 5, -2).point('B', 4, 13);
  let p = 'O';
  for (let i = 0; i < levels; i++) {
    const name = 'I' + String(i);
    f.def(name, 'incenter', p, 'A', 'B');
    p = name;
  }
  return f.def('P', 'intersect', c('line', p, 'A'), c('line', p, 'B'));
}

it('resolves two independent cuts of the same point and separates a perturbed cut', () => {
  const rng = createRng(21701);
  const k = claimKindRegistry().get('equal');
  if (!k) throw Error('Unknown equality');
  for (let i = 0; i < 20; i++) {
    const f = cuts((i % 2 ? 1 : -1) * (10 + rng.nextInt(10)), rng.nextInt(15), 8);
    f.def('Q', 'intersect', c('line', 'I7', 'A'), c('line', 'I7', 'O'));
    const s = screenFigure(f.doc, registry, i);
    if ('reason' in s) throw Error(s.reason);
    const p = drain(precisionSteps(f.doc, registry, s.ctx));
    expect(p.test(k, [f.expr('P'), f.expr('Q')])).toBe('consistent');
    expect(p.test(k, [f.expr('P'), f.expr('I6')])).toBe('excluded');
    const shifted = c(
      'translate',
      'Q',
      c('point', n(0), n(0)),
      c('point', n('1/10000000000000'), n(0)),
    );
    expect(p.test(k, [f.expr('P'), f.expr(shifted)])).not.toBe('consistent');
  }
});

it('withholds a deeper computation once the remaining precision is insufficient', () => {
  const f = cuts(-9, 9, 12);
  const s = screenFigure(f.doc, registry, 21702);
  const k = claimKindRegistry().get('equal');
  if ('reason' in s || !k) throw Error('No screen');
  const p = drain(precisionSteps(f.doc, registry, s.ctx));
  expect(p.test(k, [f.expr('P'), f.expr('I11')])).toBe('unavailable');
});
