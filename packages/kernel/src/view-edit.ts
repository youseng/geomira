import type { Document, View, Viewport } from './document';
import { fail, type EditResult } from './edit';
import { addView } from './views';
import { viewProblem } from './view-fields';

/** Omitted means keep, null means remove. An empty question deliberately clears the last one. */
export interface ViewPatch {
  readonly layerVisibility?: Readonly<Record<string, boolean | null>>;
  readonly viewport?: Viewport | null;
  readonly frame?: NonNullable<View['frame']> | null;
  readonly ask?: string | null;
  readonly note?: string | null;
}

/** Change only the named fields. Refuse a missing view or layer and invalid text or framing. */
export function updateView(doc: Document, name: string, patch: ViewPatch): EditResult {
  const v = doc.views.find((x) => x.name === name);
  if (!v) return fail(`there is no view "${name}"`);
  const visibility = new Map(Object.entries(v.layerVisibility));
  for (const [id, on] of Object.entries(patch.layerVisibility ?? {})) {
    if (!doc.layers.some((l) => l.id === id)) return fail(`there is no layer "${id}"`);
    if (on === null) visibility.delete(id);
    else visibility.set(id, on);
  }
  const viewport = patch.viewport === undefined ? v.viewport : patch.viewport;
  const frame = patch.frame === undefined ? (viewport === null ? null : v.frame) : patch.frame;
  const ask = patch.ask === undefined ? v.ask : patch.ask;
  const note = patch.note === undefined ? v.note : patch.note;
  const next: View = {
    name,
    layerVisibility: Object.fromEntries(visibility),
    ...(viewport ? { viewport: { ...viewport } } : {}),
    ...(frame ? { frame: { ...frame } } : {}),
    ...(ask === null || ask === undefined ? {} : { ask }),
    ...(note === null || note === undefined ? {} : { note }),
  };
  const problem = viewProblem(next);
  if (problem) return fail(problem);
  return { ok: true, doc: { ...doc, views: doc.views.map((x) => (x === v ? next : x)) } };
}

/** Move to a zero-based final position. An unknown view or out-of-bounds index is refused. */
export function moveView(doc: Document, name: string, index: number): EditResult {
  const v = doc.views.find((x) => x.name === name);
  if (!v) return fail(`there is no view "${name}"`);
  if (!Number.isInteger(index) || index < 0 || index >= doc.views.length)
    return fail('choose a position in the list of views');
  if (doc.views[index] === v) return { ok: true, doc };
  const views = doc.views.filter((x) => x !== v);
  views.splice(index, 0, v);
  return { ok: true, doc: { ...doc, views } };
}

/** Insert after the source. Normal view naming and validation rules apply to the copy. */
export function duplicateView(doc: Document, name: string, to: string): EditResult {
  const i = doc.views.findIndex((v) => v.name === name);
  const source = doc.views[i];
  if (!source) return fail(`there is no view "${name}"`);
  const r = addView(doc, { ...source, name: to });
  return r.ok ? moveView(r.doc, to, i + 1) : r;
}
