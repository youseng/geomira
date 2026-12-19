/**
 * Prefer a structural relation to the many angle statements it can explain.
 * Within one level the usual arity and recency rules apply.
 */
import { callsOf } from '@geomira/claims/expr-path';
import type { Expr } from '@geomira/kernel/expr';
import type { Closure } from './closure';
import { objectKey } from './terms';
import { onKey } from './closure-reasons';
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

/** Only the range is new. This is an ordering decision, never an inference
 * of membership in a segment, ray or arc. Require a real carrier witness. */
export function knownCarrier(
  kind: string,
  f: Pick<Fact, 'args' | 'expressions'>,
  c?: Closure,
): boolean {
  const [p, k] = f.args;
  if (!c || kind !== 'on' || f.expressions || !p || !k || !('id' in p) || !('id' in k))
    return false;
  const curve = objectKey(k.id);
  if (!c.ranges.required(kind, [{ key: objectKey(p.id) }, { key: curve }])) return false;
  const l = c.isLine(curve)
    ? c.lines.find(curve)
    : c.isCircle(curve)
      ? c.circles.find(curve)
      : undefined;
  if (l === undefined) return false;
  const member = c.reasons?.get(onKey(c.points.find(objectKey(p.id)), l));
  return member !== undefined;
}

/** A named carrier already containing several marks describes the single new incidence. */
export function orderOf(kind: string, f: Pick<Fact, 'args' | 'expressions'>, c?: Closure) {
  if (knownCarrier(kind, f, c)) return 6;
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
      // Known configurations share the later turns with perpendiculars.
      // Preserve early slots for structural and incidence candidates (ADR-0171).
      const rank = priority(u.kind.name, u.expressions);
      const level = u.standard ? Math.max(3, rank) : rank;
      const key = String(level) + '/' + u.kind.name;
      const turn = turns.get(key) ?? 0;
      turns.set(key, turn + 1);
      return { u, level, turn };
    })
    .sort((a, b) => a.level - b.level || a.turn - b.turn)
    .map((x) => x.u);
}

/** When several inline joins would name the same line, try the actual
 * collinearity first (ADR-0152). This supplies no premises to the closure. */
export function commonJoins(facts: readonly Fact[]): ReadonlySet<string> {
  const joins = new Map<string, readonly [number, number]>();
  for (const f of facts)
    for (const expr of f.expressions ?? [])
      for (const { call } of callsOf(expr)) {
        if (call.tool !== 'line' || call.args.length !== 2) continue;
        const [x, y] = call.args;
        if (x?.kind !== 'ref' || y?.kind !== 'ref' || x.id === y.id) continue;
        const pair: [number, number] = x.id < y.id ? [x.id, y.id] : [y.id, x.id];
        joins.set(pair.join(','), pair);
      }
  const out = new Set<string>();
  if (joins.size < 2) return out;
  for (const f of facts) {
    if (f.kind !== 'collinear' || f.expressions) continue;
    const points = new Set(f.objects);
    let count = 0;
    for (const [a, b] of joins.values()) {
      if (points.has(a) && points.has(b) && ++count === 2) {
        out.add(f.key);
        break;
      }
    }
  }
  return out;
}
