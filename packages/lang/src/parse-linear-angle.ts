/** ADR-0301. Two ordinary angles, exact factors and degree offsets.
 * Keep the previous kind and original literal spelling for every form
 * already covered by angle_eq, angle_sum or angle_diff. */
import { add, div, formatRational, neg, ONE, ZERO, type Rational } from '@geomira/num/rational';
import type { Condition, ExprNode } from './ast';
import { fail, here, isPunct, next, peek, since, type Cursor } from './cursor';
import type { Span } from './diagnostic';
import { exactLiteral } from './lex-literals';

interface AngleSyntax {
  ahead(c: Cursor): boolean;
  read(c: Cursor): ExprNode[] | undefined;
}
/** Keep the speculative term diagnostics separate from a genuine invalid divisor. */
interface Scan extends Cursor {
  readonly source: Cursor;
}
interface Term {
  readonly value: Rational;
  readonly points?: readonly ExprNode[];
  readonly scaled?: boolean;
}
type Angle = Term & { readonly points: readonly ExprNode[] };

function nonzero(c: Scan, n: Rational, span: Span): boolean {
  if (n.num !== 0n) return true;
  fail(c.source, 'an angle factor or divisor cannot be zero', 'write ∠ABC/2 or 2·∠ABC', span);
  return false;
}

function term(c: Scan, syntax: AngleSyntax, minus: boolean): Term | undefined {
  const start = here(c);
  const t = peek(c);
  let value = ONE;
  const coefficient = t?.kind === 'number';
  if (coefficient) {
    next(c);
    const n = exactLiteral(t.text);
    if (!n.ok) return undefined;
    value = n.value;
    const explicit = isPunct(c, '*') || isPunct(c, '·');
    if (explicit) next(c);
    if (!syntax.ahead(c)) return explicit ? undefined : { value: minus ? neg(value) : value };
    if (t.text.endsWith('°') || !nonzero(c, value, t)) return undefined;
  }
  if (!syntax.ahead(c)) return undefined;
  const points = syntax.read(c);
  if (!points) return undefined;
  const divided = isPunct(c, '/');
  if (divided) {
    next(c);
    const d = next(c);
    if (d?.kind !== 'number' || d.text.endsWith('°')) return undefined;
    const n = exactLiteral(d.text);
    if (!n.ok || !nonzero(c, n.value, since(c, start))) return undefined;
    value = div(value, n.value);
  }
  return { points, value: minus ? neg(value) : value, scaled: coefficient || divided };
}

function side(c: Scan, syntax: AngleSyntax): Term[] | undefined {
  const minus = isPunct(c, '-');
  if (minus) next(c);
  const first = term(c, syntax, minus);
  if (!first) return undefined;
  if (!isPunct(c, '+') && !isPunct(c, '-')) return [first];
  const sign = next(c);
  const second = term(c, syntax, sign?.value === '-');
  return second && [first, second];
}

function normalize(left: Term[], right: Term[], span: Span): Condition | undefined {
  // Prefer the isolated angle when the equation was entered in reverse.
  if (right.length === 1 && right[0]?.points && left.length > 1) [left, right] = [right, left];
  const terms = [...left, ...right.map((t) => ({ ...t, value: neg(t.value) }))];
  const angles = terms.filter((t): t is Angle => t.points !== undefined);
  const [a, b] = angles;
  if (angles.length !== 2 || !a || !b) return undefined;
  if (
    !a.scaled &&
    !b.scaled &&
    left[0]?.points &&
    (terms.length === 2 || (left[1]?.points && right.length === 1))
  )
    return undefined;
  const constant = terms.reduce((v, t) => (t.points ? v : add(v, t.value)), ZERO);
  const literal = (v: Rational): ExprNode => ({
    kind: 'num',
    text: formatRational(div(neg(v), a.value)),
    span,
  });
  return {
    kind: 'angle_linear',
    args: [...a.points, ...b.points, literal(b.value), literal(constant)],
    span,
  };
}

/** Speculative scan. A failed match leaves the ordinary grammar in charge,
 * including its diagnostics. A zero divisor is a hard error. */
export function linearAngle(c: Cursor, syntax: AngleSyntax): Condition | undefined {
  const start = here(c);
  if (!syntax.ahead(c) && peek(c)?.kind !== 'number' && !isPunct(c, '-')) return undefined;
  const scan: Scan = { ...c, source: c, diags: [] };
  const left = side(scan, syntax);
  if (!left || !isPunct(scan, '=')) return undefined;
  next(scan);
  const right = side(scan, syntax);
  if (!right || scan.diags.length) return undefined;
  const result = normalize(left, right, since(scan, start));
  if (result) c.i = scan.i;
  return result;
}
