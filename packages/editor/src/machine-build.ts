/**
 * What a GUI tool builds once its picks are complete (machine.ts runs the picks). Every
 * object is added through applyEdit (history, invariants, derived layers), in the active
 * layer, named by names.ts. A tool that builds several objects (both tangents from a point,
 * every new intersection of two curves) adds them as ONE batch: one history entry, undone
 * together (ADR-0024).
 */
import { constructionFacts } from '@geomira/discovery/construction';
import { call, ref, type Expr } from '@geomira/kernel/expr';
import { onConicSign } from '@geomira/kernel/conic';
import { requireOnCircle } from '@geomira/kernel/incidence';
import type { Value, Vec } from '@geomira/kernel/value';
import { assertNever } from '@geomira/num/assert';
import { FloatField } from '@geomira/num/float-field';
import { pointsCoincide } from '@geomira/scene/coincide';
import { chooseSelectors } from './choice';
import { focusPoints } from './machine-focus';
import { commonTangents } from './machine-tangents';
import { add, addAll, valueKind } from './machine-add';
import { atInfinity, infinityIntersections } from './machine-infinity';
import { applyEdit } from './edit';
import { conventionalName } from './conventional-names';
import { descriptiveName, wantedName, type Description } from './descriptive-names';
import { freshName, type NameKind } from './names';
import { done, refuse, type EditResult } from './result';
import { localResponses } from './robust';
import type { EditorEnv, EditorState } from './state';
import { idleTool, type ToolState } from './tool-state';
import { claimArgs, typedKey } from './claim-tool';
import { missingCommands, ownCalls, ownEnv, resultName } from './own-tool';
import { TYPE_IN_BOX, typedValue, type ToolUI } from './tool-ui';

export { add } from './machine-add';

/** The idle tool after a build: no picks; the claim kind and the typed number stay. */
export function reset(state: EditorState): ToolState {
  const t = state.toolState;
  return idleTool(t.claimKind, t.value, t.typed, t.mapOnly === true, t.own);
}

export function withTool(r: EditResult, ts: ToolState): EditResult {
  return r.ok ? { ...r, state: { ...r.state, toolState: ts } } : r;
}

/** Reuse a current point only when its incidence with both curves follows from definitions. */
function pointAt(
  state: EditorState,
  at: Vec<number>,
  curves: readonly number[],
  follows: ReturnType<typeof constructionFacts>,
): boolean {
  for (const [id, v] of state.values.values)
    if (
      v.kind === 'point' &&
      pointsCoincide(v, at, state.values.ctx) &&
      curves.every((curve) => follows('on', id, curve))
    )
      return true;
  return false;
}

/**
 * Every branch of a branchable call: for intersect, each common point not already incident by
 * construction (a known point makes the other `other(P)`, tier 1 of the GUI choice); for
 * tangent_from, both tangents. Each is written with the selectors of the GUI choice for its
 * candidate (SPEC §7), so each keeps its branch when the figure moves (ADR-0024).
 */
function branches(
  state: EditorState,
  tool: 'intersect' | 'tangent_from',
  args: readonly number[],
  kind: NameKind,
  env: EditorEnv,
): EditResult {
  const decider = tool === 'tangent_from' ? 'tangent_point' : tool;
  const vals = args.map((id) => state.values.values.get(id));
  const known = vals.filter((v): v is Value<number> => v !== undefined);
  const spec = env.registry.get(decider);
  if (spec?.candidates === undefined || known.length !== vals.length)
    return refuse(state, 'an object is gone');
  const cands = spec
    .candidates(FloatField, known, state.values.ctx)
    .flatMap((v) => (v.kind === 'point' ? [{ x: v.x, y: v.y }] : []));
  if (cands.length === 0)
    return refuse(
      state,
      tool === 'intersect'
        ? 'the curves do not meet here'
        : `the point is inside the ${known[1]?.kind === 'conic' ? 'conic' : 'circle'}: there is no tangent from it`,
    );
  const follows = tool === 'intersect' ? constructionFacts(state.doc, env.registry) : undefined;
  const fresh =
    follows === undefined ? cands : cands.filter((c) => !pointAt(state, c, args, follows));
  if (fresh.length === 0)
    return refuse(state, 'every intersection of these curves is a point already');
  const defs: Expr[] = [];
  const missed: string[] = [];
  const notes: string[] = [];
  for (const at of fresh) {
    const ch = chooseSelectors(state.doc, state.values, env.registry, tool, args, at);
    // Two candidates: every one must be singled out (as before); more (conic ∩ conic,
    // ADR-0043): those that can be are built and the others named in the notice.
    if (!ch.ok && cands.length <= 2) return refuse(state, ch.reason);
    if (ch.ok) defs.push(call(tool, args.map(ref), ch.selectors));
    else missed.push(ch.reason);
    if (ch.ok && ch.note !== undefined) notes.push(ch.note);
  }
  if (defs.length === 0) return refuse(state, missed[0] ?? 'nothing to build');
  const r = addAll(state, defs, kind, env, (doc) =>
    tool === 'tangent_from' ? descriptiveName(doc, TANGENT, [nameOf(state, args[0])]) : undefined,
  );
  const said = [
    ...(missed.length === 0
      ? []
      : [
          `${String(defs.length)} of ${String(fresh.length)} intersections built; the others: ${missed[0] ?? ''}`,
        ]),
    ...notes.slice(0, 1),
  ];
  if (!r.ok || said.length === 0) return r;
  const notice = said.join('; ');
  return { ...r, notice: r.notice === undefined ? notice : `${notice}; ${r.notice}` };
}

