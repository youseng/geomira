import type { Document, Viewport } from '@geomira/kernel/document';

export interface Diagram {
  kind: 'diagram';
  id: number;
  visible: boolean;
  layers: string[];
  viewport: Viewport;
  /** The prepared view for Reset framing, independent of the editor's current camera. */
  prepared?: Viewport;
  width: number;
  ink: boolean;
  labels: boolean;
  marks: boolean;
  boxes: boolean;
  caption: string;
}
export interface Writing {
  kind: 'writing';
  id: number;
  visible: boolean;
  source: string;
  part?: number;
  from?: number;
  to?: number;
}
export interface PageBreak {
  kind: 'break';
  id: number;
  visible: boolean;
}
export type Section = Diagram | Writing | PageBreak;

function writingLabel(source: string): string {
  const line = source
    .trimStart()
    .split(/[\r\n]/u, 1)[0]
    ?.trimEnd()
    .replace(/^#{1,6}\s+/u, '');
  if (!line) return 'Write-up';
  const points = Array.from(line);
  return 'Write-up: ' + (points.length > 48 ? points.slice(0, 48).join('') + '…' : line);
}

/** The list numbers the current order, regardless of stable ids or visibility. */
export function sectionLabel(section: Section, index: number): string {
  const label =
    section.kind === 'diagram'
      ? 'Diagram'
      : section.kind === 'break'
        ? 'New page'
        : writingLabel(section.source);
  return String(index + 1) + '. ' + label + (section.visible ? '' : ' (hidden)');
}

export function newDiagram(id: number, doc: Document, viewport: Viewport): Diagram {
  return {
    kind: 'diagram',
    id,
    visible: true,
    layers: doc.layers.filter((l) => l.visible).map((l) => l.id),
    viewport,
    width: 85,
    ink: true,
    labels: true,
    marks: true,
    boxes: true,
    caption: '',
  };
}
/** Textareas count a CRLF pair as one character. Keep the original source on both sides. */
export function sourceOffset(source: string, caret: number): number {
  let offset = caret;
  for (const pair of source.matchAll(/\r\n/gu)) {
    if (pair.index >= offset) break;
    offset++;
  }
  return offset;
}
export function splitWriting(source: string, at: number): [string, string] {
  return [source.slice(0, at), source.slice(at)];
}
export function pageDimensions(paper: string, landscape: boolean) {
  const [width, height] = paper === 'Letter' ? ([215.9, 279.4] as const) : ([210, 297] as const);
  return landscape ? { width: height, height: width } : { width, height };
}
