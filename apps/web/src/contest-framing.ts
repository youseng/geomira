import type { Scene } from '@geomira/scene/types';

// Only bounds for the initial viewport. Draw every primitive, including these
// circles. Fit remains available to see the full supporting circles of arcs.
const frameWithout: Readonly<Record<string, readonly string[]>> = {
  'IMO 2023 P6': ['a', 'b', 'c'],
  'ISL 2023 G8': ['a', 'b', 'c'],
  'ISL 2010 G7': ['γ_1', 'γ_2', 'γ_3'],
};
export function openingScene(title: string | undefined, scene: Scene): Scene {
  // The companion's title appends its teaching question after the same paper code.
  const code = title?.split(' · ', 1)[0];
  const circles = code && Object.hasOwn(frameWithout, code) ? frameWithout[code] : undefined;
  if (!circles) return scene;
  const primitives = scene.primitives.filter(
    (p) => p.shape.kind !== 'circle' || !circles.includes(p.name),
  );
  return primitives.length === 0 ? scene : { ...scene, primitives };
}
