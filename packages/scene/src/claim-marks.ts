import type { Claim, Document } from '@geomira/kernel/document';
import { expressionValue, type Evaluation } from '@geomira/kernel/evaluate';
import { exprEquals } from '@geomira/kernel/expr';
import { signNormalized, vCross, vDot } from '@geomira/kernel/geom';
import { createRegistry, type Registry } from '@geomira/kernel/registry';
import { numOf, pointOf, undef, type Value } from '@geomira/kernel/value';
import { FloatField } from '@geomira/num/float-field';
import { fromInteger } from '@geomira/num/rational';
import type { ToleranceContext } from '@geomira/num/tolerance';
import { claimAccent } from './claim-colour';
import { shapeOf } from './shapes';
import type { Dash, Primitive } from './types';

type GeometryValue = Value<number>;
function markCount(count: number) {
  return numOf(count, fromInteger(count));
}
type Arrow = NonNullable<Primitive['arrow']>;

class ClaimDrawing {
  readonly marks: Primitive[] = [];
  readonly args: GeometryValue[];
  readonly count: GeometryValue;
  constructor(
    readonly claim: Claim,
    readonly evaluation: Evaluation<number>,
    readonly group: number,
  ) {
    this.args = claim.args.map((e) => expressionValue(e, evaluation));
    const n = 1 + (group % 3);
    this.count = markCount(n);
  }

  tool(name: string, args: GeometryValue[]): GeometryValue {
    const r = this.evaluation.registry.resolve(name, args);
    return r.ok ? r.tool.compute(FloatField, args, this.evaluation.ctx, []) : undef(r.reason);
  }

  draw(value: GeometryValue, dash: Dash = 'solid', arrow?: Arrow): boolean {
    const r = shapeOf(value, this.evaluation.ctx);
    if (r.kind !== 'shape') return false;
    const width = r.shape.kind === 'point' ? 4 : 1.7;
    this.marks.push({
      id: this.claim.id,
      name: 'claim ' + this.claim.kind,
      layer: 'main',
      label: null,
      shape: r.shape,
      style: {
        color: claimAccent(this.group),
        width,
        dash,
        opacity: 1,
      },
      ...(arrow ? { arrow } : {}),
    });
    return true;
  }

  angles(i: number, directed = false, count = this.count) {
    const points = this.args.slice(i, i + 3);
    const [a, b, c] = points;
    const cross =
      a?.kind === 'point' && b?.kind === 'point' && c?.kind === 'point'
        ? (a.x - b.x) * (c.y - b.y) - (a.y - b.y) * (c.x - b.x)
        : 0;
    this.draw(
      this.tool('mark_angle', [...points, count]),
      'solid',
      directed ? (cross < 0 ? 'reverse' : 'forward') : undefined,
    );
  }

  segment(i: number, j: number, ticks?: GeometryValue) {
    const p = this.args[i],
      q = this.args[j];
    if (!p || !q) return;
    this.draw(this.tool('segment', [p, q]), 'dashed');
    if (ticks) this.draw(this.tool('mark_segment', [p, q, ticks]));
  }

  reference(curve: 'line' | 'circle') {
    const pts = this.args.filter(
      (p) => p.kind === 'point' || (curve === 'line' && p.kind === 'ideal_point'),
    );
    const first = pts[0];
    if (!first) return;
    const second = pts.slice(1).find((p) => this.tool('line', [first, p]).kind === 'line');
    if (!second) return;
    if (curve === 'line') this.draw(this.tool('line', [first, second]), 'dashed');
    else
      for (const next of pts)
        if (this.draw(this.tool('circle', [first, second, next]), 'dashed')) return;
  }

  triangle(congruent: boolean) {
    for (const i of [0, 3])
      for (const k of [0, 1, 2]) {
        const n = markCount(k + 1);
        const j = (k + 1) % 3,
          h = (k + 2) % 3;
        this.segment(i + k, i + j, congruent ? n : undefined);
        if (!congruent) {
          const pts = [this.args[i + j], this.args[i + k], this.args[i + h]];
          this.draw(
            this.tool('mark_angle', [...pts.filter((p): p is GeometryValue => p !== undefined), n]),
          );
        }
      }
  }

  contact(a: GeometryValue, b: GeometryValue, at: GeometryValue) {
    if (
      (a.kind === 'line' && b.kind === 'line') ||
      (a.kind === 'conic' && b.kind !== 'line') ||
      (b.kind === 'conic' && a.kind !== 'line')
    )
      return;
    const u = a.kind === 'line' ? a : this.tool('tangent', [at, a]);
    const v = b.kind === 'line' ? b : this.tool('tangent', [at, b]);
    if (u.kind !== 'line' || v.kind !== 'line') return;
    const norm = vDot(FloatField, u.d, u.d) * vDot(FloatField, v.d, v.d);
    if (
      signNormalized(
        FloatField,
        vCross(FloatField, u.d, v.d),
        norm,
        'dimensionless',
        this.evaluation.ctx,
      ) === 0
    )
      this.draw(at);
  }

