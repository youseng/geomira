import type { DocObject, Document } from '@geomira/kernel/document';
import type { PortableHandout } from '@geomira/lang/portable';

export interface AudienceChange {
  current?: true;
  objects: string[];
  views: string[];
  diagrams: number[];
  emptyDiagrams: number[];
}

/** A layer edit can change the student drawing without deleting anything.
 * Compare the layer masks, independently of zoom and current occlusion. A
 * subsequent Fit or drag could otherwise reveal a previously covered answer. */
function additions(before: Document, after: Document) {
  const initial = new Map(before.objects.map((o) => [o.id, o]));
  const changed = after.objects.filter(
    (o) => !o.style.hidden && initial.get(o.id)?.layers !== o.layers,
  );
  const exposed = new Set<string>();
  function check(visible: (id: string) => boolean) {
    const shows = (o: DocObject | undefined) => o && !o.style.hidden && o.layers.some(visible);
    let added = false;
    for (const o of changed) {
      if (shows(o) && !shows(initial.get(o.id))) {
        exposed.add(o.name);
        added = true;
      }
    }
    return added;
  }
  return { check, exposed };
}

export function audienceChange(
  before: Document,
  after: Document,
  layout: PortableHandout | undefined,
): AudienceChange | undefined {
  const { check, exposed } = additions(before, after);
  // Without any saved view the board projects the drawing as it stands.
  const live = new Set(before.layers.filter((l) => l.visible).map((l) => l.id));
  const current = before.views.length === 0 && check((id) => live.has(id));
  // Presentation projects only layers explicitly switched on in this view.
  const views = before.views
    .filter((v) => check((id) => v.layerVisibility[id] === true))
    .map((v) => v.name);
  const diagrams: number[] = [],
    emptyDiagrams: number[] = [];
  const remaining = new Set(after.layers.map((l) => l.name));
  const names = new Map(before.layers.map((l) => [l.id, l.name]));
  for (const [i, section] of layout?.sections.entries() ?? []) {
    if (section.kind !== 'diagram') continue;
    const shown = new Set(section.layers);
    if (shown.size && !section.layers.some((n) => remaining.has(n))) emptyDiagrams.push(i + 1);
    if (section.visible && check((id) => shown.has(names.get(id) ?? ''))) diagrams.push(i + 1);
  }
  if (exposed.size === 0 && !emptyDiagrams.length) return undefined;
  return {
    objects: [...exposed],
    views,
    diagrams,
    emptyDiagrams,
    ...(current ? { current: true } : {}),
  };
}
