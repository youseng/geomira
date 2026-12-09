/**
 * The universal fallback of a such-that statement (ADR-0087 decision 5): a condition no
 * condition tool covers (∠APB = ∠CPD, ∠PAB = 2∠PBA, PA·PB = k, PA + PB = k, …) on a line,
 * segment, ray, circle or arc becomes one solve(object, hint, lhs, rhs[, 1]) per solution
 * found in the figure now, the unknown point written unknown() in the sides, each hint the
 * solution's parameter on the object (ascending along it: P_1, P_2, …). A directed angle on
 * either side compares mod 180° (the fifth argument 1). No solution now, or infinitely many:
 * one object, Undefined with the reason, which follows the figure as it changes.
 */
import type { CallExpr } from '@geomira/kernel/expr';
import { assertNever } from '@geomira/num/assert';
import { evalContextFor } from '@geomira/kernel/context';
import { solveParameters } from '@geomira/kernel/evaluate';
import type { ExprNode, Statement } from './ast';
import { convert } from './build-expr';
import { exprEnv } from './build-env';
import type { State } from './build-state';
import type { Span } from './diagnostic';
import type { Side } from './parse-notation';

type SuchThat = Extract<Statement, { kind: 'such_that' }>;

const call = (tool: string, args: readonly ExprNode[], span: Span): ExprNode => ({
  kind: 'call',
  tool,
  args,
  selectors: [],
  span,
});

const bin = (
  op: 'add' | 'sub' | 'mul' | 'div',
  left: ExprNode,
  right: ExprNode,
  span: Span,
): ExprNode => ({
  kind: 'binary',
  op,
  left,
  right,
  span,
});

/** The number a side of the condition stands for, or undefined when solve cannot take it. */
function sideNode(side: Side): ExprNode | undefined {
  const p = 'pts' in side ? side.pts : [];
  const d = (i: number): ExprNode | undefined => {
    const [a, b] = [p[i], p[i + 1]];
    return a === undefined || b === undefined ? undefined : call('dist', [a, b], side.span);
  };
  const ang = (tool: string, i: number): ExprNode | undefined => {
    const [a, b, c] = [p[i], p[i + 1], p[i + 2]];
    return a === undefined || b === undefined || c === undefined
      ? undefined
      : call(tool, [a, b, c], side.span);
  };
  const two = (
    op: 'add' | 'mul' | 'div' | 'sub',
    x?: ExprNode,
    y?: ExprNode,
  ): ExprNode | undefined =>
    x === undefined || y === undefined ? undefined : bin(op, x, y, side.span);
  switch (side.t) {
    case 'seg':
      return d(0);
    case 'scaled':
      return two('mul', side.k, d(0));
    case 'ratio':
      return two('div', d(0), d(2));
    case 'prod':
      return two('mul', d(0), d(2));
    case 'sum':
      return two('add', d(0), d(2));
    case 'angle':
      return ang('angle', 0);
    case 'kangle':
      return two('mul', side.k, ang('angle', 0));
    case 'dangle':
      return side.n === undefined ? ang('dangle', 0) : two('mul', side.n, ang('dangle', 0));
    case 'form':
      return two(side.minus ? 'sub' : 'add', ang('angle', 0), ang('angle', 3));
    case 'num':
    case 'expr':
      return side.e;
    case 'dlines':
      return undefined;
    default:
      return assertNever(side, 'side');
  }
}

/** The node with every mention of the unknown point replaced by unknown(). */
function bind(e: ExprNode, unknown: string): ExprNode {
  switch (e.kind) {
    case 'name':
      return e.name === unknown ? call('unknown', [], e.span) : e;
    case 'call':
      return { ...e, args: e.args.map((a) => bind(a, unknown)) };
    case 'binary':
      return { ...e, left: bind(e.left, unknown), right: bind(e.right, unknown) };
    case 'neg':
      return { ...e, operand: bind(e.operand, unknown) };
    case 'pair':
      return { ...e, x: bind(e.x, unknown), y: bind(e.y, unknown) };
    case 'num':
    case 'str':
      return e;
    default:
      return e;
  }
}

/** A hint as written: a short exact decimal (sign as a negation). */
function hintNode(t: number, span: Span): ExprNode {
  const text = t.toFixed(6).replace(/\.?0+$/u, '');
  const n: ExprNode = { kind: 'num', text: text.replace('-', ''), span };
  return text.startsWith('-') && text !== '-0' ? { kind: 'neg', operand: n, span } : n;
}

/** The kernel call of a node, converted without leaving diagnostics. */
function probe(st: State, node: ExprNode): CallExpr | undefined {
  const n = st.diags.length;
  const conv = convert(node, exprEnv(st));
  st.diags.splice(n);
  return conv?.expr.kind === 'call' ? conv.expr : undefined;
}

/** The solve nodes of the statement, one per solution in the figure now; or undefined. */
export function solvePlan(
  st: State,
  s: SuchThat,
  carrier: ExprNode,
  unknown: string,
): { readonly nodes: readonly ExprNode[] } | undefined {
  if (s.condition.kind !== 'sides') return undefined;
  const { l, r } = s.condition;
  const [lhs, rhs] = [sideNode(l), sideNode(r)];
  if (lhs === undefined || rhs === undefined) return undefined;
  const span = s.span;
  const directed = l.t === 'dangle' || r.t === 'dangle';
  const one: ExprNode = { kind: 'num', text: '1', span };
  const node = (t: number): ExprNode =>
    call(
      'solve',
      [
        carrier,
        hintNode(t, span),
        bind(lhs, unknown),
        bind(rhs, unknown),
        ...(directed ? [one] : []),
      ],
      span,
    );
  const e = probe(st, node(0));
  const ctx = evalContextFor(st.doc);
  if (e === undefined || !ctx.ok) return { nodes: [node(0)] };
  const roots = solveParameters(st.doc, st.registry, ctx.ctx, e);
  if ('why' in roots || roots.length === 0) return { nodes: [node(0)] };
  return { nodes: roots.map((t) => node(t)) };
}

/** Why a condition is beyond solve, for the statement's error. */
export function unsolvable(s: SuchThat): string {
  return s.condition.kind === 'claim'
    ? `${s.condition.claim.kind}(…) is not a condition with a locus Geomira builds, and the solver takes equalities of two quantities`
    : 'the solver takes equalities of lengths, angles, ratios and numbers (∡(l, m) is not one)';
}
