import { expect, it } from 'vitest';
import { dragEdit } from '@geomira/editor/drag-edit';
import { createEditor, type EditorState } from '@geomira/editor/state';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { createRng } from '@geomira/num/rng';
import { currentClaims } from '../src/claim-current';
import { ISL_EXAMPLES } from '../src/examples';
import { figureOf } from '../src/figure';
import { registry } from './helpers';
import { diagram } from './imo-geometry';

const env = { registry };
const title = 'ISL 2008 G3';

function open() {
  const file = ISL_EXAMPLES.find((f) => f.title === title);
  if (!file) throw new Error(title);
  return createEditor(parsePortable(file.text, registry).doc, env);
}

function drag(state: EditorState, name: string, x: number, y: number) {
  const point = state.doc.objects.find((o) => o.name === name);
  if (!point) throw new Error(name);
  for (const edit of [
    { kind: 'dragStart', id: point.id },
    { kind: 'dragMove', to: { x, y } },
    { kind: 'dragEnd' },
  ] as const) {
    const result = dragEdit(state, edit, env);
    if (!result.ok) throw new Error(result.reason);
    state = result.state;
  }
  return state;
}

function check({ doc }: EditorState) {
  const d = diagram(title, figureOf(doc, registry));
  d.onCircle('u', 'P', 'Q', 'D', 'A');
  d.onCircle('v', 'Q', 'P', 'B', 'C');
  expect(d.angle('P', 'A', 'E')).toBeCloseTo(d.angle('Q', 'D', 'E'), 7);
  expect(d.angle('P', 'B', 'E')).toBeCloseTo(d.angle('Q', 'C', 'E'), 7);
  // The wrong arc can satisfy all four checks above.
  expect(d.sameSide('P', 'Q', 'A', 'D')).toBe(true);
  expect(d.sameSide('P', 'Q', 'B', 'C')).toBe(true);
  d.convex(['P', 'Q', 'D', 'A']);
  d.convex(['Q', 'P', 'B', 'C']);
  d.convex(['A', 'B', 'C', 'D'], 'P');
  d.convex(['A', 'B', 'C', 'D'], 'Q');
  expect([...currentClaims(doc, registry).values()].map((v) => v.value)).toEqual(['true']);
}

it('keeps the prescribed arcs even when a nearer solution to the angle lies across PQ', () => {
  for (const x of [0, 0.08, 0.12, 0.24]) check(drag(open(), 'E', x, 0));
});

it('preserves the order, both live angles and the cyclic goal as all five inputs move after save', () => {
  const start = createEditor(parsePortable(printPortable(open().doc), registry).doc, env);
  const base = diagram(title, figureOf(start.doc, registry));
  const rng = createRng(200803);
  const jitter = () => rng.uniform(-0.3, 0.3);
  for (let sample = 0; sample < 80; sample++) {
    let state = start;
    for (const name of ['P', 'Q', 'A', 'B', 'E']) {
      const p = base.point(name);
      state = drag(state, name, p.x + jitter(), p.y + jitter());
    }
    check(state);
  }
});
