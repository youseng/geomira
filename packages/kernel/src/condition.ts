import type { DocObject, Document } from './document';
import type { Value } from './value';
import { lit, type LitExpr } from './expr';
import { decimalText, pow10 } from '@geomira/num/decimal';
import { mul, parseRational } from '@geomira/num/rational';
export { componentAt, distance } from './condition/geometry';
export { member, dragMember, positionOnLocus } from './condition/member';
export { trackOf } from './condition/tools';
export { sharedAngleHost } from './condition/locus';
export type { ConditionKind } from './condition/locus';

/** The shortest round-trip decimal for a generated locus position, expanded for .geo literals. */
export function positionLiteral(position: number): LitExpr {
  const [mantissa = '', exponent] = String(position).split('e');
  const parsed = parseRational(mantissa);
  if (!parsed.ok) throw new RangeError('A locus position must be finite.');
  if (exponent === undefined) return lit(parsed.value, mantissa);
  const shift = Number(exponent);
  const value = mul(parsed.value, pow10(shift));
  const places = mantissa.split('.')[1]?.length ?? 0;
  return lit(value, decimalText(value, shift - places));
}

export interface SolutionFamily {
  name: string;
  members: DocObject[];
}
export function solutionFamilies(doc: Document): SolutionFamily[] {
  const paths = new Map<number, string>(),
    groups = new Map<string, DocObject[]>();
  for (const o of doc.objects) {
    const d = o.def;
    if (d.kind !== 'call') continue;
    const arg = d.args[0];
    if (d.tool === 'condition_path' && arg?.kind === 'str') {
      const name = arg.value.split('/')[3];
      if (name) paths.set(o.id, name);
    }
    if (d.tool === 'condition_member' && arg?.kind === 'ref') {
      const name = paths.get(arg.id);
      if (!name) continue;
      const list = groups.get(name) ?? [];
      list.push(o);
      groups.set(name, list);
    }
  }
  return [...groups].map(([name, members]) => ({ name, members }));
}
export function promoteSolutionLabels(
  doc: Document,
  values: ReadonlyMap<number, Value<number>>,
): Document {
  const promoted = new Set<number>();
  for (const { name, members } of solutionFamilies(doc)) {
    const first = members[0];
    if (!first || first.style.label !== name || members.length < 2) continue;
    const v = values.get(first.id);
    if (
      members.slice(1).some((o) => {
        const q = values.get(o.id);
        return q?.kind === 'point' && (v?.kind !== 'point' || q.x !== v.x || q.y !== v.y);
      })
    )
      promoted.add(first.id);
  }
  if (!promoted.size) return doc;
  return {
    ...doc,
    objects: doc.objects.map((o) => {
      if (!promoted.has(o.id)) return o;
      const style = { ...o.style };
      delete style.label;
      return { ...o, style };
    }),
  };
}

function branchGroups(doc: Document) {
  const groups = new Map<string, DocObject[]>();
  for (const o of doc.objects) {
    const d = o.def;
    if (d.kind !== 'call' || d.tool !== 'condition_path') continue;
    const a = d.args[0];
    if (a?.kind !== 'str') continue;
    const [, mode, , name] = a.value.split('/');
    if (!name || mode !== 'all') continue;
    const group = groups.get(name) ?? [];
    group.push(o);
    groups.set(name, group);
  }
  return groups.values();
}
/** Only unused branch names can change their geometric key. Once observed, a branch's
 * descriptor is permanently bound, even when that branch later leaves its carrier. */
export function bindSolutionBranches(
  doc: Document,
  values: ReadonlyMap<number, Value<number>>,
): Document {
  const changes = new Map<number, DocObject['def']>();
  for (const group of branchGroups(doc)) {
    const unbound = group.flatMap((o) => {
      const d = o.def;
      if (d.kind !== 'call') return [];
      const a = d.args[0];
      return a?.kind === 'str' && a.value.endsWith('/unbound') ? [{ id: o.id, d, a }] : [];
    });
    if (!unbound.length) continue;
    const key = (id: number) => {
      const p = values.get(id);
      return p?.kind === 'point'
        ? [p.x, p.y].join(',')
        : p?.kind === 'circle' || p?.kind === 'line'
          ? 'continuum'
          : undefined;
    };
    const pending = new Set(unbound.map((x) => x.id));
    const seen = new Set(group.filter((o) => !pending.has(o.id)).map((o) => key(o.id)));
    const ordered = unbound
      .map((x) => {
        const k = key(x.id),
          assign = k !== undefined && !seen.has(k);
        seen.add(k);
        return { ...x, assign };
      })
      .sort((a, b) => Number(b.assign) - Number(a.assign));
    for (const [i, x] of ordered.entries()) {
      const target = unbound[i],
        branch = x.d.args[5];
      if (!target || !branch || (!x.assign && target.id === x.id)) continue;
      const arg = x.assign
        ? { ...target.a, value: target.a.value.slice(0, -'/unbound'.length) }
        : target.a;
      const args = [...target.d.args];
      args[0] = arg;
      args[5] = branch;
      changes.set(target.id, { ...target.d, args });
    }
  }
  return changes.size
    ? {
        ...doc,
        objects: doc.objects.map((o) => {
          const def = changes.get(o.id);
          return def ? { ...o, def } : o;
        }),
      }
    : doc;
}
