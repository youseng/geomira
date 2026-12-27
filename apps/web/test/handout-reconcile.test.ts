import fc from 'fast-check';
import { expect, it } from 'vitest';
import { emptyDocument } from '@geomira/kernel/document';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { createRegistry } from '@geomira/kernel/registry';
import { createEditor } from '@geomira/editor/state';
import { prepare, saveLayout, splitSection } from '../src/handout/draft';
import { revise, checkReferences, syncLayers } from '../src/handout/reconcile';
import type { Section, Writing } from '../src/handout/model';

const registry = createRegistry();
const state = createEditor(emptyDocument(), { registry });
const size = { width: 800, height: 500 };
const start = (writeUp: string) => prepare({ state, openCount: 0, writeUp }, size);
const example = 'Claim 1\n---\nClaim 2';

function writing(s: Section | undefined): Writing {
  if (s?.kind !== 'writing') throw new Error('Missing writing section');
  return s;
}
it('saves references by part and only private overrides as text, including blank copies', () => {
  const draft = start(example);
  const first = writing(draft.sections[1]);
  const last = writing(draft.sections[2]);
  expect(first.source).toBe('Claim 1');
  expect(last.source).toBe('Claim 2');
  const saved = saveLayout(
    { ...draft, sections: [first, { ...last, source: '' }] },
    state.doc,
    example,
  );
  expect(saved.page.date).toBeUndefined();
  expect(saved.sections[0]).not.toHaveProperty('source');
  expect(saved.sections[1]).toMatchObject({ source: '', part: 1 });
  const doc = { ...state.doc, writeUp: example, handout: saved };
  const out = printPortable(doc);
  expect(out).toMatch(/^@version 3/u);
  expect(parsePortable(out, registry).doc.handout).toEqual(saved);
  expect(prepare({ state, openCount: 1, writeUp: example }, size, saved).sections).toEqual([
    first,
    { ...last, source: '' },
  ]);
});

it('preserves a removed section, manual writing and diagrams when another claim changes', () => {
  const original = 'Alpha\n---\nBeta\n---\nGamma';
  const draft = start(original);
  const [diagram, , b, c] = draft.sections;
  if (!diagram) throw new Error('Missing starter');
  const custom: Writing = { kind: 'writing', id: 7, visible: false, source: 'Answer' };
  const layout = saveLayout(
    {
      ...draft,
      sections: [
        { ...writing(b), source: 'Private' },
        diagram,
        { id: 8, kind: 'break', visible: true },
        writing(c),
        custom,
      ],
    },
    state.doc,
    original,
  );
  const updated = 'A\n---\nBeta\n---\nNew claim\n---\nGamma';
  const { handout, notice } = revise(layout, original, updated);
  expect(notice).toBe('');
  const actual = prepare({ state, openCount: 0, writeUp: updated }, size, handout).sections;
  expect(actual.map((s) => (s.kind === 'writing' ? s.source : s.kind))).toEqual([
    'Private',
    'diagram',
    'break',
    'New claim',
    'Gamma',
    'Answer',
  ]);
  const edited = updated.replace('Beta', 'Edited');
  const changed = revise(handout, updated, edited);
  expect(changed.notice).toMatch(/replaced/iu);
  expect(JSON.stringify(changed.handout)).not.toContain('Private');
  const gone = revise(changed.handout, edited, 'A\n---\nNew claim\n---\nGamma');
  expect(gone.handout.sections.map((s) => s.kind)).toEqual([
    'diagram',
    'break',
    'writing',
    'writing',
    'writing',
  ]);
});

it('retains a split at the cursor as the text on either side is corrected', () => {
  const raw = 'Left\nRight';
  const draft = start(raw);
  const [diagram, s] = draft.sections;
  if (!diagram) throw new Error();
  const [a, b] = splitSection(writing(s), 5, 3, raw);
  const saved = saveLayout({ ...draft, sections: [a, diagram, b] }, state.doc, raw);
  expect(JSON.stringify(saved)).not.toContain('Left');
  for (const changed of ['On the left\nRight', 'Left\nOn the right', 'Left\nRight\nEnd']) {
    const revised = revise(saved, raw, changed);
    const sections = prepare(
      { state, openCount: 0, writeUp: changed },
      size,
      revised.handout,
    ).sections;
    expect(sections[1]).toEqual(diagram);
    expect(writing(sections[0]).source).toBe(changed.slice(0, changed.indexOf('\n') + 1));
    expect(writing(sections[0]).source + writing(sections[2]).source).toBe(changed);
  }
});

