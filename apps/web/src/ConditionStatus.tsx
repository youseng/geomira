import { useLayoutEffect, useState } from 'react';
import type { EditorState } from '@geomira/editor/state';
import {
  solutionFamilies,
  positionLiteral,
  positionOnLocus,
  trackOf,
  type SolutionFamily,
} from '@geomira/kernel/condition';
import { call, exprEquals } from '@geomira/kernel/expr';
import { toWorld, type Size } from '@geomira/scene/viewport';
import { logicalPoint } from './surface-coordinates';
import type { EditorStore } from './store';

interface Props {
  state: EditorState;
  store: EditorStore;
  canvas: HTMLCanvasElement | null;
  size: Size | null;
}
function status(state: EditorState, family: SolutionFamily) {
  let hasPoint = false,
    reason = 'No solutions.';
  for (const o of family.members) {
    const a = o.def.kind === 'call' ? o.def.args[0] : undefined;
    const path = a?.kind === 'ref' ? state.values.values.get(a.id) : undefined;
    if (path?.kind === 'line' || path?.kind === 'circle') {
      const placed = state.values.values.get(o.id)?.kind === 'point';
      return {
        reason:
          'Infinitely many solutions. ' +
          (placed ? 'Drag the point along the locus.' : 'Choose where to place the point.'),
        id: placed ? null : o.id,
      };
    }
    if (path?.kind === 'point') hasPoint = true;
    if (
      (path?.kind === 'undefined' || path?.kind === 'inexact') &&
      !path.reason.startsWith('Inactive branch')
    )
      reason = path.reason;
  }
  return hasPoint ? undefined : { reason, id: null };
}
function placementTarget(store: EditorStore, id: number) {
  const { state, openCount } = store.getSnapshot();
  const member = state.doc.objects.find((o) => o.id === id)?.def;
  if (member?.kind !== 'call' || member.tool !== 'condition_member') return null;
  const path = member.args[0];
  if (path?.kind !== 'ref' || state.values.values.get(id)?.kind === 'point') return null;
  const definition = state.doc.objects.find((o) => o.id === path.id)?.def;
  const value = state.values.values.get(path.id);
  if (definition?.kind !== 'call' || definition.tool !== 'condition_path') return null;
  if (value?.kind !== 'line' && value?.kind !== 'circle') return null;
  const locus = trackOf(value);
  return locus ? { openCount, id, member, definition, path, locus } : null;
}

type Target = NonNullable<ReturnType<typeof placementTarget>>;

/** Resolve again at pointer-down: edits and file opens can reuse a former member's numeric id. */
function currentTarget(store: EditorStore, pending: Target) {
  const next = placementTarget(store, pending.id);
  return next &&
    next.openCount === pending.openCount &&
    exprEquals(next.member, pending.member) &&
    exprEquals(next.definition, pending.definition)
    ? next
    : null;
}

function place(p: Props, { id, path, locus }: Target, e: PointerEvent) {
  const current = p.store.current();
  if (!p.canvas || !p.size) return false;
  const local = logicalPoint(
    { x: e.clientX, y: e.clientY },
    p.canvas.getBoundingClientRect(),
    p.size,
  );
  if (!local) return false;
  const world = toWorld({ viewport: current.viewport, size: p.size }, local);
  const pos = positionOnLocus(locus, world, current.values.ctx);
  if (!pos || pos.gap * current.viewport.zoom > 16) return false;
  const result = p.store.apply({
    kind: 'redefine',
    id,
    def: call('condition_member', [
      path,
      positionLiteral(pos.t),
      { kind: 'str', value: String(pos.index) },
    ]),
  });
  return result.ok && result.state.values.values.get(id)?.kind === 'point';
}
function usePlacement(props: Props) {
  const [pending, setPending] = useState<Target | null>(null);
  const [hint, setHint] = useState('');
  const { canvas } = props;
  useLayoutEffect(() => {
    if (pending === null || !canvas) return;
    if (!currentTarget(props.store, pending)) {
      setPending(null);
      return;
    }
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const target = currentTarget(props.store, pending);
      if (!target) {
        setPending(null);
        return;
      }
      e.stopImmediatePropagation();
      e.preventDefault();
      if (place(props, target, e)) {
        setPending(null);
        setHint('');
      } else setHint('Click on the highlighted locus, away from excluded endpoints.');
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPending(null);
        setHint('');
      }
    };
    canvas.addEventListener('pointerdown', down, true);
    window.addEventListener('keydown', escape);
    return () => {
      canvas.removeEventListener('pointerdown', down, true);
      window.removeEventListener('keydown', escape);
    };
  }, [canvas, pending, props]);
  return { pending, setPending, hint, setHint };
}
export function ConditionStatus(props: Props) {
  const { state } = props;
  const { pending, setPending, hint, setHint } = usePlacement(props);
  const families = solutionFamilies(state.doc);
  const items = families.flatMap((f) => {
    const v = status(state, f);
    if (!v) return [];
    const id = v.id;
    return [
      <div key={f.name}>
        {f.name} · {v.reason}
        {id !== null &&
          (pending?.id === id ? (
            <>
              {' '}
              {hint || 'Click the highlighted locus.'}{' '}
              <button
                type="button"
                onClick={() => {
                  setPending(null);
                }}
              >
                Cancel placement
              </button>
            </>
          ) : (
            <>
              {' '}
              <button
                type="button"
                onClick={() => {
                  setPending(placementTarget(props.store, id));
                  setHint('');
                }}
              >
                Place {f.name}
              </button>
            </>
          ))}
      </div>,
    ];
  });
  return items.length ? (
    <div className="condition-status" role="status">
      {items}
    </div>
  ) : null;
}
