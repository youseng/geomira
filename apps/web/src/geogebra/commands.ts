/**
 * Pure GeoGebra command translation. Dispatch on the saved command and its
 * overload, not the shape of the saved result. A dependent object with an
 * unsupported construction is never replaced by independent coordinates.
 */
import { angleCommand } from './command-angles';
import { call, curve, linear, number, one } from './command-args';
import { conicCommand } from './command-conics';
import { curveCommand } from './command-curves';
import { lineCommand } from './command-lines';
import { measureCommand } from './command-measures';
import { polygonCommand } from './command-polygons';
import { transformCommand } from './command-transforms';
import type { Context, Definition, GgbCommand } from './types';

const pointTools = new Map<string, readonly [string, number]>([
  ['Incircle', ['incircle', 3]],
  ['CircumcircleArc', ['arc', 3]],
  ['CircumcircularArc', ['arc', 3]],
  ['Conic', ['conic', 5]],
  ['CrossRatio', ['cross_ratio', 4]],
]);

const lines = new Set([
  'Point',
  'Line',
  'Ray',
  'Segment',
  'OrthogonalLine',
  'PerpendicularLine',
  'Midpoint',
  'Center',
  'AngularBisector',
  'AngleBisector',
  'LineBisector',
  'PerpendicularBisector',
  'ClosestPoint',
]);

const curves = new Set([
  'Circle',
  'Ellipse',
  'Hyperbola',
  'Focus',
  'Semicircle',
  'Arc',
  'CircleArc',
  'CircularArc',
  'Intersect',
  'Tangent',
  'Diameter',
  'ConjugateDiameter',
  'Polar',
]);

const transforms = new Set([
  'Vector',
  'UnitVector',
  'Direction',
  'OrthogonalVector',
  'UnitOrthogonalVector',
  'PerpendicularVector',
  'UnitPerpendicularVector',
  'Translate',
  'Rotate',
  'Mirror',
  'Reflect',
  'Dilate',
]);

const measures = new Set([
  'Area',
  'Distance',
  'Slope',
  'Length',
  'Radius',
  'Circumference',
  'Perimeter',
  'AffineRatio',
]);

const polygons = new Set(['Polygon', 'Centroid', 'Barycenter', 'Trilinear']);

function triangleCenter(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  const points = cmd.inputs.slice(0, 3);
  const id = cmd.inputs[3];
  if (!id || cmd.inputs.length !== 4 || !points.every((s) => ctx.type(s) === 'point')) return [];
  return one(cmd, call('kimberling', ...points.map((s) => ctx.name(s)), number(ctx, id)));
}

/** Definitions are returned in dependency order. For example, a regular
 * polygon needs the generated vertices before the polygon and its edges. */
export function translateCommand(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  const [first, second] = cmd.inputs;
  if (!first || cmd.inputs.some((s) => !s) || !cmd.outputs.some(Boolean)) return [];
  const tool = pointTools.get(cmd.name);
  if (tool) {
    if (cmd.inputs.length !== tool[1] || !cmd.inputs.every((s) => ctx.type(s) === 'point'))
      return [];
    return one(cmd, call(tool[0], ...cmd.inputs.map((s) => ctx.name(s))));
  }
  if (cmd.name === 'TriangleCenter') return triangleCenter(cmd, ctx);
  if (cmd.name === 'Parabola') {
    if (
      !second ||
      cmd.inputs.length !== 2 ||
      ctx.type(first) !== 'point' ||
      !linear(ctx.type(second))
    )
      return [];
    return one(cmd, call('parabola', ctx.name(first), ctx.name(second)));
  }
  if (cmd.name === 'Angle' || cmd.name === 'InteriorAngles') return angleCommand(cmd, ctx);
  if (
    polygons.has(cmd.name) ||
    (['Perimeter', 'Vertex'].includes(cmd.name) && ctx.type(first) === 'polygon')
  ) {
    return polygonCommand(cmd, ctx);
  }
  if (lines.has(cmd.name)) return lineCommand(cmd, ctx);
  if (curves.has(cmd.name)) return curveCommand(cmd, ctx);
  if (transforms.has(cmd.name)) return transformCommand(cmd, ctx);
  if (measures.has(cmd.name)) return measureCommand(cmd, ctx);
  return curve(ctx.type(first)) ? conicCommand(cmd, ctx) : [];
}
