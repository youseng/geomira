/** ADRs 0250 and 0251. A single tangent in the decision band can be the rounded
 * midpoint of two distinct contacts. Challenge a claim between the ordinary
 * motion probes. A proposed movement supplies no evidence by itself. */
import { callsOf, exprAt, type Path } from '@geomira/claims/expr-path';
import { readFree, writeFree, type Assignment } from '@geomira/claims/free';
import { closureOf, truncate } from '@geomira/claims/probes';
import type { Screen } from '@geomira/claims/screen';
import { evalContextFor } from '@geomira/kernel/context';
import type { Document } from '@geomira/kernel/document';
import { evaluate } from '@geomira/kernel/evaluate';
import { refsOf, type CallExpr, type Expr } from '@geomira/kernel/expr';
import type { Registry } from '@geomira/kernel/registry';
import { FloatField } from '@geomira/num/float-field';
import { add, fromNumber, mul, sub, toNumber } from '@geomira/num/rational';
import { powers, type Power } from './contact-gap';
import { singleMoves } from './challenges';
import type { Ticking } from './ticking';

export const CONTACT_REFINEMENTS = 8;
export const SIDE_STEPS = 2 * CONTACT_REFINEMENTS;

interface Site {
  readonly id: number | undefined;
  readonly call: CallExpr;
  readonly path: Path;
  probes?: Assignment[][];
}

function sites(expr: Expr, id?: number): Site[] {
  return callsOf(expr)
    .filter(({ call }) =>
      ['tangent_from', 'tangent_point', 'intersect', 'tangent'].includes(call.tool),
    )
    .map(({ call, path }) => ({ id, call, path }));
}

/** Interior roots of the quadratic interpolant at 0, 1/2 and 1. */
function fit(x: number, y: number, z: number) {
  const a = 2 * (x - 2 * y + z);
  const b = z - x - a;
  const d = b * b - 4 * a * x;
  const roots: number[] = [];
  if (a === 0) {
    if (b !== 0) roots.push(-x / b);
  } else if (d >= 0) {
    roots.push((-b + Math.sqrt(d)) / (2 * a));
    if (d > 0) roots.push((-b - Math.sqrt(d)) / (2 * a));
  }
  return roots.filter((t) => t > 0 && t < 1);
}

function pathTo(doc: Document, end: Assignment) {
  const { input, values } = end;
  const start = readFree(doc, input);
  if (!start || start.length !== values.length) return undefined;
  // Homogeneous coordinates must not change the speed of motion.
  if (input.kind === 'stereo') {
    const [x, y] = start;
    const [a, b] = values;
    if (!x || !y || !a || !b) return undefined;
    const angle = Math.atan2(toNumber(y), toNumber(x));
    const turn = Math.atan2(toNumber(b), toNumber(a)) - angle;
    const delta = Math.atan2(Math.sin(turn), Math.cos(turn));
    if (!Number.isFinite(delta)) return undefined;
    return (t: number): Assignment[] => {
      const u = angle + t * delta;
      return [{ input, values: [fromNumber(Math.cos(u)), fromNumber(Math.sin(u))] }];
    };
  }
  return (t: number): Assignment[] => {
    const k = fromNumber(t);
    return [
      {
        input,
        values: values.map((v, i) => {
          const x = start[i] ?? v;
          return add(x, mul(k, sub(v, x)));
        }),
      },
    ];
  };
}

function movedPower(
  doc: Document,
  registry: Registry,
  site: Site,
  keep: ReadonlySet<number>,
  moves: Assignment[],
) {
  const moved = writeFree(doc, moves);
  const context = evalContextFor(moved);
  if (!context.ok) return undefined;
  const owner = moved.objects.find((o) => o.id === site.id);
  const call = owner ? exprAt(owner.def, site.path) : site.call;
  return powers(call, evaluate(truncate(moved, keep), registry, FloatField, context.ctx));
}

type Sample = (t: number) => Power | undefined;

/** A pole can split the path. Look on each finite side and follow the
 * smallest absolute separation. Never use a singular point as a witness. */
function* nearestQuarter(at: Sample, x?: Power, y?: Power, z?: Power): Ticking<number | undefined> {
  yield undefined;
  const a = at(0.25);
  yield undefined;
  const b = at(0.75);
  const v = [x, a, y, b, z].map((p) => Math.abs(p?.value ?? Infinity));
  const low = Math.min(...v);
  if (!Number.isFinite(low)) return undefined;
  return v.indexOf(low) / 4;
}

