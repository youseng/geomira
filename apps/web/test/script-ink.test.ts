import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { statementLines } from '@geomira/editor/panels';
import { isStale } from '@geomira/editor/text-draft';
import { print } from '@geomira/lang/print';
import { EditorStore } from '../src/store';
import { TEXT_APPLY_PAUSE_MS } from '../src/text-apply';
import { registry } from './helpers';

const first = '@stroke "#123456" 2 0 0 1 1';
const second = { color: '#abcdef', width: 3, points: [{ x: 2, y: 3 }] };
function opened(source = 'A=(0,0)\n# attached to ink\n' + first + ' # pen\n') {
  const store = new EditorStore({ registry }, (message) => {
    throw new Error(message);
  });
  store.openText(source, 'file', false);
  return { store, draft: store.textDraft };
}

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

it('hides stroke records and preserves the ink and its comments through edit, undo and redo', () => {
  const { store, draft } = opened();
  expect(draft.getSnapshot().text).not.toContain('@stroke');
  const raw = '# user spacing\nA=(2,4)\n';
  draft.type(raw);
  expect(store.apply({ kind: 'addStroke', stroke: second }).ok).toBe(true);
  expect(isStale(draft.getSnapshot(), store.current().doc)).toBe(false);
  vi.advanceTimersByTime(TEXT_APPLY_PAUSE_MS);
  expect(draft.getSnapshot().text).toBe(raw);
  expect(draft.unappliedText()).toBeNull();
  expect(print(store.current().doc)).toContain('A = (2, 4)');
  expect(print(store.current().doc)).toContain('# attached to ink\n' + first + '  # pen');
  expect(store.current().doc.strokes).toHaveLength(2);
  store.apply({ kind: 'undo' });
  expect(print(store.current().doc)).toContain('A = (0, 0)');
  expect(store.current().doc.strokes).toHaveLength(2);
  store.apply({ kind: 'undo' });
  expect(store.current().doc.strokes).toHaveLength(1);
  store.apply({ kind: 'redo' });
  store.apply({ kind: 'redo' });
  expect(print(store.current().doc)).toContain('A = (2, 4)');
  expect(store.current().doc.strokes).toHaveLength(2);
  expect(draft.getSnapshot().text).not.toContain('@stroke');
});

it('keeps invalid source, rejects stale automatic applies, and explicitly applies against current ink', () => {
  const { store, draft } = opened();
  draft.type('B=(');
  store.apply({ kind: 'addStroke', stroke: second });
  draft.applyNow();
  expect(draft.getSnapshot().text).toBe('B=(');
  expect(store.current().doc.strokes).toHaveLength(2);
  draft.type('B=(1,2)');
  store.command('C=(4,4)');
  vi.advanceTimersByTime(TEXT_APPLY_PAUSE_MS);
  expect(isStale(draft.getSnapshot(), store.current().doc)).toBe(true);
  draft.applyNow();
  expect(print(store.current().doc)).not.toContain('C = ');
  expect(store.current().doc.strokes).toHaveLength(2);
  store.openText('X=(1,1)', 'file', false);
  draft.type('X=(2,2)');
  draft.leave();
  expect(store.current().doc.strokes).toBeUndefined();
});

it('keeps already applied formatting through ink draws and numbers projected statement lines', () => {
  const { store, draft } = opened('A=(0,0)\n' + first + '\nclaim equal(A,A)');
  const line = statementLines(store.current().doc, registry).claims.values().next().value?.line;
  expect(line).toBe(3);
  const raw = '# @stroke in prose is visible\nA=(2,3)\n';
  draft.type(raw);
  draft.leave();
  store.apply({ kind: 'addStroke', stroke: second });
  expect(draft.getSnapshot().text).toBe(raw);
  expect(draft.sourceNotice()).toBeNull();
});

it('accepts a pasted legacy drawing without duplicating ink or dropping newer board strokes', () => {
  const { store, draft } = opened();
  const saved = print(store.current().doc);
  store.apply({ kind: 'addStroke', stroke: second });
  draft.type(saved + '@stroke "#777777" 2 5 5\n');
  draft.leave();
  expect(store.current().doc.strokes).toHaveLength(3);
  expect(store.current().doc.strokes?.[1]).toEqual(second);
  expect(draft.getSnapshot().text).not.toContain('@stroke');
});

it('preserves repeated strokes and refuses an import beyond the combined drawing limit', () => {
  const { store, draft } = opened(Array<string>(1024).fill(first).join('\n'));
  const full = store.current().doc;
  draft.type(first + '\n' + first + '\n@stroke "#654321" 2 3 4');
  expect(draft.hasErrors()).toBe(true);
  expect(draft.parse().result.diagnostics.at(-1)?.message).toContain('drawing limit');
  draft.applyNow();
  expect(store.current().doc).toBe(full);
  expect(draft.unappliedText()).toContain('#654321');
  draft.type('B=(1,2)\n' + first + '\n' + first);
  draft.applyNow();
  expect(store.current().doc.strokes).toHaveLength(1024);
  expect(draft.getSnapshot().text).not.toContain('@stroke');
});

it('an older draft explicitly applied after opening a different file keeps the new file’s ink', () => {
  const { store, draft } = opened();
  draft.type('B=(2,4)');
  store.openText('X=(0,9)\n@stroke "#abcdef" 3 2 3', 'file', false);
  expect(isStale(draft.getSnapshot(), store.current().doc)).toBe(true);
  draft.leave();
  expect(print(store.current().doc)).toContain('X = (0, 9)');
  draft.applyNow();
  expect(store.current().doc.strokes).toEqual([second]);
  expect(print(store.current().doc)).toContain('B = (2, 4)');
});

it('a panel following a replacement with shared geometry cannot revive the older pending apply', () => {
  const { store, draft } = opened();
  draft.type('B=(2,4)');
  store.open({ ...store.current().doc, strokes: [second] }, 'file', null, false);
  draft.follow(store.current().doc);
  expect(isStale(draft.getSnapshot(), store.current().doc)).toBe(true);
  draft.leave();
  expect(print(store.current().doc)).toContain('A = (0, 0)');
});
