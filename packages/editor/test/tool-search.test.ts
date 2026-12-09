/**
 * Tool search (ADR-0089): a tool named by the query first, then recipes, other names,
 * initials and words, with Kimberling centers by number or name.
 */
import { describe, expect, it } from 'vitest';
import { KIMBERLING_NAMES } from '../src/kimberling-names';
import { TOOL_ALIASES } from '../src/tool-aliases';
import { RECIPES } from '../src/tool-recipes';
import {
  initialsOf,
  SEARCH_LIMIT,
  searchTools,
  searchWords,
  type SearchHit,
} from '../src/tool-search';
import { TOOL_GROUPS } from '../src/tool-groups';
import { TOOLS } from '../src/tools';

/** The public tools in palette order, as the app searches them. */
const PUBLIC = TOOL_GROUPS.flatMap((g) => g.tools).filter((t) => t.id !== 'claim');
const ids = (hits: readonly SearchHit[]) =>
  hits.map((h) =>
    h.kind === 'tool'
      ? `${h.tool.id}${h.value === undefined ? '' : `:${h.value}`}`
      : `recipe:${h.recipe.id}`,
  );
const first = (q: string) => ids(searchTools(PUBLIC, q))[0];

describe('tool search words', () => {
  it('folds case, accents, centre, _ and -, and X(n)', () => {
    expect(searchWords('  Circum-Centre ')).toBe('circum center');
    expect(searchWords('X( 8 )')).toBe('x8');
    expect(searchWords('x(8)')).toBe(searchWords('X8'));
    expect(searchWords('Ãngle_bisector')).toBe('angle bisector');
  });

  it('initials of a label skip punctuation', () => {
    expect(initialsOf('Perpendicular bisector')).toBe('pb');
    expect(initialsOf('Nine-point circle')).toBe('npc');
    expect(initialsOf('Circle (3 points)')).toBe('c3p');
  });
});

describe('tool search ranking', () => {
  it('every tool searched by its label is the first hit', () => {
    const wrong = PUBLIC.filter((t) => first(t.label) !== t.id).map((t) => t.label);
    expect(wrong).toEqual([]);
  });

  it('"circle" lists the circle tools before tools that only mention circles', () => {
    const hits = ids(searchTools(PUBLIC, 'circle'));
    const circleTools = ['circle', 'circle_radius', 'circle3', 'diameter_circle'];
    for (const id of circleTools) expect(hits.indexOf(id)).toBeLessThan(hits.indexOf('glider'));
    expect(hits.slice(0, 4)).toEqual(circleTools);
  });

  it('a usual letter, a Kimberling number or another name finds the tool', () => {
    expect(first('O')).toBe('circumcenter');
    expect(first('H')).toBe('orthocenter');
    expect(first('X(6)')).toBe('symmedian_point');
    expect(first('x2')).toBe('centroid');
    expect(first('Lemoine point')).toBe('symmedian_point');
    expect(first('mirror')).toBe('reflect');
    expect(first('dilation')).toBe('homothety');
    expect(first('Euler circle')).toBe('ninepoint_circle');
  });

  it('initials find the tool ("pb", "npc")', () => {
    expect(first('pb')).toBe('perp_bisector');
    // Nine-point center and circle share the initials: the tie goes to palette order,
    // where the Triangle group puts each center before its circle (ADR-0091).
    expect(ids(searchTools(PUBLIC, 'npc')).slice(0, 2)).toEqual([
      'ninepoint_center',
      'ninepoint_circle',
    ]);
  });

  it('a recipe named by the query comes before tools that take part in it', () => {
    expect(ids(searchTools(PUBLIC, 'altitude')).slice(0, 3)).toEqual([
      'recipe:altitude',
      'foot',
      'perpendicular',
    ]);
    expect(first('median')).toBe('recipe:median');
    expect(first('Simson line')).toBe('recipe:simson_line');
  });

  it('a Kimberling center by number or by name gives the tool with its index', () => {
    expect(first('X(8)')).toBe('kimberling:8');
    expect(first('x 200'.replace(' ', ''))).toBe('kimberling:200');
    expect(first('Nagel point')).toBe('kimberling:8');
    expect(first('Fermat point')).toBe('kimberling:13');
    const hit = searchTools(PUBLIC, 'nagel')[0];
    expect(hit?.kind === 'tool' && hit.also).toBe('X(8) Nagel point');
    // X(1)–X(6) are tools of their own: the tool first, the Kimberling index after it.
    expect(ids(searchTools(PUBLIC, 'X(3)')).slice(0, 2)).toEqual(['circumcenter', 'kimberling:3']);
  });

  it('indices outside 1–200 and blank queries give no Kimberling hit', () => {
    expect(ids(searchTools(PUBLIC, 'x0'))).not.toContain('kimberling:0');
    expect(ids(searchTools(PUBLIC, 'x201')).some((h) => h.startsWith('kimberling:'))).toBe(false);
    expect(searchTools(PUBLIC, '')).toEqual([]);
    expect(searchTools(PUBLIC, '   ')).toEqual([]);
    expect(searchTools(PUBLIC, 'no-such-geometry-tool')).toEqual([]);
  });

  it('within a rank, palette order; at most SEARCH_LIMIT hits', () => {
    const hits = searchTools(PUBLIC, 'e');
    expect(hits.length).toBe(SEARCH_LIMIT);
    const pts = ids(searchTools(PUBLIC, 'point'));
    expect(pts[0]).toBe('point');
    expect(pts.indexOf('glider')).toBeLessThan(pts.indexOf('condition_point'));
  });

  it('a recipe whose tools are not all given is never a hit; nor a missing Kimberling tool', () => {
    const noSegment = PUBLIC.filter((t) => t.id !== 'segment');
    expect(ids(searchTools(noSegment, 'median'))).not.toContain('recipe:median');
    const noKimberling = PUBLIC.filter((t) => t.id !== 'kimberling');
    expect(ids(searchTools(noKimberling, 'Nagel point'))).toEqual([]);
  });
});

describe('search data', () => {
  it('every tool has another name, none blank', () => {
    for (const t of TOOLS) {
      expect(TOOL_ALIASES[t.id].length, t.id).toBeGreaterThan(0);
      for (const a of TOOL_ALIASES[t.id]) expect(searchWords(a), t.id).not.toBe('');
    }
  });

  it('recipes name existing public tools and no recipe title is a tool label', () => {
    const labels = new Set(TOOLS.map((t) => searchWords(t.label)));
    const known = new Set(PUBLIC.map((t) => t.id));
    for (const r of RECIPES) {
      expect(labels.has(searchWords(r.title)), r.id).toBe(false);
      expect(r.steps.length, r.id).toBeGreaterThan(0);
      for (const s of r.steps) expect(known.has(s.tool), `${r.id} ${s.tool}`).toBe(true);
    }
    expect(new Set(RECIPES.map((r) => r.id)).size).toBe(RECIPES.length);
  });

  it('Kimberling names: indices 7–200, each once, each with a name', () => {
    const seen = KIMBERLING_NAMES.map((k) => k.index);
    expect(new Set(seen).size).toBe(seen.length);
    for (const k of KIMBERLING_NAMES) {
      expect(k.index).toBeGreaterThanOrEqual(7);
      expect(k.index).toBeLessThanOrEqual(200);
      expect(k.names.length).toBeGreaterThan(0);
    }
  });
});
