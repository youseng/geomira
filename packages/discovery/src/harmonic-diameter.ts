/**
 * For a chord DE of a proper circle and distinct points M,K of that circle equidistant from
 * D and E, MK is a diameter perpendicular to DE. Normalise M=1,K=−1 so D and E are complex
 * conjugates of modulus one. Then (D−1)/(D+1) is purely imaginary, and its ratio to the
 * conjugate for E is −1. Degenerate or indistinct points supply no inference.
 */
import { fromInteger } from '@geomira/num/rational';
import type { Closure } from './closure';
import type { TermArg } from './closure-view';
import { closureWitness } from './closure-witness';
import { circleBase } from './angles';
import { goalKey, type Input } from './provenance';

export function harmonicByDiameter(
  c: Closure,
  kind: string,
  args: readonly TermArg[],
  trace?: (inputs: Input[]) => void,
): boolean {
  if (kind !== 'harmonic' || args.length !== 4) return false;
  const keys = args.flatMap((a) => ('key' in a ? [a.key] : []));
  const [a, b, u, v] = keys;
  if (a === undefined || b === undefined || u === undefined || v === undefined) return false;
  const paired = (d: string, e: string, m: string, k: string) =>
    c.lengths.same(c.segment(m, d), c.segment(m, e)) &&
    c.lengths.same(c.segment(k, d), c.segment(k, e));
  const first = paired(a, b, u, v);
  if (!first && !paired(u, v, a, b)) return false;
  if (!circleBase(c, keys) || !c.holds('concyclic', args)) return false;
  if (trace !== undefined) {
    const [d, e, m, k] = first ? ([a, b, u, v] as const) : ([u, v, a, b] as const);
    const reason = (name: string, terms: readonly TermArg[]) =>
      closureWitness(c, name, terms, goalKey(c.kinds, name, terms));
    const radii = (x: string) =>
      reason('length', [{ key: x }, { key: d }, { key: x }, { key: e }, { lit: fromInteger(1) }]);
    trace([reason('concyclic', args), radii(m), radii(k)]);
  }
  return true;
}
