/** ADR-0302. A segment or ray membership is stronger than incidence on
 * its supporting line. Use only the actual defining endpoints. A visual
 * coincidence in this drawing supplies no premise. */
import type { Document } from '@geomira/kernel/document';
import type { Derivation, FoundFact } from './types';

function triple(ids: readonly number[]) {
  return [...ids].sort((a, b) => a - b).join(',');
}

/** Match a confirmed triple with a confirmed position, before ranking
 * can put the weaker relation first as a frequently used join. */
export function positionsForTriples(facts: readonly FoundFact[], doc: Document) {
  const result = new Map<string, string>();
  const bare = facts.filter((f) => !f.expressions && !f.chain && !f.standard && !f.identification);
  const triples = new Map<string, string>();
  for (const f of bare)
    if (f.kind === 'collinear' && f.args.length === 3 && f.objects.length === 3)
      triples.set(triple(f.objects), f.key);
  if (!triples.size) return result;
  const definitions = new Map(doc.objects.map((o) => [o.id, o.def]));
  for (const f of bare) {
    if (f.kind !== 'on') continue;
    const [point, line] = f.args;
    if (!point || !line || !('id' in point) || !('id' in line)) continue;
    const def = definitions.get(line.id);
    if (def?.kind !== 'call' || (def.tool !== 'segment' && def.tool !== 'ray')) continue;
    const [a, b] = def.args;
    if (a?.kind !== 'ref' || b?.kind !== 'ref') continue;
    const key = triples.get(triple([point.id, a.id, b.id]));
    if (key && !result.has(key)) result.set(key, f.key);
  }
  return result;
}

/** Only an already displayed, confirmed position can own a consequence. */
export function positionReason(
  key: string,
  positions: ReadonlyMap<string, string>,
  shown: readonly FoundFact[],
): Derivation | undefined {
  const parent = positions.get(key);
  if (!parent || !shown.some((f) => f.key === parent)) return undefined;
  return {
    rule: 'incidence',
    cost: 1,
    parents: [parent],
    steps: [
      { rule: 'A point on a segment or ray lies on its line', inputs: [parent], output: key },
    ],
  };
}
