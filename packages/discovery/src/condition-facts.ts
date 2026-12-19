/** ADR-0087. The two-argument "choose" member is defined only when its track is a point. */
import { ONE, formatRational, type Rational } from '@geomira/num/rational';
import type { DefinedTerms } from './closure-defined';
import type { Document } from '@geomira/kernel/document';
import type { Expr } from '@geomira/kernel/expr';
import { TICK, type Ticking } from './ticking';
type Definitions = ReadonlyMap<string, { readonly expr: Expr }>;
interface Fact {
  origin: string;
  claim: 'equal' | 'on' | 'angle_eq' | 'length' | 'collinear';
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

/** Read the relation specified by the condition, with the original arms.
 * A numerical angle equal to a measurement is never a reference to that angle.
 * An unrestricted locus or a differently placed member supplies no relation here. */
function stated(
  path: Expr | undefined,
  point: string,
  keys: ReadonlyMap<Expr, string>,
  checked: DefinedTerms,
  terms: Definitions,
): Fact | undefined {
  if (path?.kind !== 'call' || !carrier(path)) return undefined;
  const [desc, left, right, measurement] = path.args;
  if (desc?.kind !== 'str' || !left || !right || !measurement) return undefined;
  const type = desc.value.split('/', 1)[0];
  const a = keys.get(left),
    b = keys.get(right);
  if (!a || !b) return undefined;
  const make = (
    claim: Fact['claim'],
    args: (string | undefined)[],
    k?: Rational,
  ): Fact | undefined => {
    if (
      !args.every((x): x is string => x !== undefined) ||
      !checked.acceptsCondition(claim, args, terms, k)
    )
      return undefined;
    return { origin: 'condition_path', claim, args: k ? [...args, 'q' + formatRational(k)] : args };
  };
  if (type === 'collinear') return make('collinear', [a, b, point]);
  if (type === 'equal') return make('length', [a, point, b, point], ONE);
  if ((type === 'ratio' || type === 'quotient') && measurement.kind === 'lit')
    return make('length', [a, point, b, point], measurement.value);
  if (measurement.kind !== 'call') return undefined;
  const reference = measurement.args.map((x) => keys.get(x));
  if (type === 'radius' && measurement.tool === 'dist' && reference.length === 2)
    return make('length', [a, point, ...reference], ONE);
  if (measurement.tool !== 'angle' || reference.length !== 3) return undefined;
  if (type === 'angle') return make('angle_eq', [a, point, b, ...reference]);
  if (type === 'vertex') return make('angle_eq', [point, a, b, ...reference]);
  return undefined;
}

/** Only evaluated, defined members. Do not infer an identity for a freely placed member. */
export function* conditionFacts(
  doc: Document,
  terms: Definitions,
  keys: ReadonlyMap<Expr, string>,
  key: (i: number) => string,
  checked: DefinedTerms,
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
    const path = paths.get(id);
    yield undefined;
    const relation = stated(path, key(o.id), keys, checked, terms);
    if (relation) result.push(relation);
    const host = carrier(path);
    const h = host && keys.get(host);
    if (h && terms.has(h))
      result.push({ origin: 'condition_path', claim: 'on', args: [key(o.id), h] });
  }
  return result;
}
