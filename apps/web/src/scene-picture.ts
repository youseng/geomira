/** Small pictures of a scene as SVG paths: the tool card's and the tool maker's. */
import { layout, type Path } from '@geomira/scene/display';
import type { Scene } from '@geomira/scene/types';
import type { Vec2, View } from '@geomira/scene/viewport';

const n = (x: number) => String(Math.round(x * 100) / 100);

/** SVG path data of one drawn path. An arc is short segments: the picture is small. */
function pathData(p: Path): string {
  const line = (pts: readonly Vec2[]) =>
    pts.map((q, i) => `${i === 0 ? 'M' : 'L'}${n(q.x)} ${n(q.y)}`).join('');
  if (p.kind === 'poly') return line(p.pts) + (p.closed ? 'Z' : '');
  const [from, to] = p.kind === 'dot' ? [0, 2 * Math.PI] : [p.from, p.to];
  const pts = Array.from({ length: 65 }, (_, i) => {
    const a = from + ((to - from) * i) / 64;
    return { x: p.c.x + p.r * Math.cos(a), y: p.c.y - p.r * Math.sin(a) };
  });
  return line(pts);
}

export interface PicturePath {
  readonly id: number;
  readonly dot: boolean;
  readonly d: string;
  readonly path: Path;
}

/** The paths of a scene in a view. */
export function picturePaths(scene: Scene, view: View): PicturePath[] {
  return layout(scene, view).items.flatMap((i) =>
    i.paths.map((p) => ({ id: i.id, dot: p.kind === 'dot', d: pathData(p), path: p })),
  );
}
