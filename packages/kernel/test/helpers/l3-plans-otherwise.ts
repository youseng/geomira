/**
 * Argument plans of otherwise(x, y) for law L3 (ADR-0281): one object per capability, and in two
 * samples of five a first object that does not exist, so the second one is compared too.
 */
import type { Rng } from '@geomira/num/rng';
import { call, type Expr } from '../../src/expr';
import type { Capability } from '../../src/value';
import { num } from './doc';

function make(cap: Capability, point: () => Expr, rng: Rng, exists: boolean): Expr {
  const P = point();
  const next = exists ? point : () => P;
  if (cap === 'linear') return call('line', [P, next()]);
  if (cap === 'round') return call('circle', [P, next(), next()]);
  if (cap === 'conic') return call('conic', [P, next(), next(), next(), next()]);
  if (cap === 'polygon') return call('polygon', [P, point(), point()]);
  if (cap === 'number') return exists ? num(rng.nextInt(9)) : call('div', [num(1), num(0)]);
  return exists ? P : call('intersect', [call('line', [P, point()]), call('line', [P, P])]);
}

export function otherwisePlan(rng: Rng, caps: readonly Capability[], point: () => Expr): Expr[] {
  const exists = rng.nextFloat() < 0.6;
  return caps.map((c, i) => make(c, point, rng, i > 0 || exists));
}
