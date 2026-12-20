/** ADR-0250. A single tangent in the decision band can be the rounded
 * midpoint of two distinct contacts. Challenge a claim between the ordinary
 * motion probes. A proposed movement supplies no evidence by itself. */
import { callsOf, exprAt, type Path } from '@geomira/claims/expr-path';
import { readFree, writeFree, type Assignment } from '@geomira/claims/free';
import { closureOf, truncate } from '@geomira/claims/probes';
import type { Screen } from '@geomira/claims/screen';
import { evalContextFor } from '@geomira/kernel/context';
import type { Document } from '@geomira/kernel/document';
import { evaluate, expressionValue, type Evaluation } from '@geomira/kernel/evaluate';
import { refsOf, type CallExpr, type Expr } from '@geomira/kernel/expr';
import { circleGap } from '@geomira/kernel/incidence';
import type { Registry } from '@geomira/kernel/registry';
import { FloatField } from '@geomira/num/float-field';
import { add, fromNumber, mul, sub } from '@geomira/num/rational';
import { bandThreshold, sign3 } from '@geomira/num/tolerance';
import { singleMoves } from './challenges';
import type { Ticking } from './ticking';

export const CONTACT_REFINEMENTS = 8;

interface Site {
  readonly id: number | undefined;
  readonly call: CallExpr;
  readonly path: Path;
  probes?: Assignment[][];
}

function sites(expr: Expr, id?: number): Site[] {
  return callsOf(expr)
    .filter(({ call }) => call.tool === 'tangent_from' || call.tool === 'tangent_point')
    .map(({ call, path }) => ({ id, call, path }));
}

/** Target the middle of the outer half of the band. Only the point-circle
 * overload has this gap. Missing or singular inputs supply no probe. */
function power(call: Expr | undefined, e: Evaluation<number>) {
  if (call?.kind !== 'call' || call.args.length !== 2) return undefined;
  const [a, b] = call.args;
  if (!a || !b) return undefined;
  const p = expressionValue(a, e);
  const c = expressionValue(b, e);
  if (p.kind !== 'point' || c.kind !== 'circle' || !(c.r2 > 0)) return undefined;
  const r = Math.sqrt(c.r2);
  const target = bandThreshold('length', e.ctx) / 2;
  const gap = circleGap(FloatField, p, c);
  const value = (gap - target) * (gap + 2 * r + target);
  if (!Number.isFinite(value)) return undefined;
  return { value, close: gap > 0 && sign3(gap, 'length', e.ctx) === 'ambiguous' };
}

/** Fit at 0, 1/2 and 1. Prefer a bracket of the target. When the path
 * only grazes the circle, refine around an interior extremum if the change
 * in power covers the gap left to investigate. */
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
  const inside = roots.filter((t) => t > 0 && t < 1);
  if (x < 0 !== y < 0) return { inside, center: 0.25 };
  if (y < 0 !== z < 0) return { inside, center: 0.75 };
  const vertex = a === 0 ? 0 : -b / (2 * a);
  const spread = Math.max(x, y, z) - Math.min(x, y, z);
  const plausible = inside.length > 0 || Math.min(Math.abs(x), Math.abs(y), Math.abs(z)) <= spread;
  const center = plausible && vertex > 0 && vertex < 1 ? vertex : undefined;
  return { inside, center };
}

function pathTo(doc: Document, end: Assignment) {
  const { input, values } = end;
  const start = readFree(doc, input);
  if (!start || start.length !== values.length) return undefined;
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
  return power(call, evaluate(truncate(moved, keep), registry, FloatField, context.ctx));
}

/** Only evaluate actual drawings inside the original motion. Interpolation
 * suggests a location, never a claim verdict or a contact classification. */
function* along(
  step: (t: number) => Assignment[],
  measure: (moves: Assignment[]) => ReturnType<typeof power>,
  initial: number,
): Ticking<Assignment[][]> {
  let left = 0;
  let right = 1;
  for (let round = 0; round < CONTACT_REFINEMENTS; round++) {
    const width = right - left;
    const at = (t: number) => step(left + t * width);
    yield undefined;
    const x = left === 0 ? initial : measure(at(0))?.value;
    yield undefined;
    const y = measure(at(0.5))?.value;
    yield undefined;
    const z = measure(at(1))?.value;
    if (x === undefined || y === undefined || z === undefined) break;
    const { inside, center } = fit(x, y, z);
    const found: Assignment[][] = [];
    for (const t of inside) {
      yield undefined;
      const trial = at(t);
      if (measure(trial)?.close) found.push(trial);
    }
    if (found.length) return found;
    if (center === undefined) break;
    const mid = left + center * width;
    left = Math.max(left, mid - width / 4);
    right = Math.min(right, mid + width / 4);
  }
  return [];
}

function* probes(
  doc: Document,
  registry: Registry,
  screen: Screen,
  site: Site,
): Ticking<Assignment[][]> {
  const base = power(site.call, {
    registry,
    field: FloatField,
    ctx: screen.ctx,
    values: screen.values,
  });
  if (!base) return [];
  const roots = refsOf(site.call);
  if (site.id !== undefined) roots.push(site.id);
  const keep = closureOf(doc, roots);
  const out: Assignment[][] = [];
  const measure = (moves: Assignment[]) => movedPower(doc, registry, site, keep, moves);
  for (const moves of singleMoves(doc, screen, keep)) {
    const end = moves[0];
    if (!end) continue;
    const step = pathTo(doc, end);
    if (!step) continue;
    out.push(...(yield* along(step, measure, base.value)));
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
