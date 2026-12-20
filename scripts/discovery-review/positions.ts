/** Check the original drawing and the reopened document, including companion findings. */
import { evalClaim } from '../../packages/claims/src/eval-claim';
import { hypothesesInFigure } from '../../packages/claims/src/figure-hypotheses';
import { hunt, type Position } from '../../packages/discovery/src/hunt';
import { withFact } from '../../packages/discovery/src/local-check';
import { evalContextFor } from '../../packages/kernel/src/context';
import type { Document } from '../../packages/kernel/src/document';
import { evaluate } from '../../packages/kernel/src/evaluate';
import type { Registry } from '../../packages/kernel/src/registry';
import { isUnavailable } from '../../packages/kernel/src/value';
import { parsePortable, printPortable } from '../../packages/lang/src/portable';
import { FloatField } from '../../packages/num/src/float-field';

function drawing(doc: Document, registry: Registry) {
  const ctx = evalContextFor(doc);
  if (!ctx.ok) throw Error(ctx.reason);
  const { values } = evaluate(doc, registry, FloatField, ctx.ctx);
  return new Map(doc.objects.map((o) => [o.name, values.get(o.id)]));
}

function preserved(original: Document, reopened: Document, registry: Registry) {
  const after = drawing(reopened, registry);
  for (const [name, before] of drawing(original, registry)) {
    const now = after.get(name);
    if (!before || !now) return false;
    if (!isUnavailable(before) && isUnavailable(now)) return false;
    if (before.kind === 'point' && now.kind === 'ideal_point') return false;
  }
  return original.objects.length === reopened.objects.length;
}

export function checkPosition(registry: Registry, original: Document, p: Position) {
  const errors: string[] = [];
  if (p.facts[0]?.key !== p.target.key) errors.push('missing target');
  if (p.facts[0]?.rung !== p.rung) errors.push('wrong target evidence');
  let placed = p.doc;
  for (const f of p.facts) {
    const w = withFact(original, f);
    if (evalClaim(w.doc, w.id, registry).value !== 'false')
      errors.push('already true or undefined');
    placed = withFact(placed, f).doc;
  }
  const { doc, diagnostics } = parsePortable(printPortable(placed), registry);
  if (diagnostics.some((d) => d.severity === 'error') || doc.claims.length !== placed.claims.length)
    return [...errors, 'round trip failed'];
  if (!preserved(original, doc, registry)) errors.push('lost object');
  if (
    doc.assumptions.length !== original.assumptions.length ||
    hypothesesInFigure(doc, registry).some((h) => h.status !== 'holds')
  )
    errors.push('lost hypothesis');
  for (const [i, claim] of doc.claims.slice(p.doc.claims.length).entries()) {
    const v = evalClaim(doc, claim.id, registry);
    if (v.value !== 'true') errors.push('new relation did not survive');
    else if (v.rung !== p.facts[i]?.rung) errors.push('wrong evidence');
  }
  return errors;
}

export function positionCounts(doc: Document, registry: Registry) {
  const result = hunt({ kind: 'hunt', doc, seed: 12035 }, { registry });
  if (result.kind !== 'positions' || result.stopped) throw Error('incomplete position check');
  const ps = result.positions;
  return {
    targets: result.targets,
    positions: ps.length,
    facts: ps.reduce((n, p) => n + p.facts.length, 0),
    failures: ps.flatMap((p, i) =>
      checkPosition(registry, doc, p).map((e) => String(i + 1) + ' ' + e),
    ),
  };
}
