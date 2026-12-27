import type { Document } from '@geomira/kernel/document';
import { validateHandout, type PortableHandout } from '@geomira/lang/portable';
import type { Size } from '@geomira/scene/viewport';
import { newDiagram, splitWriting, type Diagram, type Section, type Writing } from './model';
import type { HandoutSnapshot } from './views';
import type { PageOptions } from './PageControls';
import { checkReferences, moveBoundary, partsFor, wholeBoundary } from './reconcile';

export interface Draft {
  size: Size;
  starter: Diagram | undefined;
  sections: Section[];
  page: PageOptions;
  dateEdited: boolean;
}

function today() {
  return new Date().toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

type Saved = PortableHandout['sections'][number];

function writingText(s: Extract<Saved, { kind: 'writing' }>, parts: readonly string[]): string {
  const raw = s.part === undefined ? '' : (parts[s.part] ?? '');
  return raw.slice(s.from, s.to);
}

function hydrate(s: Saved, doc: Document, parts: readonly string[]): Section {
  if (s.kind === 'writing') return { ...s, source: s.source ?? writingText(s, parts) };
  if (s.kind === 'break') return { ...s };
  const layers = doc.layers.filter((l) => s.layers.includes(l.name)).map((l) => l.id);
  return { ...s, layers };
}

/** Create a transient preview. Nothing is written until the first change. */
export function prepare(snap: HandoutSnapshot, size: Size, saved?: PortableHandout): Draft {
  const { doc, viewport } = snap.state;
  const parts = partsFor(snap.writeUp);
  if (saved) {
    const sections = saved.sections.map((s) => hydrate(s, doc, parts));
    const starter = sections.find(
      (s): s is Diagram => s.kind === 'diagram' && s.id === saved.starter,
    );
    return {
      size: saved.size,
      sections,
      starter,
      page: { ...saved.page, date: saved.page.date ?? today() },
      dateEdited: saved.page.date !== undefined,
    };
  }
  const starter = newDiagram(1, doc, viewport);
  const writing = parts.map((source, part): Writing => ({
    kind: 'writing',
    id: part + 2,
    visible: true,
    source,
    part,
  }));
  return {
    size,
    starter,
    sections: [starter, ...writing],
    dateEdited: false,
    page: {
      title: doc.meta.title ?? 'Untitled figure',
      author: doc.meta.author ?? '',
      date: today(),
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

function portable(s: Section, doc: Document, parts: readonly string[]): Saved {
  if (s.kind === 'diagram') {
    const layers = doc.layers.filter((l) => s.layers.includes(l.id)).map((l) => l.name);
    return { ...s, layers };
  }
  if (s.kind === 'break' || s.part === undefined) return s;
  const { source, ...reference } = s;
  return source === writingText(reference, parts) ? reference : s;
}

export function saveLayout(draft: Draft, doc: Document, source: string): PortableHandout {
  const { date, ...page } = draft.page;
  const parts = partsFor(source);
  const layout = validateHandout({
    size: draft.size,
    ...(draft.starter && draft.sections.includes(draft.starter)
      ? { starter: draft.starter.id }
      : {}),
    sections: draft.sections.map((s) => portable(s, doc, parts)),
    page: draft.dateEdited ? { ...page, date } : page,
  });
  if (!layout || !checkReferences(layout, source))
    throw new Error(
      'Cannot save this change. Check the handout settings, number of sections and text length.',
    );
  return layout;
}

/** The split is stored as two adjacent references to the parent Markdown part.
 * A cursor in a private edit is translated back to the matching source boundary. */
export function splitSection(s: Writing, at: number, id: number, raw: string): [Writing, Writing] {
  const caret = wholeBoundary(s.source, at);
  const [before, after] = splitWriting(s.source, caret);
  const a = { ...s, source: before },
    b = { ...s, id, source: after };
  if (s.part === undefined) return [a, b];
  const parent = partsFor(raw)[s.part] ?? '';
  const from = s.from ?? 0,
    to = s.to ?? parent.length;
  const boundary = from + moveBoundary(caret, s.source, parent.slice(from, to));
  return [
    { ...a, from, to: boundary },
    { ...b, from: boundary, to },
  ];
}
