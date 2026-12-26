/**
 * The GUI tools in labelled groups, as DATA for the tool palette (Run 9b, ADR-0016): every
 * tool of the tool table belongs to exactly one group (the Record makes the compiler check
 * it). A group lists its tools in the table's order, unless ORDER gives it its own: the
 * groups by task (ADR-0091) put related tools side by side in the palette's two columns
 * (the circumcenter beside the circumcircle, an inversion beside its variants). Presentation
 * only: the tools, their keys and their help stay in tools.ts.
 */
import type { TableTool, ToolId } from './tool-state';
import { TOOLS, type ToolUI } from './tools';

export type ToolGroupId =
  | 'points'
  | 'lines'
  | 'circles'
  | 'triangle'
  | 'two_circles'
  | 'maps'
  | 'projective'
  | 'marks'
  | 'measure';

export interface ToolGroup {
  readonly id: ToolGroupId;
  readonly label: string;
  readonly tools: readonly ToolUI[];
}

const GROUP_OF: Readonly<Record<TableTool, ToolGroupId>> = {
  move: 'points',
  condition_point: 'points',
  move_such_that: 'points',
  draw: 'marks',
  point: 'points',
  glider: 'points',
  intersection: 'points',
  second_intersection: 'points',
  midpoint: 'points',
  foot: 'points',
  trace: 'points',
  line: 'lines',
  segment: 'lines',
  ray: 'lines',
  parallel: 'lines',
  perpendicular: 'lines',
  perp_bisector: 'lines',
  bisector: 'triangle',
  ext_bisector: 'triangle',
  symmedian: 'triangle',
  symmedian_point: 'triangle',
  tangent: 'two_circles',
  polar: 'projective',
  radical_axis: 'two_circles',
  polygon: 'lines',
  circle: 'circles',
  circle_radius: 'circles',
  circle3: 'circles',
  conic5: 'circles',
  ellipse: 'circles',
  hyperbola: 'circles',
  parabola: 'circles',
  foci: 'circles',
  arc_midpoint: 'circles',
  diameter_circle: 'circles',
  arc: 'circles',
  circumcircle: 'triangle',
  incircle: 'triangle',
  excircle: 'triangle',
  ninepoint_circle: 'triangle',
  centroid: 'triangle',
  kimberling: 'triangle',
  circumcenter: 'triangle',
  incenter: 'triangle',
  orthocenter: 'triangle',
  ninepoint_center: 'triangle',
  excenter: 'triangle',
  exsimilicenter: 'two_circles',
  insimilicenter: 'two_circles',
  isogonal: 'triangle',
  spiral_center: 'maps',
  radical_center: 'two_circles',
  pole: 'projective',
  harmonic_point: 'projective',
  harmonic_line: 'projective',
  projective_map: 'maps',
  send_to_infinity: 'maps',
  cross_ratio: 'projective',
  cross_ratio_lines: 'projective',
  line_at_infinity: 'projective',
  reflect: 'maps',
  rotate: 'maps',
  translate: 'maps',
  homothety: 'maps',
  spiral: 'maps',
  apply_map: 'maps',
  inversion: 'maps',
  sqrt_bc: 'maps',
  sqrt_bc2: 'maps',
  feet_inversion: 'maps',
  inversion_fixing: 'maps',
  derived_layer: 'maps',
  mark_angle: 'marks',
  mark_right: 'marks',
  mark_segment: 'marks',
  text: 'marks',
  text_box: 'marks',
  measure_distance: 'measure',
  measure_angle: 'measure',
  measure_ratio: 'measure',
  measure_area: 'measure',
  measure_power: 'measure',
  claim: 'measure',
};

const LABELS: readonly { readonly id: ToolGroupId; readonly label: string }[] = [
  { id: 'points', label: 'Points' },
  { id: 'lines', label: 'Lines' },
  { id: 'circles', label: 'Circles' },
  { id: 'triangle', label: 'Triangle' },
  { id: 'two_circles', label: 'Two circles' },
  { id: 'maps', label: 'Maps' },
  { id: 'projective', label: 'Projective Geometry' },
  { id: 'marks', label: 'Marks' },
  { id: 'measure', label: 'Measure / Claim' },
];

/**
 * The groups whose order is their own (ADR-0091), read in rows of two: each centre beside
 * its circle (O and the circumcircle, I and the incircle, Iₐ and the excircle, N and the
 * nine-point circle), K beside the symmedian, a map beside its variant.
 */
const ORDER: Readonly<Partial<Record<ToolGroupId, readonly ToolId[]>>> = {
  triangle: [
    'circumcenter',
    'circumcircle',
    'incenter',
    'incircle',
    'excenter',
    'excircle',
    'ninepoint_center',
    'ninepoint_circle',
    'centroid',
    'orthocenter',
    'symmedian_point',
    'symmedian',
    'bisector',
    'ext_bisector',
    'isogonal',
    'kimberling',
  ],
  two_circles: ['radical_axis', 'radical_center', 'exsimilicenter', 'insimilicenter', 'tangent'],
  maps: [
    'reflect',
    'rotate',
    'translate',
    'homothety',
    'spiral',
    'spiral_center',
    'inversion',
    'inversion_fixing',
    'sqrt_bc',
    'sqrt_bc2',
    'feet_inversion',
    'projective_map',
    'send_to_infinity',
    'apply_map',
    'derived_layer',
  ],
};

/** A group's tools: in its own order if it has one (a tool missing from it goes last), else the table's. */
function toolsOf(id: ToolGroupId): readonly ToolUI[] {
  const tools = TOOLS.filter((t) => t.id !== 'own' && GROUP_OF[t.id] === id);
  const order = ORDER[id];
  if (order === undefined) return tools;
  const rank = (t: ToolUI) => {
    const i = order.indexOf(t.id);
    return i < 0 ? order.length : i;
  };
  return [...tools].sort((a, b) => rank(a) - rank(b));
}

/** The groups in palette order, each with its tools (see ORDER). */
export const TOOL_GROUPS: readonly ToolGroup[] = Object.freeze(
  LABELS.map((g) => ({ ...g, tools: toolsOf(g.id) })),
);

/** The group of a tool of the palette; a tool of the user's is in none. */
export function toolGroup(id: ToolId): ToolGroupId | undefined {
  return id === 'own' ? undefined : GROUP_OF[id];
}

/** How a tool's key is shown on its button: a letter in capitals, "⇧N" for a Shift letter. */
export function keyCap(key: string): string {
  return key === key.toLowerCase() ? key.toUpperCase() : `⇧${key}`;
}
