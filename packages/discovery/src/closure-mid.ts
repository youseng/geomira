/**
 * The closure's midpoint rules (ADR-0039): a midpoint M of XY (recorded by equalDistances when
 * M is at one distance from distinct X, Y on one line through M) gives, with a midpoint N of XZ,
 * the midline MN ∥ YZ and YZ = 2·MN (the homothety at X with ratio 1/2). Thales: the points P
 * whose lines to X and to Y are perpendicular are on one circle with diameter XY, centred at
 * the midpoint of XY when one is known (so MP = MX by the radii).
 * And two segments with one ratio k to one segment are equal, as are two segments one segment
 * has one ratio k to. Every rule is a theorem about the facts it reads, so it stays sound.
 */
import type { ClosureState } from './closure-view';
import { centerKey, lineInputs, midKey, onKey, perpKey, ratioKey } from './closure-reasons';
import type { Witness } from './provenance';
import { TICK, type Ticking } from './ticking';

/** Midpoints the closure records (beyond them it records none: fewer facts follow). */
export const MAX_MIDPOINTS = 200;

/** Length ratios the closure records (beyond them it records none: fewer facts follow). */
const MAX_RATIOS = 5000;

/** Records |s| = k·|t| as `s&t&k` (k as `q…`) while the closure is under MAX_RATIOS. */
export function addRatio(
  c: ClosureState,
  s: string,
  t: string,
  k: string,
  reason: Witness | undefined,
): void {
  if (c.ratios.size < MAX_RATIOS) {
    c.ratios.add(`${s}&${t}&${k}`);
    c.reasons?.put(ratioKey(s, t, k), 'Length ratio', [reason], 0);
  }
}

/** Midlines the rules use (beyond them they use none: fewer facts follow). */
const MAX_MIDLINES = 500;

/** A midpoint M of the segment XY, by point classes. */
export interface Midpoint {
  readonly m: string;
  readonly x: string;
  readonly y: string;
}

/** The recorded midpoints with their current point classes, without repeats. */
export function midpointsOf(c: ClosureState): Midpoint[] {
  const seen = new Set<string>();
  const out: Midpoint[] = [];
  for (const key of c.mids) {
    const [m, x, y] = key.split('|').map((k) => c.points.find(k));
    if (m === undefined || x === undefined || y === undefined) continue;
    const id = `${m}|${[x, y].sort().join('|')}`;
    if (seen.has(id)) continue;
    seen.add(id);
    const [oldM, oldX, oldY] = key.split('|');
    if (oldM !== undefined && oldX !== undefined && oldY !== undefined)
      c.reasons?.put(
        midKey(m, x, y),
        'Substitute equal terms',
        [
          c.reasons.get(midKey(oldM, oldX, oldY)),
          c.points.why(oldM),
          c.points.why(oldX),
          c.points.why(oldY),
        ],
        0,
      );
    out.push({ m, x, y });
    if (out.length >= MAX_MIDPOINTS) break;
  }
  return out;
}

/** Midlines: (M, N, Y, Z) with M the midpoint of XY and N of XZ, Y and Z apart. */
export function midlines(c: ClosureState): (readonly [string, string, string, string, string])[] {
  const mids = midpointsOf(c);
  const ends = (d: Midpoint) =>
    [
      [d.x, d.y],
      [d.y, d.x],
    ] as const;
  const out: (readonly [string, string, string, string, string])[] = [];
  for (let i = 0; i < mids.length; i++)
    for (let j = i + 1; j < mids.length; j++) {
      const [a, b] = [mids[i], mids[j]];
      if (a === undefined || b === undefined || a.m === b.m) continue;
      for (const [x, y] of ends(a))
        for (const [x2, z] of ends(b))
          if (x === x2 && y !== z && c.apart(y, z)) {
            out.push([a.m, b.m, y, z, x]);
            if (out.length >= MAX_MIDLINES) return out;
          }
    }
  return out;
}

/** Circles on a diameter recorded per closure pass (beyond them the rule ignores the rest). */
const MAX_DIAMETERS = 400;

/** The line classes of each parallel class. */
function byDirection(c: ClosureState): Map<string, string[]> {
  const out = new Map<string, string[]>();
  for (const l of c.lineSets.keys()) {
    const p = c.parallelClass(l);
    out.set(p, [...(out.get(p) ?? []), l]);
  }
  return out;
}

/** For each segment XY: the points P with PX ⟂ PY (on two perpendicular known lines). */
function rightAngles(c: ClosureState): Map<string, { x: string; y: string; ps: Set<string> }> {
  const dirs = byDirection(c);
  const out = new Map<string, { x: string; y: string; ps: Set<string> }>();
  for (const [p, qs] of c.perps)
    for (const q of qs) {
      if (p >= q) continue;
      for (const lx of dirs.get(p) ?? [])
        for (const ly of dirs.get(q) ?? []) {
          const [sx, sy] = [c.lineSets.get(lx) ?? new Set<string>(), c.lineSets.get(ly)];
          for (const v of sx) {
            if (sy?.has(v) !== true) continue;
            for (const x of sx)
              for (const y of sy) {
                if (x === v || y === v || !c.apart(x, v) || !c.apart(y, v)) continue;
                const key = c.segment(x, y);
                const e = out.get(key) ?? { x, y, ps: new Set<string>() };
                e.ps.add(v);
                if (out.size < MAX_DIAMETERS || out.has(key)) {
                  out.set(key, e);
                  c.reasons?.put(onKey(v, `~dia:${key}`), 'Thales circle', [
                    c.reasons.get(perpKey(p, q)),
                    c.parallels.why(lx),
                    c.parallels.why(ly),
                    ...lineInputs(c, v, x, lx),
                    ...lineInputs(c, v, y, ly),
                  ]);
                }
              }
          }
        }
    }
  return out;
}

