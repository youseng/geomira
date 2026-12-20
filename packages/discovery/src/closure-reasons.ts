/** Named premises in the closure (ADR-0107), before and after changing representatives. */
import type { ClaimKinds } from '@geomira/claims/kind-registry';
import type { ClosureState, ClosureView } from './closure-view';
import type { FactData } from './closure-data';
import type { Instance } from './terms';
import type { Input, Witness } from './provenance';
import { TICK, type Ticking } from './ticking';

export const onKey = (p: string, curve: string) => `on(${p},${curve})`;
export const centerKey = (o: string, circle: string) => `center(${circle})=${o}`;
export const perpKey = (a: string, b: string) => `perpendicular(${[a, b].sort().join(',')})`;
export const midKey = (m: string, x: string, y: string) =>
  `midpoint(${[x, y].sort().join(',')})=${m}`;
export const ratioKey = (s: string, t: string, k: string) => `length(${s}&${t}&${k})`;

export function aliases(c: ClosureView, args: readonly string[]): Input[] {
  return args.map((k) => {
    if (k.startsWith('q')) return null;
    if (c.isLine(k)) return c.lines.why(k);
    if (c.isCircle(k)) return c.circles.why(k);
    return c.points.why(k);
  });
}

/** Relating a term to a direction uses both the line merge and the parallel merge. */
export function directionInputs(c: ClosureView, line: string): Input[] {
  return [c.lines.why(line), c.parallels.why(c.lines.find(line))];
}

export function onInputs(c: ClosureView, p: string, line: string): Input[] {
  return [c.points.why(p), c.reasons?.get(onKey(c.points.find(p), line))];
}

export function lineInputs(c: ClosureView, p: string, q: string, line: string): Input[] {
  return [...onInputs(c, p, line), ...onInputs(c, q, line)];
}

export function mapSource(c: ClosureView, map: string): Witness | undefined {
  return c.reasons?.get(`map(${map})`);
}

/** Register each source before any class representatives are chosen. */
function* seedSources(
  c: ClosureState,
  kinds: ClaimKinds,
  given: readonly FactData[],
  inst: readonly Instance[],
): Ticking<void> {
  const r = c.reasons;
  if (r === undefined) return;
  for (const [i, x] of inst.entries()) {
    if (i % TICK === TICK - 1) yield undefined;
    r.seed(kinds, x, given[i - c.terms.instances.length]);
    const [m, a, b] = x.args;
    if (
      x.origin === 'midpoint' &&
      x.claim === 'collinear' &&
      m !== undefined &&
      a !== undefined &&
      b !== undefined
    )
      r.put(midKey(m, a, b), 'Midpoint by construction', [r.instance(x)], 0);
  }
  for (const [k, m] of c.terms.maps) r.put(`map(${k})`, `By construction (${m.type})`, [], 0);
  for (const [circle, center] of c.terms.centers)
    r.put(centerKey(center, circle), 'Centre by construction', [], 0);
}

/** Definition aliases and unconditional equalities are available to every subsequent pass. */
export function* initialize(
  c: ClosureState,
  kinds: ClaimKinds,
  given: readonly FactData[],
  inst: readonly Instance[],
): Ticking<void> {
  yield* seedSources(c, kinds, given, inst);
  for (const [i, [a, b]] of c.terms.same.entries()) {
    if (i % TICK === TICK - 1) yield undefined;
    const reason = c.reasons?.put(`${a}=${b}`, 'Same definition', [], 0);
    c.points.union(a, b, reason);
    c.lines.union(a, b, reason);
    c.circles.union(a, b, reason);
  }
  for (const [i, x] of inst.entries()) {
    if (i % TICK === TICK - 1) yield undefined;
    if (x.claim === 'equal' && x.args[0] !== undefined && x.args[1] !== undefined)
      c.points.union(x.args[0], x.args[1], c.reasons?.instance(x));
  }
}
