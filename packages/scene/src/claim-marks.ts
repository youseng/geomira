import type { Claim, Document } from '@geomira/kernel/document';
import { expressionValue, type Evaluation } from '@geomira/kernel/evaluate';
import { signNormalized, vCross, vDot } from '@geomira/kernel/geom';
import { createRegistry, type Registry } from '@geomira/kernel/registry';
import { numOf, pointOf, undef, type Value } from '@geomira/kernel/value';
import { FloatField } from '@geomira/num/float-field';
import { fromInteger } from '@geomira/num/rational';
import type { ToleranceContext } from '@geomira/num/tolerance';
import { shapeOf } from './shapes';
import type { Dash, Primitive } from './types';

type V = Value<number>;
type Arrow = NonNullable<Primitive['arrow']>;
const COLORS = ['#c43d44', '#995519', '#854a96', '#326a8f'];

class Marks {
  readonly out: Primitive[] = [];
  readonly a: V[];
  readonly count: V;
  constructor(
    readonly claim: Claim,
    readonly ev: Evaluation<number>,
    readonly group: number,
  ) {
    this.a = claim.args.map((e) => expressionValue(e, ev));
    const n = 1 + (group % 3);
    this.count = numOf(n, fromInteger(n));
  }

  tool(name: string, args: V[]): V {
    const r = this.ev.registry.resolve(name, args);
    return r.ok ? r.tool.compute(FloatField, args, this.ev.ctx, []) : undef(r.reason);
  }

  draw(value: V, dash: Dash = 'solid', arrow?: Arrow): boolean {
    const r = shapeOf(value, this.ev.ctx);
    if (r.kind !== 'shape') return false;
    const width = r.shape.kind === 'point' ? 4 : 1.7;
    this.out.push({
      id: this.claim.id,
      name: 'claim ' + this.claim.kind,
      layer: 'main',
      label: null,
      shape: r.shape,
      style: {
        color: COLORS[Math.floor(this.group / 3) % COLORS.length] ?? '#c43d44',
        width,
        dash,
        opacity: 1,
      },
      ...(arrow ? { arrow } : {}),
    });
    return true;
  }

  angles(i: number, directed = false, count = this.count) {
    const points = this.a.slice(i, i + 3);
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

  segment(i: number, j: number, ticks?: V) {
    const p = this.a[i],
      q = this.a[j];
    if (!p || !q) return;
    this.draw(this.tool('segment', [p, q]), 'dashed');
    if (ticks) this.draw(this.tool('mark_segment', [p, q, ticks]));
  }

  reference(curve: 'line' | 'circle') {
    const pts = this.a.filter(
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
        const n = numOf(k + 1, fromInteger(k + 1));
        const j = (k + 1) % 3,
          h = (k + 2) % 3;
        this.segment(i + k, i + j, congruent ? n : undefined);
        if (!congruent) {
          const pts = [this.a[i + j], this.a[i + k], this.a[i + h]];
          this.draw(this.tool('mark_angle', [...pts.filter((p): p is V => p !== undefined), n]));
        }
      }
  }

  contact(a: V, b: V, at: V) {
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
        this.ev.ctx,
      ) === 0
    )
      this.draw(at);
  }

  carriers(kind: string) {
    // Lines are compared on their carrier for parallelism, perpendicularity and concurrency.
    const lines = this.a.map((v) =>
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

function drawRelation(m: Marks) {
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
      m.draw(m.tool('conic', m.a.slice(0, 5)), 'dashed');
      break;
    case 'angle_eq':
    case 'angle_sum':
    case 'angle_diff':
      m.angles(0);
      m.angles(
        3,
        false,
        k === 'angle_eq'
          ? m.count
          : numOf(1 + ((m.group + 1) % 3), fromInteger(1 + ((m.group + 1) % 3))),
      );
      break;
    case 'dangle':
      m.angles(1, true);
      m.angles(
        4,
        true,
        m.a[0]?.kind === 'number' && m.a[0].v === 1
          ? m.count
          : numOf(1 + ((m.group + 1) % 3), fromInteger(1 + ((m.group + 1) % 3))),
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
      const unit = m.a[4];
      const ticks =
        (k === 'length' || k === 'ratio_value') && unit?.kind === 'number' && unit.v === 1
          ? m.count
          : undefined;
      for (let i = 0; i + 1 < m.a.length; i += 2) m.segment(i, i + 1, ticks);
      break;
    }
    default:
      for (const a of m.a) m.draw(a, 'dashed');
  }
  // Even an undefined reference circle or angle identifies the participating finite geometry.
  if (!m.out.length) for (const a of m.a) m.draw(a, 'dashed');
}

/** Draw the assertion independently of its truth, using only current values. */
export function claimMarks(
  doc: Document,
  values: ReadonlyMap<number, V>,
  ctx: ToleranceContext,
  registry: Registry = createRegistry(),
): Primitive[] {
  const ev = { field: FloatField, registry, values, ctx };
  const groups = new Map<string, number>();
  return doc.claims.flatMap((c) => {
    const family = c.kind.startsWith('angle') ? 'angle' : c.kind;
    const group = groups.get(family) ?? 0;
    groups.set(family, group + 1);
    const m = new Marks(c, ev, group);
    drawRelation(m);
    return m.out;
  });
}
