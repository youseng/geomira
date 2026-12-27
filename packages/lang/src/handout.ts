/** Version 3 handout data (ADR-0318). This package knows neither the UI's layer ids
 * nor Markdown part boundaries. The web host resolves names and offsets when opening. */
import type { Viewport } from '@geomira/kernel/document';

export interface PortablePage {
  readonly title: string;
  readonly author: string;
  /** An omitted date means to use the day on which the handout is opened. */
  readonly date?: string;
  readonly showTitle: boolean;
  readonly showAuthor: boolean;
  readonly showDate: boolean;
  readonly paper: string;
  readonly landscape: boolean;
  readonly margin: number;
  readonly font: number;
  readonly leading: number;
  readonly numbered: boolean;
  readonly face: string;
}

interface Base {
  readonly id: number;
  readonly visible: boolean;
}

export interface PortableDiagram extends Base {
  readonly kind: 'diagram';
  /** Names in document order, independent of the ids assigned on opening. */
  readonly layers: string[];
  readonly viewport: Viewport;
  readonly prepared?: Viewport;
  readonly width: number;
  readonly ink: boolean;
  readonly labels: boolean;
  readonly marks: boolean;
  readonly boxes: boolean;
  readonly caption: string;
}

export interface PortableWriting extends Base {
  readonly kind: 'writing';
  /** Zero-based part, optionally sliced at UTF-16 offsets in its original Markdown. */
  readonly part?: number;
  readonly from?: number;
  readonly to?: number;
  /** Manual text or an export-only override. Unedited parts have no copy here. */
  readonly source?: string;
}

export interface PortablePageBreak extends Base {
  readonly kind: 'break';
}

export type PortableSection = PortableDiagram | PortableWriting | PortablePageBreak;

export interface PortableHandout {
  readonly size: { readonly width: number; readonly height: number };
  readonly starter?: number;
  readonly page: PortablePage;
  readonly sections: PortableSection[];
}

export const MAX_HANDOUT_CHARS = 1_048_576;
const MAX_ITEMS = 256;
type Fields = Record<string, unknown>;

// Accept only JSON data. Object spreads from wider application types must never
// carry private fields into the document, even when TypeScript allows assignment.
function dataField(value: object, key: PropertyKey): boolean {
  const field = Object.getOwnPropertyDescriptor(value, key);
  return field?.enumerable === true && Object.hasOwn(field, 'value');
}

function record(value: unknown): value is Fields {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const prototype: unknown = Object.getPrototypeOf(value);
  if (prototype !== Object.prototype && prototype !== null) return false;
  return Reflect.ownKeys(value).every((key) => typeof key === 'string' && dataField(value, key));
}

function only(value: Fields, keys: readonly string[]): boolean {
  return Object.keys(value).every((key) => keys.includes(key));
}

function list(value: unknown): value is unknown[] {
  if (!Array.isArray(value) || value.length > MAX_ITEMS) return false;
  if (
    Object.getPrototypeOf(value) !== Array.prototype ||
    Reflect.ownKeys(value).length !== value.length + 1
  )
    return false;
  for (let i = 0; i < value.length; i++) if (!dataField(value, i)) return false;
  return true;
}

function text(value: unknown, limit = 4096): value is string {
  return typeof value === 'string' && value.length <= limit;
}

function inRange(value: unknown, min: number, max: number): value is number {
  return typeof value === 'number' && value >= min && value <= max;
}

function index(value: unknown): value is number {
  return inRange(value, 0, 2_147_483_647) && Number.isInteger(value);
}

function option(value: unknown, choices: readonly number[]): boolean {
  return typeof value === 'number' && choices.includes(value);
}

