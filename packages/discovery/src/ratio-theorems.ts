/** ADR-0112. Incidences come from the traced closure. Coordinates can only veto hypotheses. */
import { ONE } from '@geomira/num/rational';
import { BAND } from '@geomira/num/tolerance';
import { lineInputs, onInputs } from './closure-reasons';
import type { ClosureState } from './closure-view';
import { step } from './provenance';
import { equation, type RatioBasis } from './ratio-lattice';

export const RULE_WORK = 1024;

/** A remote intermediate point can spoil a determinant even after a translation is undone. */
function position(c: ClosureState, key: string) {
  const p = c.at(key);
  return p && c.terms.checked?.reliable(p) ? p : undefined;
}

/** Reject absent or flat triples, including an ambiguous minimum altitude or angle (ADR-0113). */
export function orientation(c: ClosureState, a: string, b: string, d: string) {
  const x = position(c, a),
    y = position(c, b),
    z = position(c, d);
  if (!x || !y || !z || !c.apart(a, b) || !c.apart(a, d) || !c.apart(b, d)) return undefined;
  const area = (y.x - x.x) * (z.y - x.y) - (y.y - x.y) * (z.x - x.x);
  const ab = Math.hypot(y.x - x.x, y.y - x.y),
    ad = Math.hypot(z.x - x.x, z.y - x.y),
    bd = Math.hypot(z.x - y.x, z.y - y.y);
  if (
    !Number.isFinite(area) ||
    !(Math.abs(area) > c.band * Math.max(ab, ad, bd)) ||
    !(Math.abs(area) > BAND * Math.max(ab * ad, ab * bd, ad * bd))
  )
    return undefined;
  return area > 0 ? 1 : -1;
}

/** Membership of the opposite side line is already known. An internal division is
 * between the endpoints and an external division is outside. Ideal intersections,
 * endpoints, ambiguous order and a missing point supply no ratio. */
function division(c: ClosureState, a: string, b: string, p: string, external: boolean) {
  const x = position(c, a),
    y = position(c, b),
    d = position(c, p);
  if (!x || !y || !d || !c.apart(a, p) || !c.apart(b, p)) return false;
  const dot = (x.x - d.x) * (y.x - d.x) + (x.y - d.y) * (y.y - d.y);
  const size = Math.hypot(x.x - d.x, x.y - d.y) * Math.hypot(y.x - d.x, y.y - d.y);
  return Number.isFinite(dot) && (external ? dot : -dot) > BAND * size;
}

/** For the actual internal or external bisector of AVB cutting line AB at P,
 * AP · VB = BP · VA. A direction congruence by itself supplies no point of division. */
export function bisectors(c: ClosureState, basis: RatioBasis): void {
  let work = 0;
  for (const [key, { expr }] of c.terms.terms) {
    if (++work > RULE_WORK) return;
    if (expr.kind !== 'call' || (expr.tool !== 'bisector' && expr.tool !== 'ext_bisector'))
      continue;
    const [a, v, b] = expr.args.map((x) => c.terms.exprKeys.get(x));
    if (!a || !v || !b || !orientation(c, a, v, b)) continue;
    const side = c.lineThrough(a, b),
      line = c.lines.find(key);
    if (!side || side === line) continue;
    const external = expr.tool === 'ext_bisector';
    const name = external ? 'External angle bisector' : 'Internal angle bisector';
    for (const p of c.lineSets.get(line) ?? []) {
      if (++work > RULE_WORK) return;
      if (!c.lineSets.get(side)?.has(p) || !c.apart(v, p) || !division(c, a, b, p, external))
        continue;
      const inputs = [
        step(key, name, [], 0),
        c.lines.why(key),
        ...lineInputs(c, v, p, line),
        ...lineInputs(c, a, b, side),
        ...onInputs(c, p, side),
      ];
      basis.insert(
        equation(
          c,
          [
            [a, p],
            [v, b],
          ],
          [
            [b, p],
            [v, a],
          ],
          ONE,
          inputs,
        ),
        name + ' theorem',
      );
    }
  }
}

interface Secant {
  readonly circle: string;
  readonly line: string;
  readonly p: string;
  readonly a: string;
  readonly b: string;
}

/** Join the two incidences on an actual point. Count unsuccessful scans as work, too. */
function* secants(c: ClosureState): Generator<Secant | undefined> {
  const circles = new Map<string, string[]>();
  for (const [circle, set] of c.circleSets) {
    yield undefined;
    if (set.size < 4) continue;
    for (const x of set) {
      yield undefined;
      if (!c.at(x)) continue;
      const known = circles.get(x) ?? [];
      known.push(circle);
      circles.set(x, known);
    }
  }
  if (!circles.size) return;
  for (const [line, set] of c.lineSets) {
    yield undefined;
    if (set.size < 3) continue;
    const first = new Map<string, string>();
    for (const b of set) {
      yield undefined;
      for (const circle of circles.get(b) ?? []) {
        yield undefined;
        const a = first.get(circle);
        if (!a) first.set(circle, b);
        else if (c.apart(a, b))
          for (const p of set)
            yield c.apart(p, a) && c.apart(p, b) ? { circle, line, p, a, b } : undefined;
      }
    }
  }
}

/** Two distinct secants PAB and PDE give PA · PB = PD · PE in absolute lengths.
 * Only proper circles with four distinct marks and a finite fifth point qualify.
 * Pair each further secant with the first, sufficient by transitivity. */
export function powers(c: ClosureState, basis: RatioBasis): void {
  const first = new Map<string, Secant>();
  let work = 0;
  for (const s of secants(c)) {
    if (++work > RULE_WORK) return;
    if (!s) continue;
    const { circle, line, p, a, b } = s;
    const key = circle + '\u0000' + p;
    const other = first.get(key);
    if (!other) {
      first.set(key, s);
      continue;
    }
    const { line: l, a: d, b: e } = other;
    if (
      line === l ||
      !orientation(c, p, a, d) ||
      !orientation(c, a, b, d) ||
      !c.apart(a, e) ||
      !c.apart(b, e)
    )
      continue;
    const inputs = [
      ...lineInputs(c, a, b, line),
      ...onInputs(c, p, line),
      ...lineInputs(c, d, e, l),
      ...onInputs(c, p, l),
      ...[a, b, d, e].flatMap((x) => onInputs(c, x, circle)),
    ];
    basis.insert(
      equation(
        c,
        [
          [p, a],
          [p, b],
        ],
        [
          [p, d],
          [p, e],
        ],
        ONE,
        inputs,
      ),
      'Power of a point',
    );
  }
}
