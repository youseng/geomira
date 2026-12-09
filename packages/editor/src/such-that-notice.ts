/**
 * The notice after a `such that` statement (ADR-0087): which solutions were built, which are
 * undefined in this figure and why (no solution, infinitely many, outside the object), and
 * the locus a locus-mode statement drew. Every solution slot is created whether or not it has
 * a solution now, so the notice is what tells the user that a slot is waiting for the figure.
 */
import type { Document } from '@geomira/kernel/document';
import type { Evaluation } from '@geomira/kernel/evaluate';

const CURVES: readonly string[] = Object.freeze(['line', 'circle', 'conic']);

function joined(names: readonly string[]): string {
  if (names.length <= 1) return names.join('');
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1] ?? ''}`;
}

function undefinedLine(name: string, reason: string): string {
  const why = reason.replace(/^undefined:\s*/u, '');
  if (why.startsWith('infinitely many'))
    return `${name} is undefined: ${why}. Use "Point on object" to place a point freely on it.`;
  const rest = why.replace(/^no solution:\s*/u, '');
  return `${name}: no solution in this figure (${rest}); it appears when the figure allows.`;
}

/**
 * The notice for the objects of `after` that `before` did not have, or undefined when there
 * are none. Pure: reads the documents and the float evaluation only.
 */
export function suchThatNotice(
  before: Document,
  after: Document,
  values: Evaluation<number>,
): string | undefined {
  const old = new Set(before.objects.map((o) => o.id));
  const added = after.objects.filter((o) => !old.has(o.id) && o.managedBy === undefined);
  if (added.length === 0) return undefined;
  const built: string[] = [];
  const loci: string[] = [];
  const missing: string[] = [];
  for (const o of added) {
    const v = values.values.get(o.id);
    if (v === undefined) continue;
    if (v.kind === 'undefined') missing.push(undefinedLine(o.name, v.reason));
    else if (v.kind === 'point') built.push(o.name);
    else if (CURVES.includes(v.kind)) loci.push(o.name);
  }
  const parts: string[] = [];
  if (loci.length > 0)
    parts.push(
      `Drew the locus ${joined(loci)}; ${joined(built)} moves along ${loci.length > 1 ? (loci[0] ?? 'it') : 'it'}.`,
    );
  else if (built.length > 0) parts.push(`Built ${joined(built)}.`);
  if (built.length === 0 && loci.length === 0 && missing.length > 0)
    parts.push('No solution in this figure.');
  parts.push(...missing);
  return parts.length === 0 ? undefined : parts.join(' ');
}
