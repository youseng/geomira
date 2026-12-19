/**
 * The closure's merging steps (ADR-0035 decision 7, ADR-0039): line and circle sets from the
 * incidence instances, merging classes that share enough points that are APART in the figure,
 * parallel and perpendicular classes, tangent pairs, equal lengths, the radii of circles with a
 * known centre, and (ADR-0039) the circles of equal distances: the points at one distance from a
 * point M lie on a circle centred at M, and M is the midpoint of two of them on one line through
 * it. Every step only follows recorded facts; it may miss a fact, never invent one.
 */
import { rightCarriers } from './right-condition';
import { apartAmong } from './common-points';
import { addRatio, MAX_MIDPOINTS } from './closure-mid';
import type { ClosureState } from './closure-view';
import { TICK, type Ticking } from './ticking';
import type { Instance } from './terms';
import type { UnionFind } from './uf';
import type { Reasons } from './provenance';
import { aliases, centerKey, directionInputs, midKey, onKey, perpKey } from './closure-reasons';

export type Sets = Map<string, Set<string>>;

/** Segments or point pairs looked at between two yields of a rule's pass (a step stays short). */
const STEP_WORK = 1024;

/** Circles of equal distances the closure keeps (beyond them it adds none: fewer facts follow). */
const MAX_VIRTUAL_CIRCLES = 150;

/** Isosceles triangles the closure records (beyond them it records none). */
const MAX_ISOSCELES = 2000;

export function addTo(sets: Sets, k: string, member: string): void {
  const s = sets.get(k) ?? new Set<string>();
  s.add(member);
  sets.set(k, s);
}

/** Line and circle sets from the incidence instances (on, collinear, concyclic). */
export function* incidences(
  c: ClosureState,
  inst: readonly Instance[],
): Ticking<{ lines: Sets; circles: Sets }> {
  const lines: Sets = new Map();
  const circles: Sets = new Map();
  for (const [i, x] of inst.entries()) {
    if (i % TICK === TICK - 1) yield undefined;
    const add = (sets: Sets, k: string, p: string) => {
      addTo(sets, k, p);
      c.reasons?.put(onKey(p, k), 'Read incidence', [c.reasons.instance(x)], 0);
    };
    const [p, q] = x.args;
    if (x.claim === 'on' && p !== undefined && q !== undefined) {
      if (c.isLine(q)) add(lines, q, p);
      else if (c.isCircle(q)) add(circles, q, p);
    }
    if (x.claim === 'collinear') for (const a of x.args) add(lines, `~col${String(i)}`, a);
    if (x.claim === 'concyclic') for (const a of x.args) add(circles, `~cyc${String(i)}`, a);
    // Concurrent lines (a shown fact) meet at a point that is not an object.
    if (x.claim === 'concurrent')
      for (const l of x.args) if (c.isLine(l)) add(lines, l, `~meet${String(i)}`);
  }
  return { lines, circles };
}

function throughPoints(sets: Sets): Map<string, string[]> {
  const through = new Map<string, string[]>();
  for (const [k, s] of sets)
    for (const p of s) {
      const ks = through.get(p);
      if (ks === undefined) through.set(p, [k]);
      else ks.push(k);
    }
  return through;
}

/**
 * One merging pass: two classes sharing `need` points that are pairwise APART in the current
 * figure are one (two lines through two distinct points, two circles through three). Points
 * that are only known as different terms may coincide (the medians' intersection is G), so
 * the figure decides distinctness; a merge then holds wherever those points stay apart.
 */
