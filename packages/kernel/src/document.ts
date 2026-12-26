/**
 * The document model (SPEC §5): the ENTIRE state of a figure. Documents are immutable
 * plain data; edits go through the helpers of edit.ts and layers.ts, and invariants
 * I1–I8 (invariants.ts) hold after every edit.
 */
import type { InkStroke } from './ink';
import type { Expr, LitExpr, RefExpr } from './expr';

/** I8: the current document version. */
export const DOCUMENT_VERSION = 1;

/** The layer that always exists. */
export const MAIN_LAYER_ID = 'main';

export interface Style {
  readonly color?: string;
  readonly width?: number;
  readonly dash?: 'solid' | 'dashed' | 'dotted';
  /**
   * The object's own opacity, in [0, 1]: it multiplies its drawing layer's opacity (the
   * scene, ADR-0029). Absent = 1.
   */
  readonly opacity?: number;
  readonly hidden?: boolean;
  /** Excludes the object from derived layers (SPEC §8.2). */
  readonly noimage?: boolean;
  readonly label?: string;
  /**
   * Drawing order within a layer (the scene, ADR-0010): a higher z is drawn later, on top.
   * Absent = 0. Any finite number.
   */
  readonly z?: number;
  /**
   * Direction of the label's offset from its anchor, in degrees counter-clockwise from +x
   * (SPEC §13 "offsets as (angle, pixels)", ADR-0010). Absent = chosen by the scene.
   */
  readonly labelAngle?: number;
  /** Length of the label's offset in CSS pixels, ≥ 0 (ADR-0010). Absent = the kind's default. */
  readonly labelDist?: number;
  /**
   * A measurement (a number defined by dist or angle of named objects) is drawn on the figure
   * as its value (ADR-0048). Absent or false = not drawn (numbers were never drawn before);
   * other objects ignore it.
   */
  readonly show?: boolean;
  /** Decimals of a measurement's value as shown, a whole number in [0, 10] (ADR-0048). Absent = 2. */
  readonly digits?: number;
  /**
   * A text object drawn as a TEXT BOX (ADR-0085): its anchor is the box's top-left corner and
   * its string is prose with line breaks and `$$…$$` formulas. Absent or false = the label of
   * ADR-0011 (centred on its anchor); other objects ignore it.
   */
  readonly box?: boolean;
  /** A text box's font family (ADR-0085). Absent = sans. */
  readonly font?: TextFont;
  /** A text box's font size in CSS px, in [TEXT_SIZE_MIN, TEXT_SIZE_MAX] (ADR-0085). Absent = 16. */
  readonly size?: number;
  /** A text box's background colour, a CSS colour as written (ADR-0085). Absent = none. */
  readonly fill?: string;
  /**
   * A text box's wrapping width in CSS px, in [TEXT_BOX_WIDTH_MIN, TEXT_BOX_WIDTH_MAX]
   * (ADR-0085). Absent = no wrapping (lines break only where the text does).
   */
  readonly boxWidth?: number;
}

/** The font families of a text box (ADR-0085). */
export type TextFont = 'sans' | 'serif' | 'mono';
export const TEXT_FONTS: readonly TextFont[] = Object.freeze(['sans', 'serif', 'mono']);
/** The font sizes and wrapping widths a text box accepts, CSS px (ADR-0085). */
export const TEXT_SIZE_MIN = 6;
export const TEXT_SIZE_MAX = 96;
export const TEXT_BOX_WIDTH_MIN = 40;
export const TEXT_BOX_WIDTH_MAX = 2000;

export interface DocObject {
  /** Never reused (I6). */
  readonly id: number;
  /** Unique and grammatical (I1). */
  readonly name: string;
  readonly def: Expr;
  readonly style: Style;
  /** Non-empty, existing layer ids (I3). */
  readonly layers: readonly string[];
  /** The id of the derived layer whose rule maintains this object (I4). */
  readonly managedBy?: string;
}

/** A derived layer's rule (SPEC §8.2): X* = apply(T, X) for every X of `source`. */
export interface LayerRule {
  readonly transform: RefExpr;
  readonly source: string;
  /** One or more `*` (ADR-0003). */
  readonly suffix: string;
  /** Object ids that get no image. */
  readonly exclude: readonly number[];
}

export interface Layer {
  readonly id: string;
  readonly name: string;
  readonly visible: boolean;
  readonly locked: boolean;
  /** In [0, 1]. */
  readonly opacity: number;
  readonly order: number;
  readonly rule?: LayerRule;
}

export interface Viewport {
  readonly cx: number;
  readonly cy: number;
  /** Pixels per unit, > 0. */
  readonly zoom: number;
}

export interface View {
  readonly name: string;
  /** Layer id → visible; every key is an existing layer (I7). */
  readonly layerVisibility: Readonly<Record<string, boolean>>;
  readonly viewport?: Viewport;
  /** CSS pixels of the canvas at capture time. Requires a viewport. */
  readonly frame?: { readonly width: number; readonly height: number };
  /** Omit to inherit the last question. Empty deliberately clears it. */
  readonly ask?: string;
  /** Private to the author. */
  readonly note?: string;
}

