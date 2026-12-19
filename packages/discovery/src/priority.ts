/**
 * Prefer a structural relation to the many angle statements it can explain.
 * Within one level the usual arity and recency rules apply.
 */
import type { Expr } from '@geomira/kernel/expr';
import type { Closure } from './closure';
import { objectKey } from './terms';
import type { Fact } from './types';
import type { Unit } from './group';

export function priority(kind: string, args?: readonly Expr[]): number {
  // Show the full joins instead of a statement about coincidentally drawn segments.
  if (
    (kind === 'parallel' || kind === 'concurrent') &&
    args?.length &&
    args.every((a) => a.kind === 'call' && a.tool === 'line')
  )
    return 0;
  if (kind === 'equal' && args?.some((a) => a.kind === 'call' && a.tool === 'midpoint')) return 0;
  if (
    kind === 'harmonic' ||
    kind === 'parallel' ||
    kind === 'concyclic' ||
    kind === 'collinear' ||
    kind === 'concurrent'
  )
    return 1;
  if (kind === 'on' && args?.some((a) => a.kind === 'call' && a.tool === 'intersect')) return 0;
  if (kind === 'angle_sum' || kind === 'angle_diff' || kind === 'dangle_lines') return 5;
  if (kind === 'dangle' || kind === 'angle_eq') return 4;
  if (kind === 'conconic' || kind === 'perpendicular') return 3;
  return 2;
}

/** A named carrier already containing several marks describes the single new incidence. */
export function orderOf(kind: string, f: Pick<Fact, 'args' | 'expressions'>, c?: Closure) {
  const arg = f.args[1];
  if (kind === 'on' && c && arg && 'id' in arg) {
    const l = c.lines.find(objectKey(arg.id));
    if ((c.lineSets.get(l)?.size ?? 0) >= 3) return 0;
  }
  return priority(kind, f.expressions);
}

/**
 * A line through many marked points can supply dozens of different joins.
 * Reserve a first turn for each kind within a priority level. This grants no
 * equality of lines or other premise, and preserves every distinct candidate.
 */
export function orderAuxiliary(units: readonly Unit[]): Unit[] {
  const turns = new Map<string, number>();
  return [...units]
    .sort((a, b) => a.objects.length - b.objects.length)
    .map((u) => {
      const level = priority(u.kind.name, u.expressions);
      const key = String(level) + '/' + u.kind.name;
      const turn = turns.get(key) ?? 0;
      turns.set(key, turn + 1);
      return { u, level, turn };
    })
    .sort((a, b) => a.level - b.level || a.turn - b.turn)
    .map((x) => x.u);
}
