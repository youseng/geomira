import type { Path, Primitive } from './types';

export function claimArrow(paths: readonly Path[], arrow: Primitive['arrow']): readonly Path[] {
  if (!arrow) return paths;
  const path = paths[0];
  let x: number, y: number, dx: number, dy: number;
  if (arrow === 'parallel' && path?.kind === 'poly') {
    const [a, b] = path.pts;
    if (!a || !b) return paths;
    x = (a.x + b.x) / 2;
    y = (a.y + b.y) / 2;
    const sign = b.x > a.x || (b.x === a.x && b.y > a.y) ? 1 : -1;
    dx = (b.x - a.x) * sign;
    dy = (b.y - a.y) * sign;
  } else if (path?.kind === 'arc') {
    const dir = arrow === 'reverse' ? -1 : 1;
    const t = dir > 0 ? path.to : path.from;
    x = path.c.x + path.r * Math.cos(t);
    y = path.c.y - path.r * Math.sin(t);
    dx = -dir * Math.sin(t);
    dy = -dir * Math.cos(t);
  } else return paths;
  const n = Math.hypot(dx, dy);
  if (!(n > 0)) return paths;
  dx /= n;
  dy /= n;
  return [
    ...paths,
    {
      kind: 'poly',
      closed: false,
      pts: [
        { x: x - 6 * dx - 3 * dy, y: y - 6 * dy + 3 * dx },
        { x, y },
        { x: x - 6 * dx + 3 * dy, y: y - 6 * dy - 3 * dx },
      ],
    },
  ];
}
