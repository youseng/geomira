/**
 * How the GUI tools add objects (machine-build.ts decides which): named by names.ts, in the active
 * layer, through applyEdit; a construction the figure has already is reused, not repeated
 * (ADR-0029); several objects of one build are one history entry (ADR-0024). Internal.
 */
import type { DocumentEdit } from './edit';
import { sameConstruction } from '@geomira/kernel/construction-key';
import { exprKinds, objectKinds } from '@geomira/kernel/derived';
import type { DocObject, Document, Style } from '@geomira/kernel/document';
import type { Expr } from '@geomira/kernel/expr';
import type { Value } from '@geomira/kernel/value';
import { FloatField } from '@geomira/num/float-field';
import { toNumber } from '@geomira/num/rational';
import { alreadyMessage } from '@geomira/lang/same-construction';
import { applyEdit } from './edit';
import { preferredName } from './conventional-names';
import type { NameKind } from './names';
import { refuse, type EditResult } from './result';
import type { EditorEnv, EditorState } from './state';
import { withFields } from './style-fields';

function numberOf(v: number): Value<number> {
  return { kind: 'number', v };
}

export function valueKind(state: EditorState, def: Expr, env: EditorEnv): string | undefined {
  if (def.kind !== 'call' || !def.args.every((a) => a.kind === 'ref' || a.kind === 'lit'))
    return undefined;
  const args = def.args.map((a) =>
    a.kind === 'ref' ? state.values.values.get(a.id) : numberOf(toNumber(a.value)),
  );
  const vals = args.filter((v): v is Value<number> => v !== undefined);
  const r = env.registry.resolve(def.tool, vals);
  if (!r.ok || vals.length !== args.length) return undefined;
  return r.tool.compute(FloatField, vals, state.values.ctx).kind;
}

/**
 * The name kind of a new object: its static kind, or, when that is ambiguous (reflect(X, l)
 * is a point, a curve or a polygon), the kind of its value now.
 */
function nameKind(state: EditorState, def: Expr, env: EditorEnv, fallback: NameKind): NameKind {
  const kinds = exprKinds(def, objectKinds(state.doc, env.registry), env.registry);
  const known = (k: string | undefined): k is 'point' | 'line' | 'circle' | 'polygon' =>
    k === 'point' || k === 'line' || k === 'circle' || k === 'polygon';
  const k = kinds?.length === 1 ? kinds[0] : valueKind(state, def, env);
  return known(k) ? k : fallback;
}

function addEdit(
  state: EditorState,
  def: Expr,
  kind: NameKind,
  env: EditorEnv,
  wanted?: string,
  style?: Style,
): DocumentEdit {
  const name = preferredName(state.doc, nameKind(state, def, env, kind), wanted);
  const object = { name, def, layers: [state.activeLayer] };
  return { kind: 'add', object: style === undefined ? object : { ...object, style } };
}

/** "l is line(A, B) already; …": what reusing `objs` instead of adding them again says. */
export function alreadyThere(state: EditorState, objs: readonly DocObject[]): string {
  const names = (id: number) => state.doc.objects.find((o) => o.id === id)?.name;
  return objs.map((o) => alreadyMessage(o, names)).join('; ');
}

/**
 * Instead of adding objects that are the same constructions as `objs` (ADR-0029): selects
 * them; the result's id is the last one (a tool that goes on picks it) and its notice says
 * so. Nothing is added, so there is no history entry.
 */
function reuse(state: EditorState, objs: readonly DocObject[], env: EditorEnv): EditResult {
  const ids = objs.map((o) => o.id);
  const r = applyEdit(state, { kind: 'select', ids, mode: 'replace' }, env);
  const last = ids[ids.length - 1];
  if (!r.ok || last === undefined) return r;
  return { ...r, id: last, notice: alreadyThere(state, objs) };
}

/**
 * Adds `def` as a new object, or, when an object of the figure is the same construction
 * (line(B, A) for l = line(A, B); ADR-0029), reuses that one (see reuse).
 */
export function add(
  state: EditorState,
  def: Expr,
  kind: NameKind,
  env: EditorEnv,
  wanted?: string,
  style?: Style,
): EditResult {
  const same = sameConstruction(state.doc, def, env.registry);
  if (same === undefined)
    return applyEdit(state, addEdit(state, def, kind, env, wanted, style), env);
  // A reused object takes the fields of `style` it lacks, as ONE edit (ADR-0048: a measurement
  // made before and not shown is shown by the Distance or Angle tool).
  const want = style === undefined ? undefined : withFields(same.style, style);
  if (want === undefined) return reuse(state, [same], env);
  const r = applyEdit(state, { kind: 'style', id: same.id, style: want }, env);
  return r.ok ? reuse(r.state, [same], env) : r;
}

/**
 * Adds every definition as one batch (one history entry); names are chosen in turn. A
 * definition that is the same construction as an object of the figure is not added: that
 * object is reused (selected and named in the notice; ADR-0029); one that repeats an earlier
 * definition of the batch is left out.
 */
export function addAll(
  state: EditorState,
  defs: readonly Expr[],
  kind: NameKind,
  env: EditorEnv,
  want: (doc: Document, index: number) => string | undefined = () => undefined,
  before: readonly DocumentEdit[] = [],
): EditResult {
  const edits: DocumentEdit[] = [];
  const reused: DocObject[] = [];
  let probe = state;
  for (const e of before) {
    const r = applyEdit(probe, e, env);
    if (!r.ok) return refuse(state, r.reason);
    probe = r.state;
  }
  for (const [index, def] of defs.entries()) {
    const same = sameConstruction(probe.doc, def, env.registry);
    if (same !== undefined) {
      const old = state.doc.objects.some((o) => o.id === same.id);
      if (old && !reused.includes(same)) reused.push(same);
      continue;
    }
    const e = addEdit(probe, def, kind, env, want(probe.doc, index));
    const r = applyEdit(probe, e, env);
    if (!r.ok) return refuse(state, r.reason);
    probe = r.state;
    edits.push(e);
  }
  if (edits.length === 0) return reuse(state, reused, env);
  const [only] = edits;
  const names = edits.map((e) => (e.kind === 'add' ? e.object.name : '')).join(', ');
  const r =
    only !== undefined && edits.length === 1 && before.length === 0
      ? applyEdit(state, only, env)
      : applyEdit(
          state,
          { kind: 'batch', label: `add ${names}`, edits: [...before, ...edits] },
          env,
        );
  return r.ok && reused.length > 0 ? { ...r, notice: alreadyThere(state, reused) } : r;
}
