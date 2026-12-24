/**
 * Styles as drawn (SPEC §13, ADR-0010). A managed image is styled like its source unless
 * its own style overrides a field: its effective style is the source's effective style
 * (recursively, for images of images) with the image's own fields on top. The label is the
 * one field that is derived rather than copied: a source label text L gives the image the
 * label L + suffix (the rule's stars), so A and A* never carry the same label; an empty
 * source label (no label) stays empty. An object made by a command takes the style of the
 * command's step under its own fields (ADR-0279).
 *
 * Drawing values are sanitised: a width that is missing, not finite or negative takes the
 * kind's default, and widths are capped at MAX_WIDTH; a z that is not finite counts as 0;
 * a label distance that is not finite or negative takes the default; an opacity that is not
 * finite counts as 1 and one outside [0, 1] is clamped into it. A Style is user data
 * (any document may hold any number), so nothing here assumes the language's checks.
 */
import { commandStyle } from '@geomira/kernel/command';
import type { DocObject, Document, Style } from '@geomira/kernel/document';
import { assertNever } from '@geomira/num/assert';
import { indexDocument, type DocIndex } from './doc-index';
import { parseLabel, type LabelRun } from './label-text';
import type { Dash, DrawStyle, Label, ShapeKind } from './types';

/** Widths above this many CSS px are drawn at this width. */
export const MAX_WIDTH = 64;

/** Default dot radius of points and stroke width of curves, CSS px. */
export const POINT_RADIUS = 3.5;
export const STROKE_WIDTH = 1.5;

/** Default label distance from its anchor, CSS px (points, other kinds). */
export const POINT_LABEL_DIST = 9;
export const CURVE_LABEL_DIST = 6;

/** Label distances beyond this many CSS px are drawn at this distance. */
export const MAX_LABEL_DIST = 1000;

/** The effective style of an object (images inherit from their sources, see above). */
export function effectiveStyle(index: DocIndex, o: DocObject): Style {
  const chain: DocObject[] = [o];
  const seen = new Set([o.id]);
  for (let s = index.source(o); s !== undefined && !seen.has(s.id); s = index.source(s)) {
    chain.push(s);
    seen.add(s.id);
  }
  let style: Style = {};
  for (const x of chain.reverse()) {
    const suffix = x.managedBy === undefined ? '' : suffixOf(index, x);
    const inherited =
      style.label === undefined || style.label === ''
        ? style
        : { ...style, label: style.label + suffix };
    style = { ...inherited, ...commandStyle(index.doc.commands, x.def), ...x.style };
  }
  return style;
}

/** One style authority for scene, properties and editor visibility actions. */
export function documentStyles(doc: Document) {
  const index = indexDocument(doc);
  return {
    effective: (o: DocObject): Style => effectiveStyle(index, o),
    inherited: (o: DocObject): Style => effectiveStyle(index, { ...o, style: {} }),
    restriction: (o: DocObject): string | undefined => {
      const layers = o.layers.flatMap((id) => {
        const layer = index.layer.get(id);
        return layer?.visible === true ? [layer] : [];
      });
      if (layers.length === 0) return 'All object layers are hidden; show a layer to draw it.';
      if (layers.every((l) => l.opacity === 0)) return 'Shown layer has zero opacity.';
      if (effectiveStyle(index, o).opacity === 0) return 'Object opacity is zero.';
      return undefined;
    },
  };
}

function suffixOf(index: DocIndex, o: DocObject): string {
  return index.layer.get(o.managedBy ?? '')?.rule?.suffix ?? '';
}

function finiteAtLeast0(x: number | undefined): number | undefined {
  return x !== undefined && Number.isFinite(x) && x >= 0 ? x : undefined;
}

/** An opacity in [0, 1]: a value that is not finite (or absent) is 1, others are clamped. */
function unit(x: number | undefined): number {
  return x !== undefined && Number.isFinite(x) ? Math.min(1, Math.max(0, x)) : 1;
}

/**
 * The style a shape of `kind` is drawn with, in a layer of the given opacity. The opacity
 * drawn is the layer's times the style's own (ADR-0029); without a style opacity it is the
 * layer's exactly (x · 1 = x in floating point, so nothing else changes).
 */
export function drawStyle(style: Style, kind: ShapeKind, opacity: number): DrawStyle {
  const fallback = kind === 'point' ? POINT_RADIUS : STROKE_WIDTH;
  const width = Math.min(MAX_WIDTH, finiteAtLeast0(style.width) ?? fallback);
  return {
    color: style.color === undefined || style.color === '' ? null : style.color,
    width,
    dash: style.dash ?? 'solid',
    opacity: unit(opacity) * unit(style.opacity),
  };
}

/** The z of a style (0 when absent or not finite). */
export function zOf(style: Style): number {
  return style.z !== undefined && Number.isFinite(style.z) ? style.z : 0;
}

/**
 * The label of an object: the style's label text, else the name for points; none for other
 * kinds without a label text, and none for an empty text. A text object (ADR-0011) is
 * labelled with its own string (`shown`), whatever its style's label, at distance 0 unless
 * its style gives one. The angle is in degrees (null = automatic placement), normalised to
 * [0, 360).
 */
export function labelOf(name: string, style: Style, kind: ShapeKind, shown?: string): Label | null {
  const text = kind === 'text' ? (shown ?? '') : (style.label ?? (kind === 'point' ? name : ''));
  if (text === '') return null;
  return placedLabel(text, parseLabel(text), style, kind);
}

/**
 * A label of the given text and runs with the style's offset: the angle in degrees (null =
 * automatic), normalised to [0, 360); the distance, the kind's default when absent or invalid,
 * capped at MAX_LABEL_DIST. A measurement's label (ADR-0048) is made with it.
 */
export function placedLabel(
  text: string,
  runs: readonly LabelRun[],
  style: Style,
  kind: ShapeKind,
): Label {
  const angle =
    style.labelAngle !== undefined && Number.isFinite(style.labelAngle)
      ? ((style.labelAngle % 360) + 360) % 360
      : null;
  const fallback = kind === 'point' ? POINT_LABEL_DIST : kind === 'text' ? 0 : CURVE_LABEL_DIST;
  return {
    text,
    runs,
    angle,
    dist: Math.min(MAX_LABEL_DIST, finiteAtLeast0(style.labelDist) ?? fallback),
  };
}

/**
 * The dash pattern of a stroke of `width` CSS px: alternating on and off lengths in CSS px
 * (empty: solid). The canvas renderer and every exporter draw dashes with it.
 */
export function dashPattern(dash: Dash, width: number): number[] {
  switch (dash) {
    case 'solid':
      return [];
    case 'dashed':
      return [6 + 2 * width, 4 + 2 * width];
    case 'dotted':
      return [Math.max(1, width), 2 + 2 * width];
    default:
      return assertNever(dash, 'dash');
  }
}
