/**
 * The style card's text box rows (ADR-0085), shown for a text: "Text box" (the `box` flag),
 * then for a box its font, size, background colour and width. Each change applies at once,
 * as every row of the card (ADR-0063); a size or width outside its range is not applied.
 */
import {
  TEXT_BOX_WIDTH_MAX,
  TEXT_BOX_WIDTH_MIN,
  TEXT_FONTS,
  TEXT_SIZE_MAX,
  TEXT_SIZE_MIN,
  type Style,
} from '@geomira/kernel/document';
import { NAMED_COLOURS } from '@geomira/scene/palette';
import { DEFAULT_BOX_SIZE } from '@geomira/scene/text-box';
import { patchStyle } from './style-draft';
import { NumberField, type RowProps } from './StyleRows';

const FALLBACK_FILL = '#fff8c4';

/** The colour picker's value of a background (#rrggbb). */
function fillHex(c: string | undefined): string {
  const named = c === undefined ? undefined : NAMED_COLOURS[c.trim().toLowerCase()];
  const hex = named ?? c ?? FALLBACK_FILL;
  return /^#[0-9a-f]{6}$/iu.test(hex) ? hex.toLowerCase() : FALLBACK_FILL;
}

/** A number applied only inside [min, max]; empty removes the field. */
function within(min: number, max: number, apply: (v: number | undefined) => void) {
  return (v: number | undefined) => {
    if (v === undefined || v <= max) apply(v === undefined || v >= min ? v : undefined);
  };
}

function FontRow(p: RowProps & { readonly shown: Style }) {
  return (
    <label className="sc-number">
      Font
      <select
        aria-label="Font"
        value={p.shown.font ?? 'sans'}
        onChange={(e) => {
          const font = TEXT_FONTS.find((f) => f === e.target.value);
          p.set(patchStyle(p.draft, { font: font === 'sans' ? undefined : font }));
        }}
      >
        {TEXT_FONTS.map((f) => (
          <option key={f} value={f}>
            {f}
          </option>
        ))}
      </select>
    </label>
  );
}

function FillRow(p: RowProps & { readonly shown: Style }) {
  const fill = p.shown.fill;
  return (
    <div className="sc-row">
      <span className="sc-lab">Background</span>
      <label className="sc-check">
        <input
          type="checkbox"
          aria-label="Background"
          checked={fill !== undefined}
          onChange={(e) => {
            p.set(patchStyle(p.draft, { fill: e.target.checked ? fillHex(fill) : undefined }));
          }}
        />
        fill
      </label>
      <input
        type="color"
        aria-label="Background colour"
        value={fillHex(fill)}
        disabled={fill === undefined}
        onChange={(e) => {
          p.set(patchStyle(p.draft, { fill: e.target.value }));
        }}
      />
    </div>
  );
}

/** The text box rows of a text's card. */
export function TextBoxRows(p: RowProps) {
  const shown = { ...p.inherited, ...p.draft };
  const on = shown.box === true;
  return (
    <>
      <div className="sc-row">
        <span className="sc-lab">Text box</span>
        <label className="sc-check">
          <input
            type="checkbox"
            aria-label="Text box"
            checked={on}
            onChange={(e) => {
              p.set(patchStyle(p.draft, { box: e.target.checked ? true : undefined }));
            }}
          />
          prose and $$formulas$$
        </label>
      </div>
      {on && (
        <>
          <FontRow {...p} shown={shown} />
          <NumberField
            label={`Font size (px, empty = ${String(DEFAULT_BOX_SIZE)})`}
            value={p.draft.size}
            min={TEXT_SIZE_MIN}
            onValue={within(TEXT_SIZE_MIN, TEXT_SIZE_MAX, (size) => {
              p.set(patchStyle(p.draft, { size }));
            })}
          />
          <FillRow {...p} shown={shown} />
          <NumberField
            label="Box width (px, empty = fit the text)"
            value={p.draft.boxWidth}
            min={TEXT_BOX_WIDTH_MIN}
            onValue={within(TEXT_BOX_WIDTH_MIN, TEXT_BOX_WIDTH_MAX, (boxWidth) => {
              p.set(patchStyle(p.draft, { boxWidth }));
            })}
          />
        </>
      )}
    </>
  );
}
