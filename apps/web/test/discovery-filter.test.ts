import { expect, it } from 'vitest';
import { ref } from '@geomira/kernel/expr';
import { ONE } from '@geomira/num/rational';
import { parse } from '@geomira/lang/parse';
import { filterHidden } from '../src/panels/hidden-filter';
import { Inspections } from '../src/panels/discovery-inspection';
import { addFact } from '../src/discovery-actions';
import { checked, fact, finder } from './discovery-card-fixture';
import { registry } from './helpers';

const mid = fact('collinear', 2, 3, 7);
const median = fact('collinear', 1, 6, 7);
const wrong = fact('collinear', 1, 2, 3);

function sample() {
  const parent = checked(fact('collinear', 4, 5, 6));
  const child = { ...median, rule: 'incidence' as const, parents: [parent.key] };
  const circle = fact('length', 4, 1, 4, 2);
  const ctx = finder({
    construction: { count: 3, shown: [wrong], remaining: [fact('concyclic', 1, 2, 3, 4), mid] },
    facts: [
      checked({ ...circle, key: 'length(#4|#1|#4|#2|q1)', args: [...circle.args, { lit: ONE }] }),
      { ...parent, consequences: { count: 1, shown: [child] } },
    ],
  });
  return ctx;
}

it('filters across all owners and past the preview, returning only original addresses', () => {
  const { run } = sample();
  expect(filterHidden(run, 'M', '').rows).toEqual([
    { owner: 1, index: 0 },
    { owner: 'construction', index: 2 },
  ]);
  expect(filterHidden(run, '  M, B   B  ', '').rows).toEqual([{ owner: 'construction', index: 2 }]);
  expect(filterHidden(run, 'M C', 'concyclic').rows).toEqual([]);
  expect(filterHidden(run, '', 'concyclic').rows).toEqual([{ owner: 'construction', index: 1 }]);
  expect(filterHidden(run, 'M', 'collinear').rows).toHaveLength(2);
  expect(filterHidden(run, 'C P', '').error).toContain('P');
  expect(filterHidden(run, '', '').rows).toEqual([]);
  expect(filterHidden(run, 'collinear(A, B, C)', '').rows).toEqual([]);
});

it('keeps distinct exact names, including subscripts, Greek letters and primes', () => {
  const doc = parse("@version 1\nX=(0,0)\nX_1=(0,2)\nΩ=(4,1)\nX'=midpoint(X,Ω)", registry).doc;
  expect(doc.objects.map((o) => o.name)).toEqual(['X', 'X_1', 'Ω', "X'"]);
  const { run } = finder({ construction: { count: 1, shown: [fact('collinear', 1, 3, 4)] } }, doc);
  expect(filterHidden(run, "Ω, X'", '').rows).toHaveLength(1);
  expect(filterHidden(run, 'X_1, X', '').rows).toHaveLength(0);
  expect(filterHidden(run, 'x', '').error).toBeDefined();
});

it('checks the selected address before showing it and adds only the actual member, with undo', () => {
  const ctx = sample();
  const items = filterHidden(ctx.run, 'B', 'collinear');
  const queue: (() => void)[] = [];
  let t = 0;
  const book = new Inspections(ctx, items.rows, { now: () => ++t, later: (f) => queue.push(f) });
  expect(book.count).toBe(2);
  book.start(0, () => undefined);
  expect(book.read(1)).toBeUndefined();
  while (queue.length) queue.shift()?.();
  expect(Object.keys(book.read(0) ?? {})).toEqual(['reason']);
  const answer = book.read(1);
  if (!answer || 'reason' in answer) throw new Error('expected a checked answer');
  expect(answer.inspection).toEqual({ owner: 'construction', index: 2, source: mid });
  expect(answer.verdict.tally.true).toBe(200);
  expect(ctx.jobs.map((j) => j.job.kind)).toEqual(['find']);
  addFact(ctx, answer);
  expect(ctx.store.current().doc.claims).toHaveLength(1);
  expect(ctx.store.apply({ kind: 'undo' }).state.doc).toBe(ctx.run.doc);
});

it('stops checks from a filtered page even when a stale edit is immediately undone', () => {
  const ctx = sample();
  const queue: (() => void)[] = [];
  let t = 0;
  const book = new Inspections(ctx, filterHidden(ctx.run, 'M', 'collinear').rows, {
    now: () => ++t,
    later: (f) => queue.push(f),
  });
  const answers: number[] = [];
  book.start(0, (i) => answers.push(i));
  queue.shift()?.();
  ctx.store.apply({
    kind: 'addAssumption',
    assumption: { kind: 'acute', args: [ref(1), ref(2), ref(3)] },
  });
  ctx.store.apply({ kind: 'undo' });
  while (queue.length) queue.shift()?.();
  expect(answers).toEqual([]);
  expect(book.snapshot()).toBe(0);
  book.start(0, (i) => answers.push(i));
  while (queue.length) queue.shift()?.();
  expect(answers).toEqual([0, 1]);
  const first = book.read(0);
  if (!first || 'reason' in first) throw new Error('expected a checked consequence');
  expect(first.inspection).toMatchObject({ owner: 1, index: 0, source: median });
});
