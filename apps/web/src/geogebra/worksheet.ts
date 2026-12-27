import type { GgbCommand } from './types';

export type Fields = Readonly<Record<string, string | undefined>>;

export interface Item {
  readonly label: string;
  readonly type: string;
  readonly fields: ReadonlyMap<string, Fields>;
}

export interface Worksheet {
  readonly title: string;
  readonly items: ReadonlyMap<string, Item>;
  readonly producers: ReadonlyMap<string, GgbCommand>;
  readonly expressions: ReadonlyMap<string, string>;
  readonly macros?: ReadonlySet<string>;
  readonly spreadsheet?: boolean;
  readonly warnings: readonly string[];
}

function fields(element: Element): Fields {
  return Object.fromEntries(Array.from(element.attributes, (attr) => [attr.name, attr.value]));
}

function object(element: Element, label: string): Item {
  return {
    label,
    type: element.getAttribute('type') ?? '',
    fields: new Map(Array.from(element.children, (child) => [child.tagName, fields(child)])),
  };
}

function args(el: Element | undefined): readonly string[] {
  if (!el) throw new Error('Missing GeoGebra command inputs or outputs.');
  const attrs = Array.from(el.attributes).filter((a) => /^a\d+$/u.test(a.name));
  if (attrs.length > 512) throw new Error('A GeoGebra command has too many arguments.');
  return attrs.map((_, i) => {
    const value = el.getAttribute('a' + String(i));
    if (value === null) throw new Error('Missing numbered GeoGebra command argument.');
    return value;
  });
}

function command(element: Element): GgbCommand {
  const parts = Array.from(element.children);
  return {
    name: element.getAttribute('name') ?? '',
    inputs: args(parts.find((e) => e.tagName === 'input')),
    outputs: args(parts.find((e) => e.tagName === 'output')),
  };
}

function setOnce<T>(map: Map<string, T>, label: string, record: T): void {
  if (!label || label.length > 128 || /[\r\n]/u.test(label))
    throw new Error('Missing or invalid GeoGebra label.');
  if (map.has(label)) throw new Error('Duplicate GeoGebra definition for ' + label + '.');
  map.set(label, record);
}

function notices(root: Element, spreadsheet: boolean, customTools: boolean): readonly string[] {
  const warnings: string[] = [];
  if (spreadsheet) warnings.push('Spreadsheet layout and cell behaviour do not carry over.');
  if (root.querySelector('cascell, casSession'))
    warnings.push('CAS calculations do not carry over.');
  if (root.querySelector('ggbscript, javascript, button, script, listener, element[type="button"]'))
    warnings.push('Scripts and button actions are ignored.');
  if (customTools || root.querySelector('macro'))
    warnings.push('GeoGebra custom tools are not installed. Their outputs may be skipped.');
  return warnings;
}

/** Read only direct construction children. A macro, a CAS session and a second view may
 * contain their own objects with the same names. None can supply missing geometry. */
export function readWorksheet(xml: string, customTools = false): Worksheet {
  if (/<!\s*(?:doctype|entity)|<\?xml-stylesheet/iu.test(xml))
    throw new Error('XML declarations that can load external content are not supported.');
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  const root = doc.documentElement;
  if (root.tagName !== 'geogebra' || doc.getElementsByTagName('parsererror').length)
    throw new Error('The file does not contain valid GeoGebra XML.');
  const drawings = Array.from(root.children).filter((e) => e.tagName === 'construction');
  const drawing = drawings[0];
  if (!drawing || drawings.length !== 1)
    throw new Error('Expected one GeoGebra construction in the file.');
  if (drawing.childElementCount > 4000)
    throw new Error('This construction is too large. Try a smaller selection of objects.');
  const items = new Map<string, Item>();
  const producers = new Map<string, GgbCommand>();
  const expressions = new Map<string, string>();
  for (const child of drawing.children) {
    const label = child.getAttribute('label') ?? '';
    if (child.tagName === 'element') setOnce(items, label, object(child, label));
    else if (child.tagName === 'command') {
      const cmd = command(child);
      for (const output of cmd.outputs) if (output) setOnce(producers, output, cmd);
    } else if (child.tagName === 'expression') {
      setOnce(expressions, label, child.getAttribute('exp') ?? '');
    }
  }
  if (items.size > 1000 || producers.size > 2000)
    throw new Error('The import supports up to 1,000 objects. Try a smaller drawing.');
  for (const label of expressions.keys())
    if (producers.has(label)) throw new Error('Conflicting definitions for ' + label + '.');
  const spreadsheet = !!root.querySelector(
    'spreadsheetView, spreadsheetLayout, spreadsheetCellFormat, spreadsheetTrace',
  );
  return {
    title: drawing.getAttribute('title') ?? '',
    items,
    producers,
    expressions,
    macros: new Set(
      Array.from(root.querySelectorAll('macro'), (m) => m.getAttribute('cmdName') ?? ''),
    ),
    spreadsheet,
    warnings: notices(root, spreadsheet, customTools),
  };
}
