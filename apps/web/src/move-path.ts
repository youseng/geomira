import type { MovePlot } from '@geomira/editor/move-such-that';
import { toScreen, type View, type Vec2 } from '@geomira/scene/viewport';

/** Join adjacent samples into paths so a dash pattern continues across cell edges.
 * Only join endpoints at the same rendered coordinate. Never bridge a missing cell. */
export function pathData(segments: MovePlot['segments'][number], view: View) {
  const edges = new Map<string, Set<string>>();
  function screen(at: Vec2) {
    const p = toScreen(view, at);
    return p.x.toFixed(2) + ' ' + p.y.toFixed(2);
  }
  function connect(a: string, b: string) {
    const links = edges.get(a) ?? new Set<string>();
    links.add(b);
    edges.set(a, links);
  }
  for (const [p, q] of segments) {
    const a = screen(p),
      b = screen(q);
    if (a === b) continue;
    connect(a, b);
    connect(b, a);
  }
  const path: string[] = [];
  function trace(start: string) {
    let a = start;
    path.push('M' + a);
    for (;;) {
      const links = edges.get(a);
      const b = links?.values().next().value;
      if (b === undefined) return;
      links?.delete(b);
      edges.get(b)?.delete(a);
      path.push('L' + b);
      a = b;
    }
  }
  // Start open curves at an endpoint, then visit closed loops and remaining branches.
  for (const [a, links] of edges) if (links.size === 1) trace(a);
  for (const [a, links] of edges) while (links.size) trace(a);
  return path.join('');
}
