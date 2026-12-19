/** ADR-0156. If XY is a diameter and P is a different point on the
 * circle, the directions PX and PY differ by a right angle. */
import { MAX_CIRCLE_POINTS, Row, type AngleVars } from './angles';
import { pointDir } from './angle-rules';
import type { Relation } from './angle-sources';
import { centerKey, lineInputs, onInputs, onKey } from './closure-reasons';
import type { ClosureState } from './closure-view';
import { step, type Input } from './provenance';

interface Diameter {
  readonly circle: string;
  readonly x: string;
  readonly y: string;
  readonly inputs: Input[];
}

/** Read the definition of a named or embedded diameter circle. Use
 * the actual endpoint terms, not positions that look antipodal. */
function* explicit(c: ClosureState): Generator<Diameter> {
  for (const [key, t] of c.terms.terms) {
    if (t.expr.kind !== 'call' || t.expr.tool !== 'diameter_circle') continue;
    const [x, y] = t.expr.args.map((a) => c.terms.exprKeys.get(a));
    if (!x || !y || !c.apart(x, y)) continue;
    yield {
      circle: c.circles.find(key),
      x,
      y,
      inputs: [step(key, 'Circle on a diameter by construction', [], 0), c.circles.why(key)],
    };
  }
}

/** A chord passing through the center is a diameter. Each of the three
 * points must have a witnessed incidence with the same line. */
function* throughCenter(c: ClosureState): Generator<Diameter> {
  for (const [circle, marks] of c.circleSets) {
    const o = c.centerOf.get(circle);
    if (!o || !c.at(o)) continue;
    const pts = [...marks].slice(0, MAX_CIRCLE_POINTS);
    for (const [i, x] of pts.entries()) {
      if (!c.apart(x, o)) continue;
      const l = c.lineThrough(o, x);
      if (!l) continue;
      const on = c.lineSets.get(l);
      for (const y of pts.slice(i + 1)) {
        if (!on?.has(y) || !c.apart(x, y) || !c.apart(y, o)) continue;
        yield {
          circle,
          x,
          y,
          inputs: [
            c.reasons?.get(centerKey(o, circle)),
            ...lineInputs(c, x, y, circle),
            ...lineInputs(c, x, y, l),
            ...onInputs(c, o, l),
          ],
        };
      }
    }
  }
}

export function* diameterRows(c: ClosureState, vars: AngleVars): Generator<Relation> {
  for (const source of [explicit, throughCenter]) {
    for (const { circle, x, y, inputs } of source(c)) {
      const marks = c.circleSets.get(circle);
      if (!marks) continue;
      for (const p of [...marks].slice(0, MAX_CIRCLE_POINTS)) {
        const why = [...inputs, ...onInputs(c, p, circle)];
        const a = pointDir(c, p, x, why),
          b = pointDir(c, p, y, why);
        if (!a || !b || a === b) continue;
        yield {
          v: new Row(vars).add(a, 1).add(b, -1).equals(90),
          rule: 'Right angle subtended by a diameter',
          inputs: why,
        };
      }
    }
  }
}

/** ADR-0206. A witnessed right angle VPW on this circle means
 * V and W are antipodal. This records the difference of the two
 * half angles directly, without dividing a congruence by two. */
export function antipodalArc(
  c: ClosureState,
  vars: AngleVars,
  circle: string,
  marks: readonly string[],
  a: string,
  b: string,
  t: (point: string) => string,
): Relation | undefined {
  const r = c.reasons;
  if (!r || !c.perps.size) return undefined;
  const diameter = `~dia:${c.segment(a, b)}`;
  for (const v of marks) {
    if (v === a || v === b) continue;
    const right = r.get(onKey(v, diameter));
    if (!right || !c.apart(a, v) || !c.apart(b, v)) continue;
    return {
      v: new Row(vars).add(t(a), 1).add(t(b), -1).equals(90),
      inputs: [right, ...[a, b, v].map((p) => r.get(onKey(p, circle)))],
      rule: 'Antipodal endpoints of an inscribed right angle',
    };
  }
  return undefined;
}
