/** ADR-0114. The real inspector and editor, with controllable browser slices. */
import { describe, expect, it } from 'vitest';
import type { InspectedFact } from '@geomira/discovery/inspect';
import { ref } from '@geomira/kernel/expr';
import { print } from '@geomira/lang/print';
import { addFact } from '../src/discovery-actions';
import { Inspections, inspectionPage } from '../src/panels/discovery-inspection';
import { fact, finder, FIGURE } from './discovery-card-fixture';

const MID = fact('collinear', 2, 3, 7);
const MEDIAN = fact('collinear', 1, 6, 7);
const FALSE = fact('collinear', 1, 2, 3);

function begin() {
  const ctx = finder({ construction: { count: 3, shown: [MID], remaining: [FALSE, MEDIAN] } });
  const queue: (() => void)[] = [];
  let t = 0;
  const clock = {
    now: () => ++t,
    later: (f: () => void) => queue.push(f),
  };
  const finish = () => {
    while (queue.length > 0) queue.shift()?.();
  };
  const book = new Inspections(ctx, 'construction', clock);
  const answers: number[] = [];
  const open = () => book.start(0, (index) => answers.push(index));
  return { ...ctx, queue, finish, book, answers, open };
}

function checked() {
  const ctx = begin();
  ctx.open();
  ctx.finish();
  const item = ctx.book.read(0);
  if (!item || 'reason' in item) throw new Error('expected an inspected fact');
  return { ...ctx, item };
}

describe('hidden entry checks', () => {
  it('can reach every entry past both page boundaries and the old preview cap', () => {
    const n = 457;
    const indices: number[] = [];
    for (let page = 0; indices.length < n && page < n; page++)
      indices.push(...inspectionPage(n, page));
    expect(indices).toEqual(Array.from({ length: n }, (_, i) => i));
    expect(inspectionPage(0, 0)).toEqual([]);
    expect(inspectionPage(n, n)).toEqual([]);
  });

  it('exposes nothing on the first slice, skips a failed row and reuses finished checks', () => {
    const { queue, finish, book, answers, open, jobs } = begin();
    open();
    expect(queue).toHaveLength(1);
    queue.shift()?.();
    expect(answers).toEqual([]);
    expect(book.read(0)).toBeUndefined();
    finish();
    expect(answers).toEqual([0, 1, 2]);
    expect(book.read(0)).toMatchObject({
      inspection: { owner: 'construction', index: 0, source: MID },
      verdict: { kind: 'holds', regime: 'local', current: { value: 'true' } },
      rungs: 'exact over Q, 200/200',
      rule: 'incidence',
    });
    expect(Object.keys(book.read(1) ?? {})).toEqual(['reason']);
    expect(book.read(2)).toMatchObject({ inspection: { index: 2, source: MEDIAN } });
    open();
    expect(queue).toEqual([]);
    expect(answers).toEqual([0, 1, 2]);
    expect(jobs.map(({ job }) => job.kind)).toEqual(['find']);
  });

  it('stops between entries, then resumes only the outstanding entries', () => {
    const { queue, finish, answers, open } = begin();
    const close = open();
    while (answers.length === 0 && queue.length) queue.shift()?.();
    close();
    finish();
    expect(answers).toEqual([0]);
    open();
    finish();
    expect(answers).toEqual([0, 1, 2]);
  });

  it('abandons a stale check before an Undo or a late timer can finish it', () => {
    const { open, queue, finish, store, answers } = begin();
    open();
    queue.shift()?.();
    store.apply({
      kind: 'addAssumption',
      assumption: { kind: 'acute', args: [ref(1), ref(2), ref(3)] },
    });
    store.apply({ kind: 'undo' });
    finish();
    expect(answers).toEqual([]);
  });

  it('drops a late check after a repeat search for exactly the same input', () => {
    const { open, queue, again, finish, answers } = begin();
    open();
    queue.shift()?.();
    again();
    finish();
    expect(answers).toEqual([]);
  });
});

describe('Add as claim on an inspected entry', () => {
  it('adds the confirmed claim once, retaining styles and restoring them in one undo', () => {
    const ctx = checked();
    const { store, item } = ctx;
    store.apply({ kind: 'style', id: 2, style: { color: 'red' } });
    const before = store.current();
    addFact(ctx, item);
    addFact(ctx, item);
    expect(print(store.current().doc)).toContain('claim collinear(B, C, M)');
    expect(store.current().doc.objects).toBe(before.doc.objects);
    expect(store.current().doc.claims).toHaveLength(1);
    expect(store.current().history.past.length).toBe(before.history.past.length + 1);
    expect(store.apply({ kind: 'undo' }).state.doc).toBe(before.doc);
  });

  it('rejects a copied source, a mismatched address or claim, and a stale or superseded callback', () => {
    const ctx = checked();
    const { store, item, again } = ctx;
    const wrong: InspectedFact[] = [
      { ...item, inspection: { ...item.inspection, source: { ...MID } } },
      { ...item, inspection: { ...item.inspection, index: 1 } },
      { ...item, ...FALSE },
      { ...item, verdict: { ...item.verdict, kind: 'mixed' } },
    ];
    for (const f of wrong) addFact(ctx, f);
    expect(store.current().doc).toBe(FIGURE);
    store.apply({ kind: 'addClaim', claim: { kind: 'equal', args: [ref(2), ref(3)] } });
    const edited = store.current();
    addFact(ctx, item);
    expect(store.current()).toBe(edited);
    store.apply({ kind: 'undo' });
    again();
    addFact(ctx, item);
    expect(store.current().doc).toBe(FIGURE);
  });
});
