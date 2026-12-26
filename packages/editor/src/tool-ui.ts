/**
 * The shape of a GUI tool's data (tools.ts holds the table, tools-centers.ts the triangle
 * centers and circles, tools-more.ts the tools after Geomdraw's palette) and the helpers that
 * write table entries.
 */
import { lit, type Expr } from '@geomira/kernel/expr';
import { parseRational } from '@geomira/num/rational';
import type { ToolId } from './tool-state';
import type { NamePreference } from './conventional-names';
import type { Description } from './descriptive-names';
import type { NameKind } from './names';
import type { Style } from '@geomira/kernel/document';

export type PickKind =
  | 'point'
  /** A point, or a point at infinity chosen in the objects panel (ADR-0086). */
  | 'ppoint'
  | 'line'
  /** A line, or the line at infinity chosen in the objects panel (ADR-0086). */
  | 'pline'
  /**
   * A line, segment or ray, or two points that give the line through them (the claim tool's
   * line parameters, ADR-0051: `concurrent(line(A, P), …)` by picking A, then P).
   */
  | 'line_or_points'
  | 'circle'
  /** A circle or a conic (ADR-0042: the Tangent tool). */
  | 'oval'
  | 'curve'
  | 'figure'
  /** apply(T, X), including conics, annotations and ideal points chosen in the panel. */
  | 'mapped_figure'
  | 'mirror'
  | 'transform'
  /** The inputs a command asks for by these kinds (ADR-0280). */
  | 'conic'
  | 'polygon';

export interface ToolStep {
  readonly pick: PickKind;
  readonly prompt: string;
}

/** What a tool builds when its picks are complete. */
export type Build =
  /** Nothing more: picking (or creating) the point is the tool's whole work. */
  | { readonly kind: 'none' }
  /** name = tool(picks…[, value]) (the value when the tool asks for one, ToolUI.value) */
  | {
      readonly kind: 'call';
      readonly tool: string;
      readonly name: NameKind;
      /** The conventional name, used when free (conventional-names.ts). */
      readonly prefer?: NamePreference;
      /** The name from the picked points (descriptive-names.ts, ADR-0050), after `prefer`. */
      readonly describe?: Description;
      /**
       * The style of what it builds (the Distance and Angle tools: `show`, so a new measurement
       * is drawn, ADR-0048); a same construction that exists is given it (machine-build.ts).
       */
      readonly style?: Style;
    }
  /** intersect(a, b, …): every intersection not yet a point, each with the GUI selector choice. */
  | { readonly kind: 'intersection' }
  /** tangent(P, c) when P is on c, else BOTH tangent_from(P, c, …), each with the GUI choice. */
  | { readonly kind: 'tangent' }
  /** One focus, or both related by other(F). */
  | { readonly kind: 'focus' }
  /** text(P, "…"): the string comes as a `text` input after the anchor. */
  | { readonly kind: 'text' }
  /**
   * Add Text (ADR-0085): no picks; the app opens a text box at once and its typing applies
   * the text box edits (text-box.ts), so a click or a build here only says so.
   */
  | { readonly kind: 'textBox' }
  /** claim <kind>(picks…) (the claim tool's kind is in the tool state). */
  | { readonly kind: 'claim' }
  /** A command: its definition is in the tool state (own-tool.ts, ADR-0280); `form`: its call. */
  | { readonly kind: 'own'; readonly form: string }
  /** A derived layer of the active layer under the picked transform. */
  | { readonly kind: 'derivedLayer' };

/** Add Text's answer to a click or a build: the app's text box takes the typing (ADR-0085). */
export const TYPE_IN_BOX = 'type in the text box';

/** A number a tool asks for: typed in the tool's field, an exact literal (2, -1/2, 0.5). */
export interface ToolValue {
  /** Inclusive bounds for a whole-number field, e.g. the triangle center index. */
  readonly integerRange?: readonly [number, number];
  /** What the number is, shown beside its field ("Angle (degrees)"). */
  readonly label: string;
  /** The field's text when the tool is chosen. */
  readonly initial: string;
}

