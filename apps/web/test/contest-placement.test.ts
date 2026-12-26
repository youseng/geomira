import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { applyEdit, type Edit } from '@geomira/editor/edit';
import { createEditor, type EditorState } from '@geomira/editor/state';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { currentClaims, currentStandings } from '../src/claim-current';
import { placementIssue } from '../src/contest-placement';
import { snapBack } from '../src/contest-snap';
import { CONTEST_EXAMPLES, WALKTHROUGHS } from '../src/examples';
import { registry } from './helpers';

const env = { registry };
const cases = CONTEST_EXAMPLES.filter((example) => example.moved);
const original = cases.find((e) => e.id === 'isl-2007-g3')?.text ?? '';

function open(source = original) {
  const { doc, diagnostics } = parsePortable(source, registry);
  expect(diagnostics).toEqual([]);
  return createEditor(doc, env);
}

function idOf(state: EditorState, name: string) {
  const o = state.doc.objects.find((o) => o.name === name);
  if (!o) throw new Error(name);
  return o.id;
}

function edit(s: EditorState, action: Edit) {
  const r = applyEdit(s, action, env);
  if (!r.ok) throw new Error(r.reason);
  return r.state;
}

function drag(s: EditorState, name: string) {
  const id = idOf(s, name);
  const p = s.values.values.get(id);
  if (p?.kind !== 'point') throw new Error(name);
  const moving = edit(s, { kind: 'dragStart', id });
  const to = { x: p.x + 0.42, y: p.y - 0.29 };
  return edit(edit(moving, { kind: 'dragMove', to }), { kind: 'dragEnd' });
}

it('distinguishes a broken premise from a failed claim in the figure and its exports', () => {
  const { doc } = drag(open(), 'Q');
  const claim = doc.claims[0];
  if (!claim) throw new Error('Missing angle goal');
  expect(evalClaim(doc, claim.id, registry).value).toBe('false');
  expect(currentClaims(doc, registry).get(claim.id)).toMatchObject({
    value: 'undefined',
    reason: 'Conditions no longer hold',
  });
  expect(currentStandings(doc, registry).get(claim.id)).toBe('undefined');
});

it('judges a separate false claim normally even in a saved example with broken premises', () => {
  const s = drag(open(original + '\nclaim AB = BC\n'), 'Q');
  const doc = open(printPortable(s.doc)).doc;
  expect([...currentStandings(doc, registry).values()]).toEqual(['undefined', 'false']);
});

it('keeps lesson checks after a rename and never trusts an added claim', () => {
  const file = WALKTHROUGHS.find((e) => e.id === 'walk-imo-2018-p6');
  if (!file) throw new Error('Missing guided lesson');
  const copy = file.text
    .replace(/^@title .*$/mu, '@title "After class"')
    .replace(/^@writeup .*$/mu, '@writeup ""');
  const s = drag(open(copy + '\nclaim AB = BC\n'), 'X');
  const doc = open(printPortable(s.doc)).doc;
  expect([...currentStandings(doc, registry).values()]).toEqual([
    'undefined',
    'undefined',
    'undefined',
    'false',
  ]);
});

function paused(state: EditorState) {
  return placementIssue(state.doc, registry, state.values);
}

function restore(state: EditorState) {
  const result = snapBack(state, env);
  if (!result.ok) throw new Error(result.reason);
  expect(paused(result.state)).toBeUndefined();
  return result.state;
}

