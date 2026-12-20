/** ADR-0121. Equal lengths from a line of symmetry or from a common midpoint. */
import { circleBase, MAX_CIRCLE_POINTS } from './angles';
import type { Closure } from './closure';
import type { TermArg } from './closure-data';
import { type Midpoint, midpointsOf } from './closure-mid';
import { aliases, directionInputs, lineInputs, midKey, onInputs, perpKey } from './closure-reasons';
import { equalRadiiAt } from './contact-witness';
import { best, step, type Witness } from './provenance';

export class Symmetry {
  private axes: Map<string, { line: string; source: Witness }[]> | undefined;
  private halves: Map<string, Midpoint[]> | undefined;
  private mids: Map<string, string> | undefined;
  constructor(private readonly c: Closure) {}

  /** Index the same bounded midpoint list as the closure. */
  private midpoint(a: string, b: string): string | undefined {
    const c = this.c;
    this.mids ??= new Map(midpointsOf(c).map(({ x, y, m }) => [c.segment(x, y), m]));
    return this.mids.get(c.segment(a, b));
  }

  /** OX = OY and proper XOY make the internal bisector the line
   * through O normal to XY. The external bisector is parallel to XY. */
  private bisectors() {
    const c = this.c;
    const out = new Map<string, { line: string; source: Witness }[]>();
    for (const [l, { expr }] of c.terms.terms) {
      if (expr.kind !== 'call' || expr.tool !== 'bisector' || expr.args.length !== 3) continue;
      const [x, o, y] = expr.args.map((a) => c.terms.exprKeys.get(a));
      if (!x || !o || !y || !circleBase(c, [x, o, y])) continue;
      const pair = c.segment(x, y);
      const source = step(`bisector(${l},${pair})`, 'Internal bisector of an isosceles triangle', [
        ...aliases(c, [l, x, o, y]),
        c.lengths.why(c.segment(o, x), c.segment(o, y)),
      ]);
      if (!source) continue;
      const matches = out.get(pair) ?? [];
      matches.push({ line: c.lines.find(l), source });
      out.set(pair, matches);
    }
    return out;
  }

  private axis(goal: string, p: string, x: string, y: string) {
    const c = this.c;
    this.axes ??= this.bisectors();
    let found: Witness | undefined;
    for (const { line, source } of this.axes.get(c.segment(x, y)) ?? []) {
      if (!c.lineSets.get(line)?.has(p)) continue;
      found = best(
        found,
        step(goal, 'Equidistant on the symmetry axis', [source, ...onInputs(c, p, line)]),
      );
    }
    return found;
  }

  /** The half turn about M interchanges A with X and B with Y. */
  private halfTurn(goal: string, a: string, b: string, x: string, y: string) {
    const c = this.c;
    const m = this.midpoint(a, x);
    if (!m || this.midpoint(b, y) !== m || !c.apart(a, x) || !c.apart(b, y)) return undefined;
    return step(goal, 'Opposite sides by a half turn', [
      c.reasons?.get(midKey(m, a, x)),
      c.reasons?.get(midKey(m, b, y)),
    ]);
  }

  /** The perpendicular to XY at its midpoint is the equidistance locus. */
  private mirror(goal: string, o: string, x: string, y: string) {
    const c = this.c;
    if (!c.apart(x, y)) return undefined;
    const m = this.midpoint(x, y);
    if (!m) return undefined;
    const l = c.lineThrough(x, y),
      n = c.lineThrough(o, m);
    if (!l || !n) return undefined;
    const perpendicular = c.reasons?.get(perpKey(c.parallelClass(l), c.parallelClass(n)));
    if (!perpendicular) return undefined;
    return step(goal, 'Point on the perpendicular bisector', [
      c.reasons?.get(midKey(m, x, y)),
      ...lineInputs(c, x, y, l),
      ...lineInputs(c, o, m, n),
      ...directionInputs(c, l),
      ...directionInputs(c, n),
      perpendicular,
    ]);
  }

