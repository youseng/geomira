import { exprKinds, objectKinds } from '@geomira/kernel/derived';
import type { Document } from '@geomira/kernel/document';
import type { Expr } from '@geomira/kernel/expr';
import type { Registry } from '@geomira/kernel/registry';
import { formatExpr } from '@geomira/kernel/selector';
import type { ExprNode } from './ast';
import { checkCalls, convert } from './build-expr';
import { cursor } from './cursor';
import { toolName } from './geomdraw';
import { lexLine } from './lexer';
import { parseExpr } from './parse-expr';

export interface MoveCondition {
  kind: 'equality' | 'circle';
  sides: [Expr, Expr];
}

// Arithmetic gives a pair of glued names a length. Arguments of geometry calls
// keep the ordinary language's own overloads, e.g. center(ABC) and area(ABP).
function measurement(node: ExprNode, registry: Registry, numeric: boolean): ExprNode {
  if (node.kind === 'binary')
    return {
      ...node,
      left: measurement(node.left, registry, true),
      right: measurement(node.right, registry, true),
    };
  if (node.kind === 'neg') return { ...node, operand: measurement(node.operand, registry, true) };
  if (node.kind !== 'call') return node;
  if (numeric && node.glued && node.args.length === 2)
    return { kind: 'call', tool: 'dist', args: node.args, selectors: [], span: node.span };
  const signatures = registry
    .get(toolName(node.tool, registry))
    ?.signatures.filter(
      (s) =>
        node.args.length >= s.params.length && (s.rest || node.args.length === s.params.length),
    );
  return {
    ...node,
    args: node.args.map((arg, i) =>
      measurement(
        arg,
        registry,
        !!signatures?.length && signatures.every((s) => (s.params[i] ?? s.rest) === 'number'),
      ),
    ),
  };
}

function partNode(part: string) {
  const source = part.trim().replace(/∠/gu, 'angle ').replace(/:/gu, ' / ');
  const lexed = lexLine(source, 1);
  if (lexed.diagnostics.some((d) => d.severity === 'error'))
    return lexed.diagnostics[0]?.message ?? 'Invalid notation.';
  const tokens = lexed.tokens.flatMap((t, k) =>
    t.kind === 'point' && lexed.tokens[k - 1]?.kind === 'number'
      ? [{ ...t, kind: 'punct' as const, value: '*', text: '*' }, t]
      : [t],
  );
  if (tokens.length > 256) return 'Split the expression into named measurements.';
  const c = cursor(tokens, 1, source.length + 1);
  const node = parseExpr(c);
  if (!node || c.diags.length || c.i !== tokens.length)
    return c.diags[0]?.message ?? 'Unexpected input in ' + part.trim();
  return { c, node };
}
/** Compiles two measurements or point-on-circle incidence against existing document ids. */
export function compileMoveCondition(
  doc: Document,
  given: Registry,
  text: string,
): MoveCondition | string {
  const registry = given.forDocument(doc);
  if (text.length > 1500 || /[\r\n#;]/u.test(text)) return 'Enter one condition per field.';
  const on = /^(.+?)\s+(?:lies\s+)?on\s+(?:circle\s+)?(.+)$/iu.exec(text.trim());
  const parts = on ? on.slice(1) : text.split('=');
  if (parts.length !== 2) return 'Write an equality or point-on-circle condition.';
  const kinds = objectKinds(doc, registry);
  const ids = new Map(doc.objects.map((o) => [o.name, o.id]));
  const names = (id: number) => doc.objects.find((o) => o.id === id)?.name;
  const sides: Expr[] = [];
  for (const [i, part] of parts.entries()) {
    const parsed = partNode(part);
    if (typeof parsed === 'string') return parsed;
    const { c, node: raw } = parsed;
    const conv = convert(measurement(raw, registry, !on), {
      registry,
      diags: c.diags,
      resolve: (name, span) => {
        const id = ids.get(name);
        if (id === undefined)
          c.diags.push({
            ...span,
            severity: 'error',
            message: 'Unknown object ' + name,
            hint: 'Use an existing object.',
          });
        return id;
      },
      isObjectName: (name) => ids.has(name),
      kindsOf: (e) => exprKinds(e, kinds, registry),
      gliderDefault: () => 'Specify the position on the curve.',
    });
    if (!conv || c.diags.length) return c.diags[0]?.message ?? 'Invalid expression.';
    const issues = checkCalls(
      conv,
      registry,
      (id) => kinds.get(id),
      kinds,
      (e) => formatExpr(e, names),
    );
    if (issues[0]) return issues[0].message;
    const want = on ? (i === 0 ? 'point' : 'circle') : 'number';
    if (!exprKinds(conv.expr, kinds, registry)?.includes(want))
      return 'Expected a ' + want + ' in ' + part.trim();
    sides.push(conv.expr);
  }
  const [a, b] = sides;
  return a && b ? { kind: on ? 'circle' : 'equality', sides: [a, b] } : 'Incomplete condition.';
}
