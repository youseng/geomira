import { createRegistry } from '@geomira/kernel/registry';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { expect, it } from 'vitest';
import { figureOf, movePoint } from '../src/figure';
import { convert } from '../src/geogebra/convert';
import type { Item } from '../src/geogebra/worksheet';

const registry = createRegistry();

function point(label: string, x: number, y: number): Item {
  const coords = { x: String(x), y: String(y), z: '1' };
  return { label, type: 'point', fields: new Map([['coords', coords]]) };
}

// The second intersection of the line through B=(4, 0) and D=(4-d, 2)
// with the radius-four circle. At d=0 the saved roots coincide at B.
function secant(d: number, outputs: string[], shared = true, ray = false) {
  const items: Item[] = [
    point('A', 0, 0),
    point('B', 4, 0),
    point('D', 4 - d, 2),
    point('U', 41000, 0),
    { label: 'c', type: 'conic', fields: new Map() },
    { label: 'l', type: ray ? 'ray' : 'line', fields: new Map() },
    point('X', 4 - (8 * d * d) / (4 + d * d), (16 * d) / (4 + d * d)),
    point('Y', 4, 0),
  ];
  const commands = [
    { name: 'Circle', inputs: ['A', shared ? 'B' : '4'], outputs: ['c'] },
    { name: ray ? 'Ray' : 'Line', inputs: ['B', 'D'], outputs: ['l'] },
    { name: 'Intersect', inputs: ['l', 'c'], outputs },
  ];
  const result = convert(
    {
      title: '',
      items: new Map(items.map((item) => [item.label, item])),
      producers: new Map(commands.flatMap((c) => c.outputs.map((o) => [o, c] as const))),
      expressions: new Map(),
      warnings: [],
    },
    registry,
    'Secant',
  );
  expect(result.skipped).toEqual([]);
  const text = printPortable(result.doc);
  const { doc, diagnostics } = parsePortable(text, registry);
  expect(diagnostics).toEqual([]);
  const id = (key: string) => doc.objects.find((o) => o.name === key)?.id ?? 0;
  const moved = movePoint(figureOf(doc, registry), registry, id('D'), 6, 2);
  const get = (key: string) => moved.evaluation.values.get(id(key));
  return { text, warnings: result.warnings, X: get('X'), Y: get('Y') };
}

it.each(['X', 'Y'])(
  'matches the two closest roots when %s comes first in a large drawing',
  (first) => {
    // Both saved points are within the coordinate tolerance of either root.
    const { X, Y, text } = secant(0.01, first === 'X' ? ['X', 'Y'] : ['Y', 'X']);
    expect(text).toContain('X = intersect(l, c, other(B))');
    expect(text).toContain('Y = otherwise(intersect(l, c, near(B))');
    expect(X).toMatchObject({ x: 0, y: -4 });
    expect(Y).toMatchObject({ x: 4, y: 0 });
  },
);

it.each([true, false])('splits two saved tangent roots on a drag (shared point %s)', (shared) => {
  const { X, Y, text, warnings } = secant(0, ['X', 'Y'], shared);
  expect([X, Y]).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ x: 0, y: -4 }),
      expect.objectContaining({ x: 4, y: 0 }),
    ]),
  );
  if (shared) {
    expect(text).toContain('other(B)');
    expect(text).toContain('near(B)');
  }
  expect(warnings.join(' ')).toMatch(/X and Y coincide.*order/u);
});

it.each(['X', 'Y'])(
  'keeps both branches when the nearest selector is ambiguous and %s comes first',
  (first) => {
    const { X, Y } = secant(0.001, first === 'X' ? ['X', 'Y'] : ['Y', 'X']);
    expect(X).toMatchObject({ x: 0, y: -4 });
    expect(Y).toMatchObject({ x: 4, y: 0 });
  },
);

it('keeps the known endpoint when the other root leaves a ray', () => {
  const { X, Y } = secant(0.001, ['X', 'Y'], true, true);
  expect(X?.kind).toBe('undefined');
  expect(Y).toMatchObject({ x: 4, y: 0 });
});
