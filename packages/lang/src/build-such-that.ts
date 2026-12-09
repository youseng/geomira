/**
 * Builds a such-that statement (ADR-0087) as ordinary definitions, one per SOLUTION SLOT:
 *   - the plan (such-that-kinds.ts) names a condition tool, or curves to meet the carrier;
 *   - the slots are the call's branches, read from its branch shape: one (P), two
 *     (along(±) or orient(±)), or four (orient(±) × along(±)); when the carrier passes
 *     through a point where the condition is undefined (P on segment BC with ∠APB = θ: B),
 *     the slots are the pieces alone (the other common point by Vieta in the kernel), and an
 *     intersect with a curve through a carrier point takes other(X);
 *   - one name gives P when there is one slot, else P_1, P_2, …; or one name per slot;
 *   - selectors after the condition apply to every slot; a ranker (near, far_from) makes one P.
 * Without a carrier (locus mode) the statement defines the locus (loc_P, and loc_P_2 for a
 * second piece) and P on it at a fixed, deterministic place (on(loc_P, …)).
 * A condition that is none of the plan's forms is solved by solve (G1) when the carrier is
 * given (build-solve.ts); otherwise it is an error with the forms that are read.
 */
import type { CallExpr } from '@geomira/kernel/expr';
import type { BranchShape } from '@geomira/kernel/tool';
import type { Attr, ExprNode, NameRef, SelectorNode, Statement } from './ast';
import { branchShapes } from './branches';
import { convert } from './build-expr';
import { define } from './build-defs';
import { exprEnv } from './build-env';
import { wholeLine, type State } from './build-state';
import { error, type Span } from './diagnostic';
import { toolName } from './geomdraw';
import { planOf, type Plan } from './such-that-kinds';
import { solvePlan, unsolvable } from './build-solve';

type SuchThat = Extract<Statement, { kind: 'such_that' }>;

const FORMS =
  'PA = PE, PA = 3, PA = 2·PB, ∠APB = 45°, ∠PAB = ∠XYZ, ∡APB = ∡XYZ, ∡PAB = ∡PCD, dist(P, l) = 2, area(P, A, B) = 5, power(P, ω) = power(P, γ), PA ⟂ PB, A, P, X collinear, P, A, B, C concyclic, PA tangent ω';

/**
 * The unknown: the first target's name, or its stem (P for P_1) when the condition uses that,
 * or else the one name in the condition that is not yet defined (X, Y on BC such that ∠APB = …).
 */
function unknownOf(st: State, s: SuchThat): string {
  const first = s.targets[0]?.name ?? 'P';
  const stem = first.replace(/_[0-9]+$/u, '');
  const mentioned = conditionText(s);
  if (mentioned.includes(first)) return first;
  if (mentioned.includes(stem)) return stem;
  const fresh = [...new Set(mentioned.filter((n) => !st.ids.has(n)))];
  return fresh.length === 1 && fresh[0] !== undefined ? fresh[0] : stem;
}

/** The names the condition mentions (for choosing the unknown). */
function conditionText(s: SuchThat): string[] {
  const out: string[] = [];
  const walk = (e: ExprNode): void => {
    if (e.kind === 'name') out.push(e.name);
    else if (e.kind === 'call') e.args.forEach(walk);
    else if (e.kind === 'binary') [e.left, e.right].forEach(walk);
    else if (e.kind === 'neg') walk(e.operand);
    else if (e.kind === 'pair') [e.x, e.y].forEach(walk);
  };
  if (s.condition.kind === 'claim') s.condition.claim.args.forEach(walk);
  else
    for (const side of [s.condition.l, s.condition.r]) {
      if ('pts' in side) side.pts.forEach(walk);
      if ('e' in side) walk(side.e);
      if ('k' in side) walk(side.k);
    }
  return out;
}

function kindOf(st: State, name: string): 'point' | 'line' | 'circle' | 'other' | undefined {
  const id = st.ids.get(name);
  const kinds = id === undefined ? undefined : st.staticKinds.get(id);
  if (kinds === undefined) return undefined;
  if (kinds.every((k) => k === 'point')) return 'point';
  if (kinds.every((k) => k === 'line')) return 'line';
  if (kinds.every((k) => k === 'circle')) return 'circle';
  return 'other';
}

