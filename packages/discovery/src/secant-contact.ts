/** ADR-0155. The geometric mean of two unsigned secant lengths
 * determines tangency only after ruling out opposite rays. */
import type { Expr } from '@geomira/kernel/expr';
import type { Closure } from './closure';
import { aliases, centerKey, lineInputs, onInputs, onKey } from './closure-reasons';
import { best, step, type Witness } from './provenance';
import { objectKey } from './terms';

interface Secant {
  readonly origin: string;
  readonly a: string;
  readonly b: string;
  readonly circle: string;
  readonly product: Witness;
}

/** Only literal constructions using the center as an endpoint of both
 * distances. The other endpoints must be named finite points. */
function endpoint(e: Expr | undefined, id: number) {
  if (e?.kind !== 'call' || e.tool !== 'dist' || e.args.length !== 2) return undefined;
  const [p, q] = e.args;
  if (p?.kind !== 'ref' || q?.kind !== 'ref') return undefined;
  return p.id === id ? objectKey(q.id) : q.id === id ? objectKey(p.id) : undefined;
}

/** Prefer the original center when a later midpoint has become its
 * representative. Every substituted use still needs the equality path. */
function incident(c: Closure, p: string, carrier: string) {
  const direct = c.reasons?.get(onKey(p, carrier));
  return direct ? [direct] : onInputs(c, p, carrier);
}

function secant(c: Closure, key: string, expr: Expr): Secant | undefined {
  if (expr.kind !== 'call' || expr.tool !== 'circle' || expr.args.length !== 2) return undefined;
  const [o, r] = expr.args;
  if (o?.kind !== 'ref' || r?.kind !== 'call' || r.tool !== 'sqrt') return undefined;
  const n = r.args[0];
  if (n?.kind !== 'call' || n.tool !== 'mul') return undefined;
  const x = endpoint(n.args[0], o.id),
    y = endpoint(n.args[1], o.id);
  if (!x || !y) return undefined;
  const circle = c.circles.find(key);
  const origin = objectKey(o.id),
    a = c.points.find(x),
    b = c.points.find(y);
  if (!c.apart(a, b) || !c.apart(origin, a) || !c.apart(origin, b)) return undefined;
  const carrier = c.lineThrough(origin, a);
  if (!carrier || !c.lineSets.get(carrier)?.has(b)) return undefined;
  const product = step(
    `radiusProduct(${circle},${origin},${a},${b})`,
    'Squared radius equals the product of two secant lengths',
    [
      step(key, 'Center and geometric mean by construction', [], 0),
      ...aliases(c, [key, x, y]),
      ...incident(c, origin, carrier),
      ...onInputs(c, a, carrier),
      ...onInputs(c, b, carrier),
    ],
  );
  return product ? { circle, origin, a, b, product } : undefined;
}

/** If A and B were on opposite rays from O, power at O would be
 * −OA·OB = −OP². The second intersection on OP would be Q, so the
 * circles ABP and ABQ would coincide. Require distinct centers. */
function pair(
  c: Closure,
  s: Secant,
  first: string,
  second: string,
  p: string,
  q: string,
  l: string,
) {
  const { origin: o, a, b, circle } = s;
  if (first === second || !c.isCircle(second)) return undefined;
  const x = c.centerOf.get(first),
    y = c.centerOf.get(second);
  if (!x || !y || x === y || (!c.apart(x, y) && !c.terms.checked?.apart(x, y, c.band)))
    return undefined;
  const marks = [o, a, b, p, q];
  if (!marks.every((u, i) => marks.slice(i + 1).every((v) => c.apart(u, v)))) return undefined;
  return step(
    `sameRay(${o},${a},${b},${p},${q})`,
    'Two distinct circles through the chord put the secant marks on one ray',
    [
      s.product,
      ...lineInputs(c, p, q, circle),
      ...lineInputs(c, p, q, l),
      ...incident(c, o, l),
      ...lineInputs(c, a, b, first),
      ...onInputs(c, p, first),
      ...lineInputs(c, a, b, second),
      ...onInputs(c, q, second),
      c.reasons?.get(centerKey(x, first)),
      c.reasons?.get(centerKey(y, second)),
    ],
  );
}

/** The two antipodes on the diameter through the origin have the same
 * squared distance as the now positive signed power. Tangency refers
 * to the full carriers, even when only part of the line was drawn. */
export function secantContact(c: Closure, goal: string, curve: string, circle: string) {
  const l = c.lines.find(curve),
    u = c.circles.find(circle);
  const marks = c.lineSets.get(l),
    base = c.circleSets.get(u);
  if (!marks || !base) return undefined;
  let result: Witness | undefined;
  for (const { key, expr } of c.terms.terms.values()) {
    const s = secant(c, key, expr);
    if (!s || !marks.has(c.points.find(s.origin)) || !base.has(s.a) || !base.has(s.b)) continue;
    const ends = [...(c.circleSets.get(s.circle) ?? [])].filter((x) => marks.has(x) && c.at(x));
    if (ends.length !== 2) continue;
    for (const p of ends) {
      const q = ends.find((x) => x !== p);
      if (!q || !base.has(p)) continue;
      for (const [v, set] of c.circleSets) {
        if (!set.has(s.a) || !set.has(s.b) || !set.has(q)) continue;
        result = best(
          result,
          step(goal, 'Tangency by the signed secant product', [
            ...aliases(c, [curve, circle]),
            pair(c, s, u, v, p, q, l),
          ]),
        );
      }
    }
  }
  return result;
}
