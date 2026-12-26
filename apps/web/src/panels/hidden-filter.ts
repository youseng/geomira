/** ADR-0140. Find addresses within an existing result. No syntax, evaluation,
 * verdict or hidden claim text participates in a filter. */
import { hiddenAt, type HiddenLocation } from '@geomira/discovery/inspect';
import type { FindResult } from '@geomira/discovery/types';
import { reportable } from '../discovery-actions';
import type { DoneRun } from '../discovery-runs';

export const RELATIONS = [
  ['Angles', 'angle_eq', 'angle_diff', 'angle_sum', 'angle_linear', 'dangle', 'dangle_lines'],
  ['Collinear', 'collinear'],
  ['Concyclic', 'concyclic'],
  ['Concurrent', 'concurrent'],
  ['Equal points', 'equal'],
  ['Harmonic and cross ratios', 'harmonic', 'harmonic_lines', 'cross_ratio', 'cross_ratio_lines'],
  ['Lengths and ratios', 'length', 'length_sum', 'length_product', 'ratio', 'ratio_value'],
  ['On a conic', 'conconic'],
  ['On a curve', 'on'],
  ['Parallel', 'parallel'],
  ['Perpendicular', 'perpendicular'],
  ['Tangent', 'tangent'],
] as const;

interface Matches {
  readonly rows: readonly HiddenLocation[];
  readonly error?: string;
}

/** The first predicate name in a family is its option value. Keep the
 * original owner and position, including entries beyond each preview. */
export function filterHidden(run: DoneRun<FindResult>, names: string, relation: string): Matches {
  const ids = new Map(run.doc.objects.map((o) => [o.name, o.id]));
  const selected = new Set<number>();
  for (const label of names.split(/[\s,]+/u)) {
    if (!label) continue;
    const id = ids.get(label);
    if (id === undefined) return { rows: [], error: `No object named “${label}” in this figure.` };
    selected.add(id);
  }
  const kinds = RELATIONS.find((x) => x[1] === relation)?.slice(1);
  if (!selected.size && !kinds)
    return { rows: [], error: 'Enter an object name or choose a relation.' };
  const { result } = run;
  const rows: HiddenLocation[] = [];
  const scan = (owner: HiddenLocation['owner'], count: number) => {
    for (let index = 0; index < count; index++) {
      const loc = { owner, index };
      const f = hiddenAt(result, loc);
      if (!f || (kinds && !kinds.some((k) => f.kind === k))) continue;
      let include = true;
      for (const id of selected)
        if (!f.objects.includes(id)) {
          include = false;
          break;
        }
      if (include) rows.push(loc);
    }
  };
  for (const [i, f] of result.facts.entries()) {
    if (f.consequences && reportable(result, f)) scan(i, f.consequences.count);
  }
  scan('construction', result.construction.count);
  return { rows };
}
