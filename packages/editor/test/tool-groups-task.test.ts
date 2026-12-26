import { describe, expect, it } from 'vitest';
import { TOOL_GROUPS, toolGroup } from '../src/tool-groups';
import type { ToolId } from '../src/tool-state';

/**
 * ADR-0091: the tools grouped by task, the way a solver looks for them. Triangle holds what is
 * built from a triangle ABC, each centre beside its circle in the palette's rows of two;
 * Two circles what is built from a pair of circles; Maps every transformation, the inversions
 * of a triangle included.
 */
const ids = (id: string): readonly ToolId[] =>
  TOOL_GROUPS.find((g) => g.id === id)?.tools.map((t) => t.id) ?? [];

/** The rows of two the palette shows. */
const rows = (list: readonly ToolId[]) =>
  list.flatMap((t, i) => (i % 2 === 0 ? [[t, list[i + 1]]] : []));

describe('groups by task', () => {
  it('Triangle: each centre beside its circle, K beside the symmedian', () => {
    expect(rows(ids('triangle'))).toEqual([
      ['circumcenter', 'circumcircle'],
      ['incenter', 'incircle'],
      ['excenter', 'excircle'],
      ['ninepoint_center', 'ninepoint_circle'],
      ['centroid', 'orthocenter'],
      ['symmedian_point', 'symmedian'],
      ['bisector', 'ext_bisector'],
      ['isogonal', 'kimberling'],
    ]);
  });

  it('Two circles: the radical axis and centre, the similitude centres, the tangents', () => {
    expect(ids('two_circles')).toEqual([
      'radical_axis',
      'radical_center',
      'exsimilicenter',
      'insimilicenter',
      'tangent',
    ]);
  });

  it('Maps: every map, each variant beside its map', () => {
    expect(rows(ids('maps'))).toEqual([
      ['reflect', 'rotate'],
      ['translate', 'homothety'],
      ['spiral', 'spiral_center'],
      ['inversion', 'inversion_fixing'],
      ['sqrt_bc', 'sqrt_bc2'],
      ['feet_inversion', 'projective_map'],
      ['send_to_infinity', 'apply_map'],
      ['derived_layer', undefined],
    ]);
  });

  it('the plain groups keep only what their name says', () => {
    expect(ids('lines')).toEqual([
      'line',
      'segment',
      'ray',
      'parallel',
      'perpendicular',
      'perp_bisector',
      'polygon',
    ]);
    expect(ids('circles')).toEqual([
      'circle',
      'circle_radius',
      'circle3',
      'conic5',
      'diameter_circle',
      'arc',
      'ellipse',
      'hyperbola',
      'parabola',
      'foci',
      'arc_midpoint',
    ]);
    expect(toolGroup('foot')).toBe('points');
    expect(toolGroup('polar')).toBe('projective');
  });
});
