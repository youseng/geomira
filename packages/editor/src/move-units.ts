/** Keep arbitrary expression units from making a false condition look
 * satisfied (ADR-0319). The caller always evaluates the original pair too,
 * so no invalid operand can become a valid condition by cancellation. */
import { lit, type Expr } from '@geomira/kernel/expr';
import { eq, ZERO } from '@geomira/num/rational';
import type { MoveCondition } from '@geomira/lang/move-condition';

type Sides = MoveCondition['sides'];

/** A zero target needs some extra care. For example a perpendicular
 * distance divided by a trillion still has to vanish on the actual line.
 * Each reduction discards at least one call. */
function againstLiteral(a: Expr, b: Expr): Sides | undefined {
  if (a.kind !== 'call' || b.kind !== 'lit' || a.args.length !== 2) return;
  const [x, y] = a.args;
  if (!x || !y) return;
  if (b.value.num === 0n) {
    if (a.tool === 'sub') return [x, y];
    if (a.tool === 'mul' && x.kind === 'lit' && x.value.num !== 0n) return [y, b];
    if ((a.tool === 'div' || a.tool === 'mul') && y.kind === 'lit' && y.value.num !== 0n)
      return [x, b];
  }
  if (a.tool === 'add' && y.kind === 'lit' && eq(y.value, b.value)) return [x, lit(ZERO)];
  if ((a.tool === 'add' || a.tool === 'sub') && x.kind === 'lit' && eq(x.value, b.value))
    return [y, lit(ZERO)];
  return;
}

function removeCommon(sides: Sides): Sides | undefined {
  const [a, b] = sides;
  if (b.kind === 'lit') return againstLiteral(a, b);
  if (a.kind === 'lit') {
    const result = againstLiteral(b, a);
    return result && [result[1], result[0]];
  }
  if (a.kind !== 'call' || b.kind !== 'call' || a.tool !== b.tool) return undefined;
  if (!['add', 'sub', 'mul', 'div'].includes(a.tool) || a.args.length !== 2 || b.args.length !== 2)
    return undefined;
  for (const i of [1, 0]) {
    // Never cancel a numerator: the denominator might vanish.
    if (i === 0 && a.tool === 'div') continue;
    const [l, r] = [a.args[i], b.args[i]];
    if (l?.kind !== 'lit' || r?.kind !== 'lit') continue;
    if (!eq(l.value, r.value)) continue;
    if ((a.tool === 'mul' || a.tool === 'div') && l.value.num === 0n) continue;
    const x = a.args[1 - i],
      y = b.args[1 - i];
    if (x && y) return [x, y];
  }
  return undefined;
}

/** Keep an absolute tolerance for zero targets, where a relative
 * comparison is undefined. The extra probes are internal to the search. */
export function comparison(c: MoveCondition, index: number, probes: Expr[]) {
  let pair = c.sides;
  if (c.kind === 'equality') {
    for (let next = removeCommon(pair); next; next = removeCommon(pair)) pair = next;
  }
  const offset = pair === c.sides ? 2 * index : probes.length;
  if (pair !== c.sides) probes.push(...pair);
  return { offset, pair, absolute: pair.some((e) => e.kind === 'lit' && e.value.num === 0n) };
}

/** The usual unit floor would accept small squared distances even when
 * they differ by a factor of five. Below one, compare relative to the
 * larger side. Equal zeros still meet the condition. */
export function equalityResidual(a: number, b: number, absolute: boolean): number | null {
  const larger = Math.max(Math.abs(a), Math.abs(b));
  const scale =
    !absolute && larger > 0 && larger < 1
      ? larger
      : Math.max(1, Math.min(Math.abs(a), Math.abs(b)));
  const r = (a - b) / scale;
  return Number.isFinite(r) ? r : null;
}
