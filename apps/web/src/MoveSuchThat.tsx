import { useLayoutEffect, useRef, useState } from 'react';
import {
  MAX_MOVE_CONDITIONS,
  movablePoints,
  prepareMove,
  type MoveProblem,
} from '@geomira/editor/move-such-that';
import type { EditorState } from '@geomira/editor/state';
import { viewProblem, type Size } from '@geomira/scene/viewport';
import { HeaderIcon } from './HeaderIcon';
import { Modal } from './Modal';
import { ToolIcon } from './icons';
import { LocusSwatch, MovePreview } from './MovePreview';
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
function build(store: EditorStore, name: string, entries: readonly string[]): Search | string {
  const state = store.current(),
    id = state.doc.objects.find((o) => o.name === name)?.id;
  if (id === undefined) return 'Choose an unlocked free point.';
  const lines = entries.map((s) => s.trim());
  const p = prepareMove(state, store.env, id, lines);
  return typeof p === 'string' ? p : { p, lines };
}
function Configure({ store, state, size }: Props) {
  const options = movablePoints(state.doc),
    request = state.toolState.moveRequest;
  const preferred = options.find((o) => state.selection.includes(o.id)) ?? options[0];
  const [point, setPoint] = useState(request?.point ?? preferred?.name ?? '');
  const [lines, setLines] = useState<readonly string[]>(request?.conditions ?? ['']);
  const [search, setSearch] = useState<Search | string | null>(() =>
    request ? build(store, point, lines) : null,
  );
  const close = () => store.apply({ kind: 'tool', tool: 'move' });
  const view = size ? { size, viewport: state.viewport } : null;
  const problem = view ? viewProblem(view) : 'Waiting for the canvas.';
  if (search && typeof search !== 'string' && search.p.source === state.doc && view && !problem)
    return (
      <MovePreview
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
      {...{ point, lines, options, close, message }}
      setPoint={(value) => {
        setPoint(value);
        setSearch(null);
      }}
      setLines={(values) => {
        setLines(values);
        setSearch(null);
      }}
      disabled={!!problem}
      plot={() => {
        setSearch(build(store, point, lines));
      }}
    />
  );
}
interface FormProps {
  point: string;
  lines: readonly string[];
  options: ReturnType<typeof movablePoints>;
  setPoint: (v: string) => void;
  setLines: (lines: string[]) => void;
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

const examples = ['angle ABC = angle DEF', '3MJ = KJ', 'L lies on circle TAD', 'AB + AC = AD'];

function useConditionFocus(count: number) {
  const focus = useRef<number | null>(null);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  useLayoutEffect(() => {
    if (focus.current !== null) inputs.current[focus.current]?.focus();
    focus.current = null;
  }, [count]);
  return { focus, inputs };
}

function MoveConditions({ lines, setLines }: Pick<FormProps, 'lines' | 'setLines'>) {
  const { focus, inputs } = useConditionFocus(lines.length);
  function add() {
    focus.current = lines.length;
    setLines([...lines, '']);
  }
  function remove(i: number) {
    focus.current = Math.min(i, lines.length - 2);
    setLines(lines.filter((_, j) => j !== i));
  }
  return (
    <>
      {lines.map((line, i) => (
        <div className="move-condition" key={i}>
          <label>
            <span className="move-key">
              <LocusSwatch index={i} />
              {lines.length === 1 ? 'Condition' : 'Condition ' + String(i + 1)}
            </span>
            <input
              ref={(input) => {
                inputs.current[i] = input;
              }}
              required
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              value={line}
              onChange={(e) => {
                const next = lines.slice();
                next[i] = e.target.value;
                setLines(next);
              }}
              placeholder={examples[i]}
            />
          </label>
          {lines.length > 1 && (
            <button
              type="button"
              className="btn-ghost btn-icon btn-danger remove-condition"
              aria-label={'Remove condition ' + String(i + 1)}
              onClick={() => {
                remove(i);
              }}
            >
              <HeaderIcon name="close" />
            </button>
          )}
        </div>
      ))}
      {lines.length < MAX_MOVE_CONDITIONS && (
        <button className="btn-ghost add-condition" type="button" onClick={add}>
          <HeaderIcon name="plus" /> Add condition
        </button>
      )}
    </>
  );
}

function MoveForm(props: FormProps) {
  const { point, setPoint, lines, setLines, options } = props;
  return (
    <Modal title="Move such that" className="condition-dialog move-dialog" onClose={props.close}>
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
        <MoveConditions {...{ lines, setLines }} />
        {!options.length && <p>Create an unlocked free point to move.</p>}
        {props.message && <p role="alert">{props.message}</p>}
        <footer>
          <button type="button" onClick={props.close}>
            Cancel
          </button>
          <button
            type="submit"
            className="btn-primary"
            disabled={!options.length || props.disabled}
          >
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
