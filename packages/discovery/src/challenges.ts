/** Extra local motions for branch-sensitive statements (ADR-0110).
 * One coordinate chart at a time. A missing or singular chart supplies no test case.
 * These deterministic challenges may veto a local verdict and never raise its tally.
 */
import { LOCAL_SIGMA } from '@geomira/claims/constants';
import { readFree, writeFree, type FreeInput } from '@geomira/claims/free';
import type { Screen } from '@geomira/claims/screen';
import type { Document } from '@geomira/kernel/document';
import { figureDiameter } from '@geomira/kernel/figure-size';
import { assertNever } from '@geomira/num/assert';
import { add, compare, fromNumber, mul, sub, toNumber, type Rational } from '@geomira/num/rational';

const RAYS = 8;
const INPUTS_PER_GROUP = 8;
const DEVIATIONS = 4;

function parameter(v: readonly Rational[], sign: number): Rational[] | undefined {
  const [min, max, x] = v;
  if (!min || !max || !x || compare(min, max) >= 0) return undefined;
  const offset = mul(sub(max, min), fromNumber(sign * DEVIATIONS * LOCAL_SIGMA));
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
      return parameter(v, sign);
    case 'radius':
      return undefined;
    default:
      return assertNever(input.kind, 'challenge input');
  }
}

/** Fixed radii are constants. Change only relevant free inputs in their own chart. */
export function* challenges(
  doc: Document,
  s: Screen,
  dependencies: ReadonlySet<number>,
): Generator<Document> {
  const size = figureDiameter(doc) ?? s.ctx.scale;
  const d = DEVIATIONS * LOCAL_SIGMA * (size > 0 ? size : s.ctx.scale);
  if (!(d > 0 && Number.isFinite(d))) return;
  let points = 0,
    sliders = 0;
  for (const input of s.free) {
    if (!dependencies.has(input.id) || input.kind === 'radius') continue;
    const point = input.kind === 'point';
    if ((point ? points++ : sliders++) >= INPUTS_PER_GROUP) continue;
    const v = readFree(doc, input);
    if (!v) continue;
    for (let i = 0; i < (point ? RAYS : 2); i++) {
      const values = move(s, input, v, d, i);
      if (values) yield writeFree(doc, [{ input, values }]);
    }
  }
}
