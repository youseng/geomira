/** The tool card's demo (ADR-0275): the picks and the result come from running the tool. */
import { createRegistry } from '@geomira/kernel/registry';
import { describe, expect, it } from 'vitest';
import { toolDemo } from '../src/tool-demo';
import { TOOLS } from '../src/tools';
import type { ToolId } from '../src/tool-state';

const env = { registry: createRegistry() };

/** Tools whose card has words only, each for a reason the module comment names. */
const WITHOUT: readonly ToolId[] = [
  // No picks, typed text, or a panel of their own.
  ...(['move', 'point', 'glider', 'move_such_that', 'condition_point', 'trace', 'text'] as const),
  ...(['text_box', 'draw', 'claim', 'derived_layer', 'line_at_infinity'] as const),
  // A map or a number is not drawn.
  ...(['inversion', 'sqrt_bc', 'sqrt_bc2', 'feet_inversion', 'inversion_fixing'] as const),
  ...(['projective_map', 'send_to_infinity', 'cross_ratio', 'cross_ratio_lines'] as const),
  ...(['measure_ratio', 'measure_area', 'measure_power'] as const),
  // They need a special position: a right angle, a known intersection, collinear or concurrent.
  ...(['second_intersection', 'mark_right', 'harmonic_point', 'harmonic_line'] as const),
];

describe('tool demos (ADR-0275)', () => {
  it('every tool has a demo, except the ones listed with their reason', () => {
    const without = TOOLS.filter((t) => toolDemo(t.id, env) === undefined).map((t) => t.id);
    expect([...without].sort()).toEqual([...WITHOUT].sort());
  });

  it('draws one object per pick, each of the picks once, and a finite result', () => {
    for (const t of TOOLS) {
      const d = toolDemo(t.id, env);
      if (d === undefined) continue;
      expect(d.picks.length, t.id).toBeGreaterThanOrEqual(t.steps.length);
      expect(new Set(d.picks).size, t.id).toBe(d.picks.length);
      const drawn = new Set(d.sample.primitives.map((p) => p.id));
      expect(
        d.picks.filter((id) => !drawn.has(id)).length,
        `${t.id}: only a map is picked without being drawn`,
      ).toBe(t.steps.filter((s) => s.pick === 'transform').length);
      expect(JSON.stringify(d.made), t.id).not.toMatch(/NaN|Infinity/u);
      expect(
        d.made.primitives.some((p) => d.picks.includes(p.id)),
        t.id,
      ).toBe(false);
    }
  });

  it('shows what the tool builds: the midpoint of the two picked points', () => {
    const d = toolDemo('midpoint', env);
    const at = (id: number) => d?.sample.primitives.find((p) => p.id === id)?.shape;
    const [a, b] = (d?.picks ?? []).map(at);
    const m = d?.made.primitives[0]?.shape;
    if (a?.kind !== 'point' || b?.kind !== 'point' || m?.kind !== 'point')
      throw new Error('expected three points');
    expect(m.at.x).toBeCloseTo((a.at.x + b.at.x) / 2, 12);
    expect(m.at.y).toBeCloseTo((a.at.y + b.at.y) / 2, 12);
  });

  it('is the same every time', () => {
    expect(toolDemo('tangent', env)).toEqual(toolDemo('tangent', env));
  });
});
