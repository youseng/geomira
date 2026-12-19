/** Resolve inline terms for the closure, without sending temporary ids to a claim or an edit. */
import type { ScreenArg } from '@geomira/claims/screen';
import type { Document } from '@geomira/kernel/document';
import { expressionValue } from '@geomira/kernel/evaluate';
import type { Registry } from '@geomira/kernel/registry';
import { FloatField } from '@geomira/num/float-field';
import { knowledgeSteps, type Knowledge } from './derive';
import type { ArgumentsByKey } from './explain';
import type { State } from './find-state';
import { ProbePool } from './probe-pool';
import type { Ticking } from './ticking';
import type { Fact, InlineTerm } from './types';

export interface Resolved {
  readonly doc: Document;
  readonly knowledge: Knowledge;
  readonly arguments: ArgumentsByKey;
  readonly terms: readonly InlineTerm[];
  readonly values: State['pools']['values'];
}

export function* resolveInline(
  doc: Document,
  registry: Registry,
  s: State,
  facts: readonly Fact[],
): Ticking<Resolved> {
  const pool = new ProbePool(doc, registry);
  const args = new Map<string, ScreenArg[]>();
  const terms = new Map<number, InlineTerm>();
  for (const f of facts) {
    if (!f.expressions) continue;
    args.set(
      f.key,
      f.expressions.map((x) => {
        if (x.kind === 'ref') return { id: x.id };
        if (x.kind === 'lit') return { lit: x.value };
        const id = pool.add(x);
        terms.set(id, { id, expression: x });
        return { id };
      }),
    );
    yield undefined;
  }
  if (terms.size === 0)
    return { doc, knowledge: s.knowledge, arguments: args, values: s.screen.values, terms: [] };
  const full = pool.document();
  const values = new Map(s.screen.values);
  const evaluation = { field: FloatField, registry, ctx: s.screen.ctx, values: s.screen.values };
  for (const { id, expression } of terms.values()) {
    values.set(id, expressionValue(expression, evaluation));
    yield undefined;
  }
  const knowledge = yield* knowledgeSteps(full, registry, s.kinds, { values });
  return { doc: full, knowledge, values, arguments: args, terms: [...terms.values()] };
}