export function* merge(
  uf: UnionFind,
  raw: Sets,
  points: UnionFind,
  need: number,
  apart: (a: string, b: string) => boolean,
  reasons?: Reasons,
  identify?: (a: string, b: string, points: readonly string[]) => boolean,
): Ticking<{ sets: Sets; changed: boolean }> {
  let work = 0;
  const sets: Sets = new Map();
  for (const [k, s] of raw)
    for (const p of s) {
      if (++work % TICK === 0) yield undefined;
      const cls = uf.find(k);
      const pt = points.find(p);
      addTo(sets, cls, pt);
      if (cls !== k || pt !== p)
        reasons?.put(
          onKey(pt, cls),
          'Substitute equal terms',
          [reasons.get(onKey(p, k)), uf.why(k), points.why(p)],
          0,
        );
    }
  // Only classes that share a point can merge: index the classes through each point, and
  // collect the shared points of each such pair (canonical pair order: the smaller key first).
  const through = throughPoints(sets);
  const shared = new Map<string, { a: string; b: string; pts: string[] }>();
  for (const [p, ks] of through)
    for (let i = 0; i < ks.length; i++)
      for (let j = i + 1; j < ks.length; j++) {
        if (++work % STEP_WORK === 0) yield undefined;
        const [x, y] = [ks[i] ?? '', ks[j] ?? ''];
        const [a, b] = x < y ? [x, y] : [y, x];
        const key = `${a}\u0000${b}`;
        const e = shared.get(key);
        if (e === undefined) shared.set(key, { a, b, pts: [p] });
        else e.pts.push(p);
      }
  let changed = false;
  for (const { a, b, pts } of shared.values()) {
    if (++work % STEP_WORK === 0) yield undefined;
    if (pts.length < need) continue;
    const used = apartAmong(pts, need, apart);
    if (used === undefined) {
      if (identify?.(a, b, pts)) changed = true;
      continue;
    }
    const reason = reasons?.put(
      `merge(${a},${b})`,
      need === 2 ? 'One line through two points' : 'One circle through three points',
      used.flatMap((p) => [reasons.get(onKey(p, a)), reasons.get(onKey(p, b))]),
    );
    if (uf.union(a, b, reason)) changed = true;
  }
  return { sets, changed };
}

/** Lines of one parallel class through a common finite point are one line; returns whether any merged. */
export function parallelsThroughOne(c: ClosureState): boolean {
  const ideal = new Set([...c.ideal].map((k) => c.points.find(k)));
  const byClass = new Map<string, string[]>();
  for (const l of c.lineSets.keys()) {
    const p = c.parallelClass(l);
    byClass.set(p, [...(byClass.get(p) ?? []), l]);
  }
  let changed = false;
  for (const ls of byClass.values())
    for (let i = 0; i < ls.length; i++)
      for (let j = i + 1; j < ls.length; j++) {
        const [a, b] = [c.lineSets.get(ls[i] ?? ''), c.lineSets.get(ls[j] ?? '')];
        if (a === undefined || b === undefined) continue;
        const p = [...a].find((q) => b.has(q) && !ideal.has(q));
        if (p === undefined) continue;
        const x = ls[i] ?? '';
        const y = ls[j] ?? '';
        if (
          c.lines.union(
            x,
            y,
            c.reasons?.put(
              `parallel lines(${x},${y})`,
              'Parallels through one finite point coincide',
              [c.reasons.get(onKey(p, x)), c.reasons.get(onKey(p, y)), c.parallels.why(x, y)],
            ),
          )
        )
          changed = true;
      }
  return changed;
}

/** A pass mostly skips unrelated facts. Bound those reads separately from recording relations
 * so repeated closure rebuilds leave time for the next local test (ADR-0052). */
export function* relate(c: ClosureState, inst: readonly Instance[]): Ticking<void> {
  let work = 0;
  for (const [i, x] of inst.entries()) {
    if (i % STEP_WORK === STEP_WORK - 1) yield undefined;
    if (x.claim !== 'parallel' && x.claim !== 'length' && x.claim !== 'tangent') continue;
    const [a, b, p, q, k] = x.args;
    if (a === undefined || b === undefined) continue;
    if (++work % TICK === 0) yield undefined;
    const reason = c.reasons?.put(
      `class(${x.claim},${x.args.map((z) => c.classOf(z)).join(',')})`,
      'Substitute equal terms',
      [c.reasons.instance(x), ...aliases(c, x.args)],
      0,
    );
    if (x.claim === 'parallel' && c.isLine(a) && c.isLine(b))
      c.parallels.union(c.lines.find(a), c.lines.find(b), reason);
    if (x.claim === 'tangent') {
      const key = [c.classOf(a), c.classOf(b)].sort().join('&');
      c.tangents.add(key);
      c.reasons?.put(`tangent(${key})`, 'Tangency', [reason], 0);
    }
    if (x.claim === 'length' && p !== undefined && q !== undefined) {
      if (k === 'q1') c.lengths.union(c.segment(a, b), c.segment(p, q), reason);
      else if (k !== undefined) addRatio(c, c.segment(a, b), c.segment(p, q), k, reason);
    }
  }
  yield* perpendicularPairs(c, inst, work);
}