function intersections(state: EditorState, picks: readonly number[], env: EditorEnv) {
  const [a, b] = picks;
  const [va, vb] = [state.values.values.get(a ?? -1), state.values.values.get(b ?? -1)];
  if (a === undefined || b === undefined || va === undefined || vb === undefined)
    return refuse(state, 'pick two curves');
  const put = (s: EditorState, defs: readonly Expr[]) => addAll(s, defs, 'point', env);
  const inf = infinityIntersections(state, a, b, [va, vb], env, put);
  if (inf !== undefined) return inf;
  const r = env.registry.resolve('intersect', [va, vb]);
  if (!r.ok) return refuse(state, r.reason);
  if (r.signature.branch !== undefined && r.signature.branch.candidates > 1)
    return branches(state, 'intersect', [a, b], 'point', env);
  // One common point at most (two lines): parallel lines meet at their point at infinity
  // (ADR-0042, Run 16a's queue); lines that do not meet here (segments whose ranges miss) are
  // refused, as curves are, rather than adding an Undefined point.
  const p = r.tool.compute(FloatField, [va, vb], state.values.ctx);
  if (p.kind === 'ideal_point') return atInfinity(state, a, b, env, put);
  if (p.kind !== 'point') return refuse(state, 'the curves do not meet here');
  return add(state, call('intersect', [ref(a), ref(b)]), 'point', env);
}

/** The tangent at A, and the tangents from A, are t_A (ADR-0050). */
const TANGENT: Description = { prefix: 't', picks: 'first' };

function nameOf(state: EditorState, id: number | undefined): string | undefined {
  return state.doc.objects.find((o) => o.id === id)?.name;
}

function tangent(state: EditorState, picks: readonly number[], env: EditorEnv): EditResult {
  const [p, c] = picks;
  const [P, C] = [state.values.values.get(p ?? -1), state.values.values.get(c ?? -1)];
  const oval = (v: Value<number> | undefined) => v?.kind === 'circle' || v?.kind === 'conic';
  // Two curves (ADR-0045, the tool's second curve pick): their common tangents.
  if (p !== undefined && c !== undefined && oval(P) && oval(C))
    return commonTangents(state, [p, c], env, (s, defs) => addAll(s, defs, 'line', env));
  if (p === undefined || c === undefined || P?.kind !== 'point')
    return refuse(state, 'pick a point and a circle or a conic');
  if (C?.kind !== 'circle' && C?.kind !== 'conic')
    return refuse(state, 'pick a point and a circle or a conic');
  // A conic (ADR-0042): on it as the kernel decides it (the incidence length with the band).
  const on =
    C.kind === 'circle'
      ? requireOnCircle(FloatField, P, C, state.values.ctx, 'tangent') === undefined
      : onConicSign(FloatField, C, P, state.values.ctx) === 0;
  if (!on) return branches(state, 'tangent_from', [p, c], 'line', env);
  if (!tangentStays(state, p, c, env)) {
    const name = (id: number) => state.doc.objects.find((o) => o.id === id)?.name ?? '?';
    return refuse(
      state,
      `${name(p)} is on ${name(c)} only by coincidence: its tangent would be lost as soon as ` +
        `the figure moves (put the point on the ${C.kind} with "Point on object" first)`,
    );
  }
  const wanted = descriptiveName(state.doc, TANGENT, [nameOf(state, p)]);
  return add(state, call('tangent', [ref(p), ref(c)]), 'line', env, wanted);
}

/**
 * Whether tangent(P, c) stays defined in each figure of the local responses (each free input
 * moved by one local deviation), as the kernel's compute decides: P is on c by construction,
 * not by coincidence (the check ADR-0027 item 5 gave other(P) in choice.ts).
 */