export interface ToolUI {
  readonly id: ToolId;
  readonly label: string;
  /** Keyboard shortcut (one key; a capital letter is Shift and the letter). */
  readonly key: string;
  readonly help: string;
  readonly steps: readonly ToolStep[];
  /** Further picks of one kind, ended by a `finish` input (or, for points, the first pick again). */
  readonly rest?: ToolStep;
  /**
   * The picks may come in any order (Geomdraw's order-free tools, ADR-0024): a click fills the
   * first open step that takes what it hits, so the line of a perpendicular can be picked
   * before its point. Only for steps of different kinds, so the order of the call is clear.
   */
  readonly anyOrder?: boolean;
  /**
   * A second object of the kind of step `slot`, picked when that step alone is filled, completes
   * the tool with the two objects instead of the other steps (ADR-0045: the Tangent tool's
   * second circle or conic gives their common tangents); `prompt` joins the status line then.
   */
  readonly pair?: { readonly slot: number; readonly prompt: string };
  /** A pick may name an object picked before (the ratio AB / AC picks A twice). */
  readonly repeats?: boolean;
  /** The number the tool asks for, written as the call's last argument. */
  readonly value?: ToolValue;
  /**
   * An image tool whose first step is the object to map (reflect(X, l), rotate(X, O, θ), …):
   * with ToolState.mapOnly it leaves that step out and builds the map alone (reflect(l)).
   */
  readonly map?: true;
  readonly build: Build;
}

export const P = (prompt: string): ToolStep => ({ pick: 'point', prompt });
export const L = (prompt: string): ToolStep => ({ pick: 'line', prompt });
/** A point step that also takes a point at infinity from the objects panel (ADR-0086). */
export const PP = (prompt: string): ToolStep => ({ pick: 'ppoint', prompt });
/** A line step that also takes the line at infinity from the objects panel (ADR-0086). */
export const PL = (prompt: string): ToolStep => ({ pick: 'pline', prompt });
export const C = (prompt: string): ToolStep => ({ pick: 'circle', prompt });
export const OVAL = (prompt: string): ToolStep => ({ pick: 'oval', prompt });

/** A tool that builds `name = tool(picks…)`. */
export function call(
  id: ToolId,
  label: string,
  key: string,
  tool: string,
  name: NameKind,
  steps: readonly ToolStep[],
  help: string,
  prefer?: NamePreference,
): ToolUI {
  const build: Build =
    prefer === undefined ? { kind: 'call', tool, name } : { kind: 'call', tool, name, prefer };
  return { id, label, key, help, steps, build };
}

/** A `call` tool whose object is drawn as a measurement (`show`, ADR-0048). */
export function shown(t: ToolUI): ToolUI {
  return t.build.kind === 'call' ? { ...t, build: { ...t.build, style: { show: true } } } : t;
}

/** `call` whose picks may come in any order (ADR-0024). */
export function anyOrder(t: ToolUI): ToolUI {
  return { ...t, anyOrder: true };
}

/** A map tool (ToolUI.map): its first step is the object to map. */
export function mapTool(t: ToolUI): ToolUI {
  return { ...t, map: true };
}

/** `call` named from its picked points (ADR-0050: line(A, C) is l_AC). */
export function described(t: ToolUI, describe: Description): ToolUI {
  return t.build.kind === 'call' ? { ...t, build: { ...t.build, describe } } : t;
}

/** `call` with a number typed in the tool's field, written last (rotate(X, O, 60)). */
export function withValue(t: ToolUI, label: string, initial: string): ToolUI {
  return { ...t, value: { label, initial } };
}

/** The tool's typed number as an exact literal, or why it is not one. */
export function typedValue(value: ToolValue, text: string): Expr | string {
  if (value.integerRange) {
    const [min, max] = value.integerRange;
    const r = parseRational(text.trim());
    if (!r.ok || r.value.den !== 1n || r.value.num < BigInt(min) || r.value.num > BigInt(max))
      return `Enter a whole number from ${String(min)} to ${String(max)}`;
    return lit(r.value, String(r.value.num));
  }
  const t = text.trim().replace(/°$/u, '');
  const r = parseRational(t);
  return r.ok ? lit(r.value, t) : `${value.label}: ${r.reason}`;
}
