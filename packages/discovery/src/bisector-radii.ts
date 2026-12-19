/** ADR-0182. A circle centered on the perpendicular bisector of AB
 * passes through both endpoints if it passes through either one. */
import { aliases, centerKey, onInputs, onKey } from './closure-reasons';
import type { ClosureState } from './closure-view';
import { step } from './provenance';
import { TICK, type Ticking } from './ticking';

interface Axis {
  readonly key: string;
  readonly line: string;
  readonly x: string;
  readonly y: string;
}

function apart(c: ClosureState, a: string, b: string) {
  return c.apart(a, b) || c.terms.checked?.apart(a, b, c.band) === true;
}

function transfer(
  c: ClosureState,
  raw: Map<string, Set<string>>,
  axis: Axis,
  o: string,
  circle: string,
) {
  const { key, line, x, y } = axis;
  const a = c.points.find(x),
    b = c.points.find(y);
  const pts = c.circleSets.get(circle);
  if (!pts || pts.has(a) === pts.has(b)) return false;
  if (!apart(c, o, a) || !apart(c, o, b)) return false;
  const [from, to] = pts.has(a) ? [a, b] : [b, a];
  const reason = c.reasons?.put(onKey(to, circle), 'Equal radii from a perpendicular bisector', [
    step(key, 'Perpendicular bisector by construction', [], 0),
    ...aliases(c, [key, x, y]),
    c.reasons.get(centerKey(o, circle)),
    ...onInputs(c, o, line),
    ...onInputs(c, from, circle),
  ]);
  if (c.reasons && !reason) return false;
  const members = raw.get(circle) ?? new Set<string>();
  if (members.has(to)) return false;
  members.add(to);
  raw.set(circle, members);
  return true;
}

export function* bisectorRadii(c: ClosureState, raw: Map<string, Set<string>>): Ticking<boolean> {
  const byCenter = new Map<string, string[]>();
  let work = 0;
  for (const [circle, o] of c.centerOf) {
    if (++work % TICK === 0) yield undefined;
    const circles = byCenter.get(o) ?? [];
    circles.push(circle);
    byCenter.set(o, circles);
  }
  if (!byCenter.size) return false;
  let changed = false;
  for (const [key, { expr }] of c.terms.terms) {
    if (++work % TICK === 0) yield undefined;
    if (expr.kind !== 'call' || expr.tool !== 'perp_bisector') continue;
    const [x, y] = expr.args.map((a) => c.terms.exprKeys.get(a));
    if (!x || !y || !apart(c, x, y)) continue;
    const line = c.lines.find(key);
    for (const o of c.lineSets.get(line) ?? []) {
      if (++work % TICK === 0) yield undefined;
      for (const circle of byCenter.get(o) ?? []) {
        if (++work % TICK === 0) yield undefined;
        if (transfer(c, raw, { key, line, x, y }, o, circle)) changed = true;
      }
    }
  }
  return changed;
}