/** The point names that define the carrier (segment BC: B, C), when it is such a call. */
function carrierPoints(st: State, carrier: ExprNode): string[] {
  const tools = ['segment', 'ray', 'line', 'circle', 'circumcircle'];
  if (carrier.kind === 'call' && tools.includes(carrier.tool))
    return carrier.args.flatMap((a) => (a.kind === 'name' ? [a.name] : []));
  if (carrier.kind !== 'name') return [];
  const id = st.ids.get(carrier.name);
  const def = st.doc.objects.find((o) => o.id === id)?.def;
  if (def?.kind !== 'call' || !tools.includes(def.tool)) return [];
  const names = new Map(st.doc.objects.map((o) => [o.id, o.name]));
  return def.args.flatMap((a) => (a.kind === 'ref' ? [names.get(a.id) ?? ''] : []));
}

/** The kernel call of a node, converted without leaving diagnostics (define reports them). */
function probe(st: State, node: ExprNode): CallExpr | undefined {
  const n = st.diags.length;
  const conv = convert(node, exprEnv(st));
  st.diags.splice(n);
  return conv?.expr.kind === 'call' ? conv.expr : undefined;
}

type Slot = readonly SelectorNode[];

const low = (kind: 'along' | 'orient', sign: 1 | -1, span: Span): SelectorNode => ({
  kind,
  sign,
  span,
});

/** The slots of a branch shape (through: the pieces alone). */
function slotsOf(shape: BranchShape | undefined, through: boolean, span: Span): Slot[] {
  if (shape === undefined || shape.candidates === 1) return [[]];
  if (shape.candidates === 4) {
    if (through) return [[low('orient', 1, span)], [low('orient', -1, span)]];
    return [1, -1].flatMap((o) =>
      [1, -1].map((a) => [
        low('orient', o === 1 ? 1 : -1, span),
        low('along', a === 1 ? 1 : -1, span),
      ]),
    );
  }
  if (through) return [[]];
  const l = shape.low === 'none' ? 'along' : shape.low;
  return [[low(l, 1, span)], [low(l, -1, span)]];
}

interface Built {
  readonly nodes: readonly ExprNode[];
}

/** The call nodes of every slot of the plan on the carrier. */
function slotNodes(st: State, plan: Plan, carrier: ExprNode, span: Span): Built | undefined {
  const on = carrierPoints(st, carrier);
  const shapeOf = (node: ExprNode): BranchShape | undefined => {
    const e = probe(st, node);
    return e === undefined
      ? undefined
      : branchShapes(e, (id) => st.staticKinds.get(id), st.registry)?.[0];
  };
  if (plan.kind === 'tool') {
    const node: ExprNode = {
      kind: 'call',
      tool: plan.tool,
      args: [carrier, ...plan.args],
      selectors: [],
      span,
    };
    const at = plan.exclude.find((x) => on.includes(x));
    const shape = shapeOf(node);
    // One piece through an excluded point X on the carrier (∡APB with B on BC): one solution
    // besides X, which is at distance 0 from X, so far_from(X) always takes the solution.
    const farFrom: SelectorNode | undefined =
      at === undefined
        ? undefined
        : { kind: 'far_from', args: [{ kind: 'name', name: at, span }], span };
    const slots =
      plan.tool === 'angle_from' && shape?.candidates === 2
        ? slotsOf(shape, false, span)
        : farFrom !== undefined && shape?.candidates === 2
          ? [[farFrom]]
          : slotsOf(shape, at !== undefined, span);
    return { nodes: slots.map((sel) => ({ ...node, selectors: sel })) };
  }
  const nodes: ExprNode[] = [];
  for (const curve of plan.curves) {
    const node: ExprNode = {
      kind: 'call',
      tool: 'intersect',
      args: [carrier, curve],
      selectors: [],
      span,
    };
    const X = plan.through.find((x) => on.includes(x));
    if (X !== undefined) {
      const other: SelectorNode = { kind: 'other', args: [{ kind: 'name', name: X, span }], span };
      nodes.push({ ...node, selectors: [other] });
      continue;
    }
    for (const sel of slotsOf(shapeOf(node), false, span)) nodes.push({ ...node, selectors: sel });
  }
  return { nodes };
}

