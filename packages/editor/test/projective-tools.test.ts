/**
 * ADR-0086: the Projective Geometry group of the toolbar, its tools building what the
 * language writes, points at infinity and the line at infinity picked in the objects panel,
 * and the names its tools give (cr_ABCD, H_{ABC}, h_abc, pol_P, P_{l}, proj_…, inf_…, l_inf).
 */
import { describe, expect, it } from 'vitest';
import { call, lit } from '@geomira/kernel/expr';
import { fromInteger } from '@geomira/num/rational';
import { print } from '@geomira/lang/print';
import type { ToolInput } from '../src/machine';
import { chooseTool } from '../src/selection-tool';
import { TOOL_GROUPS, toolGroup } from '../src/tool-groups';
import type { ToolId } from '../src/tool-state';
import type { EditorState } from '../src/state';
import { MAX_TAGGED_NAME, tagOf, taggedBase, taggedVariant } from '../src/tagged-names';
import {
  addedNames,
  defText,
  edit,
  editorOf,
  env,
  idOf,
  input,
  ok,
  useTool,
  valueOf,
} from './helpers/editor';

const SQUARE = [
  'A = (0, 0)',
  'B = (1, 0)',
  'C = (1, 1)',
  'D = (0, 1)',
  'E = (3, 0)',
  'O = (5, 7)',
  'F = (2, 3)',
  'a = line(O, A)',
  'b = line(O, B)',
  'c = line(O, C)',
  'd = line(O, D)',
  'l = line(A, B)',
  'k = line(D, C)',
  'X = intersect(l, k)',
  'Y = intersect(line(A, D), line(B, C))',
  'G = (-2, 0)',
  'e = line(O, E)',
  'g = line(O, G)',
  'w = circle(A, B)',
  'q = conic((1, 1), (2, 1/2), (-1, -1), (4, 1/4), (1/2, 2))',
].join('\n');

const pick = (s: EditorState, name: string): ToolInput => ({ kind: 'object', id: idOf(s, name) });

function build(text: string, tool: ToolId, names: string[]): [EditorState, string] {
  const before = useTool(editorOf(text), tool);
  const s = names.reduce((t, n) => input(t, pick(t, n)), before);
  const [made] = addedNames(before, s);
  return [s, made ?? ''];
}

function num(s: EditorState, name: string): number | string {
  const v = valueOf(s, name);
  return v.kind === 'number' ? v.v : v.kind;
}

describe('the Projective Geometry group', () => {
  it('holds the projective tools, after Maps, with the polar and the pole', () => {
    const g = TOOL_GROUPS.find((x) => x.id === 'projective');
    expect(g?.label).toBe('Projective Geometry');
    expect(g?.tools.map((t) => t.id)).toEqual([
      'pole',
      'polar',
      'harmonic_point',
      'harmonic_line',
      'cross_ratio',
      'cross_ratio_lines',
      'line_at_infinity',
    ]);
    const order = TOOL_GROUPS.map((x) => x.id);
    expect(order.indexOf('projective')).toBe(order.indexOf('maps') + 1);
    // ADR-0091: the projective map and the map sending a line to infinity are Maps.
    expect(toolGroup('projective_map')).toBe('maps');
    expect(toolGroup('send_to_infinity')).toBe('maps');
    expect(toolGroup('cross_ratio')).toBe('projective');
  });
});

