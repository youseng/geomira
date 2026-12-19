/** ADR-0087. The two-argument "choose" member is defined only when its track is a point. */
import type { Document } from '@geomira/kernel/document';
import type { Expr } from '@geomira/kernel/expr';
import { TICK, type Ticking } from './ticking';
interface Fact {
  origin: string;
  claim: 'equal' | 'on';
  args: readonly string[];
}

export function chosenPath(e: Expr): number | undefined {
  if (e.kind !== 'call' || e.tool !== 'condition_member' || e.args.length !== 2) return undefined;
  const [path, action] = e.args;
  return path?.kind === 'ref' && action?.kind === 'str' && action.value === 'choose'
    ? path.id
    : undefined;
}

/** An isolated solution is on its host. An unrestricted locus need not be clipped to the host.
 * Check the mode and actual curve expression. No assumption about a position or its name. */
function carrier(path: Expr | undefined): Expr | undefined {
  if (path?.kind !== 'call' || path.tool !== 'condition_path') return undefined;
  const [description, , , , host] = path.args;
  if (description?.kind !== 'str' || !host || host.kind === 'str') return undefined;
  const mode = description.value.split('/', 2)[1];
  return mode && ['all', 'near', 'along+', 'along-', 'orient+', 'orient-'].includes(mode)
    ? host
    : undefined;
}

/** Only evaluated, defined members. Do not infer an identity for a freely placed member. */
export function* conditionFacts(
  doc: Document,
  terms: ReadonlyMap<string, unknown>,
  keys: ReadonlyMap<Expr, string>,
  key: (i: number) => string,
): Ticking<Fact[]> {
  const paths = new Map<number, Expr>();
  const result: Fact[] = [];
  for (const [i, o] of doc.objects.entries()) {
    if (i % TICK === TICK - 1) yield undefined;
    if (!terms.has(key(o.id))) continue;
    if (o.def.kind === 'call' && o.def.tool === 'condition_path') paths.set(o.id, o.def);
    const id = chosenPath(o.def);
    if (id === undefined || !terms.has(key(id))) continue;
    const origin = 'condition_member';
    result.push({ origin, claim: 'equal', args: [key(o.id), key(id)] });
    const host = carrier(paths.get(id));
    const h = host && keys.get(host);
    if (h && terms.has(h))
      result.push({ origin: 'condition_path', claim: 'on', args: [key(o.id), h] });
  }
  return result;
}
