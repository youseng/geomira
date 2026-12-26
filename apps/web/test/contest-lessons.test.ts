/** ADR-0309. Lessons pair with problem files without changing the originals. */
import { describe, expect, it } from 'vitest';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { createEditor } from '@geomira/editor/state';
import { startPresent } from '@geomira/editor/present';
import { viewPreviews } from '@geomira/editor/views';
import { browse, catalogue, collectionChange, searchChange } from '../src/example-index';
import { exampleLink, initial, shortlist } from '../src/example-links';
import { CONTEST_EXAMPLES } from '../src/examples';
import { currentClaims } from '../src/claim-current';
import { previewDrawing } from '../src/ExamplePreview';
import { registry } from './helpers';

const all = catalogue();
const walks = all.filter((e) => e.id.startsWith('walk-'));
const lessons = { ...initial, collection: 'lesson' };
const archive = new Map(CONTEST_EXAMPLES.map((e) => [e.id, e]));
const find = (q: string, f = lessons) =>
  browse(all, { ...f, ...searchChange(q, f) }).map((e) => e.id);

it('covers each 2006–25 plane geometry paper entry, excluding the triangulation count', () => {
  const core = (id: string) => /^(?:imo|isl)-(?:200[6-9]|201\d|202[0-5])-/u.test(id);
  const expected = [...archive.keys()].filter((id) => core(id) && id !== 'isl-2015-g8');
  const included = walks.map((e) => e.id.slice('walk-'.length)).filter(core);
  expect(expected.filter((id) => id.startsWith('imo-'))).toHaveLength(33);
  expect(expected.filter((id) => id.startsWith('isl-'))).toHaveLength(151);
  expect(included.sort()).toEqual(expected.sort());
});

it('opens a paired lesson from Lessons, a contest code from the archive, and a direct link', () => {
  expect(walks.length).toBeGreaterThan(0);
  expect(browse(all, lessons)).toHaveLength(walks.length + 6);
  expect(browse(all, { ...initial, collection: 'lesson-core' })).toHaveLength(6);
  expect(find('ISL 2022 G1', shortlist)).toEqual(['isl-2022-g1']);
  expect(find('ISL2022G1')).toEqual(['walk-isl-2022-g1']);
  expect(find('lesson IMO 2022 P4', shortlist)).toEqual(['walk-imo-2022-p4']);
  expect(find('IMO 2022 P4')).toEqual(['walk-imo-2022-p4']);
  expect(find('IMO 2022 P4', initial)).toEqual(['imo-2022-p4']);
  expect(find('JOM 2025')).toEqual(['walk-jom-2025-p1', 'walk-jom-2025-p5']);
  expect(find('lesson MYTST 2026', shortlist)).toEqual([
    'walk-mytst-2026-p2',
    'walk-mytst-2026-p7',
    'walk-mytst-2026-p12',
  ]);
  expect(searchChange('MYTST 2026', lessons).collection).toBe('lesson-mytst');
  expect(find('JOM 2022')).toEqual([]);
  expect(find('lesson MYTST 2022 P3', shortlist)).toEqual([]);
  expect(find('IMO 1997 P1')).toEqual([]);
  expect(exampleLink('#examples/lesson')).toEqual(lessons);
  expect(exampleLink('#examples/walk-isl-1998-g1')).toBeUndefined();
  expect(exampleLink('#examples/walk-not-real')).toBeUndefined();
});
it('keeps numbers and problem letters tied to the lesson series', () => {
  const first = { ...lessons, collection: 'lesson-isl', year: '2022', problem: '1' };
  expect(browse(all, first).map((e) => e.id)).toEqual(['walk-isl-2022-g1']);
  expect(find('IMO2022P4', first)).toEqual(['walk-imo-2022-p4']);
  expect(find('2022 P4')).not.toContain('walk-isl-2022-g4');
  expect(collectionChange('lesson-core', first, all)).toEqual({
    ...initial,
    collection: 'lesson-core',
  });
  expect(find('2022 G1', initial)).toEqual(['isl-2022-g1']);
});
it('lists each lesson once, newest first, with a precise statement and link', () => {
  const years = walks.map((e) => e.year);
  expect(years).toEqual(years.slice().sort().reverse());
  expect(new Set(walks.map((e) => e.id)).size).toEqual(walks.length);
  for (const e of walks) {
    const id = e.id.slice('walk-'.length);
    const paper = archive.get(id);
    expect(paper, id).toBeDefined();
    expect(e.question, id).toBe(all.find((p) => p.id === id)?.question);
    expect(e.year, id).toBe(paper?.year);
    expect(e.problem, id).toBe(paper?.number);
    const linked = exampleLink('#examples/' + e.id);
    if (!linked) throw new Error('No link to ' + id);
    expect(browse(all, linked).map((r) => r.id)).toEqual([e.id]);
  }
});
it('shows paper claims on the paper and withholds proof marks on the first lesson step', () => {
  const paired = all.filter((e) => e.id === 'imo-2022-p4' || e.id === 'walk-imo-2022-p4');
  expect(paired).toHaveLength(2);
  for (const e of paired) {
    const { doc } = parsePortable(e.text, registry);
    const drawing = previewDrawing(doc, registry, e.collection);
    if (e.id === 'imo-2022-p4') {
      expect(drawing.claimMarks).toBeDefined();
    } else {
      expect(doc.claims.length).toBeGreaterThan(0);
      expect(drawing.claimMarks).toBeUndefined();
      const first = viewPreviews(createEditor(doc, { registry }))[0];
      expect(drawing.primitives).toEqual(first?.scene.primitives);
    }
  }
});

describe.each(walks)('$title', (e) => {
  it('opens on a question, has live intermediate drawings and keeps coach notes out of search', () => {
    const original = parsePortable(e.text, registry);
    expect(original.diagnostics).toEqual([]);
    const printed = printPortable(original.doc);
    const loaded = parsePortable(printed, registry);
    expect(loaded.diagnostics).toEqual([]);
    expect(printPortable(loaded.doc)).toBe(printed);
    const doc = loaded.doc;
    expect(doc.writeUp).toBe(e.question);
    const state = createEditor(doc, { registry });
    expect(startPresent(state).step).toBe(0);
    const previews = viewPreviews(state);
    expect(previews.length).toBeGreaterThanOrEqual(5);
    const figures = new Set<string>();
    for (const [i, preview] of previews.entries()) {
      const note = doc.views[i]?.note ?? '';
      expect(note.trim().length).toBeGreaterThan(12);
      expect(e.index).not.toContain(
        note
          .toLowerCase()
          .replace(/[^\p{L}0-9]+/gu, ' ')
          .trim(),
      );
      expect(preview.question.trim().length).toBeGreaterThan(10);
      expect(preview.scene.unavailable).toEqual([]);
      expect(preview.scene.primitives.length).toBeGreaterThan(0);
      figures.add(preview.scene.primitives.map((p) => p.id).join(','));
    }
    expect(figures.size).toBeGreaterThanOrEqual(3);
    for (const c of currentClaims(doc, registry).values()) expect(c.value).toBe('true');
  });
});
