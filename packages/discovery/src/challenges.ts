/** Extra local motions for branch-sensitive statements (ADR-0110).
 * Move individual inputs and balanced subsets in both directions. A missing or singular chart supplies no test case.
 * These deterministic challenges may veto a local verdict and never raise its tally.
 */
import { LOCAL_SIGMA } from '@geomira/claims/constants';
import { readFree, writeFree, type Assignment, type FreeInput } from '@geomira/claims/free';
import type { Screen } from '@geomira/claims/screen';
import type { Document } from '@geomira/kernel/document';
import { figureDiameter } from '@geomira/kernel/figure-size';
import { assertNever } from '@geomira/num/assert';
import {
  add,
  compare,
  fromNumber,
  mul,
  rational,
  sub,
  toNumber,
  type Rational,
} from '@geomira/num/rational';

const RAYS = 8;
const INPUTS_PER_GROUP = 8;
const DEVIATIONS = 4;
const JOINT_DEVIATIONS = 3;

function parameter(
  v: readonly Rational[],
  sign: number,
  deviations: number,
): Rational[] | undefined {
  const [min, max, x] = v;
  if (!min || !max || !x || compare(min, max) >= 0) return undefined;
  const offset = mul(sub(max, min), fromNumber(sign * deviations * LOCAL_SIGMA));
  const value = add(x, offset);
  return [min, max, compare(value, min) < 0 ? min : compare(value, max) > 0 ? max : value];
}

/** The same arc length, line parameter and slider range conventions as the local sampler. */
function move(
  s: Screen,
  input: FreeInput,
  v: readonly Rational[],
  d: number,
  index: number,
  deviations: number,
): Rational[] | undefined {
  const sign = index === 0 ? 1 : -1;
  const [x, y] = v;
  if (!x) return undefined;
  const chart = s.glider(input);
  switch (input.kind) {
    case 'point': {
      if (!y) return undefined;
      const theta = (index * 2 * Math.PI) / RAYS;
      return [add(x, fromNumber(d * Math.cos(theta))), add(y, fromNumber(d * Math.sin(theta)))];
    }
    case 'line-glider': {
      if (chart?.kind !== 'line') return undefined;
      const change = (sign * d) / Math.hypot(chart.d.x, chart.d.y);
      return Number.isFinite(change) ? [add(x, fromNumber(change))] : undefined;
    }
    case 'stereo':
    case 'angle-glider': {
      if (chart?.kind !== 'circle') return undefined;
      const change = (sign * d) / Math.sqrt(chart.r2);
      if (!Number.isFinite(change)) return undefined;
      if (input.kind === 'angle-glider') {
        const step = (change * 180) / Math.PI;
        return Number.isFinite(step) ? [add(x, fromNumber(step))] : undefined;
      }
      if (!y) return undefined;
      const a = Math.atan2(toNumber(y), toNumber(x)) + change / 2;
      return Number.isFinite(a) ? [fromNumber(Math.cos(a)), fromNumber(Math.sin(a))] : undefined;
    }
    case 'param':
      return parameter(v, sign, deviations);
    case 'radius':
      return undefined;
    default:
      return assertNever(input.kind, 'challenge input');
  }
}

/** The same finite set for the one-at-a-time and simultaneous probes. */
function charts(doc: Document, s: Screen, dependencies: ReadonlySet<number>) {
  let points = 0,
    sliders = 0;
  const group: { input: FreeInput; v: readonly Rational[] }[] = [];
  for (const input of s.free) {
    if (!dependencies.has(input.id) || input.kind === 'radius') continue;
    if ((input.kind === 'point' ? points++ : sliders++) >= INPUTS_PER_GROUP) continue;
    const v = readFree(doc, input);
    if (v) group.push({ input, v });
  }
  return group;
}

/** Fixed radii are constants. Change only relevant free inputs in their own chart. */
export function* singleMoves(
  doc: Document,
  s: Screen,
  dependencies: ReadonlySet<number>,
): Generator<Assignment[]> {
  const size = figureDiameter(doc) ?? s.ctx.scale;
  const d = DEVIATIONS * LOCAL_SIGMA * (size > 0 ? size : s.ctx.scale);
  if (!(d > 0 && Number.isFinite(d))) return;
  for (const { input, v } of charts(doc, s, dependencies)) {
    for (let i = 0; i < (input.kind === 'point' ? RAYS : 2); i++) {
      const values = move(s, input, v, d, i, DEVIATIONS);
      if (values) yield [{ input, values }];
    }
  }
}

/** Sign in the Sylvester matrix. Each pair of columns disagrees in half the rows. */
function reversed(row: number, column: number): boolean {
  let sign = false;
  for (let bits = row & column; bits !== 0; bits >>= 1) if (bits & 1) sign = !sign;
  return sign;
}

/**
 * A small motion of two marks in opposite directions can cross a branch that
 * neither individual challenge reaches. Try all pairs of signs through an
 * orthogonal array, in at most 16 rows, along the same eight rays as above.
 */
export function* jointMoves(
  doc: Document,
  s: Screen,
  dependencies: ReadonlySet<number>,
): Generator<Assignment[]> {
  const group = charts(doc, s, dependencies);
  if (group.length < 2) return;
  const size = figureDiameter(doc) ?? s.ctx.scale;
  const d = JOINT_DEVIATIONS * LOCAL_SIGMA * (size > 0 ? size : s.ctx.scale);
  if (!(d > 0 && Number.isFinite(d))) return;
  const rows = 2 ** Math.ceil(Math.log2(group.length));
  const rays = group.some(({ input }) => input.kind === 'point') ? RAYS : 2;
  for (let row = 0; row < rows; row++)
    for (let ray = 0; ray < rays; ray++) {
      const moves = group.flatMap(({ input, v }, i) => {
        const direction = (ray + (reversed(row, i) ? rays / 2 : 0)) % rays;
        const index = input.kind === 'point' ? direction : Number(direction >= rays / 2);
        const values = move(s, input, v, d, index, JOINT_DEVIATIONS);
        return values ? [{ input, values }] : [];
      });
      if (moves.length >= 2) yield moves;
    }
}

/**
 * Sliders explicitly expose an interval. Try both ends and the interior eighths
 * one slider at a time. Exact rational interpolation keeps each sample in range.
 */
export function* sliderMoves(
  doc: Document,
  s: Screen,
  dependencies: ReadonlySet<number>,
): Generator<Assignment[]> {
  let count = 0;
  const divisions = 8n;
  for (const input of s.free) {
    if (input.kind !== 'param' || !dependencies.has(input.id)) continue;
    if (++count > INPUTS_PER_GROUP) return;
    const [min, max, current] = readFree(doc, input) ?? [];
    if (!min || !max || !current || compare(min, max) >= 0) continue;
    for (let i = 0n; i <= divisions; i++) {
      const t = add(min, mul(sub(max, min), rational(i, divisions)));
      if (compare(current, t) !== 0) yield [{ input, values: [min, max, t] }];
    }
  }
}

/** Materialise the same sequence for inspection without preparing a claim. */
function placements(generate: typeof singleMoves) {
  return function* (doc: Document, screen: Screen, dependencies: ReadonlySet<number>) {
    for (const changes of generate(doc, screen, dependencies)) yield writeFree(doc, changes);
  };
}

export const challenges = placements(singleMoves);
export const jointChallenges = placements(jointMoves);
export const sliderChallenges = placements(sliderMoves);
