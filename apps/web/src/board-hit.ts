/** Resolve competing point picks on the board without changing the scene's
 * top-first hit test. Preview, hover, click, hold and drag share this order. */
import { dragEdit } from '@geomira/editor/drag-edit';
import type { EditorState } from '@geomira/editor/state';
import { pointsCoincide } from '@geomira/scene/coincide';
import type { DisplayList } from '@geomira/scene/display';
import { hitTest, type Hit, type HitResult } from '@geomira/scene/hit';
import type { Vec2 } from '@geomira/scene/viewport';
import type { BoardHost } from './board-host';

function point(h: Hit): boolean {
  return h.part === 'point' && h.kind === 'point';
}

/** Sort only point slots. Two dots can both contain the pointer, in which
 * case their distances to the ink are both zero. Compare the centres and
 * keep draw order for ties, leaving text handles and curves where they are. */
export function boardHit(display: DisplayList, q: Vec2): HitResult {
  const hit = hitTest(display, q);
  const points = hit.hits.filter(point);
  if (points.length < 2) return hit;
  const items = new Map(display.items.map((item) => [item.id, item]));
  const ranked = points
    .map((h) => {
      const dot = items.get(h.id)?.paths.find((p) => p.kind === 'dot');
      return { h, distance: dot ? Math.hypot(q.x - dot.c.x, q.y - dot.c.y) : h.distance };
    })
    .sort((a, b) => a.distance - b.distance);
  let index = 0;
  return { ...hit, hits: hit.hits.map((h) => (point(h) ? (ranked[index++]?.h ?? h) : h)) };
}

/** Restrict drag fallback to visible points coincident with the nearest
 * dot. A separately selected point gets the first try, even through a
 * derived foot. Ordinary taps still see the original order. */
function dragChoices(state: EditorState, hits: Hit[], first: Hit): Hit[] {
  if (first.kind !== 'point' || hits.length === 1) return [first];
  const { values, selection } = state;
  const target = values.values.get(first.id);
  if (target?.kind !== 'point') return [first];
  const here = hits.filter((h) => {
    const v = values.values.get(h.id);
    return v?.kind === 'point' && pointsCoincide(v, target, values.ctx);
  });
  const chosen = selection.length === 1 ? here.find((h) => h.id === selection[0]) : undefined;
  return chosen && chosen !== first ? [chosen, ...here.filter((h) => h !== chosen)] : here;
}

/** Check the same drag rules as the editor, including locked layers and
 * image preimages. A finger may only be opening a style card. Return a
 * reason for the gesture to show once it is actually a drag. Only the
 * board host commits a drag, preserving the presentation board's rules. */
export function dragTarget(
  display: DisplayList,
  q: Vec2,
  host: BoardHost,
  present: boolean,
  touch: boolean,
): Hit | string | undefined {
  const hits = boardHit(display, q).hits.filter((h) => (present ? point(h) : h.part === 'point'));
  const first = hits[0];
  if (!first) return;
  const state = host.current();
  const choices = dragChoices(state, hits, first);
  if (!touch && choices.length === 1) return first;
  let reason: string | undefined;
  for (const hit of choices) {
    const check = dragEdit(state, { kind: 'dragStart', id: hit.id }, host.env);
    if (check.ok) return hit;
    if (hit === first) reason = check.reason;
  }
  return touch ? reason : first;
}