/**
 * Thales: the points P with PX ⟂ PY are on the circle with diameter XY (a raw circle `~dia:…`
 * with X, Y and two such points at least), centred at the midpoint of XY when one is known.
 */
function diameters(c: ClosureState, raw: Map<string, Set<string>>): boolean {
  const mid = new Map(midpointsOf(c).map((d) => [c.segment(d.x, d.y), d.m]));
  let changed = false;
  for (const [seg, { x, y, ps }] of rightAngles(c)) {
    const m = mid.get(seg);
    if (ps.size < 2 && m === undefined) continue;
    const key = `~dia:${seg}`;
    const set = raw.get(key) ?? new Set<string>();
    const have = new Set([...set].map((q) => c.points.find(q)));
    for (const p of [x, y, ...ps])
      if (!have.has(c.points.find(p))) {
        set.add(p);
        changed = true;
      }
    raw.set(key, set);
    for (const p of [x, y]) c.reasons?.put(onKey(p, key), 'Endpoint of the diameter', [], 0);
    if (m !== undefined) {
      c.virtualCenters.set(key, m);
      c.reasons?.put(
        centerKey(m, key),
        'Centre of the diameter circle',
        [c.reasons.get(midKey(m, x, y))],
        0,
      );
    }
  }
  return changed;
}

/** Segments with one ratio to one segment are equal (both ways). */
function* ratioUnions(c: ClosureState): Ticking<boolean> {
  let changed = false;
  const byBig = new Map<string, { big: string; small: string }>();
  const bySmall = new Map<string, { big: string; small: string }>();
  let work = 0;
  for (const r of c.ratios) {
    if (++work % TICK === 0) yield undefined;
    const [big, small, k] = r.split('&');
    if (big === undefined || small === undefined || k === undefined) continue;
    const kb = `${c.lengths.find(big)}&${k}`;
    const ks = `${c.lengths.find(small)}&${k}`;
    const s = byBig.get(kb);
    const reason = (other: { big: string; small: string }, x: string, y: string) =>
      c.reasons?.put(`equal ratio(${r},${other.big},${other.small})`, 'Equal length ratios', [
        c.reasons.get(ratioKey(big, small, k)),
        c.reasons.get(ratioKey(other.big, other.small, k)),
        c.lengths.why(x, y),
      ]);
    if (s === undefined) byBig.set(kb, { big, small });
    else if (c.lengths.union(s.small, small, reason(s, big, s.big))) changed = true;
    const b = bySmall.get(ks);
    if (b === undefined) bySmall.set(ks, { big, small });
    else if (c.lengths.union(b.big, big, reason(b, small, b.small))) changed = true;
  }
  return changed;
}

/** One pass of the midpoint rules (raw: the raw circles); returns whether anything was added. */
export function* midpointRules(c: ClosureState, raw: Map<string, Set<string>>): Ticking<boolean> {
  const before = c.ratios.size;
  for (const [i, [m, n, y, z, x]] of midlines(c).entries()) {
    if (i % TICK === TICK - 1) yield undefined;
    addRatio(
      c,
      c.segment(y, z),
      c.segment(m, n),
      'q2',
      c.reasons?.put(`midline(${m},${n},${y},${z})`, 'Triangle midline', [
        c.reasons.get(midKey(m, x, y)),
        c.reasons.get(midKey(n, x, z)),
      ]),
    );
  }
  yield undefined;
  const t = diameters(c, raw);
  yield undefined;
  const r = yield* ratioUnions(c);
  const unique = yield* uniqueMidpoints(c);
  return t || r || unique || c.ratios.size !== before;
}

/**
 * In the finite plane 2M=X+Y. Two fixed endpoints determine a unique
 * midpoint. One endpoint and the midpoint also determine the other endpoint.
 * Never infer either premise from mere coincidence in the current drawing.
 */
function* uniqueMidpoints(c: ClosureState): Ticking<boolean> {
  const byEndpoints = new Map<string, Midpoint>();
  const byCenter = new Map<string, Midpoint>();
  let changed = false;
  const match = (a: Midpoint, b: Midpoint | undefined, center: boolean) => {
    if (!b) return;
    const u = center ? a.m : a.y,
      v = center ? b.m : b.y;
    if (c.points.same(u, v) || c.apart(u, v)) return;
    const rule = center ? 'Unique midpoint' : 'Unique reflection in a point';
    const source = c.reasons?.put(rule + '(' + u + ',' + v + ')', rule, [
      c.reasons.get(midKey(a.m, a.x, a.y)),
      c.reasons.get(midKey(b.m, b.x, b.y)),
    ]);
    if (c.reasons && !source) return;
    if (c.points.union(u, v, source)) changed = true;
  };
  for (const [i, t] of midpointsOf(c).entries()) {
    if (i % TICK === TICK - 1) yield undefined;
    if (!c.apart(t.x, t.y)) continue;
    const pair = [t.x, t.y].sort().join('|');
    match(t, byEndpoints.get(pair), true);
    byEndpoints.set(pair, t);
    for (const d of [t, { m: t.m, x: t.y, y: t.x }]) {
      const key = d.m + '|' + d.x;
      match(d, byCenter.get(key), false);
      byCenter.set(key, d);
    }
  }
  return changed;
}
