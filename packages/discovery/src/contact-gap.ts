/** ADR-0251. Distance from a double root of a tangent or intersection.
 * Search guidance only. Neither the count nor the truth of a claim is decided here. */
import { expressionValue, type Evaluation } from '@geomira/kernel/evaluate';
import type { Expr } from '@geomira/kernel/expr';
import { circleGap, circleGapSign, rootGap } from '@geomira/kernel/incidence';
import type { Circle, Line, Value } from '@geomira/kernel/value';
import { FloatField } from '@geomira/num/float-field';
import { BAND } from '@geomira/num/tolerance';

interface Gap {
  readonly gap: number;
  readonly radius: number;
  /** +1 for distance minus radius, −1 for radius minus distance. */
  readonly sense: 1 | -1;
}

function chord(l: Line<number>, c: Circle<number>): Gap {
  const { p, d } = l;
  const cross = (c.c.x - p.x) * d.y - (c.c.y - p.y) * d.x;
  const h2 = (cross * cross) / (d.x * d.x + d.y * d.y);
  return { radius: Math.sqrt(c.r2), gap: rootGap(FloatField, c.r2, h2), sense: -1 };
}

function gaps(a: Value<number>, b: Value<number>, tool: string): Gap[] {
  const intersect = tool === 'intersect';
  if (intersect && a.kind === 'circle' && b.kind === 'line') return [chord(b, a)];
  if (b.kind !== 'circle' || !(b.r2 > 0)) return [];
  const r = Math.sqrt(b.r2);
  if (a.kind === 'line' && intersect) return [chord(a, b)];
  if (a.kind === 'point' && (tool === 'tangent_point' || tool === 'tangent_from'))
    return [{ gap: circleGap(FloatField, a, b), radius: r, sense: 1 }];
  if (a.kind !== 'circle' || !(a.r2 > 0)) return [];
  const sum = r + Math.sqrt(a.r2);
  const diff = Math.abs(r - Math.sqrt(a.r2));
  const d = Math.hypot(a.c.x - b.c.x, a.c.y - b.c.y);
  return [
    { gap: d - diff, radius: diff, sense: 1 },
    intersect ? { gap: sum - d, radius: sum, sense: -1 } : { gap: d - sum, radius: sum, sense: 1 },
  ];
}

export interface Power {
  readonly value: number;
  readonly outer: number;
  readonly close: boolean;
  readonly separated: boolean;
}

/** Factor the difference of squares so a small gap retains its sign. A
 * second level near the edge can still be admissible under an assumption
 * which excludes the middle. Both use the same kernel band. */
export function powers(call: Expr | undefined, e: Evaluation<number>): Power[] {
  if (call?.kind !== 'call' || call.args.length !== 2) return [];
  const [a, b] = call.args;
  if (!a || !b) return [];
  const left = expressionValue(a, e);
  const right = expressionValue(b, e);
  const first = left.kind === 'circle' ? left : right.kind === 'circle' ? right : undefined;
  if (!first) return [];
  const second = right.kind === 'circle' ? right : first;
  // ADR-0324. The sum or difference of radii locates a double root.
  // The smaller radius bounds the contact band around either root.
  const band = BAND * Math.min(e.ctx.scale, Math.sqrt(Math.min(first.r2, second.r2)));
  const result = [];
  for (const { gap, radius, sense } of gaps(left, right, call.tool)) {
    const at = (h: number) => (gap - h) * (2 * radius + sense * (gap + h));
    const value = at(band / 2);
    const outer = at((15 * band) / 16);
    if (!Number.isFinite(value) || !Number.isFinite(outer)) return [];
    const sign = circleGapSign(FloatField, gap, e.ctx, first, second);
    result.push({ value, outer, close: gap > 0 && sign === 'ambiguous', separated: sign === 1 });
  }
  return result;
}