  /** A point of the line through two points equidistant from X and Y.
   * Use recorded length classes only, never another query of this rule. */
  private throughCenters(goal: string, p: string, x: string, y: string) {
    const c = this.c;
    if (!c.apart(x, y)) return undefined;
    let result: Witness | undefined;
    for (const l of c.linesAt(p)) {
      const marks = c.lineSets.get(l);
      if (!marks || marks.size < 3) continue;
      let first: { o: string; d: Witness } | undefined;
      let scanned = 0;
      for (const o of marks) {
        if (++scanned > MAX_CIRCLE_POINTS) break;
        if (o === p || !c.apart(o, x) || !c.apart(o, y)) continue;
        const d = c.lengths.why(c.segment(o, x), c.segment(o, y));
        if (!d) continue;
        if (first && c.apart(first.o, o)) {
          result = best(
            result,
            step(goal, 'Two points determine the perpendicular bisector', [
              first.d,
              d,
              ...lineInputs(c, first.o, o, l),
              ...onInputs(c, p, l),
            ]),
          );
        }
        if (!first || d.cost < first.d.cost) first = { o, d };
      }
    }
    return result;
  }

  private equal(a: string, b: string, x: string, y: string) {
    const c = this.c;
    const key = `symmetry(${c.segment(a, b)},${c.segment(x, y)})`;
    const p = [a, b].find((t) => t === x || t === y);
    let route: Witness | undefined;
    if (p) {
      const u = a === p ? b : a,
        v = x === p ? y : x;
      route = best(this.mirror(key, p, u, v), equalRadiiAt(c, key, p, u, v));
      if (!route || route.cost > 2) route = best(route, this.axis(key, p, u, v));
      if (!route || route.cost > 1) route = best(route, this.throughCenters(key, p, u, v));
    } else route = best(this.halfTurn(key, a, b, x, y), this.halfTurn(key, a, b, y, x));
    return route;
  }

  /** Both halves have a midpoint and an endpoint, in either order.
   * Build the index only for the first non-unit query (ADR-0241). */
  private whole(x: string, y: string) {
    const c = this.c;
    if (!this.halves) {
      this.halves = new Map();
      for (const t of midpointsOf(c)) {
        for (const end of [t.x, t.y]) {
          const key = c.segment(t.m, end);
          const rows = this.halves.get(key) ?? [];
          rows.push(t);
          this.halves.set(key, rows);
        }
      }
    }
    return this.halves.get(c.segment(x, y)) ?? [];
  }

  private double(a: string, b: string, x: string, y: string) {
    const c = this.c;
    let out: Witness | undefined;
    for (const t of this.whole(x, y)) {
      if (!c.apart(t.x, t.y)) continue;
      const ratio = `double(${c.segment(a, b)},${c.segment(x, y)})`;
      out = best(
        out,
        step(ratio, 'Half of an equal segment', [
          c.reasons?.get(midKey(t.m, t.x, t.y)),
          this.equal(a, b, t.x, t.y),
        ]),
      );
    }
    return out;
  }

  equalLengths(args: readonly TermArg[], goal: string): Witness | undefined {
    const scale = args[4];
    if (args.length !== 5 || !scale || !('lit' in scale)) return undefined;
    const { num, den } = scale.lit;
    if (num <= 0n || (num !== den && num !== 2n * den && den !== 2n * num)) return undefined;
    const c = this.c;
    const ids = args.flatMap((x) => ('key' in x ? [x.key] : []));
    const [a, b, x, y] = ids.map((id) => c.points.find(id));
    if (!a || !b || !x || !y || !c.apart(a, b) || !c.apart(x, y)) return undefined;
    if (num !== den) {
      const d = num > den ? this.double(a, b, x, y) : this.double(x, y, a, b);
      return d && step(goal, 'Apply the length ratio', [...aliases(c, ids), d], 0);
    }
    const route = this.equal(a, b, x, y);
    if (!route) return undefined;
    return step(goal, 'Equal segments', [...aliases(c, ids), route], 0);
  }
}
