import type { DocObject, Document } from '@geomira/kernel/document';
import { evaluateFrom, type Evaluation } from '@geomira/kernel/evaluate';
import { evalContextFor } from '@geomira/kernel/context';
import { circleGap, requireOnCircle } from '@geomira/kernel/incidence';
import { addProbes, closureOf, truncate } from '@geomira/claims/probes';
import { checkAssumption, comparisonDim } from '@geomira/claims/hypotheses';
import { call, refsOf, type Expr } from '@geomira/kernel/expr';
import { positionLiteral } from '@geomira/kernel/condition';
import type { Circle, Value, Vec } from '@geomira/kernel/value';
import { FloatField } from '@geomira/num/float-field';
import { MOVE_RESIDUAL, type ToleranceContext } from '@geomira/num/tolerance';
import { compileMoveCondition, type MoveCondition } from '@geomira/lang/move-condition';
import type { EditorEnv, EditorState } from './state';
import { applyEdit } from './edit';
import { refuse, type EditResult } from './result';
import { lockOf } from './locked';
import { isFreePoint } from './drag';
import { moveCountError } from './move-config';
import { comparison, equalityResidual } from './move-units';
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
/** A nearly collinear circumcircle has a remote centre. Use the chord from its
 * known anchor Q to compute the signed power (P−Q)·(P+Q−2O) without subtracting
 * two enormous squared radii. Keep the scale local and check kernel incidence
 * before reporting or accepting a root, including after the editor rebuild. */
function circleResidual(p: Vec<number>, c: Circle<number>, ctx: ToleranceContext): number | null {
  const d = Math.hypot(p.x - c.c.x, p.y - c.c.y);
  const r = Math.sqrt(c.r2);
  if (!Number.isFinite(d * d) || !(r > 0)) return null;
  const scale = Math.max(1, Math.min(d, r, ctx.scale));
  let value: number;
  if (c.anchor) {
    const dx = p.x - c.anchor.x,
      dy = p.y - c.anchor.y;
    const x = dx * (dx + 2 * (c.anchor.x - c.c.x));
    const y = dy * (dy + 2 * (c.anchor.y - c.c.y));
    // On an ordinary circle |power| = |gap| (d + r). As the centre recedes,
    // bound that divisor by the local figure diameter. Allow for rounding
    // in the two cancelling products of a rotated chord.
    const chord = Math.max(1, Math.min(scale, Math.hypot(dx, dy)));
    const roundoff = 8 * Number.EPSILON * (Math.abs(x) + Math.abs(y));
    const limit = 2 * Math.max(1, ctx.scale) * chord + roundoff / MOVE_RESIDUAL;
    value = (x + y) / Math.min((d + r) * chord, limit);
  } else value = circleGap(FloatField, p, c) / scale;
  if (!Number.isFinite(value)) return null;
  if (Math.abs(value) <= MOVE_RESIDUAL && requireOnCircle(FloatField, p, c, ctx, 'off circle'))
    return null;
  return value;
}
function residual(
  kind: MoveCondition['kind'],
  ctx: ToleranceContext,
  absolute: boolean,
  a?: Value<number>,
  b?: Value<number>,
): number | null {
  if (kind === 'circle' && a?.kind === 'point' && b?.kind === 'circle' && b.arc === null)
    return circleResidual(a, b, ctx);
  if (kind !== 'equality' || a?.kind !== 'number' || b?.kind !== 'number') return null;
  return equalityResidual(a.v, b.v, absolute);
}
function coordinates(p: Vec<number>) {
  return call('point', [positionLiteral(p.x), positionLiteral(p.y)]);
}

/** Distances to a line and ordinary angles at their endpoints have a
 * cusp. The kernel supplies the value and guards its domain. Save the
 * inputs to distinguish the two sides of the line during search. */
function crossingInputs([a, b]: MoveCondition['sides'], exprs: Expr[]) {
  const [measure, target] = a.kind === 'lit' ? [b, a] : [a, b];
  if (measure.kind !== 'call' || target.kind !== 'lit') return;
  const { num, den } = target.value;
  const angle = measure.tool === 'angle' && (num === 0n || num === 180n * den);
  if (!angle && !(measure.tool === 'dist' && num === 0n)) return;
  const index = exprs.length;
  exprs.push(...measure.args);
  return { index, angle };
}

/** Only the sign changes. A segment and its extensions all have zero
 * cross product, but a 180° angle cannot satisfy a 0° target or vice versa. */
function orient(r: number | null, p?: Value<number>, l?: Value<number>, q?: Value<number>) {
  if (r === null || r === 0 || p?.kind !== 'point') return r;
  let side: number;
  if (l?.kind === 'line') side = l.d.x * (p.y - l.p.y) - l.d.y * (p.x - l.p.x);
  else if (l?.kind === 'point' && q?.kind === 'point')
    side = (p.x - l.x) * (q.y - l.y) - (p.y - l.y) * (q.x - l.x);
  else return r;
  return side < 0 ? -r : r;
}

function measurements(conditions: MoveCondition[], doc: Document) {
  const exprs = conditions.flatMap((c) => c.sides);
  const comparisons = conditions.map((c, i) => comparison(c, i, exprs));
  const inputs = comparisons.map((c) => crossingInputs(c.pair, exprs));
  const rules = doc.assumptions.map((a) => {
    const offset = exprs.length;
    exprs.push(...a.args);
    const dim = comparisonDim(a.args);
    return { a, offset, dim: dim.ok ? dim.dim : ('number' as const) };
  });
  function read(v: Evaluation<number>, ids: readonly number[], sampling = false) {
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
    return conditions.map((c, i) => {
      const test = comparisons[i];
      if (!test) return null;
      const { offset, absolute } = test;
      const raw = residual(c.kind, v.ctx, absolute, args[2 * i], args[2 * i + 1]);
      if (raw === null) return null;
      const r =
        offset === 2 * i ? raw : residual(c.kind, v.ctx, absolute, args[offset], args[offset + 1]);
      const crossing = inputs[i];
      if (!sampling || !crossing) return r;
      const { index, angle } = crossing;
      return orient(r, args[index], args[index + 1], angle ? args[index + 2] : undefined);
    });
  }
  return { exprs, read };
}

/** Test the recorded premises in the actual figure, even on a locked layer.
 * No sampling, position search or edit. Several placements can share inputs.
 * Return only the dependencies of failed tests for a selective restoration. */
export function checkMove(
  state: Pick<EditorState, 'doc' | 'values'>,
  env: EditorEnv,
  lines: readonly string[],
) {
  const { doc, values } = state;
  const conditions: MoveCondition[] = [];
  for (const line of lines) {
    const c = compileMoveCondition(doc, env.registry, line);
    if (typeof c === 'string') return { error: c } as const;
    conditions.push(c);
  }
  const { exprs, read } = measurements(conditions, doc);
  const check = addProbes(doc, exprs);
  const tested = evaluateFrom(values, check.doc, env.registry, FloatField, values.ctx, check.ids);
  const residuals = read(tested, check.ids);
  const fails = (i: number) => !withinMoveTolerance([residuals[i] ?? null]);
  const failed = lines.filter((_, i) => fails(i));
  const refs = conditions.filter((_, i) => fails(i)).flatMap((c) => c.sides.flatMap(refsOf));
  return { failed, dependencies: closureOf(doc, refs) } as const;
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
          true,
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
      ' numerically. Scaled residuals ' +
      residuals.map((r) => r?.toExponential(2)).join(', ') +
      '.',
  };
}
