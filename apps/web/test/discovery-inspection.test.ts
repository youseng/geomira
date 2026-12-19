/** ADR-0114. The real inspector and editor, with controllable browser slices. */
import { describe, expect, it } from 'vitest';
import type { InspectedFact } from '@geomira/discovery/inspect';
import { CONSTRUCTION_SHOWN } from '@geomira/discovery/types';
import { ref } from '@geomira/kernel/expr';
import { parse } from '@geomira/lang/parse';
import { fromInteger } from '@geomira/num/rational';
import { print } from '@geomira/lang/print';
import { addFact } from '../src/discovery-actions';
import { Inspections, inspectionPage, PAGE_SIZE } from '../src/panels/discovery-inspection';
import { fact, finder, FIGURE } from './discovery-card-fixture';
import { registry } from './helpers';

const MID = fact('collinear', 2, 3, 7);
const MEDIAN = fact('collinear', 1, 6, 7);
const FALSE = fact('collinear', 1, 2, 3);

function controlled(ctx: ReturnType<typeof finder>) {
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

function begin() {
  return controlled(
    finder({ construction: { count: 3, shown: [MID], remaining: [FALSE, MEDIAN] } }),
  );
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

  it('checks the last page past the preview cap and abandons the previous page', () => {
    const last = CONSTRUCTION_SHOWN;
    const count = last + 1;
    const shown = Array.from({ length: last }, () => MID);
    const ctx = controlled(finder({ construction: { count, shown, remaining: [MEDIAN] } }));
    const { book, queue, answers } = ctx;
    ctx.open();
    queue.shift()?.();
    const page = Math.floor(last / PAGE_SIZE);
    book.start(page, (index) => answers.push(index));
    ctx.finish();
    expect(answers).toEqual(inspectionPage(count, page));
    expect(book.read(0)).toBeUndefined();
    const item = book.read(last);
    if (!item || 'reason' in item) throw new Error('expected a checked median');
    expect(item.inspection.source).toBe(MEDIAN);
    addFact(ctx, item);
    expect(print(ctx.store.current().doc)).toContain('claim collinear(A, G, M)');
    expect(ctx.store.apply({ kind: 'undo' }).state.doc).toBe(FIGURE);
  });

  it('keeps OA = OB out of even an expanded entry on the ADR-0065 drawing', () => {
    const doc = parse(
      `@version 1
O=(0,0)
F=(1000,0)
c=circle(O,0.01)
d=circle(O,0.02)
A=on(c,0)
B=on(d,0)
claim length(O,A,O,B,1)`,
      registry,
    ).doc;
    const sides = fact('length', 1, 5, 1, 6);
    const candidate = { ...sides, args: [...sides.args, { lit: fromInteger(1) }] };
    const ctx = controlled(finder({ construction: { count: 1, shown: [candidate] } }, doc));
    expect(doc.objects.map((x) => x.name)).toEqual(['O', 'F', 'c', 'd', 'A', 'B']);
    ctx.open();
    ctx.finish();
    expect(ctx.answers).toEqual([0]);
    expect(Object.keys(ctx.book.read(0) ?? {})).toEqual(['reason']);
    expect(ctx.jobs.map(({ job }) => job.kind)).toEqual(['find']);
    expect(ctx.store.current().doc).toBe(doc);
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
