import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { createRegistry } from '@geomira/kernel/registry';
import { parse } from '../src/parse';
import { print } from '../src/print';
import {
  parsePortable,
  printPortable,
  validateHandout,
  type PortableDiagram,
  type PortableHandout,
  type PortableSection,
} from '../src/portable';

const registry = createRegistry();
const drawing = parse('# Title\n@version 1 # edition\nA = (1,2)', registry).doc;
const text = 'Claim 1\n---\nClaim 2';
const diagram: PortableDiagram = {
  kind: 'diagram',
  id: 2,
  visible: true,
  layers: ['main', 'inverted'],
  viewport: { cx: -5.2, cy: 1, zoom: 50 },
  prepared: { cx: 0, cy: 2, zoom: 3.5 },
  width: 85,
  caption: 'Inversion',
  ink: true,
  labels: false,
  marks: true,
  boxes: false,
};
const layout: PortableHandout = {
  size: { width: 960.25, height: 640 },
  starter: 2,
  page: {
    title: 'Claims',
    author: 'Coach',
    showTitle: true,
    showAuthor: false,
    showDate: true,
    paper: 'A4',
    landscape: false,
    margin: 20,
    font: 11,
    leading: 1.4,
    numbered: true,
    face: 'Classic serif',
  },
  sections: [
    { kind: 'writing', id: 1, visible: true, part: 0 },
    diagram,
    { kind: 'break', id: 3, visible: true },
    { kind: 'writing', id: 4, visible: false, part: 1, from: 0, to: 5, source: 'Export only' },
    { kind: 'writing', id: 5, visible: true, part: 1, from: 5, to: 7 },
    { kind: 'writing', id: 6, visible: true, source: 'Manual\n@handout {}\n@version 9' },
  ],
};