function page(v: unknown): v is PortablePage {
  return (
    record(v) &&
    only(v, [
      'title',
      'author',
      'date',
      'showTitle',
      'showAuthor',
      'showDate',
      'paper',
      'landscape',
      'margin',
      'font',
      'leading',
      'numbered',
      'face',
    ]) &&
    text(v['title']) &&
    text(v['author']) &&
    (!Object.hasOwn(v, 'date') || text(v['date'])) &&
    typeof v['showTitle'] === 'boolean' &&
    typeof v['showAuthor'] === 'boolean' &&
    typeof v['showDate'] === 'boolean' &&
    typeof v['landscape'] === 'boolean' &&
    typeof v['numbered'] === 'boolean' &&
    (v['paper'] === 'A4' || v['paper'] === 'Letter') &&
    (v['face'] === 'Classic serif' || v['face'] === 'Sans serif') &&
    option(v['margin'], [12, 20, 28]) &&
    option(v['font'], [9, 10, 11, 12, 14, 16]) &&
    option(v['leading'], [1.2, 1.4, 1.6, 2])
  );
}

// Match the scene's surface and navigation limits without a dependency on rendering.
function canvas(v: unknown): boolean {
  return (
    record(v) &&
    only(v, ['width', 'height']) &&
    inRange(v['width'], 1, 65_536) &&
    inRange(v['height'], 1, 65_536)
  );
}

function camera(v: unknown): boolean {
  return (
    record(v) &&
    only(v, ['cx', 'cy', 'zoom']) &&
    Number.isFinite(v['cx']) &&
    Number.isFinite(v['cy']) &&
    inRange(v['zoom'], 2 ** -600, 2 ** 600)
  );
}

function diagram(v: Fields): boolean {
  const layers = v['layers'];
  return (
    only(v, [
      'kind',
      'id',
      'visible',
      'layers',
      'viewport',
      'prepared',
      'width',
      'caption',
      'ink',
      'labels',
      'marks',
      'boxes',
    ]) &&
    list(layers) &&
    layers.every((name) => text(name, 256) && name.trim().length > 0) &&
    new Set(layers).size === layers.length &&
    camera(v['viewport']) &&
    (!Object.hasOwn(v, 'prepared') || camera(v['prepared'])) &&
    inRange(v['width'], 25, 100) &&
    Number.isInteger(v['width']) &&
    text(v['caption']) &&
    typeof v['ink'] === 'boolean' &&
    typeof v['labels'] === 'boolean' &&
    typeof v['marks'] === 'boolean' &&
    typeof v['boxes'] === 'boolean'
  );
}

function writing(v: Fields): boolean {
  if (!only(v, ['kind', 'id', 'visible', 'source', 'part', 'from', 'to'])) return false;
  const source = text(v['source'], MAX_HANDOUT_CHARS);
  const range = Object.hasOwn(v, 'from') || Object.hasOwn(v, 'to');
  if (!Object.hasOwn(v, 'part')) return source && !range;
  if (!index(v['part']) || (Object.hasOwn(v, 'source') && !source)) return false;
  return !range || (index(v['from']) && index(v['to']) && v['from'] <= v['to']);
}

function section(v: unknown): v is PortableSection {
  if (!record(v) || !index(v['id']) || !v['id'] || typeof v['visible'] !== 'boolean') return false;
  switch (v['kind']) {
    case 'diagram':
      return diagram(v);
    case 'writing':
      return writing(v);
    case 'break':
      return only(v, ['kind', 'id', 'visible']);
    default:
      return false;
  }
}

function valid(v: unknown): v is PortableHandout {
  if (!record(v) || !only(v, ['size', 'starter', 'page', 'sections'])) return false;
  if (!canvas(v['size']) || !page(v['page']) || !list(v['sections'])) return false;
  const ids = new Set<number>();
  let starter = !Object.hasOwn(v, 'starter');
  let characters = 0;
  for (const item of v['sections']) {
    if (!section(item) || ids.has(item.id)) return false;
    ids.add(item.id);
    if (item.kind === 'diagram') {
      if (item.id === v['starter']) starter = true;
      characters += item.caption.length;
      for (const name of item.layers) characters += name.length;
    } else if (item.kind === 'writing') characters += item.source?.length ?? 0;
    // Bound the work of JSON.stringify even for an in-memory draft with repeated text.
    if (characters > MAX_HANDOUT_CHARS) return false;
  }
  return starter;
}

/** A malformed or oversized layout can be discarded independently of the document. */
export function validateHandout(value: unknown): PortableHandout | undefined {
  try {
    return valid(value) && JSON.stringify(value).length <= MAX_HANDOUT_CHARS ? value : undefined;
  } catch {
    return undefined;
  }
}