it('rejects a bad part reference or overlapping copies and drops only missing layers', () => {
  const saved = saveLayout(start(example), state.doc, example);
  const [diagram, section] = saved.sections;
  if (!section || section.kind !== 'writing' || !diagram || diagram.kind !== 'diagram')
    throw new Error();
  expect(checkReferences(saved, example)).toBe(true);
  expect(checkReferences({ ...saved, sections: [{ ...section, part: 12 }] }, example)).toBe(false);
  expect(checkReferences({ ...saved, sections: [section, { ...section, id: 55 }] }, example)).toBe(
    false,
  );
  expect(checkReferences({ ...saved, sections: [{ ...section, from: 0, to: 999 }] }, example)).toBe(
    false,
  );
  const withMissing = {
    ...saved,
    sections: [{ ...diagram, layers: ['main', 'missing'] }, section],
  };
  const clean = syncLayers(withMissing, state.doc);
  expect(clean.sections).toEqual([diagram, section]);
  expect(syncLayers(clean, state.doc)).toBe(clean);
  const renamed = {
    ...state.doc,
    layers: state.doc.layers.map((layer) => ({ ...layer, name: 'inverted' })),
  };
  const moved = syncLayers(clean, renamed, state.doc);
  expect(moved.sections).toEqual([{ ...diagram, layers: ['inverted'] }, section]);
  expect(syncLayers(moved, renamed)).toBe(moved);
});

const lines = fc.array(fc.constantFrom('a', 'b', 'c', 'd', 'e'), { minLength: 1, maxLength: 15 });
it('keeps a second identical claim in place when the first one is corrected', () => {
  const old = 'Same\n---\nSame';
  const draft = start(old);
  const [diagram, first, second] = draft.sections;
  if (!diagram) throw new Error('Missing diagram');
  const layout = saveLayout(
    {
      ...draft,
      sections: [writing(first), diagram, { ...writing(second), source: 'Second copy' }],
    },
    state.doc,
    old,
  );
  const source = 'First\n---\nSame';
  const { handout, notice } = revise(layout, old, source);
  expect(notice).toBe('');
  const reopened = prepare({ state, writeUp: source, openCount: 0 }, size, handout);
  expect(reopened.sections.map((s) => (s.kind === 'writing' ? s.source : s.kind))).toEqual([
    'First',
    'diagram',
    'Second copy',
  ]);
});

it('adds, deletes and changes repeated parts without losing or doubling any of the text', () => {
  fc.assert(
    fc.property(lines, lines, (before, after) => {
      const old = before.join('\n---\n'),
        next = after.join('\n---\n');
      const layout = saveLayout(start(old), state.doc, old);
      const revision = revise(layout, old, next).handout;
      expect(checkReferences(revision, next)).toBe(true);
      const doc = { ...state.doc, writeUp: next, handout: revision };
      const loaded = parsePortable(printPortable(doc), registry).doc.handout;
      expect(loaded).toEqual(revision);
      const sections = prepare({ state, writeUp: next, openCount: 1 }, size, loaded).sections;
      expect(sections.filter((s) => s.kind === 'writing').map((s) => s.source)).toEqual(after);
    }),
  );
});

it('anchors new parts to their source successor even after a manual reorder', () => {
  const old = 'Alpha\n---\nBeta\n---\nGamma';
  const draft = start(old);
  const [diagram, a, b, c] = draft.sections;
  if (!diagram) throw new Error('Missing diagram');
  const saved = saveLayout(
    {
      ...draft,
      sections: [
        writing(c),
        writing(a),
        diagram,
        { kind: 'break', id: 9, visible: true },
        { ...writing(b), source: 'Beta for print' },
      ],
    },
    state.doc,
    old,
  );
  const next = 'Alpha\n---\nFirst\n---\nSecond\n---\nBeta\n---\nGamma';
  const changed = revise(saved, old, next);
  expect(changed.notice).toBe('');
  const copy = prepare({ state, openCount: 0, writeUp: next }, size, changed.handout);
  expect(copy.sections.map((s) => (s.kind === 'writing' ? s.source : s.kind))).toEqual([
    'Gamma',
    'Alpha',
    'diagram',
    'break',
    'First',
    'Second',
    'Beta for print',
  ]);
});