function tangentStays(state: EditorState, p: number, c: number, env: EditorEnv): boolean {
  const spec = env.registry.get('tangent');
  if (spec === undefined) return false;
  const ctx = state.values.ctx;
  return localResponses(state.doc, state.values.values, env.registry, ctx).every((r) => {
    const [P, C] = [r.get(p), r.get(c)];
    return (
      P !== undefined && C !== undefined && spec.compute(FloatField, [P, C], ctx).kind === 'line'
    );
  });
}

function callBuild(
  state: EditorState,
  tool: ToolUI,
  b: Extract<ToolUI['build'], { kind: 'call' }>,
  picks: readonly number[],
  env: EditorEnv,
): EditResult {
  const names = picks.map((id) => nameOf(state, id));
  const value =
    tool.value === undefined ? undefined : typedValue(tool.value, state.toolState.value);
  if (typeof value === 'string') return refuse(state, value);
  const conventional =
    tool.id === 'kimberling' && value?.kind === 'lit'
      ? `X_${String(value.value.num)}`
      : conventionalName(b.prefer, names[0]);
  const wanted = wantedName(state.doc, conventional, b.describe, names);
  const args = [...picks.map(ref), ...(value === undefined ? [] : [value])];
  const def = call(b.tool, args);
  // Ask the kernel before creating an object. A refusal keeps the previous
  // picks and rolls back a provisional point made by the same click.
  if (tool.id === 'second_intersection') {
    const result = valueKind(state, def, env);
    if (result === undefined)
      return refuse(state, 'Choose two circles, or a line and a circle or conic.');
    if (result !== 'point' && result !== 'ideal_point')
      return refuse(
        state,
        'Choose a point on both curves. The second intersection must be in range.',
      );
  }
  // A map tool that builds the map alone (reflect(l)) names it as a transformation.
  const kind = tool.map === true && state.toolState.mapOnly === true ? 'transform' : b.name;
  return add(state, def, kind, env, wanted, b.style);
}

/** The own tool (own-tool.ts): its definition joins the figure if need be, then every result. */
function ownBuild(state: EditorState, picks: readonly number[], env: EditorEnv): EditResult {
  const { own } = state.toolState;
  const calls = ownCalls(state, picks);
  if (own === undefined || typeof calls === 'string')
    return refuse(state, typeof calls === 'string' ? calls : 'this tool is gone');
  const missing = missingCommands(state.doc, own);
  if (typeof missing === 'string') return refuse(state, missing);
  return addAll(
    state,
    calls.map((c) => c.def),
    'number',
    ownEnv(state, env),
    // A name that is taken does not take the name of another result.
    (doc, i) => resultName(doc, calls, i, own.name),
    missing.map((def) => ({ kind: 'setCommand', def })),
  );
}

/** Builds the tool's object(s) from complete picks, in the order of the tool's steps. */
export function build(
  state: EditorState,
  tool: ToolUI,
  picks: readonly number[],
  env: EditorEnv,
  groups: readonly (readonly number[])[] = picks.map((id) => [id]),
): EditResult {
  const b = tool.build;
  switch (b.kind) {
    case 'none':
      return done({ ...state, toolState: reset(state) });
    case 'call':
      return withTool(callBuild(state, tool, b, picks, env), reset(state));
    case 'own':
      return withTool(ownBuild(state, picks, env), reset(state));
    case 'claim': {
      const ts = state.toolState;
      const args = claimArgs(ts.claimKind, groups, ts.value, ts.typed[typedKey(tool, ts, 1)]);
      if (typeof args === 'string') return refuse(state, args);
      const claim = { kind: ts.claimKind, args };
      return withTool(applyEdit(state, { kind: 'addClaim', claim }, env), reset(state));
    }
    case 'derivedLayer': {
      const [t] = picks;
      if (t === undefined) return refuse(state, 'pick a transformation');
      const spec = { name: freshName(state.doc, 'layer'), transform: t, source: state.activeLayer };
      return withTool(applyEdit(state, { kind: 'addDerivedLayer', spec }, env), reset(state));
    }
    case 'intersection':
      return withTool(intersections(state, picks, env), reset(state));
    case 'focus':
      return withTool(focusPoints(state, picks, env), reset(state));
    case 'tangent':
      return withTool(tangent(state, picks, env), reset(state));
    case 'textBox':
      return refuse(state, TYPE_IN_BOX);
    case 'text':
      // The anchor is picked; the string comes as a `text` input.
      return done({ ...state, toolState: { ...state.toolState, picks, slots: [0] } });
    default:
      return assertNever(b, 'tool build');
  }
}
