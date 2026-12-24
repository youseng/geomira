import { useState } from 'react';
import { isPointName } from '@geomira/kernel/names';
import { ToolIcon } from './icons';
import { Modal } from './Modal';
import type { EditorStore } from './store';
import './condition.css';

interface FieldProps {
  label: string;
  value: string;
  change: (s: string) => void;
  placeholder?: string;
  list?: string;
  required?: boolean;
}
function Field({ label, value, change, ...props }: FieldProps) {
  return (
    <label>
      {label}
      <input
        {...props}
        value={value}
        onChange={(e) => {
          change(e.target.value);
        }}
      />
    </label>
  );
}
interface Fields {
  name: string;
  setName: (s: string) => void;
  host: string;
  setHost: (s: string) => void;
  condition: string;
  setCondition: (s: string) => void;
  selector: string;
  setSelector: (s: string) => void;
  curves: readonly { id: number; name: string }[];
}
function ConditionFields(p: Fields) {
  return (
    <>
      <div className="condition-location">
        <Field label="Point name" value={p.name} change={p.setName} required />
        <Field
          label="Where it lies (optional)"
          value={p.host}
          change={p.setHost}
          list="condition-hosts"
          placeholder="e.g. segment BC"
        />
      </div>
      <datalist id="condition-hosts">
        {p.curves.map((o) => (
          <option key={o.id} value={o.name} />
        ))}
      </datalist>
      <Field
        label="Condition"
        value={p.condition}
        change={p.setCondition}
        placeholder="e.g. PA = PE or angle APB = 45"
        required
      />
      <details className="condition-selection">
        <summary>
          Which solutions <span>{p.selector.trim() || 'All solutions'}</span>
        </summary>
        <Field
          label="Intersection selector"
          value={p.selector}
          change={p.setSelector}
          list="condition-selectors"
          placeholder="e.g. closest to B"
        />
        <datalist id="condition-selectors">
          {['closest to B', 'PB < PC', 'along(+)', 'along(-)', 'orient(+)', 'orient(-)'].map(
            (x) => (
              <option key={x} value={x} />
            ),
          )}
        </datalist>
      </details>
    </>
  );
}
function submitCondition(
  store: EditorStore,
  form: { name: string; host: string; condition: string; selector: string; show: boolean },
  close: () => void,
  setError: (s: string) => void,
) {
  const { name, host, condition, selector, show } = form;
  const point = name.trim(),
    where = host.trim(),
    what = condition.trim(),
    choice = selector.trim();
  if (!isPointName(point) || !what || [where, what, choice].some((s) => /[;#\r\n]/u.test(s))) {
    setError('Enter a point name and one condition.');
    return;
  }
  const command =
    point +
    (where ? ' lies on ' + where : '') +
    ' such that ' +
    what +
    (choice ? ', ' + choice : '') +
    (show && where ? ', show locus' : '');
  const r = store.command(command);
  if (r?.kind === 'edit') close();
  else
    setError(r?.diagnostics[0]?.message ?? r?.reason ?? 'The construction could not be created.');
}
function visibleCurves(state: ReturnType<EditorStore['current']>) {
  return state.doc.objects.filter((o) => {
    const v = state.values.values.get(o.id);
    return !o.style.hidden && (v?.kind === 'line' || v?.kind === 'circle');
  });
}
function ConditionHeading() {
  return (
    <h2>
      <span className="condition-icon">
        <ToolIcon tool="condition_point" />
      </span>
      Point satisfying a condition
    </h2>
  );
}
export function ConditionDialog({ store, close }: { store: EditorStore; close: () => void }) {
  const state = store.current();
  const [name, setName] = useState(
    () =>
      ['P', 'Q', 'R', 'S', 'T'].find((n) => !state.doc.objects.some((o) => o.name === n)) ?? 'P',
  );
  const [host, setHost] = useState('');
  const [condition, setCondition] = useState('');
  const [selector, setSelector] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const curves = visibleCurves(state);
  return (
    <Modal title="Point satisfying a condition" className="condition-dialog" onClose={close}>
      <ConditionHeading />
      <form
        className="condition-fields"
        onChange={() => {
          setError('');
        }}
        onSubmit={(e) => {
          e.preventDefault();
          submitCondition(store, { name, host, condition, selector, show }, close, setError);
        }}
      >
        <ConditionFields
          name={name}
          setName={setName}
          host={host}
          setHost={setHost}
          condition={condition}
          setCondition={setCondition}
          selector={selector}
          setSelector={setSelector}
          curves={curves}
        />
        <label className="condition-check">
          <input
            type="checkbox"
            checked={!host.trim() || show}
            disabled={!host.trim()}
            onChange={(e) => {
              setShow(e.target.checked);
            }}
          />
          <span>Show locus</span>
        </label>
        {error && <p role="alert">{error}</p>}
        <footer>
          <button type="button" onClick={close}>
            Cancel
          </button>
          <button type="submit" className="btn-primary">
            Construct
          </button>
        </footer>
      </form>
    </Modal>
  );
}

export function PointDialog({ store, active }: { store: EditorStore; active: boolean }) {
  return active ? (
    <ConditionDialog store={store} close={() => store.apply({ kind: 'tool', tool: 'move' })} />
  ) : null;
}