it('follows reordered claims without losing a private copy or printing a removed claim', () => {
  const old = 'Alpha\n---\nBeta\n---\nGamma\n---\nDelta';
  const draft = start(old);
  const [diagram, a, b, , d] = draft.sections;
  if (!diagram) throw new Error('Missing diagram');
  const saved = saveLayout(
    {
      ...draft,
      sections: [
        writing(a),
        diagram,
        { kind: 'break', id: 9, visible: true },
        { ...writing(b), source: 'Beta for print' },
        { ...writing(d), visible: false },
      ],
    },
    state.doc,
    old,
  );
  const next = 'Gamma\n---\nBeta\n---\nAlpha\n---\nDelta';
  const changed = revise(saved, old, next);
  expect(changed.notice).toBe('');
  expect(checkReferences(changed.handout, next)).toBe(true);
  const copy = prepare({ state, openCount: 0, writeUp: next }, size, changed.handout);
  expect(copy.sections).toEqual([
    { ...writing(b), part: 1, source: 'Beta for print' },
    diagram,
    { kind: 'break', id: 9, visible: true },
    { ...writing(a), part: 2 },
    { ...writing(d), visible: false },
  ]);
});

it('respects the handout order even when the source is rearranged', () => {
  const old = 'Alpha\n---\nBeta\n---\nGamma';
  const draft = start(old);
  const [diagram, a, b, c] = draft.sections;
  if (!diagram) throw new Error('Missing diagram');
  const sections = [writing(c), diagram, writing(a), { ...writing(b), source: 'Beta for print' }];
  const saved = saveLayout({ ...draft, sections }, state.doc, old);
  const next = 'Gamma\n---\nAlpha\n---\nBeta';
  const changed = revise(saved, old, next);
  const copy = prepare({ state, openCount: 0, writeUp: next }, size, changed.handout);
  expect(copy.sections.map((s) => (s.kind === 'writing' ? s.source : s.kind))).toEqual([
    'Gamma',
    'diagram',
    'Alpha',
    'Beta for print',
  ]);
});

it('keeps a mathematical symbol intact when a rewrite moves a diagram boundary', () => {
  const raw = 'AB';
  const draft = start(raw);
  const [diagram, s] = draft.sections;
  if (!diagram) throw new Error('Missing diagram');
  const [a, b] = splitSection(writing(s), 1, 3, raw);
  const saved = saveLayout({ ...draft, sections: [a, diagram, b] }, state.doc, raw);
  const symbol = '𝛼';
  expect(checkReferences(saved, symbol)).toBe(false);
  const changed = revise(saved, raw, symbol);
  expect(checkReferences(changed.handout, symbol)).toBe(true);
  const copy = prepare({ state, openCount: 1, writeUp: symbol }, size, changed.handout);
  expect(writing(copy.sections[0]).source).toBe(symbol);
  expect(writing(copy.sections[2]).source).toBe('');
});

it('does not split the two halves of a CRLF line ending across pages', () => {
  const raw = 'AB';
  const draft = start(raw);
  const [diagram, s] = draft.sections;
  if (!diagram) throw new Error('Missing diagram');
  const [a, b] = splitSection(writing(s), 1, 3, raw);
  const saved = saveLayout({ ...draft, sections: [a, diagram, b] }, state.doc, raw);
  const next = 'x\r\ny';
  const changed = revise(saved, raw, next);
  const copy = prepare({ state, openCount: 1, writeUp: next }, size, changed.handout);
  expect(writing(copy.sections[0]).source).toBe('x\r\n');
  expect(writing(copy.sections[2]).source).toBe('y');
});
