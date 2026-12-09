import { useEffect, useState } from 'react';
import type { EditorState } from '@geomira/editor/state';
import {
  solutionFamilies,
  positionOnLocus,
  trackOf,
  type SolutionFamily,
} from '@geomira/kernel/condition';
import { call, lit } from '@geomira/kernel/expr';
import { fromNumber } from '@geomira/num/rational';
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
function place(p: Props, id: number, e: PointerEvent) {
  const current = p.store.current();
  const def = current.doc.objects.find((o) => o.id === id)?.def;
  const path = def?.kind === 'call' ? def.args[0] : undefined;
  const locus = path?.kind === 'ref' ? trackOf(current.values.values.get(path.id)) : undefined;
  if (!path || !locus || !p.canvas || !p.size) return false;
  const local = logicalPoint(
    { x: e.clientX, y: e.clientY },
    p.canvas.getBoundingClientRect(),
    p.size,
  );
  if (!local) return false;
  const world = toWorld({ viewport: current.viewport, size: p.size }, local);
  const pos = positionOnLocus(locus, world, current.values.ctx);
  if (!pos || pos.gap * current.viewport.zoom > 16) return false;
  p.store.apply({
    kind: 'redefine',
    id,
    def: call('condition_member', [
      path,
      lit(fromNumber(pos.t)),
      { kind: 'str', value: String(pos.index) },
    ]),
  });
  return p.store.current().values.values.get(id)?.kind === 'point';
}
function usePlacement(props: Props) {
  const [pending, setPending] = useState<number | null>(null);
  const [hint, setHint] = useState('');
  const { canvas } = props;
  useEffect(() => {
    if (pending === null || !canvas) return;
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      e.stopImmediatePropagation();
      e.preventDefault();
      if (place(props, pending, e)) {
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
          (pending === id ? (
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
                  setPending(id);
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