describe('cross ratio tools', () => {
  it('a unit square in vertex order: cr_ABCD = 2, shown; swapping the last two: cr_ABDC = 1/2', () => {
    const [s, name] = build(SQUARE, 'cross_ratio', ['A', 'B', 'C', 'D']);
    expect(name).toBe('cr_ABCD');
    expect(defText(s, name)).toBe('cross_ratio(A, B, C, D)');
    expect(num(s, name)).toBe(2);
    expect(s.doc.objects.find((o) => o.name === name)?.style.show).toBe(true);
    const [t, swapped] = build(SQUARE, 'cross_ratio', ['A', 'B', 'D', 'C']);
    expect(swapped).toBe('cr_ABDC');
    expect(num(t, swapped)).toBe(0.5);
  });

  it('moving a vertex off the circle makes it undefined; moving it back restores it', () => {
    const [s, name] = build(SQUARE, 'cross_ratio', ['A', 'B', 'C', 'D']);
    const to = (y: number) =>
      edit(s, {
        kind: 'redefine',
        id: idOf(s, 'C'),
        def: call('point', [lit(fromInteger(1)), lit(fromInteger(y))]),
      });
    const off = to(2);
    expect(valueOf(off, name).kind).toBe('undefined');
    const back = edit(off, {
      kind: 'redefine',
      id: idOf(s, 'C'),
      def: call('point', [lit(fromInteger(1)), lit(fromInteger(1))]),
    });
    expect(num(back, name)).toBe(2);
  });

  it('a point at infinity from the objects panel: (A, E; B, X∞) on line l', () => {
    const [s, name] = build(SQUARE, 'cross_ratio', ['A', 'E', 'B', 'X']);
    expect(name).toBe('cr_AEBX');
    // a = 0, b = 3, c = 1, d = ∞: (a − c)/(b − c) = −1/2.
    expect(num(s, name)).toBe(-0.5);
  });

  it('four concurrent lines: cr_abeg equals the cross ratio of their points on a transversal', () => {
    const [s, name] = build(SQUARE, 'cross_ratio_lines', ['a', 'b', 'e', 'g']);
    expect(name).toBe('cr_abeg');
    const [t, pts] = build(SQUARE, 'cross_ratio', ['A', 'B', 'E', 'G']);
    expect(pts).toBe('cr_ABEG');
    // a = 0, b = 1, c = 3, d = −2: (−3)(3) / ((2)(−2)) = 9/4.
    expect(num(t, pts)).toBe(2.25);
    expect(num(s, name)).toBeCloseTo(2.25, 12);
  });

  it('four lines that are not concurrent are undefined, with the reason', () => {
    const [s, name] = build(SQUARE, 'cross_ratio_lines', ['a', 'b', 'c', 'l']);
    const v = valueOf(s, name);
    expect(v.kind === 'undefined' && v.reason).toBe(
      'the four lines are not concurrent: a pencil needs one common point',
    );
  });
});

describe('harmonic conjugates, polar, pole and maps', () => {
  it('harmonic_conjugate of points is H_{ABE}; of lines h_abc', () => {
    const [s, h] = build(SQUARE, 'harmonic_point', ['A', 'E', 'B']);
    expect([h, defText(s, h)]).toEqual(['H_{AEB}', 'harmonic_conjugate(A, E, B)']);
    const v = valueOf(s, h);
    // (0, 3; 1, x) = −1 → x = −3.
    expect(v.kind === 'point' && [v.x, v.y]).toEqual([-3, 0]);
    const [t, hl] = build(SQUARE, 'harmonic_line', ['a', 'b', 'c']);
    expect([hl, defText(t, hl)]).toEqual(['h_abc', 'harmonic_conjugate(a, b, c)']);
  });

  it('the polar of a point at infinity (from the panel) is pol_X; the pole of the line at infinity is the center', () => {
    const [s, p] = build(SQUARE, 'polar', ['X', 'w']);
    expect([p, defText(s, p)]).toEqual(['pol_X', 'polar(X, w)']);
    const [t, inf] = build(SQUARE, 'line_at_infinity', []);
    expect(inf).toBe('');
    const s2 = ok(chooseTool(editorOf(SQUARE), 'line_at_infinity', env));
    expect(defText(s2, 'l_inf')).toBe('line_at_infinity()');
    const pole = ['l_inf', 'w'].reduce((x, n) => input(x, pick(x, n)), useTool(s2, 'pole'));
    const [P] = addedNames(s2, pole);
    expect(P).toBe('P_{inf}');
    const v = valueOf(pole, P ?? '');
    expect(v.kind === 'point' && [v.x, v.y]).toEqual([0, 0]);
    expect(t.tool).toBe('line_at_infinity');
  });

  it('the projective map takes four source points then their images, a source its own image', () => {
    const [s, f] = build(SQUARE, 'projective_map', ['A', 'B', 'C', 'D', 'A', 'B', 'F', 'D']);
    expect(f).toBe('proj_ABCD_ABFD');
    expect(defText(s, f)).toBe('projective(A, B, C, D, A, B, F, D)');
    expect(valueOf(s, f).kind).toBe('transform');
  });

  it('send to infinity: inf_l; applied to l it gives the line at infinity', () => {
    const [s, f] = build(SQUARE, 'send_to_infinity', ['l']);
    expect([f, defText(s, f)]).toEqual(['inf_l', 'send_to_infinity(l)']);
    const t = ['inf_l', 'l'].reduce((x, n) => input(x, pick(x, n)), useTool(s, 'apply_map'));
    const [img] = addedNames(s, t);
    expect(valueOf(t, img ?? '').kind).toBe('ideal_line');
  });
});

