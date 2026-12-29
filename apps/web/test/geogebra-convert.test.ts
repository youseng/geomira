/** ADR-0317. A successful import has to survive a file round trip and a new input. */
import { expect, it } from 'vitest';
import fc from 'fast-check';
import { createRegistry } from '@geomira/kernel/registry';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { figureOf, movePoint, type Figure } from '../src/figure';
import { convert } from '../src/geogebra/convert';
import { decimal, numberOf } from '../src/geogebra/objects';
import type { GgbCommand } from '../src/geogebra/types';
import type { Item, Fields } from '../src/geogebra/worksheet';

const registry = createRegistry();

function item(label: string, type: string, tags: Record<string, Fields> = {}): Item {
  return { label, type, fields: new Map(Object.entries(tags)) };
}
function point(label: string, x: number, y: number): Item {
  return item(label, 'point', { coords: { x: String(x), y: String(y), z: '1' } });
}
function cmd(name: string, inputs: string[], ...outputs: string[]): GgbCommand {
  return { name, inputs, outputs };
}
function open(
  items: Item[],
  commands: GgbCommand[] = [],
  expressions: Record<string, string> = {},
) {
  return convert(
    {
      title: '',
      items: new Map(items.map((i) => [i.label, i])),
      producers: new Map(commands.flatMap((c) => c.outputs.map((o) => [o, c] as const))),
      expressions: new Map(Object.entries(expressions)),
      warnings: [],
    },
    registry,
    'Round trip',
  );
}
function read(f: Figure, name: string) {
  const o = f.doc.objects.find((x) => x.name === name);
  if (!o) throw new Error('Missing ' + name);
  const v = f.evaluation.values.get(o.id);
  if (v?.kind !== 'point') throw new Error('Not a point ' + name);
  return v;
}
const A = point('A', 0, 0);
const B = point('B', 4, 0);
const C = point('C', 1, 3);

it('retains free points, gliders and affine points after moving the input', () => {
  const { doc, imported, skipped } = open(
    [A, B, C, item('a', 'segment'), point('P', 1, 0), point('Q', -3, 3)],
    [cmd('Segment', ['A', 'B'], 'a'), cmd('Point', ['a'], 'P')],
    { Q: 'A + C - B' },
  );
  expect(imported).toBe(6);
  expect(skipped).toEqual([]);
  const data = printPortable(doc);
  expect(data).toContain('on(a, 0.25)');
  const reopened = parsePortable(data, registry);
  expect(reopened.diagnostics).toEqual([]);
  const f = figureOf(reopened.doc, registry);
  const moved = movePoint(f, registry, doc.objects[1]?.id ?? 0, 8, 4);
  expect(read(moved, 'P')).toMatchObject({ x: 2, y: 1 });
  expect(read(moved, 'Q')).toMatchObject({ x: -7, y: -1 });
});

it('finds the correct side of a circle from the saved root, even if the order changes', () => {
  const { doc, skipped } = open(
    [A, B, item('w', 'conic'), item('l', 'line'), point('D', -4, 0), point('E', 4, 0)],
    [
      cmd('Circle', ['A', 'B'], 'w'),
      cmd('Line', ['B', 'A'], 'l'),
      cmd('Intersect', ['w', 'l'], 'D', 'E'),
    ],
  );
  expect(skipped).toEqual([]);
  const moved = movePoint(figureOf(doc, registry), registry, doc.objects[1]?.id ?? 0, 0, 7);
  expect(read(moved, 'D').y).toBeCloseTo(-7, 9);
  expect(read(moved, 'E').y).toBeCloseTo(7, 9);
});

it('keeps the supported subset without freezing an unsupported construction or its children', () => {
  const { doc, skipped } = open(
    [A, B, C, point('D', 2, 2), point('E', 8, 0)],
    [
      cmd('PrivateMacro', ['A', 'B'], 'C'),
      cmd('Midpoint', ['A', 'C'], 'D'),
      cmd('Midpoint', ['A', 'B'], 'E'),
    ],
  );
  expect(doc.objects.map((o) => o.name)).toEqual(['A', 'B']);
  expect(skipped).toHaveLength(3);
  expect(skipped.join(' ')).toMatch(/PrivateMacro.*Needs C.*differs/u);
});