const RANKERS: readonly string[] = ['near', 'far_from'];

/** The names of n slots: P alone, P_1…P_n from one name, or one name each. */
function namesOf(st: State, s: SuchThat, n: number): NameRef[] | undefined {
  const [first] = s.targets;
  if (first === undefined) return undefined;
  if (s.targets.length === n) return [...s.targets];
  if (s.targets.length === 1) {
    if (n === 1) return [first];
    return Array.from({ length: n }, (_, i) => ({
      name: `${first.name}_${String(i + 1)}`,
      span: first.span,
    }));
  }
  st.diags.push(
    error(
      s.span,
      `this condition has ${String(n)} solution${n === 1 ? '' : 's'} on this object: write one name or ${String(n)}`,
      `write ${first.name} on … such that … (named ${first.name}_1, ${first.name}_2, …)`,
    ),
  );
  return undefined;
}

/** Defines the nodes under the names, as one line. */
function defineAll(
  st: State,
  s: SuchThat,
  nodes: readonly ExprNode[],
  line: number,
): number | undefined {
  const names = namesOf(st, s, nodes.length);
  if (names === undefined) {
    for (const t of s.targets) st.failed.set(t.name, line);
    return undefined;
  }
  return wholeLine(
    st,
    names.map((n) => n.name),
    line,
    () => {
      const ids = names.map((t, i) => {
        const node = nodes[i];
        return node === undefined ? undefined : define(st, t, node, [], line);
      });
      return ids.find((id) => id !== undefined);
    },
  );
}

/** The plan, or why there is none. */
function planFor(st: State, s: SuchThat, unknown: string): Plan | undefined {
  return planOf(s.condition, { unknown, kindOf: (n) => kindOf(st, n) }, (t) =>
    toolName(t, st.registry),
  );
}

/** `P on X such that …` / `P such that …`: the first id built, or undefined. */
export function suchThatStatement(st: State, s: SuchThat, line: number): number | undefined {
  st.line = line;
  const unknown = unknownOf(st, s);
  if (!conditionText(s).includes(unknown)) {
    st.diags.push(
      error(
        s.span,
        `the condition does not mention ${unknown}`,
        `write a condition on ${unknown}, e.g. ${unknown}A = ${unknown}B`,
      ),
    );
    for (const t of s.targets) st.failed.set(t.name, line);
    return undefined;
  }
  if (st.ids.has(unknown) && !s.targets.some((t) => t.name === unknown && !st.ids.has(t.name))) {
    st.diags.push(
      error(
        s.span,
        `${unknown} is already defined: the unknown point needs a new name`,
        `write a new name, e.g. ${unknown}' on … such that …`,
      ),
    );
    for (const t of s.targets) st.failed.set(t.name, line);
    return undefined;
  }
  const plan = planFor(st, s, unknown);
  if (s.carrier === undefined) return locusStatement(st, s, plan, unknown, line);
  const carrier = s.carrier;
  const built =
    plan === undefined ? solvePlan(st, s, carrier, unknown) : slotNodes(st, plan, carrier, s.span);
  if (built === undefined) {
    if (plan === undefined && !st.diags.some((d) => d.line === line))
      st.diags.push(
        error(
          s.span,
          `this condition is not one Geomira can solve: ${unsolvable(s)}`,
          `write one of: ${FORMS}`,
        ),
      );
    for (const t of s.targets) st.failed.set(t.name, line);
    return undefined;
  }
  const ranker = s.selectors.some((x) => RANKERS.includes(x.kind));
  const nodes = ranker
    ? [withSelectors(built.nodes[0], s.selectors, true)]
    : built.nodes.map((n) => withSelectors(n, s.selectors, false));
  return defineAll(
    st,
    s,
    nodes.flatMap((n) => (n === undefined ? [] : [n])),
    line,
  );
}

/** A slot node with the statement's selectors (a ranker: the low-level ones dropped). */
function withSelectors(
  node: ExprNode | undefined,
  sels: readonly SelectorNode[],
  ranker: boolean,
): ExprNode | undefined {
  if (node?.kind !== 'call') return node;
  const keep = ranker ? node.selectors.filter((x) => x.kind === 'other') : node.selectors;
  return { ...node, selectors: [...keep, ...sels] };
}

