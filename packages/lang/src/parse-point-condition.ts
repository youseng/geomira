import type { ExprNode, PointCondition, Statement } from './ast';
import { expect, fail, here, isPunct, isWord, next, peek, since, type Cursor } from './cursor';
import { parseExpr } from './parse-expr';
import { parseSide, type Side } from './parse-notation';

type Input = Pick<PointCondition, 'condition' | 'a' | 'b' | 'k' | 'third'>;
const named = (n: ExprNode | undefined, p: string) => n?.kind === 'name' && n.name === p;
function other(pts: readonly ExprNode[], p: string): ExprNode | undefined {
  const [a, b] = pts;
  return named(a, p) && !named(b, p) ? b : named(b, p) && !named(a, p) ? a : undefined;
}
function lengthOf(pts: readonly ExprNode[], span: ExprNode['span']): ExprNode {
  return { kind: 'call', tool: 'dist', args: pts, selectors: [], span };
}
function measure(s: Side): ExprNode | undefined {
  if (s.t === 'num' || s.t === 'expr') return s.e;
  if (s.t === 'scaled')
    return { kind: 'binary', op: 'mul', left: s.k, right: lengthOf(s.pts, s.span), span: s.span };
  if (s.t === 'seg' || s.t === 'angle')
    return {
      kind: 'call',
      tool: s.t === 'seg' ? 'dist' : 'angle',
      args: s.pts,
      selectors: [],
      span: s.span,
    };
  return undefined;
}
function scaledExpression(r: Side): Side {
  if (r.t !== 'expr' || r.e.kind !== 'binary' || r.e.op !== 'mul') return r;
  const { left, right } = r.e;
  if (right.kind === 'call' && right.args.length === 2 && (right.glued || right.tool === 'dist')) {
    return { t: 'scaled', k: left, pts: right.args, span: r.span };
  }
  return r;
}
function input(l: Side, r: Side, p: string): Input | undefined {
  const k: ExprNode = { kind: 'num', text: '1', span: l.span };
  if (l.t === 'angle') {
    const [a, b, d] = l.pts,
      ref = measure(r);
    if (!a || !b || !d || !ref || !(r.t === 'angle' || r.t === 'num' || r.t === 'expr'))
      return undefined;
    if (named(b, p)) return { condition: 'angle', a, b: d, k: ref };
    if (named(a, p) || named(d, p))
      return { condition: 'vertex', a: b, b: named(a, p) ? d : a, k: ref };
    return undefined;
  }
  if (l.t === 'ratio' && (r.t === 'num' || r.t === 'expr' || r.t === 'ratio')) {
    const a = other(l.pts.slice(0, 2), p),
      b = other(l.pts.slice(2), p);
    const k =
      r.t === 'ratio'
        ? {
            kind: 'binary' as const,
            op: 'div' as const,
            left: lengthOf(r.pts.slice(0, 2), r.span),
            right: lengthOf(r.pts.slice(2), r.span),
            span: r.span,
          }
        : r.e;
    return a && b ? { condition: 'quotient', a, b, k } : undefined;
  }
  if (l.t !== 'seg') return undefined;
  const a = other(l.pts, p);
  if (!a) return undefined;
  r = scaledExpression(r);
  if (r.t === 'seg' || r.t === 'scaled') {
    const b = other(r.pts, p);
    if (b)
      return {
        condition: r.t === 'scaled' ? 'ratio' : 'equal',
        a,
        b,
        k: r.t === 'scaled' ? r.k : k,
      };
  }
  const radius = measure(r);
  return radius && (r.t === 'seg' || r.t === 'scaled' || r.t === 'num' || r.t === 'expr')
    ? { condition: 'radius', a, b: a, k: radius }
    : undefined;
}
function pointName(c: Cursor): ExprNode | undefined {
  const t = next(c);
  if (t?.kind === 'point') return { kind: 'name', name: t.value, span: t };
  fail(c, 'Expected a point name.', 'Use an existing point such as B.', t);
  return undefined;
}
function location(c: Cursor): Pick<PointCondition, 'host' | 'hostKind'> | undefined {
  if (!isWord(c, 'lies') && !isWord(c, 'on')) return {};
  if (isWord(c, 'lies')) next(c);
  if (!isWord(c, 'on')) {
    fail(c, 'Expected “on”.', 'Write P lies on segment BC such that …');
    return;
  }
  next(c);
  const kind = peek(c)?.value;
  const explicit = kind !== undefined && ['segment', 'line', 'ray', 'circle'].includes(kind);
  if (explicit && !isPunct(c, '(', 1)) next(c);
  const start = here(c),
    host = parseExpr(c);
  if (!host) return undefined;
  if (host.kind === 'call' && host.glued && host.args.length === 2) {
    if (kind === 'circle') {
      fail(c, 'A circle needs an existing circle name.', 'Write circle ω.');
      return;
    }
    return {
      host: { ...host, tool: explicit ? kind : 'segment', glued: false, span: since(c, start) },
    };
  }
  return { host, ...(explicit ? { hostKind: kind } : {}) };
}
function collinearInput(c: Cursor, p: string): Input | undefined {
  const call = isWord(c, 'collinear');
  if (call) {
    next(c);
    if (!expect(c, '(', 'Write collinear(A,P,B).')) return undefined;
  }
  const pts = [pointName(c)];
  for (let i = 0; i < 2; i++) {
    if (!expect(c, ',', 'Separate three point names with commas.')) return undefined;
    pts.push(pointName(c));
  }
  if (call) {
    if (!expect(c, ')', 'Close the collinear condition.')) return undefined;
  } else {
    if (isWord(c, 'are')) next(c);
    if (!isWord(c, 'collinear')) {
      fail(c, 'Expected collinear.', 'Write A, P, B collinear.');
      return;
    }
    next(c);
  }
  const [a, b] = pts.filter((e): e is ExprNode => !!e && !named(e, p));
  if (!a || !b || !pts.some((e) => named(e, p))) {
    fail(c, 'The condition must contain the requested point once.', 'Write collinear(A,P,B).');
    return;
  }
  return { condition: 'collinear', a, b, k: { kind: 'num', text: '1', span: a.span } };
}
function sharedAngle(
  c: Cursor,
  left: readonly ExprNode[],
  right: readonly ExprNode[],
  p: string,
): Input | undefined {
  if (named(left[1], p) && named(right[1], p)) {
    for (const i of [0, 2]) {
      const a = left[i],
        b = left[2 - i];
      if (a?.kind !== 'name' || named(a, p) || !b || named(b, p)) continue;
      for (const j of [0, 2]) {
        const third = right[2 - j];
        if (named(right[j], a.name) && third && !named(third, p))
          return {
            condition: 'shared-angle',
            a,
            b,
            third,
            k: { kind: 'num', text: '1', span: a.span },
          };
      }
    }
  }
  fail(
    c,
    'Two angles containing the new point need a shared vertex and arm on the supported carrier.',
    'For example, write P on line BC such that angle APB = angle APC.',
  );
  return undefined;
}
function relation(c: Cursor, p: string): Input | undefined {
  if (isWord(c, 'collinear') || (peek(c)?.kind === 'point' && isPunct(c, ',', 1))) {
    return collinearInput(c, p);
  }
  const l = parseSide(c);
  if (!l) return undefined;
  const op = next(c);
  if (!op || !['=', '∥', '⟂'].includes(op.value)) {
    fail(c, 'Expected =, ∥ or ⟂.', 'Write PA = PE.', op);
    return;
  }
  const r = parseSide(c);
  if (!r) return undefined;
  if (op.value === '=') {
    if (l.t === 'angle' && r.t === 'angle' && [l, r].every((s) => s.pts.some((e) => named(e, p))))
      return sharedAngle(c, l.pts, r.pts, p);
    const result = input(l, r, p) ?? input(r, l, p);
    if (result) return result;
    fail(
      c,
      'Unsupported condition for this point.',
      'Use a distance, ratio or ordinary angle with a known reference.',
    );
    return;
  }
  if (l.t === 'seg' && r.t === 'seg') {
    const a = other(l.pts, p) ?? other(r.pts, p),
      [b, d] = other(l.pts, p) ? r.pts : l.pts;
    if (a && b && d)
      return {
        condition: op.value === '∥' ? 'parallel' : 'perpendicular',
        a,
        b,
        third: d,
        k: { kind: 'num', text: '1', span: op },
      };
  }
  fail(c, 'Expected two segments.', 'Write PA ∥ BC or PA ⟂ BC.');
  return undefined;
}
function comparison(c: Cursor, s: PointCondition) {
  const l = parseSide(c);
  if (!l || !expect(c, '<', 'Write PB < PC.')) return false;
  const r = parseSide(c);
  const a = l.t === 'seg' ? other(l.pts, s.target.name) : undefined,
    b = r?.t === 'seg' ? other(r.pts, s.target.name) : undefined;
  if (!a || !b || s.filter) {
    fail(c, 'Expected one distance comparison from this point.', 'Write PB < PC.');
    return false;
  }
  s.filter = [a, b];
  return true;
}
function clauses(c: Cursor, s: PointCondition): PointCondition | undefined {
  while (isPunct(c, ',') || isWord(c, 'and')) {
    next(c);
    if (isWord(c, 'show') && isWord(c, 'locus', 1)) {
      c.i += 2;
      s.show = true;
      continue;
    }
    if (isWord(c, 'the') && isWord(c, 'point', 1) && isWord(c, 'is', 2)) c.i += 3;
    if (isWord(c, 'closest') || isWord(c, 'closer') || isWord(c, 'near')) {
      if (s.mode !== 'all') {
        fail(c, 'Use one intersection selector.', 'Choose near(B) or an orientation.');
        return;
      }
      const call = isWord(c, 'near');
      next(c);
      if (call) {
        if (!expect(c, '(', 'Write near(B).')) return undefined;
      } else {
        if (!isWord(c, 'to')) {
          fail(c, 'Expected “to”.', 'Write closest to B.');
          return;
        }
        next(c);
        if (isWord(c, 'point')) next(c);
      }
      const ref = pointName(c);
      if (!ref) return undefined;
      if (call && !expect(c, ')', 'Close near(B).')) return undefined;
      s.mode = 'near';
      s.anchor = ref;
      continue;
    }
    if (isWord(c, 'orient') || isWord(c, 'along')) {
      if (s.mode !== 'all') {
        fail(c, 'Use one intersection selector.', 'Choose near(B) or an orientation.');
        return;
      }
      const mode = next(c)?.value;
      if (!mode) return undefined;
      if (!expect(c, '(', 'Write along(+) or orient(-).')) return undefined;
      const sign = next(c);
      if (!sign || !['+', '-'].includes(sign.value)) {
        fail(c, 'Expected + or −.', 'Write orient(+).');
        return;
      }
      if (!expect(c, ')', 'Close the selector.')) return undefined;
      s.mode = mode + sign.value;
      continue;
    }
    if (!comparison(c, s)) return undefined;
  }
  return s;
}
export function parsePointCondition(c: Cursor): Statement | undefined {
  const t = next(c);
  if (!t) return undefined;
  const target = { name: t.value, span: t };
  const host = location(c);
  if (!host) return undefined;
  if (!isWord(c, 'such') || !isWord(c, 'that', 1)) {
    fail(c, 'Expected “such that”.', 'Write P lies on segment BC such that PA = PE.');
    return;
  }
  c.i += 2;
  const data = relation(c, target.name);
  return data
    ? clauses(c, {
        kind: 'conditionPoint',
        target,
        ...host,
        ...data,
        mode: 'all',
        show: !host.host,
      })
    : undefined;
}