it('preserves homogeneous coordinates, visibility, line appearance and distinct identifiers', () => {
  const a = item('Alice', 'point', {
    coords: { x: '6', y: '4', z: '2' },
    show: { label: 'true', object: 'true' },
  });
  const b = item('P1', 'point', {
    coords: { x: '-4', y: '0', z: '1' },
    show: { label: 'false', object: 'false' },
  });
  const l = item('f', 'line', {
    coords: { x: '2', y: '-7', z: '8' },
    objColor: { r: '240', g: '10', b: '32' },
    lineStyle: { type: '10', thickness: '4', opacity: '255' },
  });
  const result = open([a, b, l], [cmd('Line', ['Alice', 'P1'], 'f')]);
  expect(result.skipped).toEqual([]);
  const [first, second, line] = result.doc.objects;
  expect(first?.name).toBe('P2');
  expect(first?.style.label).toBe('Alice');
  expect(second?.style).toMatchObject({ hidden: true, label: '' });
  expect(line?.style).toMatchObject({ color: '#f00a20', dash: 'dashed', width: 2 });
  expect(read(figureOf(result.doc, registry), 'P2')).toMatchObject({ x: 3, y: 2 });
});

it('keeps a parameter, trigonometry in radians, and a rotation in degrees', () => {
  const data = open(
    [
      A,
      B,
      item('k', 'numeric', { slider: { min: '1', max: '3' }, value: { val: '2' } }),
      item('α', 'angle', { value: { val: String(Math.PI / 2) } }),
      point('Q', 0, 4),
      point('P', 2, 1),
    ],
    [cmd('Rotate', ['B', 'α', 'A'], 'Q')],
    { α: '90°', P: '(k, sin(π / 2))' },
  );
  expect(data.skipped).toEqual([]);
  expect(printPortable(data.doc)).toContain('param(1, 3, 2)');
  const f = figureOf(data.doc, registry);
  expect(read(f, 'Q').y).toBeCloseTo(4, 9);
  expect(read(f, 'P')).toMatchObject({ x: 2, y: 1 });
});

it('interprets a clockwise turn using the saved minor angle style', () => {
  const result = open(
    [
      A,
      B,
      point('D', 0, 4),
      item('α', 'angle', {
        angleStyle: { val: '1' },
        value: { val: String(1.5 * Math.PI) },
        show: { object: 'true' },
      }),
    ],
    [cmd('Angle', ['D', 'A', 'B'], 'α')],
  );
  expect(result.skipped).toEqual([]);
  expect(printPortable(result.doc)).toContain('angle(D, A, B)');
  expect(printPortable(result.doc)).toContain('mark_angle(D, A, B)');
});

it('bounds algebra inside coordinates and rejects growing exact expressions before evaluation', () => {
  const n = Array.from({ length: 18 }, (_, i) => 'n' + String(i));
  const expressions = Object.fromEntries(
    n.map((key, index) => {
      const previous = n[index - 1];
      return [key, previous ? previous + ' * ' + previous : '1.000000000000001'];
    }),
  );
  const result = open(
    [
      A,
      ...n.map((key) => item(key, 'numeric')),
      B,
      item('huge', 'line', { coords: { x: '1', y: '0', z: '0' } }),
    ],
    [],
    { ...expressions, huge: 'x = 0' + ' '.repeat(2048) },
  );
  expect(result.skipped.some((reason) => reason.includes('arithmetic limit'))).toBe(true);
  expect(result.skipped.some((reason) => reason.includes('huge'))).toBe(true);
  expect(result.doc.objects.at(-1)?.name).toBe('B');
});

it('limits oversized arguments without turning their outputs into free points', () => {
  const report = open(
    [A, B, point('M', 2, 0)],
    [cmd('Midpoint', ['A', 'B' + ' '.repeat(2048)], 'M')],
  );
  expect(report.imported).toBe(2);
  expect(report.skipped[0]).toMatch(/M .*limit/u);
});

it.each(['A; D = (1,2)', 'System(1)', '2 + 3 # forged', 'X + 1', '1e1000', 'NaN', '2^20000'])(
  'rejects unsupported expression %s without using its cached value',
  (src) => {
    const data = open([A, item('k', 'numeric', { value: { val: '1' } })], [], { k: src });
    expect(data.doc.objects.map((o) => o.name)).toEqual(['A']);
    expect(data.skipped).toHaveLength(1);
  },
);

