import { useRef, useState } from 'react';
import type { Size, Viewport } from '@geomira/scene/viewport';
import type { EditorStore } from '../store';
import { viewDiagrams, type HandoutSnapshot } from './views';
import { newDiagram, type Section } from './model';
import type { PageOptions } from './PageControls';
import { prepare, saveLayout, splitSection, type Draft } from './draft';

function useSections(draft: Draft, snap: HandoutSnapshot, replace: (items: Section[]) => boolean) {
  const { sections } = draft;
  const [selected, select] = useState(sections[0]?.id ?? 0);
  const ids = new Set(sections.map((s) => s.id));
  function allocate() {
    let id = 1;
    while (ids.has(id)) id++;
    ids.add(id);
    return id;
  }
  const change = (section: Section) => {
    replace(sections.map((s) => (s.id === section.id ? section : s)));
  };
  const index = sections.findIndex((s) => s.id === selected);
  function add(kind: Section['kind'], at?: number) {
    const id = allocate(),
      items = sections.slice(),
      current = items[index];
    const section: Section =
      kind === 'diagram'
        ? newDiagram(id, snap.state.doc, snap.state.viewport)
        : kind === 'break'
          ? { kind, id, visible: true }
          : { kind: 'writing', id, visible: true, source: '' };
    insertSection(items, index, current, section, at, snap.writeUp, allocate);
    if (replace(items)) select(id);
  }
  function addViews() {
    const views = viewDiagrams(snap.state, draft.size, 1).map((v) => ({ ...v, id: allocate() }));
    if (!views[0]) return;
    const items = sections.slice();
    if (draft.starter && items[index] === draft.starter) items.splice(index, 1, ...views);
    else items.splice(index + 1, 0, ...views);
    if (replace(items)) select(views[0].id);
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
    if (replace(items)) select((items[index] ?? items[index - 1])?.id ?? 0);
  }
  return { selected, select, change, add, addViews, move, remove };
}

export function useHandout(store: EditorStore, snap: HandoutSnapshot, size: Size) {
  const [draft, setDraft] = useState(() => prepare(snap, size, store.getSnapshot().handout));
  const [notice, setNotice] = useState(store.getSnapshot().handoutNotice ?? '');
  const latest = useRef(draft);
  function update(change: (d: Draft) => Draft) {
    const next = change(latest.current);
    try {
      const layout = saveLayout(next, snap.state.doc, snap.writeUp);
      if (store.getSnapshot().openCount !== snap.openCount)
        throw new Error('Reopen the handout for the current drawing.');
      store.setHandout(layout);
      latest.current = next;
      setDraft(next);
      setNotice('');
      return true;
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Could not save the handout.');
      return false;
    }
  }
  const actions = useSections(draft, snap, (sections) => update((d) => ({ ...d, sections })));
  function pageChange(page: PageOptions) {
    update((d) => ({ ...d, page, dateEdited: d.dateEdited || page.date !== d.page.date }));
  }
  function reset() {
    if (store.getSnapshot().openCount !== snap.openCount) return;
    const next = prepare(snap, size);
    store.setHandout(undefined);
    latest.current = next;
    setDraft(next);
    actions.select(next.sections[0]?.id ?? 0);
    setNotice('Default layout restored.');
  }
  function updateFigure(id: number, patch: { width: number } | { viewport: Viewport }) {
    update((d) => ({
      ...d,
      sections: d.sections.map((s) =>
        s.kind === 'diagram' && s.id === id ? { ...s, ...patch } : s,
      ),
    }));
  }
  const pan = (id: number, viewport: Viewport) => {
    updateFigure(id, { viewport });
  };
  const resize = (id: number, width: number) => {
    updateFigure(id, { width });
  };
  return { draft, ...actions, pageChange, pan, resize, notice, reset };
}

function insertSection(
  items: Section[],
  index: number,
  current: Section | undefined,
  section: Section,
  at: number | undefined,
  raw: string,
  nextId: () => number,
) {
  if (at !== undefined && current?.kind === 'writing') {
    const [before, after] = splitSection(current, at, nextId(), raw);
    items.splice(index, 1, before, section, after);
  } else items.splice(index + 1, 0, section);
}
