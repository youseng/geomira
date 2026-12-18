import { describe, expect, it } from 'vitest';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { createWriteUpFormatter } from '../src/writeup-layout';
import { ISL_EXAMPLES, problemForWriteUp } from '../src/examples';
import { browse, catalogue } from '../src/example-index';
import { figureOf } from '../src/figure';
import { registry } from './helpers';
import { checkConclusions } from './contest-claims';

it('lets a student look up a problem by number, contest, year, or words from the statement', () => {
  const entries = catalogue();
  const find = (q: string, year = '', collection = '', problem = '') =>
    browse(entries, { q, year, collection, problem }).map((e) => e.id);
  expect(find('ISL2025G1')).toEqual(['isl-2025-g1']);
  expect(find('2025 g1')).toEqual(['isl-2025-g1']);
  expect(find('IMO shortlist 2025 G1')).toEqual(['isl-2025-g1']);
  expect(find('2025', '', 'imo')).toEqual(['imo-2025-p2']);
  expect(find('excenters', '2025', 'isl', '2')).toEqual(['isl-2025-g2']);
  expect(find('g1', '2006')).toEqual(['isl-2006-g1']);
  expect(find('G10')).toEqual(['isl-2006-g10']);
  expect(find('euler line')).toContain('euler-line');
  expect(find('unknownword')).toEqual([]);
  expect(new Set(entries.map((e) => e.id)).size).toBe(entries.length);
  expect(problemForWriteUp('## ISL 2025 G1 [a](https://example.org/)\n')).toBeUndefined();
});

const format = createWriteUpFormatter();
describe.each(ISL_EXAMPLES)('$title', ({ text, title, year, paper, caption }) => {
  it('round trips an editable, fully defined, solution-free diagram', () => {
    const parsed = parsePortable(text, registry);
    expect(parsed.diagnostics).toEqual([]);
    const { doc } = parsed;
    expect(doc.meta.title).toBe(title);
    const saved = printPortable(doc);
    const loaded = parsePortable(saved, registry);
    expect(loaded.diagnostics).toEqual([]);
    checkConclusions(title, doc, loaded.doc);
    expect(printPortable(loaded.doc)).toBe(saved);
    const f = figureOf(loaded.doc, registry);
    expect(f.scene.unavailable).toEqual([]);
    expect(f.scene.primitives).toEqual(figureOf(doc, registry).scene.primitives);
    for (const [id, v] of f.evaluation.values) {
      expect(['undefined', 'inexact', 'ideal_point'], String(id)).not.toContain(v.kind);
      if (v.kind === 'point') expect(Number.isFinite(v.x) && Number.isFinite(v.y)).toBe(true);
    }
    const dots = f.scene.primitives.flatMap((p) => (p.shape.kind === 'point' ? [p.shape.at] : []));
    expect(dots.length).toBeGreaterThanOrEqual(3);
    for (const [i, a] of dots.entries())
      for (const b of dots.slice(i + 1))
        expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThan(1e-7);
  });
  it('renders the question and points to the matching shortlist page', () => {
    const body = parsePortable(text, registry).doc.writeUp ?? '';
    expect(body.startsWith('## ' + title + '\n\n')).toBe(true);
    expect(caption.length).toBeGreaterThan(5);
    expect(body).not.toMatch(/solution|hint:|answer:/iu);
    expect(body.length).toBeGreaterThan(95);
    expect(problemForWriteUp(body)?.paper).toBe(paper);
    expect(paper.split('#')[0]).toBe(
      'https://www.imo-official.org/assets/documents/problems/' + year + '/IMO' + year + 'SL.pdf',
    );
    expect(paper).toMatch(/#page=[1-9]\d*$/u);
    const { formulas } = format(body);
    expect(formulas.length).toBeGreaterThan(0);
    for (const formula of formulas) expect(formula.error).toBe('');
  });
});