describe('portable handouts', () => {
  it('writes v3 around the same construction and metadata with no duplicate source or automatic date', () => {
    const output = printPortable({ ...drawing, writeUp: text, handout: layout });
    expect(output).toBe(
      print(drawing).replace(/@version 1([^\n]*)/u, (_line, suffix: string) =>
        [
          '@version 3' + suffix,
          '@writeup ' + JSON.stringify(text),
          '@handout ' + JSON.stringify(layout),
        ].join('\n'),
      ),
    );
    expect(output.split('Claim 1')).toHaveLength(2);
    expect(output).not.toContain('"date":');
    const restored = parsePortable('\uFEFF' + output.replaceAll('\n', '\r\n'), registry);
    expect(restored.diagnostics).toEqual([]);
    expect(restored.doc.handout).toEqual(layout);
    expect(restored.doc.writeUp).toBe(text);
    expect(restored.doc.meta).toEqual(drawing.meta);
    expect(restored.doc.objects).toEqual(drawing.objects);
    expect(printPortable(restored.doc)).toBe(output);
  });

  it('includes an explicit empty write-up for a layout even without Markdown', () => {
    const output = printPortable({ ...drawing, handout: layout });
    expect(output).toContain('\n@writeup ""\n@handout ');
    expect(parsePortable(output, registry).doc.writeUp).toBe('');
    expect(
      parse(output, registry).diagnostics.some(
        (d) => d.severity === 'error' && d.message.includes('version 3, newer'),
      ),
    ).toBe(true);
  });

  it('retains the original v1 and v2 bytes and keeps warnings transient', () => {
    const legacy = print(drawing);
    expect(printPortable({ ...drawing, handoutIssue: 'temporary' })).toBe(legacy);
    const v2 = legacy.replace(/@version 1([^\n]*)/u, '@version 2$1\n@writeup "proof"');
    expect(printPortable({ ...drawing, writeUp: 'proof' })).toBe(v2);
    expect(printPortable(parsePortable(v2, registry).doc)).toBe(v2);
    expect(
      parsePortable('@version 4\nA = (1,2)', registry).diagnostics.some(
        (d) => d.severity === 'error' && d.message.includes('newer'),
      ),
    ).toBe(true);
  });

  it('round trips layouts with arbitrary Markdown, edited dates, page breaks and split text', () => {
    const section = fc.record({
      kind: fc.constantFrom('diagram', 'writing', 'manual', 'break'),
      source: fc.string(),
      visible: fc.boolean(),
      width: fc.integer({ min: 25, max: 100 }),
    });
    fc.assert(
      fc.property(
        fc.string(),
        fc.string(),
        fc.array(section, { maxLength: 20 }),
        (writeUp, date, entries) => {
          const sections = entries.map<PortableSection>(({ kind, visible, width, source }, i) => {
            const id = i + 1;
            if (kind === 'diagram') return { ...diagram, visible, id, width, caption: source };
            if (kind === 'break') return { kind, visible, id };
            if (kind === 'manual') return { kind: 'writing', visible, id, source };
            return { kind: 'writing', visible, id, part: i, from: 0, to: i };
          });
          const handout = { size: layout.size, page: { ...layout.page, date }, sections };
          const output = printPortable({ ...drawing, writeUp, handout });
          const restored = parsePortable(output, registry);
          expect(restored.diagnostics).toEqual([]);
          expect(restored.doc.handout).toEqual(handout);
          expect(restored.doc.writeUp).toBe(writeUp);
          expect(printPortable(restored.doc)).toBe(output);
        },
      ),
    );
  });

  it.each([
    '',
    '@handout {',
    '@handout null',
    '@handout {"size":1e999}',
    '@handout ' + JSON.stringify({ ...layout, extra: 'private text' }),
    '@handout ' + JSON.stringify(layout) + '\n@handout ' + JSON.stringify(layout),
  ])('opens the construction and solution with one warning for a broken layout %j', (bad) => {
    const source = ['@version 3', '@writeup "proof"', bad, 'A = (1,2)'].join('\n');
    const restored = parsePortable(source, registry);
    expect(restored.doc.objects).toEqual(drawing.objects);
    expect(restored.doc.writeUp).toBe('proof');
    expect(restored.doc.handout).toBeUndefined();
    expect(restored.doc.handoutIssue).toMatch(/handout.*default/iu);
    expect(restored.diagnostics).toEqual([
      expect.objectContaining({ severity: 'warning', message: restored.doc.handoutIssue }),
    ]);
    const repaired = printPortable(restored.doc);
    expect(repaired).toContain('@version 2');
    expect(repaired).not.toContain('@handout');
    expect(repaired).not.toContain('private text');
  });

  it('keeps diagnostic line numbers and the required write-up rules', () => {
    const bad = parsePortable('@version 3\n@writeup 17\n  @handout [1]\nA = (', registry);
    expect(bad.diagnostics).toContainEqual(expect.objectContaining({ line: 2, severity: 'error' }));
    expect(bad.diagnostics).toContainEqual(
      expect.objectContaining({ line: 3, column: 3, severity: 'warning' }),
    );
    expect(bad.diagnostics).toContainEqual(expect.objectContaining({ line: 4, severity: 'error' }));
    const missing = parsePortable('@version 3\n@handout ' + JSON.stringify(layout), registry);
    expect(missing.diagnostics.some((d) => d.message.includes('Version 3 requires'))).toBe(true);
  });

  it('bounds the input before parsing and the total size of export-only edits', () => {
    const source = 'p'.repeat(530_000);
    const handout = {
      size: layout.size,
      page: layout.page,
      sections: [1, 2].map((id) => ({ kind: 'writing', id, source, visible: true })),
    };
    expect(validateHandout(handout)).toBeUndefined();
    const bad = '@version 3\n@writeup "kept"\n@handout ' + JSON.stringify(handout) + '\nA = (1,2)';
    const result = parsePortable(bad, registry);
    expect(result.doc.handoutIssue).toMatch(/large/iu);
    expect(result.doc.writeUp).toBe('kept');
    expect(result.doc.objects).toEqual(drawing.objects);
    expect(result.diagnostics.some((d) => d.severity === 'error')).toBe(false);
  });
});