/** Locus mode: loc_P (and loc_P_2), then P on loc_P. */
function locusStatement(
  st: State,
  s: SuchThat,
  plan: Plan | undefined,
  unknown: string,
  line: number,
): number | undefined {
  const target = s.targets[0];
  if (plan === undefined || target === undefined || s.targets.length !== 1) {
    st.diags.push(
      error(
        s.span,
        plan === undefined
          ? 'the locus of this condition is not a line or a circle Geomira builds'
          : 'locus mode places one point: write one name',
        plan === undefined
          ? `write ${unknown} on <object> such that … (the solver finds the points), or one of: ${FORMS}`
          : `write ${unknown} such that …`,
      ),
    );
    for (const t of s.targets) st.failed.set(t.name, line);
    return undefined;
  }
  const span = s.span;
  const pieces: ExprNode[] =
    plan.kind === 'curves'
      ? [...plan.curves]
      : twoPieces(st, plan, span)
        ? [1, -1].map((o) => ({
            kind: 'call',
            tool: plan.tool,
            args: plan.args,
            selectors: [low('orient', o === 1 ? 1 : -1, span)],
            span,
          }))
        : [{ kind: 'call', tool: plan.tool, args: plan.args, selectors: [], span }];
  const locNames = pieces.map((_, i) => ({
    name: i === 0 ? `loc_${unknown}` : `loc_${unknown}_${String(i + 1)}`,
    span: target.span,
  }));
  const glider: ExprNode = {
    kind: 'call',
    tool: 'on',
    args: [{ kind: 'name', name: `loc_${unknown}`, span }, ...gliderArgs(plan, span)],
    selectors: [],
    span,
  };
  return wholeLine(st, [...locNames.map((n) => n.name), target.name], line, () => {
    const ids = pieces.map((p, i) => {
      const n = locNames[i];
      // The locus is drawn dashed: a construction line, not a given of the figure.
      const dashed: Attr = {
        key: 'dash',
        values: [{ text: 'dashed', kind: 'word', minus: false, span }],
        span,
      };
      return n === undefined ? undefined : define(st, n, p, [dashed], line);
    });
    define(st, target, glider, [], line);
    return ids.find((id) => id !== undefined);
  });
}

function twoPieces(st: State, plan: Extract<Plan, { kind: 'tool' }>, span: Span): boolean {
  const e = probe(st, { kind: 'call', tool: plan.tool, args: plan.args, selectors: [], span });
  const shapes =
    e === undefined ? undefined : branchShapes(e, (id) => st.staticKinds.get(id), st.registry);
  return shapes !== undefined && shapes.length > 0;
}

const CIRCLE_TOOLS: readonly string[] = ['at_distance', 'in_ratio', 'sq_sum', 'at_power', 'circle'];

/**
 * A fixed, deterministic place on the locus (ADR-0087): inside an arc for every angle θ, and
 * away from the special places (an arc's midpoint, a line's base point).
 */
function gliderArgs(plan: Plan, span: Span): ExprNode[] {
  const num = (text: string): ExprNode => ({ kind: 'num', text, span });
  const t =
    plan.kind === 'tool' ? plan.tool : plan.curves[0]?.kind === 'call' ? plan.curves[0].tool : '';
  if (t === 'sees' && plan.kind === 'tool') {
    const theta = plan.args[2];
    const deg = theta?.kind === 'num' ? Number.parseFloat(theta.text.replace('°', '')) : Number.NaN;
    if (plan.args.length === 3 && deg > 0 && deg < 180) {
      // 37% of the way along the arc (its span is 360° − 2θ): not its midpoint, where PA = PB.
      const a = ((37 * (180 - deg)) / 100) * (Math.PI / 180);
      return [num(Math.cos(a).toFixed(4)), num(Math.sin(a).toFixed(4))];
    }
    return [num('4'), num('1')];
  }
  if (t === 'dsees') return [num('1'), num('1')];
  if (CIRCLE_TOOLS.includes(t)) return [num('30')];
  return [num(t === 'angle_from' ? '1/2' : '1/3')];
}
