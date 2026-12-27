/** Construction choices share a paper and must be as portable as the default (ADR-0316). */
import { afterEach, expect, it, vi } from 'vitest';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { currentClaims } from '../src/claim-current';
import { CONSTRUCTIONS, constructionGuide, previewOf } from '../src/construction-variants';
import { recordedPlacement } from '../src/contest-placement';
import { catalogue } from '../src/example-index';
import { CONTEST_EXAMPLES, WALKTHROUGHS } from '../src/examples';
import { figureOf } from '../src/figure';
import { openExample } from '../src/page';
import { EditorStore } from '../src/store';
import { installStorage, removeStorage } from './fake-storage';
import { registry } from './helpers';
import { MemoryRevisions } from './memory-revisions';

const papers = new Map(catalogue().map((entry) => [entry.id, entry]));
afterEach(removeStorage);

it('keeps a single entry per paper regardless of the number of constructions', () => {
  expect(CONTEST_EXAMPLES).toHaveLength(710);
  expect(WALKTHROUGHS).toHaveLength(637);
  const names = new Set<string>();
  const labels = new Set<string>();
  for (const { id, problem, label, caption } of CONSTRUCTIONS) {
    expect(id).toMatch(/^[a-z0-9-]+--[a-z0-9]+(?:-[a-z0-9]+)*$/u);
    expect(papers.has(id)).toBe(false);
    expect(label, id).not.toEqual('');
    expect(caption, id).not.toEqual('');
    expect(label, id).not.toBe('Standard diagram');
    expect(names.has(id)).toBe(false);
    expect(labels.has(problem + label), id).toBe(false);
    names.add(id);
    labels.add(problem + label);
  }
});

for (const alternative of CONSTRUCTIONS) {
  const { id, problem, text, caption } = alternative;
  it(id + ' has the full question, a drawable opening and the right guide after saving', () => {
    const base = papers.get(problem);
    if (!base?.year || !base.question) throw new Error('Missing paper ' + problem);
    const choice = previewOf(base, alternative);
    expect(choice.id).toBe(problem);
    expect(choice.text).toBe(text);
    expect(choice.moved).toBeUndefined();
    expect(choice.caption).toBe(caption);
    expect(previewOf(base, undefined)).toBe(base);
    const result = parsePortable(text, registry);
    expect(result.diagnostics).toEqual([]);
    expect(constructionGuide(problem, result.doc.meta)).toBe(caption);
    const saved = printPortable(result.doc);
    const { doc, diagnostics } = parsePortable(saved, registry);
    expect(diagnostics).toEqual([]);
    expect(printPortable(doc)).toBe(saved);
    expect(doc.meta.title).toBe(base.title);
    expect(doc.writeUp).toBe(base.question);
    expect(recordedPlacement(doc.meta, registry)).toBeNull();
    expect(constructionGuide(problem, doc.meta)).toBe(caption);
    const { evaluation, scene } = figureOf(doc, registry);
    expect(scene.primitives.length).toBeGreaterThan(0);
    expect(scene.unavailable).toEqual([]);
    for (const object of doc.objects) {
      const value = evaluation.values.get(object.id);
      expect(value, object.name).toBeDefined();
      expect(value?.kind, object.name).not.toBe('undefined');
      expect(value?.kind, object.name).not.toBe('inexact');
      expect(value?.kind, object.name).not.toBe('ideal_point');
    }
    for (const result of currentClaims(doc, registry).values()) expect(result.value).toBe('true');
  });
}

it('opens the selected construction as an example, with its own instructions and no stale Move', async () => {
  installStorage();
  const store = new EditorStore({ registry }, () => undefined, new MemoryRevisions());
  await store.autosave.initialize();
  const show = vi.fn();
  const clear = vi.fn();
  const option = CONSTRUCTIONS.find((v) => v.id === 'isl-2015-g4--locus');
  if (!option) throw new Error('Missing locus construction');
  const original = papers.get(option.problem);
  if (!original) throw new Error('Missing original paper');
  const base = parsePortable(original.text, registry).doc;
  expect(recordedPlacement(base.meta, registry)).not.toBeNull();
  expect(constructionGuide(original.id, base.meta)).toBeUndefined();
  expect(openExample(store, { clear }, option.id, show)).toBe(true);
  expect(show).toHaveBeenCalledOnce();
  expect(clear).toHaveBeenCalledOnce();
  expect(store.autosave.origin()).toBe('example');
  expect(store.getSnapshot().writeUp).toBe(original.question);
  const { meta } = store.current().doc;
  expect(recordedPlacement(meta, registry)).toBeNull();
  expect(constructionGuide(original.id, meta)).toBe(option.caption);
  expect(constructionGuide('isl-2015-g5', meta)).toBeUndefined();
});
