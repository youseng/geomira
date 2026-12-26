import { toScreen, type Vec2, type View } from '@geomira/scene/viewport';

export interface LaserPoint extends Vec2 {
  readonly opacity: number;
}

export interface LaserSample extends Vec2 {
  readonly time: number;
}

const TRAIL_MS = 200;
const TRAIL_POINTS = 24;

/** Keep only a short tail, even with a high polling rate. The newest point is held. */
export function nextSample(
  samples: readonly LaserSample[],
  p: Vec2,
  time: number,
): readonly LaserSample[] {
  const recent = samples.slice(1 - TRAIL_POINTS).filter((s) => time - s.time < TRAIL_MS);
  return [...recent, { x: p.x, y: p.y, time }];
}

/** Publish resolved intensities. A frozen frame needs neither a clock nor a pointer history. */
export function laserFrame(samples: readonly LaserSample[], now: number): readonly LaserPoint[] {
  return samples.flatMap(({ x, y, time }, i) => {
    const opacity = i === samples.length - 1 ? 1 : 1 - Math.max(0, now - time) / TRAIL_MS;
    return opacity > 0 ? [{ x, y, opacity }] : [];
  });
}

/** A small transparent overlay above both the geometry and the typeset boxes. */
export function Laser({ laser, view }: { laser: readonly LaserPoint[]; view: View }) {
  const pts = laser.map((p) => ({ ...toScreen(view, p), opacity: p.opacity }));
  const dot = pts.at(-1);
  if (!dot || pts.some((p) => !Number.isFinite(p.x) || !Number.isFinite(p.y))) return null;
  return (
    <svg
      className="present-laser"
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${String(view.size.width)} ${String(view.size.height)}`}
      preserveAspectRatio="none"
      stroke="#ef233c"
      strokeLinecap="round"
    >
      {pts.map((p, i) => {
        const q = pts[i + 1];
        return (
          q && (
            <line
              key={i}
              x1={p.x}
              y1={p.y}
              x2={q.x}
              y2={q.y}
              opacity={p.opacity * 0.8}
              strokeWidth={1 + p.opacity * 2}
            />
          )
        );
      })}
      <circle cx={dot.x} cy={dot.y} r={5} fill="#ef233c" stroke="white" strokeWidth={1.2} />
    </svg>
  );
}
