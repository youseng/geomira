import { useState } from 'react';
import type { SelectionAction, SelectionSummary } from '@geomira/editor/selection-actions';
import { SWATCHES } from './StyleRows';
import { useScreenColour } from './theme';

type Run = (action: SelectionAction) => void;

/** The selection's colour: a dot in it, and the style card's swatches once it is pressed. */
function Colour({ colour, run }: { colour: string | null | undefined; run: Run }) {
  const [open, setOpen] = useState(false);
  const screen = useScreenColour();
  return (
    <>
      <button
        type="button"
        className="tb small-tb"
        title="Colour of the selected objects"
        aria-expanded={open}
        onClick={() => {
          setOpen(!open);
        }}
      >
        <span
          className={`sel-colour${colour === undefined ? ' mixed' : ''}`}
          style={colour === undefined ? undefined : { background: screen(colour) }}
          aria-hidden="true"
        />
        <span className="sel-text">Colour</span>
      </button>
      {open && (
        <span className="swatches" role="group" aria-label="Colour of the selection">
          {SWATCHES.map((s) => (
            <button
              key={s}
              type="button"
              className="swatch"
              title={s}
              aria-label={s}
              aria-pressed={colour === s || (s === 'gray' && colour === 'grey')}
              style={{ background: screen(s) }}
              onClick={() => {
                run({ kind: 'colour', colour: s });
                setOpen(false);
              }}
            />
          ))}
        </span>
      )}
    </>
  );
}

const DASHES = [
  ['solid', 'Solid ———'],
  ['dashed', 'Dashed – – –'],
  ['dotted', 'Dotted ·····'],
] as const;

/** Colour and line style for everything selected, one history entry each (ADR-0275). */
export function SelectionStyle({ sum, run }: { sum: SelectionSummary; run: Run }) {
  return (
    <>
      <Colour colour={sum.colour} run={run} />
      {sum.dash !== 'none' && (
        <select
          aria-label="Line style of the selection"
          title="Line style of the selected lines and curves"
          value={sum.dash}
          onChange={(e) => {
            const dash = DASHES.find(([d]) => d === e.target.value)?.[0];
            if (dash !== undefined) run({ kind: 'dash', dash });
          }}
        >
          {sum.dash === 'mixed' && <option value="mixed">Mixed</option>}
          {DASHES.map(([dash, label]) => (
            <option key={dash} value={dash}>
              {label}
            </option>
          ))}
        </select>
      )}
    </>
  );
}
