/** A temporary screen of inline expressions, addressed by structural keys and original objects. */
import type { ClaimKindSpec } from '@geomira/claims/kind';
import { addProbes } from '@geomira/claims/probes';
import type { ScreenArg } from '@geomira/claims/screen';
import { claimKey } from '@geomira/claims/symmetry';
import { constructionKey } from '@geomira/kernel/construction-key';
import type { Document } from '@geomira/kernel/document';
import { lit, ref, refsOf, type Expr } from '@geomira/kernel/expr';
import type { Registry } from '@geomira/kernel/registry';
import { makeCandidate, type Candidate } from './candidates';
import { objectKey } from './terms';

export class ProbePool {
  private readonly names = new Map<number, { expression: Expr; key: string }>();
  private readonly ids = new Map<string, number>();
  private readonly expressions: Expr[] = [];

  constructor(
    private readonly doc: Document,
    private readonly registry: Registry,
  ) {
    for (const { id } of doc.objects)
      this.names.set(id, { expression: ref(id), key: objectKey(id) });
  }

  /** Only expressions in original objects. No free inputs and no dependencies on other probes. */
  add(expression: Expr): number {
    const key = constructionKey(expression, this.registry);
    if (
      key === undefined ||
      refsOf(expression).some((id) => this.names.get(id)?.expression.kind !== 'ref')
    )
      throw new Error('A probe must be a fixed construction in the original figure.');
    const old = this.ids.get(key);
    if (old !== undefined) return old;
    const id = this.doc.nextId + this.expressions.length;
    this.expressions.push(expression);
    this.ids.set(key, id);
    this.names.set(id, { expression, key });
    return id;
  }

  document(): Document {
    return addProbes(this.doc, this.expressions).doc;
  }

  /** Expand temporary ids before testing, ranking, displaying, highlighting or editing. */
  candidate(kind: ClaimKindSpec, args: ScreenArg[]): Candidate {
    const expressions: Expr[] = [];
    const keys = args.map((a) => {
      if ('lit' in a) {
        expressions.push(lit(a.lit));
        return a;
      }
      const term = this.names.get(a.id);
      if (!term) throw new Error('Missing probe');
      expressions.push(term.expression);
      return { key: term.key };
    });
    if (args.every((a) => 'lit' in a || a.id < this.doc.nextId)) return makeCandidate(kind, args);
    const objects = [...new Set(expressions.flatMap(refsOf))];
    return { kind, key: claimKey(kind, keys), args: [], expressions, objects };
  }
}
