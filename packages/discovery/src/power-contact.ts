/** ADR-0144. A common point X and a second point P of equal power put
 * both circles on the same tangent at X when PX is tangent to either. */
import type { Closure } from './closure';
import { MAX_CIRCLE_POINTS } from './angles';
import { aliases, lineInputs, onInputs } from './closure-reasons';
import { best, step, type Input, type Witness } from './provenance';

/** Power is the directed product to the intersections. The same two
 * distinct points on one line through P give the same signed product. */
function chord(c: Closure, p: string, a: string, b: string) {
  const seen = new Map<string, string>();
  const target = c.circleSets.get(b);
  if (!target) return undefined;
  let count = 0;
  for (const x of c.circleSets.get(a) ?? []) {
    if (++count > MAX_CIRCLE_POINTS) break;
    if (!target.has(x) || !c.apart(p, x)) continue;
    const line = c.lineThrough(p, x);
    if (!line) continue;
    const y = seen.get(line);
    if (!y) {
      seen.set(line, x);
      continue;
    }
    if (!c.apart(x, y)) continue;
    return step(`chordPower(${p},${a},${b})`, 'Equal powers along a common chord', [
      ...lineInputs(c, p, x, line),
      ...onInputs(c, y, line),
      ...lineInputs(c, x, y, a),
      ...lineInputs(c, x, y, b),
    ]);
  }
  return undefined;
}

/** Use a constructed axis even if it is the unnamed argument of a meet. */
function equalPower(c: Closure, p: string, a: string, b: string) {
  let result: Witness | undefined;
  for (const { key, expr } of c.terms.terms.values()) {
    if (expr.kind !== 'call' || expr.tool !== 'radical_axis') continue;
    const l = c.lines.find(key);
    if (!c.lineSets.get(l)?.has(p)) continue;
    const [s, t] = expr.args.map((e) => c.terms.exprKeys.get(e));
    if (!s || !t || !c.isCircle(s) || !c.isCircle(t)) continue;
    const u = c.circles.find(s),
      v = c.circles.find(t);
    if (u === v || (u !== a && v !== a)) continue;
    const w = u === a ? v : u;
    const axis = step(`axisPower(${p},${a},${w})`, 'Equal powers on the radical axis', [
      ...aliases(c, [s, t]),
      c.lines.why(key),
      ...onInputs(c, p, l),
    ]);
    result = best(
      result,
      w === b
        ? axis
        : step(`power(${p},${a},${b})`, 'Equality of powers through a third circle', [
            axis,
            chord(c, p, w, b),
          ]),
    );
  }
  return result;
}

/** Two circles could coincide. Require separated centers. The alternative
 * line goal asks only about its carrier, which must contain P and X. */
function match(
  c: Closure,
  a: string,
  p: string,
  x: string,
  b: string,
  curve: string,
): Input[] | undefined {
  if (c.isLine(curve)) {
    const l = c.lines.find(curve);
    if (!c.lineSets.get(l)?.has(p) || !c.lineSets.get(l)?.has(x)) return undefined;
    return [c.lines.why(curve), ...lineInputs(c, p, x, l)];
  }
  if (!c.isCircle(curve) || c.circles.find(curve) !== a) return undefined;
  const o = c.centerOf.get(a),
    q = c.centerOf.get(b);
  if (!o || !q || o === q || (!c.apart(o, q) && !c.terms.checked?.apart(o, q, c.band)))
    return undefined;
  return [c.circles.why(curve)];
}

/** For X the point of tangency, PX² is the power at P. The equality to
 * PY² also gives a tangent only when Y itself is known to be on the circle. */
function equalLegs(
  c: Closure,
  goal: string,
  curve: string,
  circle: string,
  p: string,
  x: string,
  contact: Input,
) {
  if (!c.isLine(curve)) return undefined;
  const l = c.lines.find(curve),
    a = c.circles.find(circle);
  const marks = c.lineSets.get(l);
  if (!marks?.has(p)) return undefined;
  const px = c.segment(p, x);
  let result: Witness | undefined;
  for (const y of c.circleSets.get(a) ?? []) {
    if (!marks.has(y) || !c.apart(p, y) || !c.apart(x, y)) continue;
    const py = c.segment(p, y);
    if (!c.lengths.same(px, py)) continue;
    result = best(
      result,
      step(goal, 'Equal tangent lengths to two points of the circle', [
        ...aliases(c, [curve, circle]),
        ...lineInputs(c, p, y, l),
        ...onInputs(c, y, a),
        contact,
        c.lengths.why(px, py),
      ]),
    );
  }
  return result;
}

/** The power at P is PX² on the first circle. The second goes through X
 * and has that same power, so its other intersection on PX is X itself. */
export function powerContact(c: Closure, goal: string, curve: string, circle: string) {
  const b = c.circles.find(circle);
  const on = c.circleSets.get(b);
  if (!on || !c.terms.checked) return undefined;
  let result: Witness | undefined;
  for (const { key, expr } of c.terms.terms.values()) {
    if (expr.kind !== 'call' || expr.tool !== 'tangent_point' || expr.args.length !== 2) continue;
    const x = c.points.find(key);
    if (!on.has(x)) continue;
    const [source, k] = expr.args.map((e) => c.terms.exprKeys.get(e));
    if (!source || !k || !c.isCircle(k)) continue;
    // A meet may statically be a finite or ideal point. Require two actual
    // distinct finite points, excluding the two-curve tangent_point overload.
    if (!c.terms.checked.apart(source, key, c.band)) continue;
    const p = c.points.find(source),
      a = c.circles.find(k);
    if (!c.apart(p, x)) continue;
    const contact = step(
      `touch(${p},${a},${x})`,
      'Tangent point by construction',
      [c.points.why(source), c.points.why(key), c.circles.why(k)],
      0,
    );
    if (a === b) {
      result = best(result, equalLegs(c, goal, curve, circle, p, x, contact));
      continue;
    }
    const applies = match(c, a, p, x, b, curve);
    if (!applies) continue;
    result = best(
      result,
      step(goal, 'Tangency by equal powers', [
        ...applies,
        c.circles.why(circle),
        ...onInputs(c, x, b),
        contact,
        equalPower(c, p, a, b),
      ]),
    );
  }
  return result;
}
