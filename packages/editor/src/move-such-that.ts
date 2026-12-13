import type { DocObject, Document } from '@geomira/kernel/document';
import { evaluateFrom, type Evaluation } from '@geomira/kernel/evaluate';
import { evalContextFor } from '@geomira/kernel/context';
import { addProbes, closureOf, truncate } from '@geomira/claims/probes';
import { checkAssumption, comparisonDim } from '@geomira/claims/hypotheses';
import { call, refsOf } from '@geomira/kernel/expr';
import { positionLiteral } from '@geomira/kernel/condition';
import type { Value, Vec } from '@geomira/kernel/value';
import { FloatField } from '@geomira/num/float-field';
import { compileMoveCondition, type MoveCondition } from '@geomira/lang/move-condition';
import type { EditorEnv, EditorState } from './state';
import { applyEdit } from './edit';
import { refuse, type EditResult } from './result';
import { lockOf } from './locked';
import { isFreePoint } from './drag';
import { moveCountError } from './move-config';
import { withinMoveTolerance, type Sample } from './move-refine';
export { MAX_MOVE_CONDITIONS, MOVE_DECIMALS } from './move-config';
export { refineMove } from './move-refine';
export { scanMove, type MovePlot } from './move-scan';

export function movablePoints(doc: Document): DocObject[] {
  return doc.objects.filter(
    (o) => o.managedBy === undefined && isFreePoint(o.def) && !lockOf(doc, o),
  );
}
export interface MoveProblem {
  source: Document;
  id: number;
  start: Vec<number>;
  sample: Sample;
  current: (values: Evaluation<number>, doc: Document) => (number | null)[];
}
function residual(
  kind: MoveCondition['kind'],
  a?: Value<number>,
  b?: Value<number>,
): number | null {
  let left: number, right: number;
  if (kind === 'circle' && a?.kind === 'point' && b?.kind === 'circle' && b.arc === null) {
    left = Math.hypot(a.x - b.c.x, a.y - b.c.y);
    right = Math.sqrt(b.r2);
  } else if (kind === 'equality' && a?.kind === 'number' && b?.kind === 'number') {
    left = a.v;
    right = b.v;
  } else return null;
  const scale = Math.max(1, Math.min(Math.abs(left), Math.abs(right)));
  const r = (left - right) / scale;
  return Number.isFinite(r) ? r : null;
}
function coordinates(p: Vec<number>) {
  return call('point', [positionLiteral(p.x), positionLiteral(p.y)]);
}

function measurements(conditions: MoveCondition[], doc: Document) {
  const exprs = conditions.flatMap((c) => c.sides);
  const rules = doc.assumptions.map((a) => {
    const offset = exprs.length;
    exprs.push(...a.args);
    const dim = comparisonDim(a.args);
    return { a, offset, dim: dim.ok ? dim.dim : ('number' as const) };
  });
  function read(v: Evaluation<number>, ids: readonly number[]) {
    const args = ids.map((id) => v.values.get(id));
    for (const { a, offset, dim } of rules) {
      const values = args.slice(offset, offset + a.args.length);
      if (
        !values.every(
          (x): x is Value<number> => !!x && x.kind !== 'undefined' && x.kind !== 'inexact',
        ) ||
        checkAssumption(a.kind, values, dim, v.ctx) !== 'holds'
      )
        return conditions.map(() => null);
    }
    return conditions.map((c, i) => residual(c.kind, args[2 * i], args[2 * i + 1]));
  }
  return { exprs, read };
}

/** Sample only the dependency closure of the measurements and hypotheses. The figure scale
 * always comes from the full original construction with its candidate point moved. */
function probes(state: EditorState, env: EditorEnv, id: number, conditions: MoveCondition[]) {
  const { doc, values } = state;
  const { exprs, read } = measurements(conditions, doc);
  const probed = addProbes(doc, exprs);
  const required = truncate(probed.doc, closureOf(probed.doc, [...probed.ids, id]));
  const base = evaluateFrom(values, required, env.registry, FloatField, values.ctx, probed.ids);
  const current = (v: Evaluation<number>, actual: Document) => {
    const check = addProbes(actual, exprs);
    return read(evaluateFrom(v, check.doc, env.registry, FloatField, v.ctx, check.ids), check.ids);
  };
  const sample: Sample = (p) => {
    if (!Number.isFinite(p.x) || !Number.isFinite(p.y)) return conditions.map(() => null);
    const def = coordinates(p);
    const move = (d: Document) => ({
      ...d,
      objects: d.objects.map((o) => (o.id === id ? { ...o, def } : o)),
    });
    const ctx = evalContextFor(move(doc));
    return ctx.ok
      ? read(
          evaluateFrom(base, move(required), env.registry, FloatField, ctx.ctx, [id]),
          probed.ids,
        )
      : conditions.map(() => null);
  };
  return { sample, current };
}
export function prepareMove(
  state: EditorState,
  env: EditorEnv,
  id: number,
  lines: readonly string[],
): MoveProblem | string {
  const { doc, values } = state;
  const target = movablePoints(doc).find((o) => o.id === id);
  const start = values.values.get(id);
  if (!target || start?.kind !== 'point') return 'Choose an unlocked free point.';
  const reason = moveCountError(lines.length);
  if (reason) return reason;
  const conditions: MoveCondition[] = [];
  for (const [index, line] of lines.entries()) {
    const c = line.trim() ? compileMoveCondition(doc, env.registry, line) : 'Enter a condition.';
    if (typeof c === 'string')
      return lines.length === 1 ? c : 'Condition ' + String(index + 1) + ' · ' + c;
    conditions.push(c);
  }
  const refs = conditions.flatMap((c) => c.sides.flatMap(refsOf));
  if (!closureOf(doc, refs).has(id)) return 'The conditions do not depend on ' + target.name + '.';
  return { source: doc, id, start, ...probes(state, env, id, conditions) };
}

/** Rechecks the real edited figure, including branch rebinding, before returning one undoable move. */
export function applyMove(
  state: EditorState,
  env: EditorEnv,
  p: MoveProblem,
  at: Vec<number>,
): EditResult {
  if (state.doc !== p.source || state.drag)
    return refuse(state, 'The figure changed. Search again.');
  if (!withinMoveTolerance(p.sample(at)))
    return refuse(state, 'This position does not satisfy the conditions.');
  const edit = applyEdit(state, { kind: 'redefine', id: p.id, def: coordinates(at) }, env);
  if (!edit.ok) return edit;
  const residuals = p.current(edit.state.values, edit.state.doc);
  if (!withinMoveTolerance(residuals))
    return refuse(state, 'The reconstructed figure does not satisfy the conditions.');
  const finished =
    edit.state.tool === 'move_such_that'
      ? applyEdit(edit.state, { kind: 'tool', tool: 'move' }, env)
      : edit;
  if (!finished.ok) return refuse(state, finished.reason);
  const name = state.doc.objects.find((o) => o.id === p.id)?.name ?? 'point';
  return {
    ...finished,
    notice:
      'Moved ' +
      name +
      '. Scaled residuals ' +
      residuals.map((r) => r?.toExponential(2)).join(', ') +
      '.',
  };
}