it('rejects missing geometry rather than opening a blank document', () => {
  expect(() => open([item('P', 'point', { coords: { x: 'NaN', y: '0', z: '0' } })])).toThrow(/2D/u);
  expect(() => open([item('E', 'point3d')])).toThrow(/2D/u);
});

it('represents finite decimal inputs without exponent syntax', () => {
  fc.assert(
    fc.property(fc.double({ noNaN: true, noDefaultInfinity: true }), (n) => {
      expect(decimal(n)).not.toMatch(/[eE]/u);
      expect(Number(decimal(n))).toBe(n === 0 ? 0 : n);
    }),
  );
  expect(numberOf('1e-400')).toBeUndefined();
  expect(numberOf('0xFF')).toBeUndefined();
});

it('uses the other intersection of a secant even after moving through the tangent', () => {
  const { doc, skipped } = open(
    [A, B, point('D', 2, 2), item('c', 'conic'), item('l', 'line'), point('X', 0, 4)],
    [
      cmd('Circle', ['A', 'B'], 'c'),
      cmd('Line', ['B', 'D'], 'l'),
      cmd('Intersect', ['l', 'c', '2'], 'X'),
    ],
  );
  expect(skipped).toEqual([]);
  expect(printPortable(doc)).toContain('other(B)');
  const id = doc.objects.find((o) => o.name === 'D')?.id;
  if (!id) throw new Error('Missing D');
  const moved = movePoint(figureOf(doc, registry), registry, id, 6, 2);
  expect(read(moved, 'X').y).toBeCloseTo(-4, 8);
});

it('draws segment ticks, multiple angle arcs and live values from the saved style', () => {
  const show = { object: 'true', label: 'false' };
  const { doc, skipped } = open(
    [
      A,
      B,
      C,
      item('g', 'segment', { show, decoration: { type: '2' } }),
      item('α', 'angle', { show, decoration: { type: '1' }, angleStyle: { val: '1' } }),
      item('β', 'angle', {
        show: { ...show, label: 'true' },
        labelMode: { val: '2' },
        angleStyle: { val: '1' },
      }),
    ],
    [
      cmd('Segment', ['A', 'B'], 'g'),
      cmd('Angle', ['B', 'A', 'C'], 'α'),
      cmd('Angle', ['C', 'B', 'A'], 'β'),
    ],
  );
  expect(skipped).toEqual([]);
  const data = printPortable(doc);
  expect(data).toContain('mark_segment(on(g, 0), on(g, 1), 2)');
  expect(data).toContain('mark_angle(B, A, C, 2)');
  expect(figureOf(doc, registry).scene.primitives.some((p) => p.label?.text.includes('°'))).toBe(
    true,
  );
});

it('omits loose cells but retains numbered points and their numeric dependencies', () => {
  const cells = [
    item('B2', 'numeric', { value: { val: '2' } }),
    item('C1', 'numeric', { value: { val: '5' } }),
  ];
  const sheet = {
    title: '',
    items: new Map(cells.map((i) => [i.label, i])),
    producers: new Map<string, GgbCommand>(),
    expressions: new Map<string, string>(),
    spreadsheet: true,
    warnings: [],
  };
  expect(() => convert(sheet, registry, 'Cells')).toThrow(
    /No supported 2D objects.*Spreadsheet cell/u,
  );
  sheet.items.set('A1', point('A1', 2, 1));
  sheet.expressions.set('A1', '(B2,1)');
  const result = convert(sheet, registry, 'Cells');
  expect(result.imported).toBe(2);
  expect(result.skipped).toEqual(['C1 — Spreadsheet cell.']);
  expect(printPortable(result.doc)).toContain('B2');
});

it('preserves inline circle paths, nested measurements and downstream dependencies on reopen', () => {
  const { doc, imported, skipped } = open(
    [A, B, point('P', 2.5, 0), point('Q', 2, 4), point('M', 2.25, 2)],
    [
      cmd('Point', ['Circle[A, 2.5]'], 'P'),
      cmd('Point', ['Circle(Midpoint(A, B), Distance[A, B])'], 'Q'),
      cmd('Midpoint', ['P', 'Q'], 'M'),
    ],
  );
  expect(skipped).toEqual([]);
  expect(imported).toBe(5);
  const reopened = parsePortable(printPortable(doc), registry);
  expect(reopened.diagnostics).toEqual([]);
  expect(reopened.doc.objects).toHaveLength(5);
  const f = figureOf(reopened.doc, registry);
  const moved = movePoint(f, registry, doc.objects[1]?.id ?? 0, 6, 0);
  expect(read(moved, 'Q').x).toBeCloseTo(3, 9);
  expect(read(moved, 'Q').y).toBeCloseTo(6, 9);
  expect(read(moved, 'M').x).toBeCloseTo(2.75, 9);
  const movedA = movePoint(f, registry, doc.objects[0]?.id ?? 0, 1, 1);
  expect(read(movedA, 'P')).toMatchObject({ x: 3.5, y: 1 });
});