/** Lines perpendicular to one line are parallel. Repeat until every partner is known. */
function* perpendicularPairs(
  c: ClosureState,
  inst: readonly Instance[],
  work: number,
): Ticking<void> {
  for (let changed = true; changed;) {
    changed = false;
    c.perps.clear();
    for (const [i, x] of inst.entries()) {
      if (i % STEP_WORK === STEP_WORK - 1) yield undefined;
      if (x.claim === 'angle_sum') {
        const pair = rightCarriers(c, x);
        if (pair) {
          addTo(c.perps, pair[0], pair[1]);
          addTo(c.perps, pair[1], pair[0]);
        }
      }
      if (x.claim !== 'perpendicular') continue;
      const [a, b] = x.args;
      if (a === undefined || b === undefined || !c.isLine(a) || !c.isLine(b)) continue;
      if (++work % TICK === 0) yield undefined;
      const [pa, pb] = [c.parallelClass(c.lines.find(a)), c.parallelClass(c.lines.find(b))];
      c.reasons?.put(
        perpKey(pa, pb),
        'Perpendicular directions',
        [c.reasons.instance(x), ...directionInputs(c, a), ...directionInputs(c, b)],
        0,
      );
      addTo(c.perps, pa, pb);
      addTo(c.perps, pb, pa);
    }
    for (const [p, partners] of c.perps) {
      const [first, ...rest] = [...partners];
      if (first === undefined) continue;
      for (const r of rest) {
        if (++work % TICK === 0) yield undefined;
        if (
          c.parallels.union(
            first,
            r,
            c.reasons?.put(
              `perpendicular to one(${first},${r})`,
              'Lines perpendicular to one line are parallel',
              [c.reasons.get(perpKey(p, first)), c.reasons.get(perpKey(p, r))],
            ),
          )
        )
          changed = true;
      }
    }
  }
}

/** Radii: every point of a circle with a known centre is at one distance from it. */
export function radii(c: ClosureState): void {
  for (const [circle, pts] of c.circleSets) {
    const o = c.centerOf.get(circle);
    if (o === undefined) continue;
    const [first, ...rest] = [...pts];
    if (first === undefined) continue;
    for (const p of rest)
      if (!c.points.same(p, o))
        c.lengths.union(
          c.segment(o, first),
          c.segment(o, p),
          c.reasons?.put(`radii(${o},${first},${p})`, 'Equal radii', [
            c.reasons.get(centerKey(o, circle)),
            c.reasons.get(onKey(first, circle)),
            c.reasons.get(onKey(p, circle)),
          ]),
        );
  }
}

/** Re-index old segments before collecting circles centred at a point. */
function* renameSegments(c: ClosureState): Ticking<boolean> {
  let changed = false;
  let work = 0;
  for (const k of c.lengths.keys()) {
    if (++work % STEP_WORK === 0) yield undefined;
    const [a, b] = k.split('|');
    if (a === undefined || b === undefined || a === '' || b === '') continue;
    const now = c.segment(a, b);
    if (
      now !== k &&
      c.lengths.union(
        k,
        now,
        c.reasons?.put(
          `rename(${k},${now})`,
          'Substitute equal endpoints',
          [c.points.why(a), c.points.why(b)],
          0,
        ),
      )
    )
      changed = true;
  }
  return changed;
}

