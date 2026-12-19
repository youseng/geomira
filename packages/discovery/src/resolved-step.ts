/** ADR-0180. A projection can square the distance to an endpoint without
 * subtracting the two resulting coordinates. Catch a resolved displacement
 * in this step before a later one can erase it. */
import { numbersOf, type Value } from '@geomira/kernel/value';
import { UNIT, type Interval } from '@geomira/num/interval-field';
import { DISCOVERY_STEP_BITS } from '@geomira/num/tolerance';

function indistinguishable(a: Interval, b: Interval) {
  const gap = a.lo > b.hi ? a.lo - b.hi : b.lo - a.hi;
  if (gap <= 0n) return false;
  const large = a.hi > -a.lo ? a.hi : -a.lo;
  return gap < (large > UNIT ? large : UNIT) >> DISCOVERY_STEP_BITS;
}

type Item = Value<Interval>;

/** A direct comparison misses a projection through an intervening midpoint.
 * Walk only the operands that produced this output. Sharing a parent does
 * not let an unrelated branch veto a calculation. */
export function resolvedSteps() {
  const parents = new WeakMap<Item, readonly Item[]>();
  return (out: Item, inputs: readonly Item[]): boolean => {
    if (!parents.has(out) && !inputs.includes(out)) parents.set(out, inputs);
    // Restrict the comparison to bounded-size outputs. A polygon or a trace
    // can carry a long list of points, but is not itself a projection.
    if (
      out.kind !== 'point' &&
      out.kind !== 'number' &&
      out.kind !== 'circle' &&
      out.kind !== 'line'
    )
      return true;
    // point(x, y) passes the same two field elements through unchanged.
    // An arbitrarily close x and y imply no loss of precision here.
    const [a, b] = inputs;
    if (
      inputs.length === 2 &&
      out.kind === 'point' &&
      a?.kind === 'number' &&
      b?.kind === 'number' &&
      out.x === a.v &&
      out.y === b.v
    )
      return true;
    const result = numbersOf(out);
    const seen = new Set(inputs);
    for (const arg of seen) {
      const more = parents.get(arg);
      if (more) for (const p of more) seen.add(p);
      for (const x of numbersOf(arg))
        for (const y of result) if (indistinguishable(x, y)) return false;
    }
    return true;
  };
}
