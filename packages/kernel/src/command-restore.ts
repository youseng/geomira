/**
 * From a written-out figure back to the figure as it was written (ADR-0279). The claim tests and
 * the discovery work on the steps commands stand for (command-expand.ts) and hand back figures
 * with other coordinates; what a person opens must still use the commands.
 */
import type { Document } from './document';
import { exprEquals, type Expr, type Selector } from './expr';

function sameSelectors(a: readonly Selector[], b: readonly Selector[]): boolean {
  const holder = (selectors: readonly Selector[]): Expr => ({
    kind: 'call',
    tool: '',
    args: [],
    selectors,
  });
  return exprEquals(holder(a), holder(b));
}

/**
 * `written` with the changes made from `expanded` to `result`. Undefined when a change lies
 * inside what a command was written out to, or in a selector next to one: the written form has
 * no place for it.
 */
function restored(written: Expr, expanded: Expr, result: Expr): Expr | undefined {
  if (exprEquals(expanded, result)) return written;
  if (exprEquals(written, expanded)) return result;
  if (written.kind !== 'call' || expanded.kind !== 'call' || result.kind !== 'call')
    return undefined;
  const alike = [expanded, result].every(
    (e) => e.tool === written.tool && e.args.length === written.args.length,
  );
  if (!alike || !sameSelectors(expanded.selectors, result.selectors)) return undefined;
  const args: Expr[] = [];
  for (const [i, a] of written.args.entries()) {
    const [from, to] = [expanded.args[i], result.args[i]];
    const arg = from === undefined || to === undefined ? undefined : restored(a, from, to);
    if (arg === undefined) return undefined;
    args.push(arg);
  }
  return { ...written, args };
}

/**
 * The figure `written` with the definitions changed as `result` changes `expanded` (the figure
 * with the commands of `written` written out or in). Undefined when `result` changes something a
 * command stands for, e.g. a coordinate typed inside a call of one: `result` is then the only
 * form of that figure.
 */
export function restoreCommands(
  written: Document,
  expanded: Document,
  result: Document,
): Document | undefined {
  const before = new Map(expanded.objects.map((o) => [o.id, o.def]));
  const after = new Map(result.objects.map((o) => [o.id, o.def]));
  const own = new Set(written.objects.map((o) => o.id));
  for (const [id, def] of after) {
    const old = before.get(id);
    if (!own.has(id) && (old === undefined || !exprEquals(old, def))) return undefined;
  }
  const objects = [];
  for (const o of written.objects) {
    const [from, to] = [before.get(o.id), after.get(o.id)];
    const def = from === undefined || to === undefined ? undefined : restored(o.def, from, to);
    if (def === undefined) return undefined;
    objects.push(def === o.def ? o : { ...o, def });
  }
  return { ...written, objects };
}
