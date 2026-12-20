/** Discovery costs (ADR-0107). A group is short only if every link has a short derivation. */
import type { ScreenArg } from '@geomira/claims/screen';
import type { FactData } from './closure';
import { MIDLINE_RULE, BISECTOR_RULE } from './angle-rules';
import { STATED_ANGLE, STATED_RIGHT } from './right-condition';
import { objectKey } from './terms';
import { traceTo, validPremise } from './provenance';
export { traceTo } from './provenance';
import { drain, type Ticking } from './ticking';
import { inlineRule } from './inline-rules';
import type { Knowledge } from './derive';
import type { Derivation, Fact } from './types';

export const LONG_DERIVATION_COST = 20;
export type ArgumentsByKey = ReadonlyMap<string, readonly ScreenArg[]>;
type Chained = Fact & { readonly chain?: readonly Fact[] };

/** A local confirmation is always about the original expression. Only the closure uses probes. */
function resolve(f: Fact, args?: ArgumentsByKey): FactData | undefined {
  const terms = f.expressions === undefined ? f.args : args?.get(f.key);
  return terms === undefined ? undefined : { kind: f.kind, args: terms, key: f.key };
}

/** Feed shown links to the closure under the single key of their owner. */
export function claimsOf(f: Chained, args?: ArgumentsByKey): FactData[] {
  const result: FactData[] = [];
  for (const link of f.chain ?? [f]) {
    const d = resolve(link, args);
    if (d !== undefined) result.push({ ...d, key: f.key });
  }
  return result;
}

export function explain(
  k: Knowledge,
  f: Chained,
  args?: ArgumentsByKey,
  currentOnly = false,
): Derivation | undefined {
  return drain(explanationSteps(k, f, args, currentOnly ? 'current' : 'all'));
}

/** Yield between links and inline shortcuts during interactive ranking. */
export function* explanationSteps(
  k: Knowledge,
  f: Chained,
  args?: ArgumentsByKey,
  mode: 'ranking' | 'current' | 'all' = 'ranking',
): Ticking<Derivation | undefined> {
  const sliced = mode === 'ranking';
  const parts: Derivation[] = [];
  const links = f.chain ?? [f];
  for (const x of links) {
    const data = resolve(x, args);
    if (!data) return undefined;
    if (sliced && parts.length) yield undefined;
    let d =
      mode === 'current'
        ? k.explainCurrent(data)
        : sliced
          ? yield* k.explainSteps(data)
          : k.explain(data);
    // The shortest inline route may require the old carrier representative.
    // Every shortcut costs at least one application. Bulk screening uses just the last view.
    if (x.expressions && (!d || d.cost > 1)) {
      let visited = 0;
      for (const prefix of mode === 'current' ? [k] : k.prefixes()) {
        if (sliced && ++visited % 2 === 0) yield undefined;
        const shortcut = inlineRule(prefix, x, data);
        if (shortcut && (!d || d.cost > shortcut.cost)) d = shortcut;
        if (d?.cost === 1) break;
      }
    }
    if (!d) return undefined;
    parts.push(d);
  }
  const first = parts[0];
  if (!first || !f.chain) return first;
  const derivation = traceTo(
    {
      rule: parts.reduce((a, b) => (a.cost >= b.cost ? a : b)).rule,
      // The class represents all pairs. Count the transitive closure here, before
      // choosing a tier, so reading a member never pushes a short class over it.
      cost: Math.max(...parts.map((x) => x.cost)) + (links.length > 1 ? 1 : 0),
      parents: [...new Set(parts.flatMap((x) => x.parents))],
      steps: [
        ...parts.flatMap((x) => x.steps),
        { rule: 'Equality class', inputs: links.map((x) => x.key), output: f.key },
      ],
    },
    f.key,
  );
  const goal = resolve(f, args);
  return goal && validPremise({ ...goal, derivation }) ? derivation : undefined;
}

/** ADR-0259. Recognize an actual angle premise, not a rotation of a
 * displayed line or circle. A single angle condition suffices. Otherwise
 * require a chase involving several rows beyond a pair of right angles. */
function usesAngles(k: Knowledge, d: Derivation): boolean {
  if (d.steps.some((s) => s.rule === STATED_ANGLE || s.rule === STATED_RIGHT)) return true;
  if (
    k.closure.premises.some(
      (p) =>
        p.key &&
        d.parents.includes(p.key) &&
        ['angle_eq', 'angle_sum', 'angle_diff', 'dangle', 'dangle_lines'].includes(p.kind),
    )
  )
    return true;
  // A reflection or inversion can generate whole families of cyclic
  // image pairs. Retain their usual short map explanations (ADR-0039).
  for (const m of k.closure.terms.maps.values()) {
    if (m.type !== 'anti-similarity' && m.type !== 'inversion') continue;
    if (d.steps.some((s) => s.output === `map(${m.key})`)) return false;
  }
  const rows = d.steps.filter((s) => s.coefficient !== undefined);
  return (
    rows.length >= 2 &&
    rows.some((s) => s.rule !== 'Perpendicular directions' && s.rule !== 'Given angle relation')
  );
}

// ADR-0265. Equal alternate angles give a pair of parallel lines.
// Also keep the result of combining a bisector with a different
// angle relation. A shared normal or a translated line is routine.
function parallelFromAngles(k: Knowledge, d: Derivation): boolean {
  // A midline substitution adds a second name for the same direction.
  if (d.steps.some((s) => s.coefficient !== undefined && s.rule === MIDLINE_RULE)) return false;
  if (d.steps.some((s) => s.rule === STATED_ANGLE)) return true;
  if (
    k.closure.premises.some(
      (p) => p.key && d.parents.includes(p.key) && (p.kind === 'dangle' || p.kind === 'angle_eq'),
    )
  )
    return true;
  const rules = new Set(d.steps.filter((s) => s.coefficient !== undefined).map((s) => s.rule));
  return rules.has(BISECTOR_RULE) && rules.size > 1 && usesAngles(k, d);
}

/** Consider the converse before its chord and angle consequences. Only
 * the normal local checks can turn one of these candidates into a result. */
export function structureFromAngles(
  k: Knowledge,
  f: Fact,
  d: Derivation,
  args?: ArgumentsByKey,
): boolean {
  if (d.rule !== 'angles' || !d.cost) return false;
  if (f.kind === 'parallel') {
    // A checked parallel pair already covers segments, rays and joins
    // on the same supports. Keep each alternate form in the index.
    const target = resolve(f, args);
    return !(target && k.closure.isConstruction(target)) && parallelFromAngles(k, d);
  }
  if ((f.kind !== 'concyclic' && f.kind !== 'collinear') || f.expressions || !usesAngles(k, d))
    return false;
  const c = k.closure;
  const points = f.objects.map((id) => c.points.find(objectKey(id)));
  const sets = f.kind === 'collinear' ? c.lineSets : c.circleSets;
  for (const [curve, set] of sets) {
    if (!points.every((p) => set.has(p))) continue;
    // A diameter inferred from the requested right angle is itself the converse.
    if (curve.startsWith('~dia:') && d.steps.some((s) => s.rule === STATED_RIGHT)) continue;
    return false;
  }
  return true;
}

export function follows(k: Knowledge, f: Chained, args?: ArgumentsByKey): boolean {
  const d = explain(k, f, args, true);
  return d !== undefined && d.cost < LONG_DERIVATION_COST && !structureFromAngles(k, f, d, args);
}
