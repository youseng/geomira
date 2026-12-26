import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { applyEdit, type Edit } from '@geomira/editor/edit';
import { createEditor, type EditorState } from '@geomira/editor/state';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { currentClaims, currentStandings } from '../src/claim-current';
import { CONTEST_EXAMPLES } from '../src/examples';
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
