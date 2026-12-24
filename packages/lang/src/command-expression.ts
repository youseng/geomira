import type { Document } from '@geomira/kernel/document';
import type { Registry } from '@geomira/kernel/registry';
import { convert } from './build-expr';
import { exprEnv } from './build-env';
import { newState } from './build-state';
import { cursor } from './cursor';
import { lexLine } from './lexer';
import { parseExpr } from './parse-expr';

/** Resolve the RHS for automatic naming. The final definition still goes through normal validation. */
export function commandExpression(doc: Document, rhs: string, registry: Registry) {
  const tokens = lexLine(rhs, 1).tokens;
  const c = cursor(tokens, 1, rhs.length + 1);
  const node = parseExpr(c);
  if (!node) return undefined;
  const state = newState(registry.forDocument(doc));
  state.doc = doc;
  for (const obj of doc.objects) state.ids.set(obj.name, obj.id);
  return convert(node, exprEnv(state))?.expr;
}