/** What a command asks for (ADR-0279). `line` takes a line, a ray or a segment. */
export type InputKind = 'point' | 'line' | 'circle' | 'conic' | 'polygon' | 'number';
export const INPUT_KINDS: readonly InputKind[] = Object.freeze([
  'point',
  'line',
  'circle',
  'conic',
  'polygon',
  'number',
]);

export interface CommandInput {
  readonly name: string;
  readonly kind: InputKind;
  /** The number used when a call leaves it out; only after inputs without one come those with. */
  readonly value?: LitExpr;
}

/** The comments of one line inside a command: the lines above it and the one after it. */
export interface StepComment {
  readonly lines: readonly string[];
  readonly inline?: string;
}

export interface CommandStep {
  readonly name: string;
  /** References are LOCAL ids: input i is i + 1, step j is inputs.length + j + 1. */
  readonly def: Expr;
  /** What the command gives; the other steps are its helpers. */
  readonly result: boolean;
  /** The style a new object made by the command starts with. */
  readonly style: Style;
  readonly comment?: StepComment;
}

/** Steps written once and repeated (ADR-0281); command-loop.ts reads it. */
export interface CommandLoop {
  /** The first step of the first round (0-based), the steps of a round, and how many rounds. */
  readonly first: number;
  readonly size: number;
  readonly times: number;
  /** The names of a round's steps as the text writes them. */
  readonly names: readonly string[];
  /** The comments of its `repeat` line and of its `end`. */
  readonly comment?: StepComment;
  readonly end?: StepComment;
}

/**
 * A command (ADR-0279): a named construction with inputs, made of ordinary steps. A call
 * `name(A, B)` is its first result; `name.P(A, B)` is the step P.
 */
export interface CommandDef {
  readonly name: string;
  /** One line saying what it makes, shown with the tool. */
  readonly about?: string;
  readonly inputs: readonly CommandInput[];
  readonly steps: readonly CommandStep[];
  /** The steps that the text writes as `repeat n … end`; they are written out in `steps`. */
  readonly loops?: readonly CommandLoop[];
  /** The comments before `end`. */
  readonly end?: StepComment;
}

/** A claim as data; packages/claims gives `kind` its meaning (ADR-0003). */
export interface Claim {
  readonly id: number;
  readonly name?: string;
  readonly kind: string;
  readonly args: readonly Expr[];
}

/** An `assume` line as data (packages/claims gives `kind` its meaning). */
export interface Assumption {
  readonly id: number;
  readonly kind: string;
  readonly args: readonly Expr[];
}

/**
 * Where a comment of the text format sits (ADR-0009): before the statement of an object,
 * claim, assumption, layer or view, or of a directive; `header` comments come first and
 * `end` comments last.
 */
export type CommentAnchor =
  | { readonly kind: 'object' | 'claim' | 'assumption'; readonly id: number }
  | { readonly kind: 'layer'; readonly id: string }
  | { readonly kind: 'view' | 'command'; readonly name: string }
  | { readonly kind: 'stroke'; readonly index: number }
  | { readonly kind: 'header' | 'title' | 'author' | 'viewport' | 'end' };

/** Comment lines (the text after `#`) before a statement, and its same-line comment. */
export interface Comment {
  readonly anchor: CommentAnchor;
  readonly lines: readonly string[];
  readonly inline?: string;
}

export interface Meta {
  readonly title?: string;
  readonly author?: string;
  /** The text format's comments (ADR-0009); the kernel never reads them. */
  readonly comments?: readonly Comment[];
}

export interface Document {
  readonly strokes?: readonly InkStroke[];
  readonly version: number;
  /** The figure's own commands, each using only built-in tools and earlier ones (ADR-0279). */
  readonly commands?: readonly CommandDef[];
  /** The next id to issue (objects, claims, assumptions, layers); ids are never reused. */
  readonly nextId: number;
  /** Construction order: every reference points to an earlier object (I2). */
  readonly objects: readonly DocObject[];
  readonly layers: readonly Layer[];
  readonly views: readonly View[];
  readonly claims: readonly Claim[];
  readonly assumptions: readonly Assumption[];
  readonly viewport: Viewport | null;
  readonly meta: Meta;
}

export function mainLayer(): Layer {
  return {
    id: MAIN_LAYER_ID,
    name: MAIN_LAYER_ID,
    visible: true,
    locked: false,
    opacity: 1,
    order: 0,
  };
}

export function emptyDocument(): Document {
  return {
    version: DOCUMENT_VERSION,
    nextId: 1,
    objects: [],
    layers: [mainLayer()],
    views: [],
    claims: [],
    assumptions: [],
    viewport: null,
    meta: {},
  };
}

export function findObject(doc: Document, id: number): DocObject | undefined {
  return doc.objects.find((o) => o.id === id);
}

export function findObjectByName(doc: Document, name: string): DocObject | undefined {
  return doc.objects.find((o) => o.name === name);
}

export function findLayer(doc: Document, id: string): Layer | undefined {
  return doc.layers.find((l) => l.id === id);
}
