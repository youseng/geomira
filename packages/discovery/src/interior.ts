/** Strict order on a segment, for named ranges (ADR-0139). Every positive
 * premise comes from the construction or the supplied claims. Coordinates
 * can only veto undefined points, coincident endpoints and flat triangles. */
import { circleBase } from './angles';
import { midpointsOf } from './closure-mid';
import { centerKey, lineInputs, midKey, onInputs } from './closure-reasons';
import type { ClosureState } from './closure-view';
import { step, type Input, type Witness } from './provenance';
import type { Instance } from './terms';
import { TICK, type Ticking } from './ticking';

interface Side {
  readonly a: string;
  readonly b: string;
}

interface Interior extends Side {
  readonly p: string;
  readonly reason: Witness | undefined;
}

type Receive = (key: string, p: string, reason: Input, a: string, b: string) => void;

class Order {
  readonly inside = new Map<string, Map<string, Interior>>();
  readonly targets = new Map<string, Side>();
  readonly segments = new Map<string, Side & { readonly def: string }>();

  constructor(readonly c: ClosureState) {}

  add(p: string, a: string, b: string, rule: string, inputs: Input[]): void {
    const { c } = this;
    if (!c.apart(a, b) || !c.apart(p, a) || !c.apart(p, b)) return;
    const key = c.segment(a, b);
    const x = c.points.find(p);
    const reason = step(`between(${x},${key})`, rule, [
      ...inputs,
      c.points.why(p),
      c.points.why(a),
      c.points.why(b),
    ]);
    if (c.reasons && !reason) return;
    const set = this.inside.get(key) ?? new Map<string, Interior>();
    const previous = set.get(x);
    if (!previous || (reason && previous.reason && reason.cost < previous.reason.cost)) {
      set.set(x, { p: x, a: c.points.find(a), b: c.points.find(b), reason });
      this.inside.set(key, set);
    }
  }

  *ranges(inst: readonly Instance[]): Ticking<void> {
    const { c } = this;
    let count = 0;
    for (const [key, t] of c.terms.terms) {
      if (++count % TICK === 0) yield undefined;
      const e = t.expr;
      if (e.kind !== 'call' || (e.tool !== 'segment' && e.tool !== 'ray')) continue;
      const [a, b] = e.args.map((x) => c.terms.exprKeys.get(x));
      if (!a || !b || !c.apart(a, b)) continue;
      this.targets.set(key, { a, b });
      if (e.tool === 'segment') this.segments.set(key, { a, b, def: key });
    }
    if (!this.targets.size) return;
    for (const [k, def] of c.terms.same) {
      const s = this.segments.get(def);
      if (s) this.segments.set(k, s);
    }
    for (const x of inst) {
      if (++count % TICK === 0) yield undefined;
      const [p, k] = x.args;
      if (x.claim !== 'on' || x.carrierOnly || !p || !k) continue;
      const side = this.segments.get(k);
      if (side)
        this.add(p, side.a, side.b, 'Inside the given segment', [
          c.reasons?.instance(x),
          k !== side.def ? c.reasons?.get(k + '=' + side.def) : null,
        ]);
    }
    for (const { m, x, y } of midpointsOf(c)) {
      this.add(m, x, y, 'Midpoint of the defining endpoints', [c.reasons?.get(midKey(m, x, y))]);
    }
  }
}

function* bisect(order: Order, key: string, a: string, v: string, b: string): Ticking<void> {
  const { c } = order;
  const l = c.lineThrough(a, b);
  if (!l || !circleBase(c, [a, b, v])) return;
  const m = c.lines.find(key);
  let count = 0;
  for (const p of c.lineSets.get(m) ?? []) {
    if (++count % TICK === 0) yield undefined;
    if (!c.lineSets.get(l)?.has(p)) continue;
    order.add(p, a, b, 'Internal bisector meets the opposite side', [
      step(key, 'Internal angle bisector', [], 0),
      c.lines.why(key),
      ...onInputs(c, p, m),
      ...onInputs(c, p, l),
      ...lineInputs(c, a, b, l),
    ]);
  }
}

function contacts(
  order: Order,
  key: string,
  source: string,
  center: string,
  points: readonly string[],
  side: string,
  end?: string,
) {
  const { c } = order;
  for (const a of points)
    for (const b of points) {
      if (a >= b) continue;
      const inputs: Input[] = [
        step(key, 'Perpendicular foot', [], 0),
        step(center, 'Incenter', [], 0),
        c.points.why(source, center),
      ];
      if (end) {
        if (c.segment(side, end) !== c.segment(a, b)) continue;
        inputs.push(c.points.why(side), c.points.why(end));
      } else {
        const l = c.lines.find(side);
        const set = c.lineSets.get(l);
        if (!set?.has(c.points.find(a)) || !set.has(c.points.find(b))) continue;
        inputs.push(c.lines.why(side), ...lineInputs(c, a, b, l));
      }
      order.add(key, a, b, 'Incircle contact lies inside the side', inputs);
    }
}

