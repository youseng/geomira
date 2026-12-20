/** ADR-0222. A zero doubled angle allows both parallel and perpendicular
 * lines. Two witnessed intersecting directions exclude the first case. */
import { lineDir } from './angle-rules';
import { type AngleVars, MAX_CIRCLE_POINTS, orientation, Row } from './angles';
import { lineInputs } from './closure-reasons';
import type { ClosureState, TermArg } from './closure-view';
import type { Lattice } from './lattice';
import type { Input } from './provenance';

export function crossingNormal(
  c: ClosureState,
  vars: AngleVars,
  lattice: Lattice,
  args: readonly TermArg[],
) {
  const [l, m] = args;
  if (!l || !m || !('key' in l) || !('key' in m)) return undefined;
  const inputs: Input[] = [];
  const a = lineDir(c, l.key, inputs),
    b = lineDir(c, m.key, inputs);
  if (!a || !b || a === b) return undefined;
  const row = new Row(vars).add(a, 2).add(b, -2).equals(0);
  if (!lattice.contains(row)) return undefined;
  const u = c.lines.find(l.key),
    v = c.lines.find(m.key);
  const left = c.lineSets.get(u),
    right = c.lineSets.get(v);
  if (!left || !right) return undefined;
  const p = [...left].slice(0, MAX_CIRCLE_POINTS).find((k) => right.has(k));
  if (!p) return undefined;
  const other = (marks: ReadonlySet<string>) =>
    [...marks].slice(0, MAX_CIRCLE_POINTS).find((k) => c.apart(k, p));
  const x = other(left),
    y = other(right);
  if (!x || !y || !orientation(c, x, p, y, inputs)) return undefined;
  inputs.push(...lineInputs(c, p, x, u), ...lineInputs(c, p, y, v));
  return { row, inputs };
}
