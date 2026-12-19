/** ADR-0120. Use actual incidences and directions. Numeric proximity never supplies contact. */
import type { Closure } from './closure';
import type { AngleVars } from './angles';
import type { Lattice } from './lattice';
import { reflectedContact } from './tangent-bisector';
import type { TermArg } from './closure-data';
import {
  aliases,
  centerKey,
  directionInputs,
  lineInputs,
  onInputs,
  onKey,
  perpKey,
} from './closure-reasons';
import { powerContact } from './power-contact';
import { secantContact } from './secant-contact';
import { best, step, type Witness } from './provenance';

interface ContactContext {
  readonly closure: Closure;
  readonly vars: AngleVars;
  readonly lattice: Lattice;
}

/** Both O and P lie on an actual perpendicular to l at P. In particular this also
 * applies when P was constructed without using a foot tool. */
export function normal(c: Closure, o: string, p: string, l: string) {
  const m = c.lineThrough(o, p);
  if (!m || !c.lineSets.get(l)?.has(p) || c.ideal.has(p)) return undefined;
  const a = c.parallelClass(m),
    b = c.parallelClass(l);
  if (!c.perps.get(a)?.has(b)) return undefined;
  return step(`normal(${o},${p},${l})`, 'Perpendicular from the center', [
    ...lineInputs(c, o, p, m),
    ...onInputs(c, p, l),
    ...directionInputs(c, m),
    ...directionInputs(c, l),
    c.reasons?.get(perpKey(a, b)),
  ]);
}

/** The tangent at a point of a circle is perpendicular to its radius. */
function lineContact(c: Closure, goal: string, x: string, y: string) {
  const l = c.lines.find(x),
    circle = c.circles.find(y);
  const o = c.centerOf.get(circle);
  if (!o) return undefined;
  let result: Witness | undefined;
  for (const p of c.circleSets.get(circle) ?? []) {
    if (!c.lineSets.get(l)?.has(p)) continue;
    const foot = normal(c, o, p, l);
    if (!foot) continue;
    result = best(
      result,
      step(goal, 'Perpendicular at the end of a radius', [
        ...aliases(c, [x, y]),
        c.reasons?.get(centerKey(o, circle)),
        c.reasons?.get(onKey(p, circle)),
        foot,
      ]),
    );
  }
  return result;
}

/** Distinct circles with a common point on the center line are tangent there.
 * A common point alone does not suffice. Keep the requirement that O and Q are apart. */
function circles(c: Closure, goal: string, x: string, y: string) {
  const a = c.circles.find(x),
    b = c.circles.find(y);
  const o = c.centerOf.get(a),
    q = c.centerOf.get(b);
  if (a === b || !o || !q || o === q) return undefined;
  if (!c.apart(o, q) && !c.terms.checked?.apart(o, q, c.band)) return undefined;
  const l = c.lineThrough(o, q);
  if (!l) return undefined;
  let result: Witness | undefined;
  // A projection onto a known tangent can supply the second membership.
  // Never infer either membership from collinearity alone.
  const marked = (p: string, circle: string) =>
    c.reasons?.get(onKey(p, circle)) ?? membership(c, onKey(p, circle), p, circle);
  for (const p of new Set([...(c.circleSets.get(a) ?? []), ...(c.circleSets.get(b) ?? [])])) {
    if (!c.lineSets.get(l)?.has(p) || c.ideal.has(p)) continue;
    result = best(
      result,
      step(goal, 'Shared point on the line of centers', [
        ...aliases(c, [x, y]),
        c.reasons?.get(centerKey(o, a)),
        c.reasons?.get(centerKey(q, b)),
        ...lineInputs(c, o, q, l),
        ...onInputs(c, p, l),
        marked(p, a),
        marked(p, b),
      ]),
    );
  }
  return result;
}

/** The foot from O to any tangent lies on its circle. The endpoint of
 * another known radius also lies on the full circle. Arc membership needs a separate order premise. */
function membership(c: Closure, goal: string, x: string, y: string, k?: ContactContext) {
  const circle = c.circles.find(y),
    p = c.points.find(x);
  const o = c.centerOf.get(circle);
  if (!o || o === p || c.ideal.has(p)) return undefined;
  const inputs = [...aliases(c, [x, y]), c.reasons?.get(centerKey(o, circle))];
  let result: Witness | undefined;
  for (const [l, set] of c.lineSets) {
    if (!set.has(p)) continue;
    const foot = normal(c, o, p, l);
    if (!foot) continue;
    const key = 'tangent(' + ['C' + circle, 'L' + l].sort().join('&') + ')';
    // ADR-0214. A reflected tangent has the same distance to the center.
    const contact =
      c.reasons?.get(key) ??
      (k && c.tangents.size && c.apart(o, p)
        ? reflectedContact(c, k.vars, k.lattice, [{ key: l }, { key: circle }], key)
        : undefined);
    if (contact)
      result = best(
        result,
        step(goal, 'Contact by projection onto a tangent', [...inputs, contact, foot]),
      );
  }
  const radius = c.segment(o, p);
  for (const a of c.circleSets.get(circle) ?? []) {
    const s = c.segment(o, a);
    if (a === p || a === o || !c.lengths.same(s, radius)) continue;
    result = best(
      result,
      step(goal, 'Equal distance to the center', [
        ...inputs,
        ...onInputs(c, a, circle),
        c.lengths.why(radius, s),
      ]),
    );
  }
  return result;
}

export function contactWitness(
  k: ContactContext,
  kind: string,
  args: readonly TermArg[],
  goal: string,
) {
  const c = k.closure;
  if ((kind !== 'on' && kind !== 'tangent') || args.length !== 2) return undefined;
  const [a, b] = args;
  if (!a || !b || !('key' in a) || !('key' in b)) return undefined;
  const x = a.key,
    y = b.key;
  if (kind === 'on')
    return c.isCircle(y) && c.ranges.required(kind, args) === undefined
      ? membership(c, goal, x, y, k)
      : undefined;
  if (c.isLine(x) && c.isCircle(y))
    return best(
      best(lineContact(c, goal, x, y), powerContact(c, goal, x, y)),
      secantContact(c, goal, x, y),
    );
  if (c.isCircle(x) && c.isLine(y))
    return best(
      best(lineContact(c, goal, y, x), powerContact(c, goal, y, x)),
      secantContact(c, goal, y, x),
    );
  if (!c.isCircle(x) || !c.isCircle(y)) return undefined;
  return best(
    circles(c, goal, x, y),
    best(powerContact(c, goal, x, y), powerContact(c, goal, y, x)),
  );
}

/** A radius may end at a point identified by projection onto a tangent.
 * Use the underlying circle here. No claim about membership in an arc follows. */
export function equalRadiiAt(
  c: Closure,
  goal: string,
  o: string,
  p: string,
  q: string,
): Witness | undefined {
  if (p === q || o === p || o === q) return undefined;
  let result: Witness | undefined;
  for (const [circle, center] of c.centerOf) {
    if (center !== o || !c.isCircle(circle)) continue;
    const radial = (a: string) =>
      c.reasons?.get(onKey(a, circle)) ?? membership(c, `radius(${circle},${a})`, a, circle);
    const first = radial(p);
    if (!first) continue;
    result = best(
      result,
      step(goal, 'Radii of the same circle', [
        c.reasons?.get(centerKey(o, circle)),
        first,
        radial(q),
      ]),
    );
  }
  return result;
}
