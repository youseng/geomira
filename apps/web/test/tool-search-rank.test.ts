import { describe, expect, it } from 'vitest';
import { matchingTools, SEARCH_TOOLS } from '../src/tool-search';

/**
 * Tool search, then Enter, takes the first result: a tool searched by its own label must be
 * first. Regression: the Line at infinity's help says "not drawn", and it comes before Draw in
 * the palette, so "Draw" then Enter chose the Line at infinity.
 */
describe('tool search ranks a tool named by the query first', () => {
  it('"Draw" is Draw, "Line at infinity" is the Line at infinity', () => {
    expect(matchingTools('Draw')[0]?.id).toBe('draw');
    expect(matchingTools('draw')[0]?.id).toBe('draw');
    expect(matchingTools('Line at infinity')[0]?.id).toBe('line_at_infinity');
  });

  it('every tool searched by its label is the first result', () => {
    const wrong = SEARCH_TOOLS.filter((t) => matchingTools(t.label)[0]?.id !== t.id).map(
      (t) => `${t.label} -> ${matchingTools(t.label)[0]?.label ?? 'nothing'}`,
    );
    expect(wrong).toEqual([]);
  });

  it('names with a word starting with the query come before names containing it (ADR-0089)', () => {
    const all = matchingTools('circle');
    const starts = (t: (typeof all)[number]) => /(^|[\s(-])circle/iu.test(t.label);
    const first = all.findIndex((t) => !starts(t));
    expect(all.slice(0, first).map((t) => t.id)).toContain('circle');
    expect(all.slice(first).map((t) => t.id)).toEqual(
      expect.arrayContaining(['circumcircle', 'incircle', 'excircle']),
    );
    expect(
      all
        .slice(first)
        .filter((t) => /circle/iu.test(t.label))
        .some(starts),
    ).toBe(false);
    // Within each band of label matches, palette order (other names' matches come after).
    const contain = all.slice(first).filter((t) => /circle/iu.test(t.label));
    for (const band of [all.slice(0, first), contain]) {
      const order = band.map((t) => SEARCH_TOOLS.indexOf(t));
      expect(order).toEqual([...order].sort((a, b) => a - b));
    }
  });
});
