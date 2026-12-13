import { describe, expect, it } from 'vitest';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { IMO_EXAMPLES, problemForWriteUp } from '../src/examples';
import { figureOf } from '../src/figure';
import { createWriteUpFormatter } from '../src/writeup-layout';
import { registry } from './helpers';

const geometry = [
  '2026-p2',
  '2025-p2',
  '2024-p4',
  '2023-p2',
  '2023-p6',
  '2022-p4',
  '2021-p3',
  '2021-p4',
  '2020-p1',
  '2019-p2',
  '2019-p6',
  '2018-p1',
  '2018-p6',
  '2017-p4',
  '2016-p1',
  '2015-p3',
  '2015-p4',
];
const setups = [
  '2026-p3',
  '2026-p4',
  '2025-p1',
  '2020-p6',
  '2018-p4',
  '2017-p3',
  '2016-p3',
  '2016-p6',
  '2015-p1',
];

it('lists the IMO constructions and starting positions separately in contest order', () => {
  for (const setup of [true, false]) {
    const ids = IMO_EXAMPLES.filter((e) => e.setup === setup).map((e) => e.id);
    expect(ids).toEqual((setup ? setups : geometry).map((id) => 'imo-' + id));
  }
  expect(problemForWriteUp('## IMO 2026 P20\n')).toBeUndefined();
  expect(problemForWriteUp('## IMO 2026 P2 [link](https://example.org/)\n')).toBeUndefined();
});

describe.each(IMO_EXAMPLES)('$title', ({ title, text, year, number, paper }) => {
  it('opens and reopens as an editable diagram with no invalid constructions or claims', () => {
    const { doc, diagnostics } = parsePortable(text, registry);
    expect(diagnostics).toEqual([]);
    expect(doc.meta.title).toBe(title);
    expect(doc.claims).toEqual([]);
    const saved = printPortable(doc);
    const reopened = parsePortable(saved, registry);
    expect(reopened.diagnostics).toEqual([]);
    expect(printPortable(reopened.doc)).toBe(saved);
    const initial = figureOf(doc, registry);
    expect(initial.scene.unavailable).toEqual([]);
    for (const [id, v] of initial.evaluation.values) {
      expect(['undefined', 'inexact', 'ideal_point']).not.toContain(v.kind);
      if (v.kind === 'point') {
        expect(Number.isFinite(v.x) && Number.isFinite(v.y), 'point ' + String(id)).toBe(true);
      }
    }
    const again = figureOf(reopened.doc, registry);
    expect(again.scene.primitives).toEqual(initial.scene.primitives);
    const dots = initial.scene.primitives.flatMap((p) =>
      p.shape.kind === 'point' ? [p.shape.at] : [],
    );
    for (const [i, a] of dots.entries())
      for (const b of dots.slice(i + 1))
        expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThan(1e-7);
  });

  it('renders all the math in the question and identifies the official paper and day', () => {
    const source = parsePortable(text, registry).doc.writeUp ?? '';
    expect(source.startsWith('## ' + title + '\n\n')).toBe(true);
    expect(source).toMatch(/show that|determine|find|what is|can the hunter/iu);
    expect(source).not.toMatch(/solution|hint|answer/iu);
    expect(source.length).toBeGreaterThan(130);
    const { formulas } = createWriteUpFormatter()(source);
    expect(formulas.length).toBeGreaterThan(0);
    for (const formula of formulas) expect(formula.error).toBe('');
    const problem = problemForWriteUp(source);
    expect(problem?.paper).toBe(paper);
    const moved = title === 'IMO 2018 P6' ? 'X' : title === 'IMO 2026 P2' ? 'K' : undefined;
    expect(problem?.moved).toBe(moved);
    const day = Number(number) < 4 ? '1' : '2';
    expect(paper).toBe(
      'https://www.imo-official.org/assets/documents/problems/' +
        year +
        '/' +
        year +
        '_eng.pdf#page=' +
        day,
    );
  });
});
