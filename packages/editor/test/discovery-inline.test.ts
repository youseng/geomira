import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { withFact } from '@geomira/discovery/find';
import type { Fact } from '@geomira/discovery/types';
import { call, ref } from '@geomira/kernel/expr';
import { createRegistry } from '@geomira/kernel/registry';
import { parse } from '@geomira/lang/parse';
import { print } from '@geomira/lang/print';
import { factEdit } from '../src/discovery';
import { applyEdit } from '../src/edit';
import { createEditor } from '../src/state';

it('tests and adds exactly the same inline identification, with no probe objects and one undo', () => {
  const registry = createRegistry();
  const env = { registry };
  const { doc } = parse(
    'A=(0,0)\nB=(8,0)\nC=(3,6)\nP=intersect(perp(A,line(B,C)),perp(B,line(A,C)))',
    registry,
  );
  const ids = doc.objects.map((o) => o.id);
  const p = ids[3];
  if (p === undefined) throw new Error('No intersection');
  const f: Fact = {
    kind: 'equal',
    args: [],
    key: 'test',
    objects: ids,
    expressions: [ref(p), call('orthocenter', ids.slice(0, 3).map(ref))],
  };
  const w = withFact(doc, f);
  expect(evalClaim(w.doc, w.id, registry).value).toBe('true');
  const s = applyEdit(createEditor(doc, env), factEdit(f), env);
  if (!s.ok) throw new Error('Could not add the identification');
  expect(s.state.doc.claims).toEqual(w.doc.claims);
  expect(s.state.doc.objects).toEqual(doc.objects);
  expect(print(s.state.doc)).toContain('claim P = orthocenter(A, B, C)');
  expect(s.state.history.past).toHaveLength(1);
  const back = applyEdit(s.state, { kind: 'undo' }, env);
  expect(back.ok && back.state.doc).toBe(doc);
});
