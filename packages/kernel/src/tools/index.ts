/**
 * The v1 tools of Runs 2, 3a, 3b, 4 and 8a, the v1.1 tools of Run 13 and the inversion tools
 * of Run 14 (ADR-0032), the projective tools of Run 16a (ADR-0040) and the conic tools of Run 16b
 * (ADR-0042), the centres of similitude (ADR-0045), in registry order (read only by registry.ts; the generated docs group
 * them by family).
 */
import { withGuarantees } from '../guarantees';
import { TRACE_TOOLS } from '../trace-tool';
import { withMapFacts } from '../map-facts';
import type { ToolSpec } from '../tool';
import { ARC_TOOLS } from './arc';
import { ARC_MIDPOINT } from './arc-midpoint';
import { FOCAL_CONICS } from './focal-conics';
import { CONDITION_TOOLS } from '../condition/tools';
import { ARITHMETIC_TOOLS } from './arithmetic';
import { CIRCLE_MEASURE_TOOLS } from './circle-measures';
import { KIMBERLING_TOOL } from './kimberling';
import { CIRCLE_TOOLS, NINEPOINT_CENTER_TOOL } from './circles';
import { CONIC_TOOLS } from './conics';
import { FOCI_TOOLS } from './foci';
import { CONJUGATE_TOOLS } from './conjugates';
import { DISPLAY_TOOLS } from './display';
import { FUNCTION_TOOLS } from './functions';
import { INCIRCLE_TOOLS } from './incircle';
import { HARMONIC_TOOLS } from './harmonic';
import { CROSS_RATIO_TOOLS } from './cross-ratio';
import { INFINITY_TOOLS } from './infinity';
import { INTERSECT_TOOLS } from './intersect';
import { LINE_TOOLS } from './lines';
import { MARK_TOOLS } from './marks';
import { MEASURE_TOOLS } from './measures';
import { GLIDER_TOOLS } from './on';
import { OTHER_TOOLS } from './other';
import { OTHERWISE_TOOL } from './otherwise';
import { POINT_TOOLS } from './points';
import { SIMILITUDE_TOOLS } from './similitude';
import { POLE_TOOLS } from './poles';
import { TANGENT_FROM_TOOLS } from './tangent-from';
import { TANGENT_TOOLS } from './tangents';
import { TRANSFORM_TOOLS } from './transforms';
import { TRIANGLE_TOOLS } from './triangle';
import { INVERSION_TOOLS } from '../transform/inversion-tools';
import { PROJECTIVE_TOOLS } from '../transform/projective-tools';
import { CONIC_MAP_TOOLS } from '../transform/conic-maps';

export const BUILTIN_TOOLS: readonly ToolSpec[] = Object.freeze(
  [
    ...POINT_TOOLS,
    ...INTERSECT_TOOLS,
    ...TRIANGLE_TOOLS,
    ...LINE_TOOLS,
    ...MEASURE_TOOLS,
    ...DISPLAY_TOOLS,
    ...ARITHMETIC_TOOLS,
    ...CIRCLE_TOOLS,
    ...GLIDER_TOOLS,
    ...OTHER_TOOLS,
    ...TANGENT_TOOLS,
    ...INCIRCLE_TOOLS,
    ...FUNCTION_TOOLS,
    NINEPOINT_CENTER_TOOL,
    ...CIRCLE_MEASURE_TOOLS,
    ...TANGENT_FROM_TOOLS,
    ...TRANSFORM_TOOLS,
    ...MARK_TOOLS,
    ...CONJUGATE_TOOLS,
    ...POLE_TOOLS,
    ...ARC_TOOLS,
    ...INVERSION_TOOLS,
    ...PROJECTIVE_TOOLS,
    ...HARMONIC_TOOLS,
    ...CONIC_TOOLS,
    ...FOCI_TOOLS,
    ...CONIC_MAP_TOOLS,
    ...SIMILITUDE_TOOLS,
    ...INFINITY_TOOLS,
    ...CROSS_RATIO_TOOLS,
    ...CONDITION_TOOLS,
    KIMBERLING_TOOL,
    ...TRACE_TOOLS,
    OTHERWISE_TOOL,
    ...FOCAL_CONICS,
    ARC_MIDPOINT,
  ]
    .map(withGuarantees)
    .map(withMapFacts),
);
