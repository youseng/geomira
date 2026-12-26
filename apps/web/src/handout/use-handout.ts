import { useEffect, useRef, useState } from 'react';
import type { Size, Viewport } from '@geomira/scene/viewport';
import type { EditorStore } from '../store';
import { viewDiagrams, type HandoutSnapshot } from './views';
import { newDiagram, splitWriting, type Diagram, type Section } from './model';
import type { PageOptions } from './PageControls';
interface Draft {
  /** The reference canvas fixes the aspect ratio of every figure in the draft. */
  size: Size;
  /** An edit produces a new object, so identity distinguishes the untouched starter. */
  starter: Diagram;
  sections: Section[];
  page: PageOptions;
}
interface Saved {
  snapshot: HandoutSnapshot;
  draft: Draft;
}
const drafts = new WeakMap<EditorStore, Saved>();
function initial(store: EditorStore, snap: HandoutSnapshot, size: Size): Draft {
  const cached = drafts.get(store);
  if (
    cached &&
    cached.snapshot.openCount === snap.openCount &&
    cached.snapshot.state.doc === snap.state.doc &&
    cached.snapshot.writeUp === snap.writeUp
  )
    return cached.draft;
  const { doc, viewport } = snap.state;
  const starter = newDiagram(1, doc, viewport);
  return {
    size,
    starter,
    sections: [starter, { kind: 'writing', id: 2, visible: true, source: snap.writeUp }],
    page: {
      title: doc.meta.title ?? 'Untitled figure',
      author: doc.meta.author ?? '',
      date: new Date().toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      showTitle: true,
      showAuthor: !!doc.meta.author,
      showDate: true,
      paper: 'A4',
      landscape: false,
      margin: 20,
      font: 11,
      leading: 1.4,
      numbered: true,
      face: 'Classic serif',
    },
  };
}

function useSections(draft: Draft, snap: HandoutSnapshot, replace: (items: Section[]) => void) {
  const { sections } = draft;
  const [selected, select] = useState(sections[0]?.id ?? 0);
  const next = useRef(Math.max(0, ...sections.map((s) => s.id)) + 1);
  const change = (section: Section) => {
    replace(sections.map((s) => (s.id === section.id ? section : s)));
  };
  const index = sections.findIndex((s) => s.id === selected);
  function add(kind: Section['kind'], at?: number) {
    const id = next.current++,
      items = sections.slice(),
      current = items[index];
    const section: Section =
      kind === 'diagram'
        ? newDiagram(id, snap.state.doc, snap.state.viewport)
        : { kind: 'writing', id, visible: true, source: '' };
    insertSection(items, index, current, section, at, () => next.current++);
    replace(items);
    select(id);
  }
  function addViews() {
    const views = viewDiagrams(snap.state, draft.size, next.current);
    if (!views[0]) return;
    next.current += views.length;
    const items = sections.slice();
    if (items[index] === draft.starter) items.splice(index, 1, ...views);
    else items.splice(index + 1, 0, ...views);
    replace(items);
    select(views[0].id);
  }
  function move(offset: number) {
    const items = sections.slice(),
      block = items[index];
    if (!block || index + offset < 0 || index + offset >= items.length) return;
    items.splice(index, 1);
    items.splice(index + offset, 0, block);
    replace(items);
  }
  function remove() {
    const items = sections.filter((s) => s.id !== selected);
    replace(items);
    select((items[index] ?? items[index - 1])?.id ?? 0);
  }
  return { selected, select, change, add, addViews, move, remove };
}

export function useHandout(store: EditorStore, snap: HandoutSnapshot, size: Size) {
  const [draft, setDraft] = useState(() => initial(store, snap, size));
  useEffect(() => {
    drafts.set(store, { snapshot: snap, draft });
  }, [store, snap, draft]);
  const actions = useSections(draft, snap, (sections) => {
    setDraft((d) => ({ ...d, sections }));
  });
  const pageChange = (page: PageOptions) => {
    setDraft((d) => ({ ...d, page }));
  };
  const updateFigure = (id: number, patch: { width: number } | { viewport: Viewport }) => {
    setDraft((d) => ({
      ...d,
      sections: d.sections.map((s) =>
        s.kind === 'diagram' && s.id === id ? { ...s, ...patch } : s,
      ),
    }));
  };
  const pan = (id: number, viewport: Viewport) => {
    updateFigure(id, { viewport });
  };
  const resize = (id: number, width: number) => {
    updateFigure(id, { width });
  };
  return { draft, ...actions, pageChange, pan, resize };
}

function insertSection(
  items: Section[],
  index: number,
  current: Section | undefined,
  section: Section,
  at: number | undefined,
  nextId: () => number,
) {
  if (at !== undefined && current?.kind === 'writing') {
    const [before, after] = splitWriting(current.source, at);
    items.splice(index, 1, { ...current, source: before }, section, {
      ...current,
      id: nextId(),
      source: after,
    });
  } else items.splice(index + 1, 0, section);
}
