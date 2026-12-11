import { useEffect, useRef, useState } from 'react';
import type { Viewport } from '@geomira/scene/viewport';
import type { EditorStore, Snapshot } from '../store';
import { newDiagram, splitWriting, type Section } from './model';
import type { PageOptions } from './PageControls';
interface Draft {
  sections: Section[];
  page: PageOptions;
}
interface Saved extends Draft {
  snapshot: Snapshot;
}
const drafts = new WeakMap<EditorStore, Saved>();
function initial(store: EditorStore, snap: Snapshot): Draft {
  const cached = drafts.get(store);
  if (
    cached &&
    cached.snapshot.openCount === snap.openCount &&
    cached.snapshot.state.doc === snap.state.doc &&
    cached.snapshot.writeUp === snap.writeUp
  )
    return { sections: cached.sections, page: cached.page };
  const { doc, viewport } = snap.state;
  return {
    sections: [
      newDiagram(1, doc, viewport),
      { kind: 'writing', id: 2, visible: true, source: snap.writeUp },
    ],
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

export function useHandout(store: EditorStore, snap: Snapshot) {
  const [draft, setDraft] = useState(() => initial(store, snap));
  const { sections } = draft;
  const [selected, select] = useState(sections[0]?.id ?? 0);
  const next = useRef(Math.max(0, ...sections.map((s) => s.id)) + 1);
  const replace = (sections: Section[]) => {
    setDraft((d) => ({ ...d, sections }));
  };
  const change = (section: Section) => {
    replace(sections.map((s) => (s.id === section.id ? section : s)));
  };
  const index = sections.findIndex((s) => s.id === selected);
  useEffect(() => {
    drafts.set(store, { snapshot: snap, ...draft });
  }, [store, snap, draft]);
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
  return { draft, selected, select, change, add, move, remove, pageChange, pan, resize };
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
