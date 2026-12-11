import { useState } from 'react';
import { movablePoints, prepareMove, type MoveProblem } from '@geomira/editor/move-such-that';
import type { EditorState } from '@geomira/editor/state';
import { viewProblem, type Size } from '@geomira/scene/viewport';
import { Modal } from './Modal';
import { ToolIcon } from './icons';
import { MovePreview } from './MovePreview';
import type { EditorStore } from './store';
import './move-such-that.css';

interface Props {
  store: EditorStore;
  state: EditorState;
  size: Size | null;
}
interface Search {
  p: MoveProblem;
  lines: string[];
}
function build(store: EditorStore, name: string, first: string, second: string): Search | string {
  const state = store.current(),
    id = state.doc.objects.find((o) => o.name === name)?.id;
  if (id === undefined) return 'Choose an unlocked free point.';
  if (!first.trim()) return 'Enter a condition.';
  const lines = [first.trim(), second.trim()].filter(Boolean);
  const p = prepareMove(state, store.env, id, lines);
  return typeof p === 'string' ? p : { p, lines };
}
function Configure({ store, state, size }: Props) {
  const options = movablePoints(state.doc),
    request = state.toolState.moveRequest;
  const preferred = options.find((o) => state.selection.includes(o.id)) ?? options[0];
  const [point, setPoint] = useState(request?.point ?? preferred?.name ?? '');
  const [first, setFirst] = useState(request?.conditions[0] ?? '');
  const [second, setSecond] = useState(request?.conditions[1] ?? '');
  const [search, setSearch] = useState<Search | string | null>(() =>
    request ? build(store, point, first, second) : null,
  );
  const close = () => store.apply({ kind: 'tool', tool: 'move' });
  const view = size ? { size, viewport: state.viewport } : null;
  const problem = view ? viewProblem(view) : 'Waiting for the canvas.';
  if (search && typeof search !== 'string' && search.p.source === state.doc && view && !problem)
    return (
      <MovePreview
        key={JSON.stringify(view)}
        store={store}
        view={view}
        search={search}
        back={() => {
          setSearch(null);
        }}
        close={close}
      />
    );
  const message =
    typeof search === 'string'
      ? search
      : search
        ? 'The figure changed. Plot the conditions again.'
        : problem;
  return (
    <MoveForm
      {...{ point, setPoint, first, setFirst, second, setSecond, options, close, message }}
      disabled={!!problem}
      plot={() => {
        setSearch(build(store, point, first, second));
      }}
    />
  );
}
interface FormProps {
  point: string;
  first: string;
  second: string;
  options: ReturnType<typeof movablePoints>;
  setPoint: (v: string) => void;
  setFirst: (v: string) => void;
  setSecond: (v: string) => void;
  close: () => void;
  plot: () => void;
  message: string | undefined;
  disabled: boolean;
}
function FreePointField({
  point,
  setPoint,
  options,
}: Pick<FormProps, 'point' | 'setPoint' | 'options'>) {
  return (
    <label>
      Free point
      <select
        value={point}
        onChange={(e) => {
          setPoint(e.target.value);
        }}
      >
        {!options.some((o) => o.name === point) && (
          <option value={point}>{point || 'Choose a free point'}</option>
        )}
        {options.map((o) => (
          <option key={o.id}>{o.name}</option>
        ))}
      </select>
    </label>
  );
}
function MoveForm(props: FormProps) {
  const { point, setPoint, first, setFirst, second, setSecond, options } = props;
  return (
    <Modal title="Move such that" className="condition-dialog" onClose={props.close}>
      <h2>
        <span className="condition-icon">
          <ToolIcon tool="move_such_that" />
        </span>
        Move such that
      </h2>
      <form
        className="condition-fields"
        onSubmit={(e) => {
          e.preventDefault();
          props.plot();
        }}
      >
        <FreePointField {...{ point, setPoint, options }} />
        <label>
          Condition
          <input
            required
            value={first}
            onChange={(e) => {
              setFirst(e.target.value);
            }}
            placeholder="angle ABC = angle DEF"
          />
        </label>
        <label>
          Second condition (optional)
          <input
            value={second}
            onChange={(e) => {
              setSecond(e.target.value);
            }}
            placeholder="3MJ = KJ"
          />
        </label>
        {!options.length && <p>Create an unlocked free point to move.</p>}
        {props.message && <p role="alert">{props.message}</p>}
        <footer>
          <button type="button" onClick={props.close}>
            Cancel
          </button>
          <button type="submit" disabled={!options.length || props.disabled}>
            Plot conditions
          </button>
        </footer>
      </form>
    </Modal>
  );
}
export function MoveSuchThat(p: Props) {
  return p.state.tool === 'move_such_that' ? (
    <Configure key={JSON.stringify(p.state.toolState.moveRequest ?? null)} {...p} />
  ) : null;
}
