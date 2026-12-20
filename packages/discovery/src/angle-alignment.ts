/** ADR-0229. The difference of two directions can vanish when doubled
 * even though the lines are perpendicular. Require an independent sign. */
import { BAND } from '@geomira/num/tolerance';
import { pointDir } from './angle-rules';
import { type AngleVars, orientation, Row } from './angles';
import type { ClosureState, TermArg } from './closure-view';
import { TICK, type Ticking } from './ticking';
import type { Lattice } from './lattice';
import { best, step, type Input, type Witness } from './provenance';

/** Same coordinate error budget as orientation() with a quarter-turn
 * applied to one displacement. Only a nonzero dot product is required. */
function oblique(c: ClosureState, a: string, p: string, b: string) {
  const x = c.at(a),
    o = c.at(p),
    y = c.at(b);
  if (!x || !o || !y) return false;
  const u = x.x - o.x,
    v = x.y - o.y,
    s = y.x - o.x,
    t = y.y - o.y;
  const l = Math.hypot(u, v),
    r = Math.hypot(s, t);
  const bound = Math.max(c.band * Math.max(l, r), BAND * l * r);
  const dot = u * s + v * t;
  return Number.isFinite(dot) && Math.abs(dot) > bound;
}

/** Try each vertex. The angle relationships may be known only at the
 * last of the three points in the claim. Never insert a divided row. */
export function* alignments(
  c: ClosureState,
  vars: AngleVars,
  l: Lattice,
  args: readonly TermArg[],
) {
  if (args.length !== 3) return;
  const [x, y, z] = args.flatMap((a) => ('key' in a ? [a.key] : []));
  if (!x || !y || !z || !c.apart(x, y) || !c.apart(y, z) || !c.apart(z, x)) return;
  for (const [a, p, b] of [
    [x, y, z],
    [y, z, x],
    [z, x, y],
  ] as const) {
    const inputs: Input[] = [];
    const left = pointDir(c, p, a, inputs),
      right = pointDir(c, p, b, inputs);
    if (!left || !right || left === right) continue;
    const row = new Row(vars).add(left, 2).add(right, -2).equals(0);
    if (!l.contains(row) || !oblique(c, a, p, b)) continue;
    inputs.push(step(`∠(${a},${p},${b}) ≠ 90°`, 'Not a right angle in this drawing', [], 0));
    yield { row, inputs };
  }
}

export function alignmentWitness(
  c: ClosureState,
  vars: AngleVars,
  l: Lattice,
  args: readonly TermArg[],
  goal: string,
) {
  let chosen: Witness | undefined;
  for (const { row, inputs } of alignments(c, vars, l, args)) {
    const twice = vars.sources.combination(row, l);
    const aligned = step(goal, 'Zero doubled angle without a right angle gives collinearity', [
      ...inputs,
      twice,
    ]);
    chosen = best(chosen, aligned);
  }
  return chosen;
}

// At one vertex, sort the two carriers in the same order. Reversing
// one arm changes the orientation sign and exchanges the bisectors.
// Reversing both preserves the sign and the line.
export function* identifyBisectors(c: ClosureState): Ticking<boolean> {
  if (!c.reasons) return false;
  const seen = new Map<string, { key: string; inputs: Input[] }>();
  const matches: [string, string, Witness][] = [];
  let i = 0;
  for (const [key, { expr }] of c.terms.terms) {
    if (++i % TICK === 0) yield undefined;
    if (expr.kind !== 'call' || (expr.tool !== 'bisector' && expr.tool !== 'ext_bisector'))
      continue;
    const [a, p, b] = expr.args.map((x) => c.terms.exprKeys.get(x));
    if (!a || !b || !p || !c.isLine(key)) continue;
    const inputs: Input[] = [c.points.why(p)];
    const l = pointDir(c, p, a, inputs),
      r = pointDir(c, p, b, inputs);
    if (!l || !r || l === r) continue;
    const turn = orientation(c, a, p, b, inputs);
    if (!turn) continue;
    const sign = turn.sign * (l < r ? 1 : -1) * (expr.tool === 'bisector' ? 1 : -1);
    const match = JSON.stringify([c.points.find(p), ...[l, r].sort(), sign]);
    const pair = seen.get(match);
    if (!pair) {
      seen.set(match, { key, inputs });
      continue;
    }
    if (c.lines.same(pair.key, key)) continue;
    const reason = step(`same(${pair.key},${key})`, 'Same bisector from the two arm directions', [
      ...pair.inputs,
      ...inputs,
    ]);
    if (reason) matches.push([pair.key, key, reason]);
  }
  // Fix all witnesses before changing any of the carrier classes.
  let changed = false;
  for (const [a, b, why] of matches) {
    if (++i % TICK === 0) yield undefined;
    if (c.lines.union(a, b, why)) changed = true;
  }
  return changed;
}