  carriers(kind: string) {
    // Lines are compared on their carrier for parallelism, perpendicularity and concurrency.
    const lines = this.args.map((v) =>
      v.kind === 'line'
        ? { kind: v.kind, p: v.p, d: v.d, chiral: v.chiral, lo: null, hi: null }
        : v.kind === 'circle' && kind === 'tangent'
          ? { ...v, arc: null }
          : v,
    );
    for (const line of lines)
      this.draw(line, 'dashed', kind === 'parallel' ? 'parallel' : undefined);
    const [a, b] = lines;
    if (!a || !b || kind === 'parallel') return;
    const intersection = this.tool('intersect', [a, b]);
    if (intersection.kind !== 'point') return;
    if (kind === 'tangent') {
      this.contact(a, b, intersection);
      return;
    }
    if (kind === 'concurrent') {
      this.draw(intersection);
      return;
    }
    if (a.kind !== 'line' || b.kind !== 'line') return;
    const arm = (v: typeof a) => pointOf(intersection.x + v.d.x, intersection.y + v.d.y);
    const tool = kind === 'perpendicular' ? 'mark_right' : 'mark_angle';
    this.draw(
      this.tool(tool, [arm(a), intersection, arm(b)]),
      'solid',
      kind === 'dangle_lines'
        ? a.d.x * b.d.y - a.d.y * b.d.x < 0
          ? 'reverse'
          : 'forward'
        : undefined,
    );
  }
}

function repeatedAngle({ args }: Claim): boolean {
  return args.slice(0, 3).every((arg, i) => {
    const other = args[i + 3];
    return other !== undefined && exprEquals(arg, other);
  });
}

function drawRelation(m: ClaimDrawing) {
  const k = m.claim.kind;
  if (k.startsWith('similar') || k.startsWith('congruent')) {
    m.triangle(k.startsWith('congruent'));
    return;
  }
  switch (k) {
    case 'collinear':
      m.reference('line');
      break;
    case 'concyclic':
      m.reference('circle');
      break;
    case 'conconic':
      m.draw(m.tool('conic', m.args.slice(0, 5)), 'dashed');
      break;
    case 'angle_eq':
    case 'angle_sum':
    case 'angle_diff':
      m.angles(0);
      if (k === 'angle_sum' && repeatedAngle(m.claim)) break;
      m.angles(3, false, k === 'angle_eq' ? m.count : markCount(1 + ((m.group + 1) % 3)));
      break;
    case 'dangle':
      m.angles(1, true);
      m.angles(
        4,
        true,
        m.args[0]?.kind === 'number' && m.args[0].v === 1
          ? m.count
          : markCount(1 + ((m.group + 1) % 3)),
      );
      break;
    case 'parallel':
    case 'perpendicular':
    case 'concurrent':
    case 'dangle_lines':
    case 'tangent':
      m.carriers(k);
      break;
    case 'length':
    case 'ratio_value':
    case 'length_sum':
    case 'length_product':
    case 'ratio': {
      const unit = m.args[4];
      const ticks =
        (k === 'length' || k === 'ratio_value') && unit?.kind === 'number' && unit.v === 1
          ? m.count
          : undefined;
      for (let i = 0; i + 1 < m.args.length; i += 2) m.segment(i, i + 1, ticks);
      break;
    }
    default:
      for (const a of m.args) m.draw(a, 'dashed');
  }
  // Even an undefined reference circle or angle identifies the participating finite geometry.
  if (!m.marks.length) for (const a of m.args) m.draw(a, 'dashed');
}

/**
 * Draw the assertion independently of its truth, using only current values; claim-colour.ts
 * then shows how it stands (ADR-0274).
 */
export function claimMarks(
  doc: Document,
  values: ReadonlyMap<number, GeometryValue>,
  ctx: ToleranceContext,
  registry: Registry = createRegistry(),
): Primitive[] {
  const ev = { field: FloatField, registry: registry.forDocument(doc), values, ctx };
  const groups = new Map<string, number>();
  return doc.claims.flatMap((c) => {
    const family = c.kind.startsWith('angle') ? 'angle' : c.kind;
    const group = groups.get(family) ?? 0;
    groups.set(family, group + 1);
    const m = new ClaimDrawing(c, ev, group);
    drawRelation(m);
    return m.marks;
  });
}
