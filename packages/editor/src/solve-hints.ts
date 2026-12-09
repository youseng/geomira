/**
 * Stored hints of solve(…) (ADR-0087 decision 5): after every drag move the editor writes each
 * solution's hint as the carrier parameter of its current value, inside the drag's coalesced
 * history entry. Each name then follows its root continuously (the root nearest the hint), and
 * a saved file reopens with the same solutions. A hint is a short exact decimal; one whose text
 * does not change is not rewritten.
 */
import { applyDocEdit } from '@geomira/kernel/doc-edit';
import type { Document } from '@geomira/kernel/document';
import { solveHints, type Evaluation } from '@geomira/kernel/evaluate';
import { lit, type Expr } from '@geomira/kernel/expr';
import type { Registry } from '@geomira/kernel/registry';
import { formatRational, parseRational } from '@geomira/num/rational';

/** A hint as written: six decimals, trailing zeros dropped. */
export function hintText(t: number): string {
  const text = t.toFixed(6).replace(/\.?0+$/u, '');
  return text === '-0' ? '0' : text;
}

function hintExpr(text: string): Expr | undefined {
  const r = parseRational(text);
  return r.ok ? lit(r.value, text) : undefined;
}

/** The document with every solve hint at its root's current parameter (or `doc` itself). */
export function refreshHints(
  doc: Document,
  values: Evaluation<number>,
  registry: Registry,
): Document {
  const hints = solveHints(doc, registry, values.ctx, values.values);
  let out = doc;
  for (const [id, t] of hints) {
    const o = out.objects.find((x) => x.id === id);
    if (o?.def.kind !== 'call') continue;
    const [on, old, ...rest] = o.def.args;
    const text = hintText(t);
    const hint = hintExpr(text);
    if (on === undefined || hint === undefined) continue;
    if (old?.kind === 'lit' && (old.text ?? formatRational(old.value)) === text) continue;
    const def = { ...o.def, args: [on, hint, ...rest] };
    const r = applyDocEdit(out, registry, { kind: 'redefine', id, def });
    if (r.ok) out = r.doc;
  }
  return out;
}
