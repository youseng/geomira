/** Finite foci from the existing foci(k) candidates (ADR-0307). */
import { pointsCoincide } from '@geomira/scene/coincide';
import { call, lit, ref, type Expr, type Selector } from '@geomira/kernel/expr';
import { FloatField } from '@geomira/num/float-field';
import { fromNumber } from '@geomira/num/rational';
import { chooseSelectors } from './choice';
import { applyEdit } from './edit';
import { add, addAll } from './machine-add';
import { refuse, type EditResult } from './result';
import type { EditorEnv, EditorState } from './state';

/** Only reuse explicit defining inputs. Coincidence in one drawing is insufficient. */
function knownFoci(def: Expr | undefined): number[] {
  if (def?.kind !== 'call') return [];
  const [a, b] = def.args;
  if (a?.kind !== 'ref') return [];
  if (def.tool === 'parabola' || (def.tool === 'circle' && def.args.length === 2)) return [a.id];
  if ((def.tool === 'ellipse' || def.tool === 'hyperbola') && b?.kind === 'ref')
    return a.id === b.id ? [a.id] : [a.id, b.id];
  return [];
}

/** Follow existing foci definitions, even after a reload, without adding duplicates. */
function currentFoci(state: EditorState, id: number): number[] {
  const found: number[] = [];
  for (const o of state.doc.objects) {
    const def = o.def;
    if (def.kind !== 'call' || def.tool !== 'foci') continue;
    const [k] = def.args;
    if (k?.kind !== 'ref' || k.id !== id) continue;
    const v = state.values.values.get(o.id);
    if (v?.kind !== 'point') continue;
    if (
      !found.some((i) => {
        const p = state.values.values.get(i);
        return p?.kind === 'point' && pointsCoincide(v, p, state.values.ctx);
      })
    )
      found.push(o.id);
  }
  return found;
}

/**
 * A focus already supplied by name can be selected. Otherwise add the unique
 * focus or both in one undo step. Only the first branch needs a side choice.
 * The second refers to the first by id, including when the first was reused.
 */
export function focusPoints(
  state: EditorState,
  picks: readonly number[],
  env: EditorEnv,
): EditResult {
  const [id] = picks;
  if (id === undefined) return refuse(state, 'Pick a conic or circle.');
  const k = state.values.values.get(id);
  if (k?.kind !== 'circle' && k?.kind !== 'conic') return refuse(state, 'Pick a conic or circle.');
  const spec = env.registry.get('foci');
  const points = spec?.candidates?.(FloatField, [k], state.values.ctx) ?? [];
  const first = points[0];
  if (first?.kind !== 'point') return refuse(state, 'The curve has no distinct finite focus here.');
  const def = state.doc.objects.find((o) => o.id === id)?.def;
  const defining = knownFoci(def);
  const ids = defining.length === points.length ? defining : currentFoci(state, id);
  if (ids.length === points.length) {
    const r = applyEdit(state, { kind: 'select', ids, mode: 'replace' }, env);
    const names = ids.map((i) => state.doc.objects.find((o) => o.id === i)?.name).join(', ');
    return r.ok ? { ...r, notice: ids.length === 1 ? 'Focus: ' + names : 'Foci: ' + names } : r;
  }
  const args = [ref(id)];
  if (k.kind === 'circle') return add(state, call('foci', args), 'point', env);
  const [known] = ids;
  if (known !== undefined)
    return add(state, call('foci', args, [{ kind: 'other', p: ref(known) }]), 'point', env);
  // Conics need a selector even when the current figure has only one focus.
  if (points.length === 1) {
    const p = def?.kind === 'call' && def.tool === 'parabola' ? def.args[0] : undefined;
    const near = p ?? call('point', [lit(fromNumber(first.x)), lit(fromNumber(first.y))]);
    return add(state, call('foci', args, [{ kind: 'near', p: near }]), 'point', env);
  }
  const ch = chooseSelectors(state.doc, state.values, env.registry, 'foci', [id], first);
  // An entirely inline conic may have no named point or line to separate the foci.
  const selectors: readonly Selector[] = ch.ok
    ? ch.selectors
    : [
        {
          kind: 'near',
          p: call('point', [lit(fromNumber(first.x)), lit(fromNumber(first.y))]),
        },
      ];
  const a = call('foci', args, selectors);
  const firstId = state.doc.nextId;
  const b = call('foci', args, [{ kind: 'other', p: ref(firstId) }]);
  return addAll(state, [a, b], 'point', env);
}