it('keeps inline paths with coordinates and circles passing through a point', () => {
  const { doc, skipped } = open(
    [A, B, point('P', 1, 0), point('Q', 4, 0), point('R', 8, 0)],
    [
      cmd('Point', ['Segment[(0, 0), B]'], 'P'),
      cmd('Intersect', ['Circle[A, B]', 'Line[A, B]', '1'], 'Q'),
      cmd('Point', ['Ray[A, B]'], 'R'),
    ],
  );
  expect(skipped).toEqual([]);
  const moved = movePoint(figureOf(doc, registry), registry, doc.objects[1]?.id ?? 0, 0, 6);
  expect(read(moved, 'P').y).toBeCloseTo(1.5, 9);
  expect(read(moved, 'Q').y).toBeCloseTo(6, 9);
  expect(read(moved, 'R').y).toBeCloseTo(12, 9);
});

it.each([
  'Circle[A, 2)',
  'Circle[A, 2] + 1',
  'Circle[A,,2]',
  'Circle[A, Z]',
  'Script[A, 2]',
  'Circle[A, 2], Line[A, B]',
  'Circle['.repeat(40) + 'A, 2]'.repeat(40),
])('skips unsafe or invalid inline paths and their children: %s', (path) => {
  const { imported, skipped } = open(
    [A, B, point('P', 2, 0), point('M', 1, 0)],
    [cmd('Point', [path], 'P'), cmd('Midpoint', ['A', 'P'], 'M')],
  );
  expect(imported).toBe(2);
  expect(skipped).toHaveLength(2);
});

it('does not interpret a custom tool as a built-in inline constructor', () => {
  const items = [A, B, point('P', 4, 0)];
  const result = convert(
    {
      title: '',
      items: new Map(items.map((i) => [i.label, i])),
      producers: new Map([['P', cmd('Point', ['Circle[A,B]'], 'P')]]),
      macros: new Set(['Circle']),
      expressions: new Map(),
      warnings: [],
    },
    registry,
    'Custom tool',
  );
  expect(result.imported).toBe(2);
  expect(result.skipped).toEqual([expect.stringContaining('Custom GeoGebra tool Circle')]);
});

it.each([
  'Line[A]',
  'Midpoint[A]',
  'AngleBisector[Line[A,B], Line[B,C]]',
  'Circle[A,2,3,4,5]',
  'Circle[A,2',
  'Circle[A,2]x',
  'Circle[A,' + '('.repeat(12) + '2' + ')'.repeat(12) + ']',
])('reports unresolved inline objects in %s', (source) => {
  const result = open([A, B, C, point('P', 2, 0)], [cmd('Point', [source], 'P')]);
  expect(result.imported).toBe(3);
  expect(result.skipped).toHaveLength(1);
});

it('keeps both imported secant roots distinct after crossing the tangent', () => {
  const secant = [A, B, point('D', 2, 2), item('c', 'conic'), item('l', 'line')];
  const result = open(
    [...secant, point('X', 0, 4), point('Y', 4, 0), point('M', 2, 2)],
    [
      cmd('Circle', ['A', 'B'], 'c'),
      cmd('Line', ['B', 'D'], 'l'),
      cmd('Intersect', ['l', 'c'], 'X', 'Y'),
      cmd('Midpoint', ['X', 'Y'], 'M'),
    ],
  );
  expect(result.skipped).toEqual([]);
  const { doc } = parsePortable(printPortable(result.doc), registry);
  const id = doc.objects.find((o) => o.name === 'D')?.id;
  if (!id) throw Error('Missing D');
  const moved = movePoint(figureOf(doc, registry), registry, id, 6, 2);
  expect(read(moved, 'X')).toMatchObject({ x: 0, y: -4 });
  expect(read(moved, 'Y')).toMatchObject({ x: 4, y: 0 });
  expect(read(moved, 'M')).toMatchObject({ x: 2, y: -2 });
});
