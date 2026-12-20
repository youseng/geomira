/** ADR-0226. Transfer a tangency from P to the second intersection Q
 * of (ABP) and (CDP). The two directed angles over AB and CD are
 * unchanged, hence so is the difference of the tangent directions. */
import { expressionValue } from '@geomira/kernel/evaluate';
import { call, ref, type Expr } from '@geomira/kernel/expr';
import { zeroThreshold } from '@geomira/num/tolerance';
import { circleBase } from './angles';
import { unmarked } from './auxiliary-circles';
import { maybe, type Attempts } from './auxiliary-search';
import type { AuxView } from './auxiliary-view';
import { objectKey } from './terms';

type Pair = readonly [number, number];
interface Round {
  readonly center: string;
  readonly marks: ReadonlySet<string>;
}

function* pairs(marks: readonly number[]): Generator<Pair, void, unknown> {
  for (const [i, a] of marks.entries()) for (const b of marks.slice(i + 1)) yield [a, b];
}

function circle(a: number, b: number, point: Expr) {
  return call('circumcircle', [ref(a), ref(b), point]);
}

function propose(v: AuxView, p: number, [a, d]: Pair, [b, c]: Pair) {
  const k = v.s.knowledge.closure;
  if (
    !circleBase(k, [a, d, p, b, c].map(objectKey)) ||
    !circleBase(k, [b, c, p].map(objectKey)) ||
    !circleBase(k, [a, b, p].map(objectKey)) ||
    !circleBase(k, [c, d, p].map(objectKey))
  )
    return;
  const q = unmarked(v, call('other', [circle(a, b, ref(p)), circle(c, d, ref(p)), ref(p)]));
  if (!q) return;
  const x = circle(b, c, q.expr),
    y = circle(d, a, q.expr);
  const s = expressionValue(x, v.eval),
    t = expressionValue(y, v.eval);
  if (s.kind !== 'circle' || t.kind !== 'circle') return;
  if (!(Math.hypot(s.c.x - t.c.x, s.c.y - t.c.y) > zeroThreshold('length', v.eval.ctx))) return;
  const fact = maybe(v, 'tangent', { expr: x, value: s }, { expr: y, value: t });
  if (!fact) return;
  return {
    ...fact,
    standard: {
      name: 'Transfer of tangency',
      parents: [],
      reason:
        'The crossing circles preserve the directed angles over their chords. This gives equal tangent directions at the second intersection.',
    },
  };
}

function* across(v: AuxView, x: Round, y: Round): Attempts {
  const k = v.s.knowledge.closure;
  if (!k.apart(x.center, y.center)) return;
  const l = k.lineThrough(x.center, y.center);
  if (!l) return;
  const left: number[] = [],
    right: number[] = [];
  let contact: number | undefined;
  for (const id of v.s.pools.point) {
    yield undefined;
    const p = k.points.find(objectKey(id));
    if (x.marks.has(p) && y.marks.has(p)) {
      if (k.lineSets.get(l)?.has(p)) contact = id;
    } else if (x.marks.has(p)) left.push(id);
    else if (y.marks.has(p)) right.push(id);
  }
  if (contact === undefined || left.length < 2 || right.length < 2) return;
  for (const pair of pairs(left))
    for (const [b, c] of pairs(right)) {
      yield propose(v, contact, pair, [b, c]);
      yield propose(v, contact, pair, [c, b]);
    }
}

/** Only named full circles with a recorded center and three or more marks. */
export function* contactTransfer(v: AuxView): Attempts {
  if (v.circles.length < 2) return;
  const k = v.s.knowledge.closure;
  const rounds = new Map<string, Round>();
  for (const w of v.circles) {
    yield undefined;
    if (w.value.arc || w.expr.kind !== 'ref') continue;
    const id = k.circles.find(objectKey(w.expr.id));
    const center = k.centerOf.get(id),
      marks = k.circleSets.get(id);
    if (!center || !marks || marks.size < 3 || rounds.has(id)) continue;
    const item = { center, marks };
    for (const r of rounds.values()) {
      yield undefined;
      yield* across(v, r, item);
    }
    rounds.set(id, item);
  }
}
