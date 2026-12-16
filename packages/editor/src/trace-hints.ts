/** Numerical clues in the current figure. Candidate references are independent of
 * the moving point, so a coincidence at just the displayed position is not a hint. */
import { expressionValue } from '@geomira/kernel/evaluate';
import { call, ref, refsOf, exprEquals, type Expr } from '@geomira/kernel/expr';
import type { TraceFit, Line, Point, Vec } from '@geomira/kernel/value';
import { EPS } from '@geomira/num/tolerance';
import type { EditorState } from './state';
import type { NewClaim } from './claim-edit';

interface Hint {
  readonly label: string;
  readonly claim: NewClaim;
}
const norm = (v: Vec<number>) => Math.hypot(v.x, v.y);
function related(a: Line<number>, b: Line<number>): 'parallel' | 'perpendicular' | null {
  const u = a.d,
    v = b.d;
  const tol = EPS * norm(u) * norm(v);
  if (Math.abs(u.x * v.y - u.y * v.x) <= tol) return 'parallel';
  if (Math.abs(u.x * v.x + u.y * v.y) <= tol) return 'perpendicular';
  return null;
}
function pointMatch(fit: TraceFit, p: Point<number>, e: number) {
  if (fit.kind === 'point') return Math.hypot(fit.point.x - p.x, fit.point.y - p.y) <= e;
  if (fit.kind === 'line') {
    const { p: q, d } = fit.line;
    return Math.abs((p.x - q.x) * d.y - (p.y - q.y) * d.x) <= e * norm(d);
  }
  if (fit.kind === 'circle') {
    const { c, r2 } = fit.circle;
    return Math.abs(Math.hypot(c.x - p.x, c.y - p.y) - Math.sqrt(r2)) <= e;
  }
  return false;
}

function bisectors(
  s: EditorState,
  vertices: readonly Expr[],
  fit: Line<number>,
  curve: Expr,
): Hint[] {
  const out: Hint[] = [];
  const name = (v: Expr) =>
    v.kind === 'ref' ? s.doc.objects.find((o) => o.id === v.id)?.name : undefined;
  for (let i = 0; i < 3; i++) {
    const a = vertices[i],
      b = vertices[(i + 1) % 3],
      c = vertices[(i + 2) % 3];
    if (!a || !b || !c || !name(a) || !name(b) || !name(c)) continue;
    const axis = call('bisector', [b, a, c]);
    const v = expressionValue(axis, s.values);
    if (v.kind !== 'line' || related(fit, v) !== 'parallel') continue;
    out.push({
      label: 'Parallel to the bisector of ∠' + [name(b), name(a), name(c)].join(''),
      claim: { kind: 'parallel', args: [curve, axis] },
    });
  }
  return out;
}

/** Suggestions become ordinary stored claims only when explicitly requested. */
export function traceHints(s: EditorState, id: number) {
  const v = s.values.values.get(id);
  const def = s.doc.objects.find((o) => o.id === id)?.def;
  const driver = def?.kind === 'call' ? def.args[1] : undefined;
  if (v?.kind !== 'trace' || driver?.kind !== 'ref' || v.fit.kind === 'unclassified') return [];
  const excluded = new Set([driver.id, id]);
  const fit = v.fit,
    curve = call('trace_fit', [ref(id)]);
  const hints: Hint[] = [],
    lines: Hint[] = [];
  for (const o of s.doc.objects) {
    if (refsOf(o.def).some((dep) => excluded.has(dep))) excluded.add(o.id);
    if (excluded.has(o.id) || o.style.hidden || o.managedBy !== undefined) continue;
    const q = s.values.values.get(o.id);
    if (q?.kind === 'point' && pointMatch(fit, q, EPS * s.values.ctx.scale)) {
      const fixed = fit.kind === 'point';
      hints.push({
        label: (fixed ? 'Coincides with ' : 'Passes through ') + o.name,
        claim: {
          kind: fixed ? 'equal' : 'on',
          args: [ref(o.id), curve],
        },
      });
    } else if (q?.kind === 'line' && fit.kind === 'line') {
      const k = related(fit.line, q);
      if (k)
        lines.push({
          label: (k === 'parallel' ? 'Parallel to ' : 'Perpendicular to ') + o.name,
          claim: { kind: k, args: [curve, ref(o.id)] },
        });
    } else if (
      fit.kind === 'line' &&
      o.def.kind === 'call' &&
      o.def.tool === 'polygon' &&
      o.def.args.length === 3
    )
      hints.push(...bisectors(s, o.def.args, fit.line, curve));
  }
  return [...hints, ...lines].slice(0, 5).map((h) => ({
    ...h,
    saved: s.doc.claims.some(
      (c) =>
        c.kind === h.claim.kind &&
        c.args.length === h.claim.args.length &&
        c.args.every((a, i) => {
          const other = h.claim.args[i];
          return other !== undefined && exprEquals(a, other);
        }),
    ),
  }));
}
