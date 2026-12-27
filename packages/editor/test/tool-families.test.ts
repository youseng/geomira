import { describe, expect, it } from 'vitest';
import { familyFace, TOOL_FAMILIES, toolFamily } from '../src/tool-families';
import { toolGroup } from '../src/tool-groups';
import { TOOLS } from '../src/tools';

/** ADR-0315: the palette's buttons are data over the tool table. */
describe('tool families', () => {
  it('every tool is in exactly one family', () => {
    const listed = TOOL_FAMILIES.flatMap((f) => f.tools.map((t) => t.id));
    expect([...listed].sort()).toEqual(TOOLS.map((t) => t.id).sort());
    for (const f of TOOL_FAMILIES) for (const t of f.tools) expect(toolFamily(t.id)).toBe(f.id);
    expect(toolFamily('own')).toBeUndefined();
  });

  it('a family lies inside one group, so there is one hierarchy', () => {
    for (const f of TOOL_FAMILIES)
      expect(new Set(f.tools.map((t) => toolGroup(t.id))).size, f.id).toBe(1);
  });

  it('the buttons in rows of two, each with its menu in order', () => {
    expect(TOOL_FAMILIES.map((f) => [f.id, ...f.tools.map((t) => t.id)])).toEqual([
      ['move', 'move'],
      ['point', 'point', 'glider'],
      ['intersection', 'intersection', 'second_intersection'],
      ['midpoint', 'midpoint'],
      ['segment', 'segment', 'polygon'],
      ['line', 'line', 'ray'],
      ['perpendicular', 'perpendicular', 'parallel', 'perp_bisector'],
      ['foot', 'foot'],
      ['bisector', 'bisector', 'ext_bisector', 'symmedian'],
      ['circle', 'circle', 'circle3', 'circle_radius', 'diameter_circle', 'arc', 'arc_midpoint'],
      [
        ...['centers', 'circumcenter', 'incenter', 'orthocenter', 'centroid', 'ninepoint_center'],
        ...['excenter', 'symmedian_point', 'isogonal', 'kimberling'],
      ],
      ['triangle_circles', 'circumcircle', 'incircle', 'excircle', 'ninepoint_circle'],
      [
        ...['tangent', 'tangent', 'radical_axis', 'radical_center'],
        ...['exsimilicenter', 'insimilicenter'],
      ],
      [
        ...['transform', 'reflect', 'rotate', 'translate', 'homothety', 'spiral', 'spiral_center'],
        ...['projective_map', 'send_to_infinity', 'apply_map', 'derived_layer'],
      ],
      ['inversion', 'inversion', 'inversion_fixing', 'sqrt_bc', 'sqrt_bc2', 'feet_inversion'],
      ['conic', 'conic5', 'ellipse', 'hyperbola', 'parabola', 'foci'],
      [
        ...['projective', 'pole', 'polar', 'harmonic_point', 'harmonic_line'],
        ...['cross_ratio', 'cross_ratio_lines', 'line_at_infinity'],
      ],
      ['conditions', 'condition_point', 'move_such_that', 'trace'],
      ['marks', 'mark_angle', 'mark_right', 'mark_segment', 'text_box', 'text', 'draw'],
      [
        ...['measure', 'measure_distance', 'measure_angle', 'measure_ratio', 'measure_area'],
        ...['measure_power', 'claim'],
      ],
    ]);
  });

  it('labels are distinct and the short ones fit the phone strip', () => {
    for (const key of ['label', 'short'] as const)
      expect(new Set(TOOL_FAMILIES.map((f) => f[key])).size).toBe(TOOL_FAMILIES.length);
    for (const f of TOOL_FAMILIES) expect(f.short.length, f.short).toBeLessThanOrEqual(11);
    expect(Object.isFrozen(TOOL_FAMILIES)).toBe(true);
  });

  it('the face: the active tool, else the last used, else the first; none for no tools', () => {
    const circle = TOOL_FAMILIES.find((f) => f.id === 'circle');
    if (circle === undefined) throw new Error('circle');
    expect(familyFace(circle, 'arc', 'circle3')?.id).toBe('arc');
    expect(familyFace(circle, 'line', 'circle3')?.id).toBe('circle3');
    expect(familyFace(circle, 'line', 'line')?.id).toBe('circle');
    expect(familyFace(circle, 'line', undefined)?.id).toBe('circle');
    expect(familyFace({ tools: [] }, 'line', 'line')).toBeUndefined();
  });
});