describe('the line at infinity in the GUI', () => {
  it('choosing the tool builds l_inf once; choosing it again reuses it', () => {
    const s = ok(chooseTool(editorOf(SQUARE), 'line_at_infinity', env));
    expect(addedNames(editorOf(SQUARE), s)).toEqual(['l_inf']);
    expect(valueOf(s, 'l_inf').kind).toBe('ideal_line');
    const again = ok(chooseTool(useTool(s, 'move'), 'line_at_infinity', env));
    expect(again.doc.objects.length).toBe(s.doc.objects.length);
    const undone = edit(s, { kind: 'undo' });
    expect(undone.doc.objects.some((o) => o.name === 'l_inf')).toBe(false);
  });

  it('the Line tool joins a finite point and a point at infinity, and two points at infinity', () => {
    const [s, m] = build(SQUARE, 'line', ['O', 'X']);
    expect([m, defText(s, m)]).toEqual(['l_OX', 'line(O, X)']);
    const v = valueOf(s, m);
    expect(v.kind === 'line' && v.d.y).toBe(0);
    const [t, n] = build(SQUARE, 'line', ['X', 'Y']);
    expect(valueOf(t, n).kind).toBe('ideal_line');
  });

  it('the Intersection tool meets the line at infinity with a hyperbola: its two points at infinity', () => {
    const s = ok(chooseTool(editorOf(SQUARE), 'line_at_infinity', env));
    const t = ['l_inf', 'q'].reduce((x, n) => input(x, pick(x, n)), useTool(s, 'intersection'));
    const made = addedNames(s, t);
    expect(made.length).toBe(2);
    expect(made.map((n) => valueOf(t, n).kind)).toEqual(['ideal_point', 'ideal_point']);
  });
});

describe('tagged names (tagged-names.ts)', () => {
  it('tags subscripted, primed and descriptive names', () => {
    expect(['A', 'A_1', "B'", 'C_{12}', 'M_a', 'l_AB', 'a', 'A*'].map(tagOf)).toEqual([
      'A',
      'A1',
      'Bp',
      'C12',
      'Ma',
      'AB',
      'a',
      'As',
    ]);
    expect(tagOf(undefined)).toBeUndefined();
  });

  it('builds grammatical deterministic names, or none', () => {
    expect(taggedBase('cr', 'all', ['A_1', "B'", 'C_{12}', 'D'])).toBe('cr_A1BpC12D');
    expect(taggedBase('H', 'all', ['A', 'B', 'C'])).toBe('H_{ABC}');
    expect(taggedBase('P', 'first', ['l_AB', 'w'])).toBe('P_{AB}');
    expect(taggedBase('cr', 'all', ['A', undefined, 'C', 'D'])).toBeUndefined();
    expect(taggedBase('H', 'all', ['α', 'B', 'C'])).toBeUndefined();
    const long = ['A_{12345}', 'B_{12345}', 'C_{12345}', 'D_{12345}'];
    expect(taggedBase('cr', 'all', long)).toBeUndefined();
    expect(
      Array.from(
        taggedBase('proj', 'all', [...long.slice(0, 2), 'C', 'D', 'E', 'F', 'G', 'H']) ?? '',
      ).length,
    ).toBeLessThanOrEqual(MAX_TAGGED_NAME);
    expect([taggedVariant('H_{ABC}', 2), taggedVariant('cr_ABCD', 3)]).toEqual([
      'H_{ABC2}',
      'cr_ABCD_3',
    ]);
  });

  it('a taken name gets the next variant; a user name is never changed', () => {
    const text = `${SQUARE}\ncr_ABCD = dist(A, B)`;
    const [s, name] = build(text, 'cross_ratio', ['A', 'B', 'C', 'D']);
    expect(name).toBe('cr_ABCD_2');
    expect(defText(s, 'cr_ABCD')).toBe('dist(A, B)');
  });

  it('the names survive save and reopen', () => {
    const [s] = build(SQUARE, 'cross_ratio', ['A', 'B', 'C', 'D']);
    const [t] = build(print(s.doc), 'harmonic_point', ['A', 'E', 'B']);
    const reopened = editorOf(print(t.doc));
    expect(reopened.doc.objects.map((o) => o.name)).toEqual(t.doc.objects.map((o) => o.name));
    expect(num(reopened, 'cr_ABCD')).toBe(2);
    expect(reopened.doc.objects.some((o) => o.name === 'H_{AEB}')).toBe(true);
  });
});
