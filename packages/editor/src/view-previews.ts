/** The author sees the same drawings and questions that Present projects. */
import {
  findLayer,
  findObject,
  type DocObject,
  type Document,
  type LayerRule,
  type View,
} from '@geomira/kernel/document';
import { sourceOf } from '@geomira/kernel/derived';
import { expressionValue } from '@geomira/kernel/evaluate';
import { call, exprEquals, ref, type Expr } from '@geomira/kernel/expr';
import type { Primitive, Scene } from '@geomira/scene/types';
import { dragBase } from './drag';
import { lockedDrag } from './locked';
import { privatePreview, questionAt } from './present/projection';
import type { EditorState } from './state';

export interface ViewPreview {
  readonly scene: Scene;
  readonly question: string;
  /** Identical picture and framing, whether or not the question changes. */
  readonly repeatsDrawing: boolean;
  readonly warnings: readonly string[];
}

interface Glider {
  readonly point: number;
  readonly curves: readonly number[];
  readonly warning: string;
}

/** Follow a glider's carrier through the same maps as its image. An inline carrier
 * has no object id, but a drawn object can have that very same definition. */
function carrier(doc: Document, point: DocObject): Expr | undefined {
  const rules: LayerRule[] = [];
  let base = point;
  while (base.managedBy !== undefined) {
    const rule = findLayer(doc, base.managedBy)?.rule;
    const source = findObject(doc, sourceOf(base) ?? -1);
    if (!rule || !source) return undefined;
    rules.push(rule);
    base = source;
  }
  const def = base.def;
  if (def.kind !== 'call' || (def.tool !== 'on' && def.tool !== 'condition_member'))
    return undefined;
  let curve = def.args[0];
  if (!curve) return undefined;
  for (const rule of rules.reverse()) {
    const image = call('apply', [rule.transform, curve]);
    const named = doc.objects.find((o) => exprEquals(o.def, image));
    curve = named ? ref(named.id) : image;
  }
  return curve;
}

function glider(s: EditorState, point: DocObject): Glider | undefined {
  if (s.values.values.get(point.id)?.kind !== 'point') return undefined;
  const path = carrier(s.doc, point);
  if (!path) return undefined;
  const base = dragBase(s.doc, point.id, s.values);
  if (typeof base === 'string' || lockedDrag(s.doc, [point.id, base])) return undefined;
  const kind = expressionValue(path, s.values).kind;
  if (kind !== 'line' && kind !== 'circle') return undefined;
  const named = path.kind === 'ref' ? findObject(s.doc, path.id) : undefined;
  const def = named?.def ?? path;
  const curves = s.doc.objects.filter((o) => exprEquals(o.def, def)).map((o) => o.id);
  const description = named ? `hidden ${kind} ${named.name}` : `a hidden ${kind}`;
  return { point: point.id, curves, warning: `Dragging ${point.name} can reveal ${description}.` };
}

/** Compare displayed content, not layer names. An empty extra layer has no effect.
 * Positions and styles are global, but layer order and opacity can change the drawing. */
function sameDrawing(a: readonly Primitive[], b: readonly Primitive[]): boolean {
  return (
    a.length === b.length &&
    a.every((p, i) => p.id === b[i]?.id && p.style.opacity === b[i].style.opacity)
  );
}

function sameFraming(a: View, b: View): boolean {
  return (
    a.viewport?.cx === b.viewport?.cx &&
    a.viewport?.cy === b.viewport?.cy &&
    a.viewport?.zoom === b.viewport?.zoom &&
    a.frame?.width === b.frame?.width &&
    a.frame?.height === b.frame?.height
  );
}

function unlistedLayers(doc: Document, view: View): string[] {
  const names = doc.layers
    .filter((l) => view.layerVisibility[l.id] === undefined)
    .map((l) => l.name);
  if (names.length === 0) return [];
  return names.length === 1
    ? [`Unlisted layer ${names.join('')} stays hidden in Present.`]
    : [`Unlisted layers ${names.join(', ')} stay hidden in Present.`];
}

/** Quiet, per-row hints. Undefined objects and invisible strokes do not fill an empty view. */
export function viewPreviews(s: EditorState): readonly ViewPreview[] {
  if (!s.doc.views.length) return [];
  const gliders = s.doc.objects.flatMap((o) => glider(s, o) ?? []);
  let previous: readonly Primitive[] = [];
  let lastQuestion = '';
  return s.doc.views.map((view, i) => {
    const { scene, warning } = privatePreview(s, i);
    const drawn = scene.primitives;
    const visible = new Set(drawn.map((p) => p.id));
    const question = questionAt(s.doc, i);
    const warnings = unlistedLayers(s.doc, view);
    if (!drawn.length) warnings.push('This view is empty.');
    else if (warning) warnings.push(warning);
    const last = s.doc.views[i - 1];
    const repeatsDrawing =
      last !== undefined && sameFraming(last, view) && sameDrawing(previous, drawn);
    if (repeatsDrawing && lastQuestion === question)
      warnings.push(`Same drawing and question as view ${String(i)}.`);
    for (const g of gliders)
      if (visible.has(g.point) && !g.curves.some((id) => visible.has(id))) warnings.push(g.warning);
    previous = drawn;
    lastQuestion = question;
    return { scene, question, repeatsDrawing, warnings };
  });
}
