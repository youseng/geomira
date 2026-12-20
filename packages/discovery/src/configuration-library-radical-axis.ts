import type { Expr } from '@geomira/kernel/expr';
import type { Attempts, Configuration, ConfigurationView } from './configuration-library-view';
import { objectKey } from './terms';

/** Circle classes a, b. A chord can be known by its endpoints even without a drawn line. */
export interface Axis {
  readonly a: string;
  readonly b: string;
  readonly line: string | undefined;
  readonly chord?: readonly [number, number];
}

function circle(v: ConfigurationView, e: Expr | undefined): string | undefined {
  if (e === undefined) return undefined;
  const key = e.kind === 'ref' ? objectKey(e.id) : v.c.terms.exprKeys.get(e);
  return key === undefined ? undefined : v.c.circles.find(key);
}

/** Concentric circles, ambiguous separations or missing circle values give no unique axis. */
function separated(v: ConfigurationView, a: string, b: string): boolean {
  const r = v.circleCenters.get(a);
  const s = v.circleCenters.get(b);
  if (r === undefined || s === undefined) return false;
  return Math.abs(r.x - s.x) > v.c.band || Math.abs(r.y - s.y) > v.c.band;
}

/**
 * A radical_axis term, or two distinct common points of a circle pair. Visit only
 * pairs sharing a point. The first distinct second point determines the chord.
 */
export function* axes(v: ConfigurationView): Generator<Axis | undefined, void, unknown> {
  for (const [key, [x, y]] of v.axes) {
    const a = circle(v, x);
    const b = circle(v, y);
    yield a !== undefined && b !== undefined && separated(v, a, b)
      ? { a, b, line: v.c.lines.find(key) }
      : undefined;
  }
  const first = new Map<string, number>();
  for (const [p, list] of v.drawnAt) {
    yield undefined;
    for (const [i, a] of list.entries())
      for (let j = 0; j < i; j++) {
        yield undefined;
        const b = list[j];
        if (b === undefined || !separated(v, a, b)) continue;
        // drawnAt inherits the global order of the closure's circles at every point.
        const pair = JSON.stringify([a, b]);
        const q = first.get(pair);
        if (q === undefined) first.set(pair, p);
        else if (v.distinct(p, q)) yield { a, b, line: v.line(p, q), chord: [p, q] };
      }
  }
}

/** The common chord is perpendicular to the line of centers, when both lines are named. */
function* perpendicular(v: ConfigurationView, a: string, b: string, line: string): Attempts {
  const x = v.c.centerOf.get(a);
  const y = v.c.centerOf.get(b);
  const chord = v.lines.get(line);
  if (chord === undefined || x === undefined || y === undefined) return;
  const through = v.c.lineThrough(x, y);
  const centers = through === undefined ? undefined : v.lines.get(through);
  if (centers !== undefined) yield { kind: 'perpendicular', ids: [chord, centers] };
}

/** A shared point has zero power to each circle. Two distinct ones determine the axis. */
function* match(v: ConfigurationView): Attempts {
  for (const axis of axes(v)) {
    yield undefined;
    if (axis?.line === undefined) continue;
    const { a, b } = axis;
    if (axis.chord !== undefined) {
      yield* perpendicular(v, a, b, axis.line);
      continue;
    }
    const id = v.lines.get(axis.line);
    let first: number | undefined;
    for (const key of v.c.circleSets.get(a) ?? []) {
      yield undefined;
      const p = v.points.get(key);
      if (p === undefined || v.c.circleSets.get(b)?.has(key) !== true) continue;
      if (id !== undefined) yield { kind: 'on', ids: [p, id] };
      if (first === undefined) first = p;
      else if (v.distinct(first, p))
        for (const at of v.c.lineSets.get(axis.line) ?? []) {
          const r = v.points.get(at);
          yield r !== undefined && v.distinct(r, first, p)
            ? { kind: 'collinear', ids: [first, p, r] }
            : undefined;
        }
    }
  }
}

export const RADICAL_AXIS: Configuration = {
  name: 'Radical axis',
  reason:
    'Every common point of two nonconcentric circles has equal power to both. Two such points determine the radical axis, perpendicular to the line of centers.',
  match,
};