const invalidPages = [
  { paper: 'A3' },
  { font: 13 },
  { leading: 1.9 },
  { margin: 13 },
  { face: 'monospace' },
  { author: null },
  { date: 0 },
  { title: 'x'.repeat(4097) },
  { numbered: 1 },
  { landscape: 'no' },
  { showTitle: [] },
  { showAuthor: 'false' },
  { showDate: false, note: 'private' },
];
const ref = { kind: 'writing', id: 3, visible: true, part: 0 };
const invalidSections = [
  null,
  { ...ref, kind: 'unknown' },
  { ...ref, id: 1.5 },
  { ...ref, visible: 0 },
  { ...ref, part: -1 },
  { ...ref, from: 2 },
  { ...ref, to: 2 },
  { ...ref, from: 3, to: 1 },
  { ...ref, from: 1, to: Infinity },
  { ...ref, source: 3 },
  { kind: 'writing', id: 3, visible: true },
  { kind: 'writing', id: 3, visible: true, source: 'new', from: 1, to: 2 },
  { kind: 'break', id: 3, visible: true, source: 'no' },
  { ...diagram, layers: ['main', 'main'] },
  { ...diagram, layers: [''] },
  { ...diagram, layers: [false] },
  { ...diagram, layers: ['x'.repeat(257)] },
  { ...diagram, layers: Array.from({ length: 257 }, (_, i) => String(i)) },
  { ...diagram, labels: 'false' },
  { ...diagram, marks: [] },
  { ...diagram, ink: 0 },
  { ...diagram, boxes: null },
  { ...diagram, width: 24 },
  { ...diagram, width: 101 },
  { ...diagram, width: 25.5 },
  { ...diagram, caption: null },
  { ...diagram, prepared: { cx: 0, cy: 0, zoom: 0 } },
  { ...diagram, viewport: { cx: NaN, cy: 0, zoom: 2 } },
  { ...diagram, viewport: { cx: 0, cy: -Infinity, zoom: 1 } },
  { ...diagram, viewport: { cx: 0, cy: 0, zoom: 1e300 } },
  { ...diagram, viewport: { ...diagram.viewport, note: 'private' } },
  { ...diagram, note: 'private' },
];

describe('untrusted handout structure', () => {
  it('accepts both page formats, UI size and zoom endpoints and unknown layer names', () => {
    const page = {
      ...layout.page,
      paper: 'Letter',
      face: 'Sans serif',
      margin: 28,
      leading: 2,
      font: 16,
    };
    const viewport = { cx: -1, cy: 0.5, zoom: 2 ** -600 };
    const prepared = { cx: 0, cy: 0, zoom: 2 ** 600 };
    const sections = [{ ...diagram, viewport, prepared, width: 25, layers: ['removed'] }, ref];
    const value = { ...layout, size: { width: 1, height: 65_536 }, page, sections };
    expect(validateHandout(value)).toEqual(value);
    expect(validateHandout({ size: layout.size, page, sections: [] })).toBeDefined();
  });

  it('rejects malformed roots, invalid starters, duplicate ids and oversized sections or canvases', () => {
    for (const value of [
      undefined,
      null,
      [],
      {},
      'text',
      { ...layout, private: 'never' },
      { ...layout, starter: 1 },
      { ...layout, starter: -1 },
      { ...layout, starter: 999 },
      { ...layout, size: { width: 0, height: 1 } },
      { ...layout, size: { width: 1, height: 65_537 } },
      { ...layout, size: { width: 1, height: Infinity } },
      { ...layout, sections: [diagram, diagram] },
      { ...layout, sections: {} },
      { ...layout, sections: Array.from({ length: 257 }, (_, i) => ({ ...ref, id: i + 1 })) },
    ])
      expect(validateHandout(value)).toBeUndefined();
  });
  it('recognizes only the page settings offered by the dialog', () => {
    for (const patch of invalidPages)
      expect(validateHandout({ ...layout, page: { ...layout.page, ...patch } })).toBeUndefined();
  });
  it('checks the exact fields of every section kind and nested camera', () => {
    for (const section of invalidSections)
      expect(
        validateHandout({ size: layout.size, page: layout.page, sections: [section] }),
      ).toBeUndefined();
  });
  it('does not print an accidental private field from a wider runtime object', () => {
    const handout = { ...layout, note: 'private content' };
    const output = printPortable({ ...drawing, handout, writeUp: text });
    expect(output).not.toContain('private content');
    expect(parsePortable(output, registry).doc.writeUp).toBe(text);
  });
});