function* triangleOrder(order: Order): Ticking<void> {
  const { c } = order;
  const centers = new Map<string, { key: string; points: string[] }[]>();
  let count = 0;
  for (const [key, { expr: e }] of c.terms.terms) {
    if (++count % TICK === 0) yield undefined;
    if (e.kind !== 'call' || (e.tool !== 'incenter' && e.tool !== 'bisector')) continue;
    const [a, b, d] = e.args.map((x) => c.terms.exprKeys.get(x));
    if (!a || !b || !d) continue;
    if (e.tool === 'bisector') yield* bisect(order, key, a, b, d);
    else if (circleBase(c, [a, b, d])) {
      const id = c.points.find(key);
      const group = centers.get(id) ?? [];
      group.push({ key, points: [a, b, d] });
      centers.set(id, group);
    }
  }
  if (!centers.size) return;
  for (const [key, { expr: e }] of c.terms.terms) {
    if (++count % TICK === 0) yield undefined;
    if (e.kind !== 'call' || e.tool !== 'foot') continue;
    const [o, a, b] = e.args.map((x) => c.terms.exprKeys.get(x));
    if (!o || !a || (e.args.length === 3 && !b)) continue;
    for (const t of centers.get(c.points.find(o)) ?? []) {
      if (++count % TICK === 0) yield undefined;
      contacts(order, key, o, t.key, t.points, a, b);
    }
  }
}

/** AD for D in (B,C) meets BE for E in (A,C) inside both segments.
 * The positive barycentric ratios relative to C specify a unique intersection. */
function* crossing(
  order: Order,
  a: string,
  b: string,
  d: Interior,
  e: Interior,
  line: string,
): Ticking<void> {
  const { c } = order;
  const other = c.lineThrough(b, e.p);
  if (!other || other === line) return;
  let count = 0;
  for (const p of c.lineSets.get(line) ?? []) {
    if (++count % TICK === 0) yield undefined;
    if (!c.lineSets.get(other)?.has(p)) continue;
    order.add(p, a, d.p, 'Crossing of interior cevians', [
      d.reason,
      e.reason,
      ...lineInputs(c, a, d.p, line),
      ...lineInputs(c, b, e.p, other),
      ...onInputs(c, p, line),
      ...onInputs(c, p, other),
    ]);
  }
}

function orientations(s: Side) {
  return [
    [s.a, s.b],
    [s.b, s.a],
  ] as const;
}

function* cevians(order: Order): Ticking<void> {
  const { c } = order;
  const through = new Map<string, Interior[]>();
  let count = 0;
  for (const set of order.inside.values())
    for (const t of set.values()) {
      if (++count % TICK === 0) yield undefined;
      const list = through.get(t.p) ?? [];
      list.push(t);
      through.set(t.p, list);
    }
  for (const s of order.targets.values())
    for (const [u, v] of orientations(s)) {
      if (++count % TICK === 0) yield undefined;
      const a = c.points.find(u),
        d = c.points.find(v);
      const line = c.lineThrough(a, d);
      if (!line) continue;
      for (const t of through.get(d) ?? [])
        for (const [b, x] of orientations(t)) {
          if (++count % TICK === 0) yield undefined;
          const other = order.inside.get(c.segment(a, x));
          if (!other || !circleBase(c, [a, b, x])) continue;
          for (const r of other.values()) {
            if (++count % TICK === 0) yield undefined;
            yield* crossing(order, a, b, t, r, line);
          }
        }
    }
}

function* chords(order: Order): Ticking<void> {
  const { c } = order;
  let count = 0;
  for (const [circle, set] of c.circleSets) {
    if (++count % TICK === 0) yield undefined;
    if (set.size < 2 || !c.isCircle(circle)) continue;
    const disk = new Map<string, Input[]>();
    const o = c.centerOf.get(circle);
    if (o) disk.set(o, [c.reasons?.get(centerKey(o, circle))]);
    for (const group of order.inside.values())
      for (const t of group.values()) {
        if (++count % TICK === 0) yield undefined;
        if (set.has(t.a) && set.has(t.b) && !disk.has(t.p))
          disk.set(t.p, [t.reason, ...lineInputs(c, t.a, t.b, circle)]);
      }
    if (!disk.size) continue;
    for (const { a, b } of order.targets.values()) {
      if (++count % TICK === 0) yield undefined;
      if (!set.has(c.points.find(a)) || !set.has(c.points.find(b))) continue;
      const line = c.lineThrough(a, b);
      if (!line) continue;
      for (const p of c.lineSets.get(line) ?? []) {
        if (++count % TICK === 0) yield undefined;
        const inputs = disk.get(p);
        if (!inputs) continue;
        order.add(p, a, b, 'An interior point of the disk lies between the chord endpoints', [
          ...inputs,
          ...lineInputs(c, a, b, circle),
          ...lineInputs(c, a, b, line),
          ...onInputs(c, p, line),
        ]);
      }
    }
  }
}

export function* interiorSteps(
  c: ClosureState,
  inst: readonly Instance[],
  receive: Receive,
): Ticking<void> {
  const order = new Order(c);
  yield* order.ranges(inst);
  if (!order.targets.size) return;
  yield* triangleOrder(order);
  yield* cevians(order);
  yield* chords(order);
  let count = 0;
  for (const [key, { a, b }] of order.targets) {
    for (const t of order.inside.get(c.segment(a, b))?.values() ?? []) {
      if (++count % TICK === 0) yield undefined;
      receive(key, t.p, t.reason, a, b);
    }
  }
}