function* focus(at: Sample, x?: Power, y?: Power, z?: Power) {
  if (!x || !y || !z) return { center: yield* nearestQuarter(at, x, y, z), found: [] };
  const mid = fit(x.value, y.value, z.value);
  const edge = fit(x.outer, y.outer, z.outer);
  const found: number[] = [];
  for (const t of new Set([...mid, ...edge])) {
    yield undefined;
    if (at(t)?.close) found.push(t);
  }
  // A poor fit can just touch the inner edge of the band. Preserve these
  // probes but keep refining until a trial reaches the outer half.
  if (found.some((t) => (at(t)?.value ?? -Infinity) >= 0)) return { found, center: undefined };
  const distances = [x.value, y.value, z.value].map(Math.abs);
  const plausible =
    mid.length || edge.length || 2 * Math.min(...distances) < Math.max(...distances);
  return { center: plausible ? yield* nearestQuarter(at, x, y, z) : undefined, found };
}

/** The closest distinct branches can be much further apart than the last
 * fitted interval. Expand from the contact on each side, starting at the
 * mesh of the finest quarter refinement. Take the first resolved position. */
function* across(t: number, sign: number, measure: Sample): Ticking<number | undefined> {
  for (let i = SIDE_STEPS; i > 0; i--) {
    const q = t + sign * 2 ** -i;
    if (q <= 0 || q >= 1) break;
    yield undefined;
    const p = measure(q);
    if (p?.separated) return q;
  }
  return undefined;
}

function* along(step: (t: number) => Assignment[], measure: Sample): Ticking<Assignment[][]> {
  let best: number[] = [];
  let left = 0;
  let right = 1;
  const places = new Set<number>();
  for (let round = 0; round < CONTACT_REFINEMENTS; round++) {
    const width = right - left;
    const at = (t: number) => measure(left + t * width);
    yield undefined;
    const x = at(0);
    yield undefined;
    const y = at(0.5);
    yield undefined;
    const z = at(1);
    const { center, found } = yield* focus(at, x, y, z);
    if (found.length) best = found.map((t) => left + t * width);
    if (center === undefined) {
      // A minimum at the endpoint can put the next interval wholly
      // inside a short branch. Keep its finite midpoint as a witness.
      if (round > 0 && y && !found.length) places.add(left + width / 2);
      break;
    }
    const mid = left + center * width;
    // A sampled minimum can already be between two branch switches
    // even if the next interpolant fails to resolve either crossing.
    if (mid > 0 && mid < 1) places.add(mid);
    left = Math.max(left, mid - width / 8);
    right = Math.min(right, mid + width / 8);
  }
  for (const t of best) places.add(t);
  const first = best[0];
  if (first !== undefined) {
    for (const sign of [-1, 1]) {
      const q = yield* across(first, sign, measure);
      if (q !== undefined) places.add(q);
    }
  }
  return Array.from(places, step);
}

function* probes(
  doc: Document,
  registry: Registry,
  screen: Screen,
  site: Site,
): Ticking<Assignment[][]> {
  const base = powers(site.call, {
    registry,
    field: FloatField,
    ctx: screen.ctx,
    values: screen.values,
  });
  if (base.length === 0) return [];
  // Only the arguments influence the gap. A selector or a sibling in
  // the owner's definition can otherwise exhaust the motion budget.
  const keep = closureOf(doc, site.call.args.flatMap(refsOf));
  const moving = new Set(keep);
  if (site.id !== undefined) moving.add(site.id);
  const free = screen.free.filter(({ id, path }) => {
    if (id !== site.id) return keep.has(id);
    const arg = path[site.path.length];
    return (arg === 0 || arg === 1) && site.path.every((k, i) => path[i] === k);
  });
  const out: Assignment[][] = [];
  const measure = (moves: Assignment[]) => movedPower(doc, registry, site, keep, moves);
  for (const moves of singleMoves(doc, { ...screen, free }, moving)) {
    const end = moves[0];
    if (!end) continue;
    const step = pathTo(doc, end);
    if (!step) continue;
    const cache = new Map<number, Power[]>([[0, base]]);
    const sample = (t: number) => {
      const prev = cache.get(t);
      if (prev) return prev;
      const value = measure(step(t)) ?? [];
      cache.set(t, value);
      return value;
    };
    for (let i = 0; i < base.length; i++) out.push(...(yield* along(step, (t) => sample(t)[i])));
  }
  return out;
}

/** One cache per drawing and search, keyed by object and path, never by
 * syntax identity. Inline claim arguments are specific to the current link. */
export function contactChallenges(doc: Document, registry: Registry, screen: Screen) {
  const named = new Map<number, Site[]>();
  for (const o of doc.objects) {
    const found = sites(o.def, o.id);
    if (found.length) named.set(o.id, found);
  }
  return function* (dependencies: ReadonlySet<number>, args: readonly Expr[]) {
    const used = args.flatMap((arg) => sites(arg));
    for (const id of dependencies) used.push(...(named.get(id) ?? []));
    for (const site of used) {
      site.probes ??= yield* probes(doc, registry, screen, site);
      yield* site.probes;
    }
  };
}
