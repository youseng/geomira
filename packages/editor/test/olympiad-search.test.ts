import { describe, expect, it } from 'vitest';
import { keyAction } from '../src/keymap';
import { TOOL_GROUPS } from '../src/tool-groups';
import { searchTools } from '../src/tool-search';

const tools = TOOL_GROUPS.flatMap((g) => g.tools).filter((t) => t.id !== 'claim');

describe('construction search', () => {
  it('ranks the requested tangent above a similitude centre whose help mentions it', () => {
    for (const phrase of ['tangent at point', 'tangent at a point', 'tangent to circle']) {
      expect(searchTools(tools, phrase)[0], phrase).toMatchObject({
        kind: 'tool',
        tool: { id: 'tangent' },
      });
    }
  });

  it('finds both arc midpoints through a chord and its perpendicular bisector', () => {
    for (const phrase of ['arc midpoint', 'midpoint of arc', 'midpoint of an arc']) {
      const matches = searchTools(tools, phrase);
      expect(matches[0], phrase).toMatchObject({ kind: 'tool', tool: { id: 'arc_midpoint' } });
      expect(
        matches.find((hit) => hit.kind === 'recipe'),
        phrase,
      ).toMatchObject({
        kind: 'recipe',
        recipe: {
          title: 'Both arc midpoints',
          steps: [{ tool: 'perp_bisector' }, { tool: 'intersection' }],
        },
      });
    }
  });

  it('finds the same tool for dependent paths and moving-line envelopes', () => {
    for (const phrase of ['trace locus', 'locus tracing', 'envelope', 'reverse trace']) {
      expect(searchTools(tools, phrase)[0], phrase).toMatchObject({
        kind: 'tool',
        tool: { id: 'trace' },
      });
    }
  });

  it('keeps 8 for the incircle and uses * with or without Shift for Trace', () => {
    const input = { ctrl: false, alt: false, shift: false };
    expect(keyAction({ ...input, key: '8' })).toEqual({ kind: 'tool', tool: 'incircle' });
    for (const shift of [false, true])
      expect(keyAction({ ...input, key: '*', shift })).toEqual({ kind: 'tool', tool: 'trace' });
  });
});
