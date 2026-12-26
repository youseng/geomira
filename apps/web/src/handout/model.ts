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
}
export type Section = Diagram | Writing;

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
export function splitWriting(source: string, at: number): [string, string] {
  return [source.slice(0, at), source.slice(at)];
}
export function pageDimensions(paper: string, landscape: boolean) {
  const [width, height] = paper === 'Letter' ? ([215.9, 279.4] as const) : ([210, 297] as const);
  return landscape ? { width: height, height: width } : { width, height };
}