it('covers all thirteen original goal examples and all additional placements', () => {
  const originals = cases.filter((c) => /^(?:isl|imo)-/u.test(c.id));
  expect(originals.filter((c) => /^claim /mu.test(c.text))).toHaveLength(13);
  expect(cases).toHaveLength(31);
  expect(cases.filter((c) => /^claim /mu.test(c.text))).toHaveLength(18);
  expect(cases.flatMap((c) => c.text.match(/^# Move \S+ such that /gmu) ?? [])).toHaveLength(35);
});

const guided = WALKTHROUGHS.filter((e) => e.moved).map((e) => ({ ...e, title: e.id }));
it.each([...cases, ...guided])(
  '$title checks every recorded placement, including after export and reopen',
  ({ text }) => {
    const initial = open(text);
    const saved = printPortable(initial.doc);
    const start = open(saved);
    expect(paused(start)).toBeUndefined();
    const names = [...text.matchAll(/^# Move (\S+) such that /gmu)].map((match) => match[1] ?? '');
    let s = start;
    for (const name of names) {
      const single = drag(start, name);
      const issue = paused(single);
      expect(issue?.reason).toBe('Conditions no longer hold');
      expect(issue?.detail).toBeTruthy();
      expect(issue?.goals.size).toBe(start.doc.claims.length);
      expect(issue?.dependencies.has(idOf(single, name))).toBe(true);
      expect(printPortable(restore(single).doc)).toBe(saved);
      s = drag(s, name);
    }
    const snapped = restore(s);
    expect(printPortable(snapped.doc)).toBe(saved);
    expect(snapped.history.past.length).toBe(s.history.past.length + 1);
    const undone = edit(snapped, { kind: 'undo' });
    expect(undone.doc).toBe(s.doc);
    expect(paused(undone)).toBeDefined();
    expect(edit(undone, { kind: 'redo' }).doc).toBe(snapped.doc);
    const imported = open(printPortable(s.doc));
    expect(paused(imported)).toBeDefined();
    const restored = restore(imported);
    expect(printPortable(restored.doc)).toBe(saved);
    for (const v of currentClaims(restored.doc, registry).values()) expect(v.value).toBe('true');
  },
);

it('restores an upstream glider, preserving styling, new objects and other edits', () => {
  const s = open(original + '\nZ = (2, 3)\n');
  const moved = drag(s, 'D');
  expect(paused(moved)).toBeDefined();
  const edited = edit(drag(moved, 'Z'), {
    kind: 'style',
    id: idOf(moved, 'A'),
    style: { color: 'red' },
  });
  const restored = restore(edited);
  const expected = edit(drag(s, 'Z'), { kind: 'style', id: idOf(s, 'A'), style: { color: 'red' } });
  expect(printPortable(restored.doc)).toBe(printPortable(expected.doc));
});

it('recovers the last valid variant rather than resetting the example', () => {
  // Reflect the figure. The same unsigned angle conditions and exact goal hold.
  const flipped = original.replace('(-3, 4)', '(-3, -4)').replace('(24/5, 7/5)', '(24/5, -7/5)');
  const variant = open(flipped);
  expect(paused(variant)).toBeUndefined();
  const input = drag(drag(variant, 'Q'), 'A');
  expect(printPortable(restore(input).doc)).toBe(printPortable(variant.doc));
});

it('keeps the normal verdict for an unrelated figure with a Move comment or a changed goal', () => {
  const other = original.replace(
    'An exterior point between the parallel sides',
    'An unrelated figure',
  );
  const unrelated = drag(open(other), 'Q');
  expect(paused(unrelated)).toBeUndefined();
  expect([...currentStandings(unrelated.doc, registry).values()]).toEqual(['false']);
  const changed = drag(open(original.replace('claim ∠BQP = ∠DAQ', 'claim AB = BC')), 'Q');
  expect(paused(changed)?.goals.size).toBe(0);
  expect([...currentStandings(changed.doc, registry).values()]).toEqual(['false']);
});

it('never offers an unverified edit if a premise cannot be compiled or the figure is valid', () => {
  const valid = open();
  const missing = open(
    original
      .replace('Q = (24/5, 7/5)', 'R = (24/5, 7/5)')
      .replaceAll('segment(Q,', 'segment(R,')
      .replace('∠BQP = ∠DAQ', '∠BRP = ∠DAR'),
  );
  expect(paused(missing)?.reason).toBe('Cannot check the conditions');
  for (const state of [valid, missing, edit(valid, { kind: 'dragStart', id: idOf(valid, 'Q') })]) {
    const result = snapBack(state, env);
    expect(result.ok).toBe(false);
    expect(result.state).toBe(state);
  }
});

it('keeps a cancelled drag and an edit unrelated to the conditions quiet', () => {
  const state = open(original + '\nZ = (1, 2)\n');
  const other = drag(state, 'Z');
  expect(paused(other)).toBeUndefined();
  const start = edit(other, { kind: 'dragStart', id: idOf(other, 'Q') });
  const moving = edit(start, { kind: 'dragMove', to: { x: 5, y: 2 } });
  expect(paused(moving)).toBeDefined();
  const cancelled = edit(moving, { kind: 'dragCancel' });
  expect(paused(cancelled)).toBeUndefined();
  expect(cancelled.doc).toBe(other.doc);
});

it('refuses a locked restoration intact even with an earlier valid position', () => {
  const moved = drag(open(), 'Q');
  const state = edit(moved, { kind: 'updateLayer', id: 'main', patch: { locked: true } });
  expect(paused(state)?.reason).toBe('Conditions no longer hold');
  const attempt = snapBack(state, env);
  expect(attempt.ok).toBe(false);
  if (!attempt.ok) expect(attempt.reason).toMatch(/locked/u);
  expect(attempt.state).toBe(state);
});

it('preserves an edited carrier rather than overwriting a construction to make a snap succeed', () => {
  const modified = open(original.replace('parallel(A, line(B, C))', 'line(B, C)'));
  const one = drag(modified, 'D');
  const attempt = snapBack(one, env);
  expect(attempt.ok).toBe(false);
  expect(attempt.state).toBe(one);
});

it('recovers a saved glider by name when other objects changed the ids', () => {
  const base = open(original.replace('A = (-3, 4)', 'Z = (2, 1)\nA = (-3, 4)'));
  const saved = open(printPortable(drag(base, 'D').doc));
  expect(paused(saved)).toBeDefined();
  expect(printPortable(restore(saved).doc)).toBe(printPortable(base.doc));
});

it.each([
  ['imo-2018-p6', 'X'],
  ['imo-2026-p2', 'K'],
] as const)('restores the original %s saved before archive captions were added', (id, name) => {
  const source = cases.find((c) => c.id === id)?.text;
  if (!source) throw new Error(id);
  // These files began their comments with the numerical placement warning.
  // Sharing can also strip the write-up, and the file can be renamed.
  const old = source
    .replace(/^# .+\n/mu, '')
    .replace(/^@writeup .+\n/mu, '@writeup ""\n')
    .replace(/^@title .+\n/mu, '@title "Copy"\n');
  const valid = open(old);
  const reopened = open(printPortable(drag(valid, name).doc));
  const issue = paused(reopened);
  expect(issue?.placement.example.id).toBe(id);
  expect(issue?.goals.size).toBe(1);
  expect(issue?.reason).toBe('Conditions no longer hold');
  expect(printPortable(restore(reopened).doc)).toBe(printPortable(valid.doc));
});