/**
 * The circles of equal distances (ADR-0039): for each point M and length class, three or more
 * points at that distance from M are a raw circle centred at M (named `~eq…`), so that the
 * closure and the angle chase see them as concyclic with their centre; two such points are an
 * isosceles triangle with apex M (its base angles); and a point M at one distance from
 * two distinct points X, Y on one line through M is their midpoint (XY = 2·MX). Segment keys
 * made before point classes merged are first joined to their current names. Returns whether
 * anything was added.
 */
export function* equalDistances(
  c: ClosureState,
  raw: Sets,
  apart: (a: string, b: string) => boolean,
): Ticking<boolean> {
  let changed = yield* renameSegments(c);
  let work = 0;
  const stars = new Map<string, { center: string; radius: string; pts: Set<string> }>();
  for (const k of c.lengths.keys()) {
    if (++work % STEP_WORK === 0) yield undefined;
    const [a, b] = k.split('|').map((x) => c.points.find(x));
    if (a === undefined || b === undefined || a === b || k !== c.segment(a, b)) continue;
    const cls = c.lengths.find(k);
    for (const [m, x] of [
      [a, b],
      [b, a],
    ] as const) {
      const key = `~eq:${m}:${cls}`;
      const star = stars.get(key) ?? { center: m, radius: cls, pts: new Set<string>() };
      star.pts.add(x);
      stars.set(key, star);
    }
  }
  let virtual = [...raw.keys()].filter((k) => k.startsWith('~eq:')).length;
  for (const [key, star] of stars) {
    const pts = [...star.pts];
    if (pts.length < 2) continue;
    work += pts.length * pts.length;
    if (work > STEP_WORK) {
      work = 0;
      yield undefined;
    }
    midpoints(c, star.center, pts, apart);
    // Two points at one distance from M: the base angles of MXY (angle-rules.ts); three or more:
    // a circle centred at M, while the closure keeps at most MAX_VIRTUAL_CIRCLES of them.
    const [x, y] = pts;
    if (pts.length === 2 && x !== undefined && y !== undefined) {
      if (c.isosceles.size < MAX_ISOSCELES) c.isosceles.add(`${star.center}|${x}|${y}`);
      continue;
    }
    if (!raw.has(key) && virtual >= MAX_VIRTUAL_CIRCLES) continue;
    if (!raw.has(key)) virtual++;
    for (const p of pts)
      if (!(raw.get(key)?.has(p) ?? false)) {
        addTo(raw, key, p);
        c.reasons?.put(onKey(p, key), 'Equal distances from the centre', [
          c.lengths.why(c.segment(star.center, p), star.radius),
        ]);
        changed = true;
      }
    c.virtualCenters.set(key, star.center);
    c.reasons?.put(centerKey(star.center, key), 'Centre of the equal-distance circle', [], 0);
  }
  return changed;
}

/** M at one distance from distinct X, Y on one line through M: XY = 2·MX (and 2·MY). */
function midpoints(
  c: ClosureState,
  m: string,
  pts: readonly string[],
  apart: (a: string, b: string) => boolean,
): void {
  for (let i = 0; i < pts.length; i++)
    for (let j = i + 1; j < pts.length; j++) {
      const [x, y] = [pts[i] ?? '', pts[j] ?? ''];
      // A half turn inside another definition need not have an object id.
      if (!apart(x, y) && !c.terms.checked?.apart(x, y, c.band)) continue;
      const line = c.lineThrough(x, y);
      if (line === undefined || !(c.lineSets.get(line)?.has(c.points.find(m)) ?? false)) continue;
      const reason = c.reasons?.put(
        midKey(m, x, y),
        'An equidistant point on a line is the midpoint',
        [
          c.lengths.why(c.segment(m, x), c.segment(m, y)),
          ...[m, x, y].map((p) => c.reasons?.get(onKey(p, line))),
        ],
      );
      addRatio(c, c.segment(x, y), c.segment(m, x), 'q2', reason);
      addRatio(c, c.segment(x, y), c.segment(m, y), 'q2', reason);
      if (c.mids.size < MAX_MIDPOINTS) c.mids.add(`${m}|${x}|${y}`);
    }
}
