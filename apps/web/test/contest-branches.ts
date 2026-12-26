import { dragEdit } from '@geomira/editor/drag-edit';
import { createEditor, type EditorState } from '@geomira/editor/state';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { currentClaims } from '../src/claim-current';
import { CONTEST_EXAMPLES } from '../src/examples';
import { figureOf } from '../src/figure';
import { registry } from './helpers';
import { diagram } from './imo-geometry';

type Drag = readonly [name: string, x: number, y: number];
const env = { registry };

/** Reopen the actual catalogue entry and use the editor's gesture path. */
export function moved(id: string, ...drags: Drag[]) {
  const file = CONTEST_EXAMPLES.find((example) => example.id === id);
  if (!file) throw new Error(id);
  const read = (text: string) => parsePortable(text, registry).doc;
  const initial = read(file.text);
  let state = createEditor(read(printPortable(initial)), env);
  for (const drag of drags) state = gesture(state, drag);
  const d = diagram(id, figureOf(state.doc, registry));
  const goals = [...currentClaims(state.doc, registry).values()].map((v) => v.value);
  return { d, goals, doc: state.doc };
}

function gesture(state: EditorState, [name, x, y]: Drag) {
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
