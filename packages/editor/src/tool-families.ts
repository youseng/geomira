/**
 * The palette's buttons as DATA (ADR-0315): each button holds a family of related tools, and
 * every tool of the table belongs to exactly one family (the Record makes the compiler check
 * it). A family lies inside one group of tool-groups.ts, so there is one hierarchy: the groups
 * order long lists (search, the manual, "Use in…"), the families are the palette. The tools of
 * nearly every figure (Move, Midpoint, Foot) have a button of their own. Presentation only: the
 * tools, their keys and their help stay in tools.ts.
 */
import type { TableTool, ToolId } from './tool-state';
import { TOOLS, type ToolUI } from './tools';

export type ToolFamilyId =
  | 'move'
  | 'point'
  | 'intersection'
  | 'midpoint'
  | 'segment'
  | 'line'
  | 'perpendicular'
  | 'foot'
  | 'bisector'
  | 'circle'
  | 'centers'
  | 'triangle_circles'
  | 'tangent'
  | 'transform'
  | 'inversion'
  | 'conic'
  | 'projective'
  | 'conditions'
  | 'marks'
  | 'measure';

export interface ToolFamily {
  readonly id: ToolFamilyId;
  readonly label: string;
  /** The label in at most 11 letters, for the phone strip's narrow columns. */
  readonly short: string;
  /** The first is the button's tool until another one is used. */
  readonly tools: readonly ToolUI[];
}

/** A tool's family and its place in the family's menu. */
const PLACE: Readonly<Record<TableTool, readonly [ToolFamilyId, number]>> = {
  move: ['move', 1],
  point: ['point', 1],
  glider: ['point', 2],
  intersection: ['intersection', 1],
  second_intersection: ['intersection', 2],
  midpoint: ['midpoint', 1],
  segment: ['segment', 1],
  polygon: ['segment', 2],
  line: ['line', 1],
  ray: ['line', 2],
  perpendicular: ['perpendicular', 1],
  parallel: ['perpendicular', 2],
  perp_bisector: ['perpendicular', 3],
  foot: ['foot', 1],
  bisector: ['bisector', 1],
  ext_bisector: ['bisector', 2],
  symmedian: ['bisector', 3],
  circle: ['circle', 1],
  circle3: ['circle', 2],
  circle_radius: ['circle', 3],
  diameter_circle: ['circle', 4],
  arc: ['circle', 5],
  arc_midpoint: ['circle', 6],
  circumcenter: ['centers', 1],
  incenter: ['centers', 2],
  orthocenter: ['centers', 3],
  centroid: ['centers', 4],
  ninepoint_center: ['centers', 5],
  excenter: ['centers', 6],
  symmedian_point: ['centers', 7],
  isogonal: ['centers', 8],
  kimberling: ['centers', 9],
  circumcircle: ['triangle_circles', 1],
  incircle: ['triangle_circles', 2],
  excircle: ['triangle_circles', 3],
  ninepoint_circle: ['triangle_circles', 4],
  tangent: ['tangent', 1],
  radical_axis: ['tangent', 2],
  radical_center: ['tangent', 3],
  exsimilicenter: ['tangent', 4],
  insimilicenter: ['tangent', 5],
  reflect: ['transform', 1],
  rotate: ['transform', 2],
  translate: ['transform', 3],
  homothety: ['transform', 4],
  spiral: ['transform', 5],
  spiral_center: ['transform', 6],
  projective_map: ['transform', 7],
  send_to_infinity: ['transform', 8],
  apply_map: ['transform', 9],
  derived_layer: ['transform', 10],
  inversion: ['inversion', 1],
  inversion_fixing: ['inversion', 2],
  sqrt_bc: ['inversion', 3],
  sqrt_bc2: ['inversion', 4],
  feet_inversion: ['inversion', 5],
  conic5: ['conic', 1],
  ellipse: ['conic', 2],
  hyperbola: ['conic', 3],
  parabola: ['conic', 4],
  foci: ['conic', 5],
  pole: ['projective', 1],
  polar: ['projective', 2],
  harmonic_point: ['projective', 3],
  harmonic_line: ['projective', 4],
  cross_ratio: ['projective', 5],
  cross_ratio_lines: ['projective', 6],
  line_at_infinity: ['projective', 7],
  condition_point: ['conditions', 1],
  move_such_that: ['conditions', 2],
  trace: ['conditions', 3],
  mark_angle: ['marks', 1],
  mark_right: ['marks', 2],
  mark_segment: ['marks', 3],
  text_box: ['marks', 4],
  text: ['marks', 5],
  draw: ['marks', 6],
  measure_distance: ['measure', 1],
  measure_angle: ['measure', 2],
  measure_ratio: ['measure', 3],
  measure_area: ['measure', 4],
  measure_power: ['measure', 5],
  claim: ['measure', 6],
};

/** In palette order, read in rows of two. */
const FAMILIES: readonly Omit<ToolFamily, 'tools'>[] = [
  { id: 'move', label: 'Move', short: 'Move' },
  { id: 'point', label: 'Point', short: 'Point' },
  { id: 'intersection', label: 'Intersection', short: 'Intersect' },
  { id: 'midpoint', label: 'Midpoint', short: 'Midpoint' },
  { id: 'segment', label: 'Segment', short: 'Segment' },
  { id: 'line', label: 'Line', short: 'Line' },
  { id: 'perpendicular', label: 'Perpendicular and parallel', short: 'Perp.' },
  { id: 'foot', label: 'Foot', short: 'Foot' },
  { id: 'bisector', label: 'Angle bisector', short: 'Bisector' },
  { id: 'circle', label: 'Circle', short: 'Circle' },
  { id: 'centers', label: 'Triangle centers', short: 'Centers' },
  { id: 'triangle_circles', label: 'Triangle circles', short: 'Tri circles' },
  { id: 'tangent', label: 'Tangent and radical axis', short: 'Tangent' },
  { id: 'transform', label: 'Transform', short: 'Transform' },
  { id: 'inversion', label: 'Inversion', short: 'Inversion' },
  { id: 'conic', label: 'Conic', short: 'Conic' },
  { id: 'projective', label: 'Projective', short: 'Projective' },
  { id: 'conditions', label: 'Conditions', short: 'Conditions' },
  { id: 'marks', label: 'Marks and text', short: 'Marks' },
  { id: 'measure', label: 'Measure', short: 'Measure' },
];

function toolsOf(id: ToolFamilyId): readonly ToolUI[] {
  const place = (t: ToolUI) => (t.id === 'own' ? undefined : PLACE[t.id]);
  return TOOLS.filter((t) => place(t)?.[0] === id).sort(
    (a, b) => (place(a)?.[1] ?? 0) - (place(b)?.[1] ?? 0),
  );
}

/** The families in palette order, each with its tools in menu order. */
export const TOOL_FAMILIES: readonly ToolFamily[] = Object.freeze(
  FAMILIES.map((f) => ({ ...f, tools: toolsOf(f.id) })),
);

/** The family of a tool of the palette; a tool of the user's is in none. */
export function toolFamily(id: ToolId): ToolFamilyId | undefined {
  return id === 'own' ? undefined : PLACE[id][0];
}

/**
 * The tool a family's button shows: the active one if it is of the family, else the last one
 * used (`used`, a stored id that may name nothing or a tool of another family), else the first.
 * Undefined only for a family without tools.
 */
export function familyFace(
  family: Pick<ToolFamily, 'tools'>,
  active: ToolId,
  used: string | undefined,
): ToolUI | undefined {
  const { tools } = family;
  return tools.find((t) => t.id === active) ?? tools.find((t) => t.id === used) ?? tools[0];
}
