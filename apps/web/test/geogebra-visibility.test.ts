/** A saved show flag can be true while a teaching checkbox hides the object. */
import { expect, it } from 'vitest';
import { createRegistry } from '@geomira/kernel/registry';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { convert } from '../src/geogebra/convert';
import type { Item, Fields } from '../src/geogebra/worksheet';

const registry = createRegistry();
function item(label: string, type: string, fields: Record<string, Fields>): Item {
  return { label, type, fields: new Map(Object.entries(fields)) };
}
const yes = item('yes', 'boolean', { value: { val: 'true' } });
const no = item('no', 'boolean', { value: { val: 'false' } });
function open(showObject: string, object = 'true') {
  const items = [
    item('A', 'point', { coords: { x: '0', y: '0', z: '1' } }),
    item('B', 'point', { coords: { x: '4', y: '0', z: '1' } }),
    item('M', 'point', {
      coords: { x: '2', y: '0', z: '1' },
      show: { object, label: 'true' },
      condition: { showObject },
    }),
    item('s', 'segment', {
      show: { object, label: 'false' },
      condition: { showObject },
      decoration: { type: '1' },
    }),
    item('D', 'point', { coords: { x: '1', y: '0', z: '1' } }),
    yes,
    no,
  ];
  const commands = [
    { name: 'Midpoint', inputs: ['A', 'B'], outputs: ['M'] },
    { name: 'Segment', inputs: ['M', 'B'], outputs: ['s'] },
    { name: 'Midpoint', inputs: ['A', 'M'], outputs: ['D'] },
  ];
  const data = convert(
    {
      title: '',
      items: new Map(items.map((i) => [i.label, i])),
      producers: new Map(commands.map((c) => [c.outputs[0] ?? '', c])),
      expressions: new Map(),
      warnings: [],
    },
    registry,
    'Visibility',
  );
  const text = printPortable(data.doc);
  const { doc } = parsePortable(text, registry);
  const visible = doc.objects.filter((o) => !o.style.hidden).map((o) => o.name);
  expect(text).toContain('D = midpoint(A, M)');
  expect(data.imported).toBe(5);
  return { visible, warnings: data.warnings.join(' ') };
}

it.each(['no', '!yes', '¬(no ∨ yes)', 'no || yes && no', 'false'])(
  'keeps geometry and its decorations hidden for %s',
  (condition) => {
    const { visible, warnings } = open(condition);
    expect(visible).toEqual(['A', 'B', 'D']);
    expect(warnings).toMatch(/saved.*visibility|visibility.*saved/iu);
  },
);

it.each(['yes', '!no', '¬(no ∧ yes)', 'no && no || yes', 'true'])(
  'uses the saved true visibility for %s',
  (condition) => {
    const { visible, warnings } = open(condition);
    expect(visible).toEqual(['A', 'B', 'M', 's', 'D', 'ggbMark1']);
    expect(warnings).not.toContain('unreadable');
  },
);

it('never reveals an explicitly hidden construction', () => {
  expect(open('yes', 'false').visible).toEqual(['A', 'B', 'D']);
});

it.each([
  'missing',
  'A',
  'x > 3',
  'yes || unknown',
  '(yes',
  'yes ||',
  'yes && (no) || !',
  '!'.repeat(140) + 'no',
  'x'.repeat(513),
])('starts hidden and gives a warning when a condition cannot be read (%s)', (condition) => {
  const { visible, warnings } = open(condition);
  expect(visible).toEqual(['A', 'B', 'D']);
  expect(warnings).toMatch(/unreadable.*hidden/iu);
});

it('warns before replacing a figure with an entirely hidden construction', () => {
  const a = item('A', 'point', {
    coords: { x: '0', y: '0', z: '1' },
    show: { object: 'true' },
    condition: { showObject: 'no' },
  });
  const data = convert(
    {
      title: '',
      items: new Map([
        ['A', a],
        ['no', no],
      ]),
      producers: new Map(),
      expressions: new Map(),
      warnings: [],
    },
    registry,
    'Lesson',
  );
  expect(data.doc.objects[0]?.style.hidden).toBe(true);
  expect(data.warnings.join(' ')).toContain('Every imported object is hidden');
});

function captioned(caption: string) {
  const a = item('A', 'point', {
    coords: { x: '1', y: '1', z: '1' },
    show: { object: 'true', label: 'true' },
    caption: { val: caption },
    labelMode: { val: '3' },
  });
  const data = convert(
    {
      title: '',
      items: new Map([['A', a]]),
      producers: new Map(),
      expressions: new Map(),
      warnings: [],
    },
    registry,
    'Captions',
  );
  return {
    label: parsePortable(printPortable(data.doc), registry).doc.objects[0]?.style.label,
    warnings: data.warnings.join(' '),
  };
}

it('translates simple math captions into native labels and keeps plain text intact', () => {
  expect(captioned('$A(-a,\\sqrt{r^2-a^2})$').label).toBe('A(-a,√(r^2-a^2))');
  expect(captioned('$\\alpha_1$').label).toBe('\\alpha_1');
  expect(captioned('Cost $10').label).toBe('Cost $10');
  expect(captioned('M(b,0)').label).toBe('M(b,0)');
});

it('retains unsupported caption text with a warning', () => {
  for (const text of ['$\\frac{1}{2}$', 'x=%x', '$A+\\sqrt{a^{2}}$']) {
    expect(captioned(text).label).toBe(text);
    expect(captioned(text).warnings).toMatch(/caption/iu);
  }
});
