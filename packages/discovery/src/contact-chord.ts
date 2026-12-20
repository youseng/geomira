/** ADR-0247. Identify contacts from two independent pieces of information.
 * An arbitrary point of a tangent is not necessarily its contact. */
import type { Closure } from './closure';
import { aliases, centerKey, lineInputs, onInputs, onKey } from './closure-reasons';
import { normal } from './contact-witness';
import { best, step, type Witness } from './provenance';
import { objectKey } from './terms';
import type { Fact } from './types';

/** Any two of these suffice for a point X on l: X is on the circle,
 * l is tangent, or X is the perpendicular foot of its center. */
function at(c: Closure, w: string, l: string, x: string) {
  const tangent = c.reasons?.get(`tangent(C${w}&L${l})`);
  const incident = c.reasons?.get(onKey(x, w));
  if ((!tangent && !incident) || c.ideal.has(x)) return undefined;
  const output = `contact(${w},${l},${x})`;
  if (incident && tangent)
    return step(output, 'Point common to the circle and its tangent', [
      ...onInputs(c, x, l),
      tangent,
      incident,
    ]);
  const o = c.centerOf.get(w);
  if (!o || !c.apart(o, x)) return undefined;
  return step(output, tangent ? 'Foot on a tangent' : 'Perpendicular at a radius endpoint', [
    c.reasons?.get(centerKey(o, w)),
    normal(c, o, x, l),
    tangent ?? incident,
  ]);
}

interface Contact {
  readonly point: string;
  readonly line: string;
  readonly reason: Witness;
}

/** The polar is the chord joining the two distinct points of contact.
 * Use only lines through the pole and require a common chord through Q. */
function chord(c: Closure, goal: string, p: string, q: string, w: string) {
  const circle = c.circles.find(w);
  const pole = c.points.find(p);
  const point = c.points.find(q);
  const chords = new Map<string, Contact>();
  let found: Witness | undefined;
  for (const l of c.linesAt(pole)) {
    for (const x of c.lineSets.get(l) ?? []) {
      if (!c.apart(pole, x)) continue;
      const reason = at(c, circle, l, x);
      if (!reason) continue;
      for (const m of c.linesAt(x)) {
        if (!c.lineSets.get(m)?.has(point)) continue;
        const y = chords.get(m);
        if (!y) chords.set(m, { point: x, line: l, reason });
        else if (y.line !== l && c.apart(x, y.point))
          found = best(
            found,
            step(goal, 'Polar is the chord of contact', [
              ...aliases(c, [p, q, w]),
              reason,
              y.reason,
              ...onInputs(c, pole, l),
              ...onInputs(c, pole, y.line),
              ...lineInputs(c, x, y.point, m),
              ...onInputs(c, point, m),
            ]),
          );
      }
    }
  }
  return found;
}

/** Two circles with different centers and a common tangent at X
 * have the same power PX² at every point P of that line. */
function axis(c: Closure, goal: string, p: string, a: string, b: string) {
  const u = c.circles.find(a),
    v = c.circles.find(b);
  const o = c.centerOf.get(u),
    t = c.centerOf.get(v);
  if (u === v || !o || !t || !c.apart(o, t)) return undefined;
  const point = c.points.find(p);
  let found: Witness | undefined;
  for (const l of c.linesAt(point)) {
    for (const x of c.lineSets.get(l) ?? []) {
      if (!c.apart(point, x)) continue;
      const left = at(c, u, l, x);
      if (!left) continue;
      found = best(
        found,
        step(goal, 'Equal powers on the tangent at a shared contact', [
          ...aliases(c, [p, a, b]),
          c.reasons?.get(centerKey(o, u)),
          c.reasons?.get(centerKey(t, v)),
          ...onInputs(c, point, l),
          left,
          at(c, v, l, x),
        ]),
      );
    }
  }
  return found;
}

export function contactChord(c: Closure, f: Fact) {
  const [point, l] = f.expressions ?? [];
  if (f.kind !== 'on' || point?.kind !== 'ref' || l?.kind !== 'call' || l.args.length !== 2)
    return undefined;
  const [x, y] = l.args;
  if (x?.kind !== 'ref' || y?.kind !== 'ref') return undefined;
  const p = objectKey(point.id),
    a = objectKey(x.id),
    b = objectKey(y.id);
  if (!c.isCircle(b) || !c.at(p)) return undefined;
  if (l.tool === 'radical_axis' && c.isCircle(a)) return axis(c, f.key, p, a, b);
  if (l.tool !== 'polar' || !c.at(a)) return undefined;
  // Polarity in a circle is reciprocal for finite points.
  return best(chord(c, f.key, a, p, b), chord(c, f.key, p, a, b));
}
