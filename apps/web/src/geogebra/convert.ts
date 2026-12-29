import type { Registry } from '@geomira/kernel/registry';
import type { PortableDocument } from '@geomira/lang/portable';
import { addMarks } from './annotations';
import { translateCommand } from './commands';
import { Drawing } from './drawing';
import { expression } from './expression';
import { independent } from './free';
import { inlineCommand } from './inline';
import { allocate, coordinates, styleFor } from './objects';
import type { Context, Definition, GgbCommand } from './types';
import { savedVisibility } from './visibility';
import type { Item, Worksheet } from './worksheet';

export interface GeoGebraImport {
  readonly doc: PortableDocument;
  readonly imported: number;
  readonly skipped: readonly string[];
  readonly warnings: readonly string[];
}

function problem(e: unknown): string {
  return e instanceof Error ? e.message : 'Unsupported construction.';
}

const axes = new Map([
  ['xAxis', 'line(point(0, 0), point(1, 0))'],
  ['yAxis', 'line(point(0, 0), point(0, 1))'],
]);

class Converter implements Context {
  private readonly names: ReadonlyMap<string, string>;
  private readonly drawing: Drawing;
  private readonly checks = new Map<string, Item>();
  private readonly failures = new Map<string, string>();
  private readonly warnings: Set<string>;
  private readonly pending = new Set<string>();

  constructor(
    private readonly sheet: Worksheet,
    registry: Registry,
  ) {
    this.names = allocate(sheet);
    this.drawing = new Drawing(registry);
    this.warnings = new Set(sheet.warnings);
  }

  private inline(label: string) {
    if (this.sheet.items.has(label)) return undefined;
    const cmd = inlineCommand(label);
    if (cmd && this.sheet.macros?.has(cmd.name))
      throw new Error('Custom GeoGebra tool ' + cmd.name + '.');
    return cmd;
  }

  type(label: string): string {
    const item = this.sheet.items.get(label);
    if (item) return item.type;
    if (axes.has(label)) return 'line';
    if (label.startsWith('(') && label.includes(',')) return 'point';
    return this.inline(label)?.type ?? '';
  }

  point(label: string) {
    return coordinates(this.sheet.items.get(label));
  }

  attr(label: string, element: string, key: string) {
    return this.sheet.items.get(label)?.fields.get(element)?.[key];
  }

  producer(label: string) {
    return this.sheet.producers.get(label) ?? this.inline(label);
  }

  value(raw: string) {
    if (this.inline(raw)?.type === 'numeric') return this.name(raw);
    return expression(raw, this);
  }

  angle(raw: string) {
    return expression(raw, this, 'angle');
  }

  private item(label: string): Item {
    const item = this.sheet.items.get(label);
    if (!item) throw new Error('Missing object ' + label.slice(0, 100) + '.');
    return item;
  }

  private id(label: string): string {
    const id = this.names.get(label);
    if (!id) throw new Error('Missing input ' + label.slice(0, 100) + '.');
    return id;
  }

  name(label: string): string {
    if (!this.names.has(label)) {
      const axis = axes.get(label);
      if (axis) return axis;
      const cmd = this.inline(label);
      if (cmd) {
        const defs = translateCommand(cmd, this);
        const formula = defs[0]?.formula;
        if (!formula || defs.length !== 1 || formula.length > 4096)
          throw new Error('Unsupported inline ' + cmd.name + ' construction.');
        return formula;
      }
      if (this.type(label) === 'point') return expression(label, this, 'point');
    }
    const name = this.id(label);
    if (!this.pending.has(label) && !this.checks.has(name)) this.build(label);
    if (this.failures.has(label)) throw new Error('Needs ' + label + ', which was skipped.');
    return name;
  }

  choose(label: string, formulas: readonly string[]): string {
    try {
      return this.drawing.choose(this.item(label), formulas);
    } catch (error) {
      // One undefined sibling need not hide a separate valid intersection.
      this.failures.set(label, problem(error));
      return '';
    }
  }

  glider(label: string, path: string) {
    return this.drawing.glider(this.item(label), this.name(path));
  }

  private define({ label, formula }: Definition) {
    if (!label || this.failures.has(label)) return;
    try {
      const item = this.item(label);
      const name = this.id(label);
      this.drawing.add(name, formula, styleFor(item, name, this.warnings), item);
      this.checks.set(name, item);
      if (label !== name) this.warnings.add('Renamed ' + label + ' to ' + name + ' in Text.');
      if (item.type === 'vector')
        this.warnings.add('Vectors use hidden displacement points. Arrowheads are omitted.');
      if (item.fields.has('slider'))
        this.warnings.add(
          'Sliders use the saved range and value. Animation and step settings are omitted.',
        );
      if (item.fields.get('fixed')?.['val'] === 'true')
        this.warnings.add('Object locks are omitted.');
    } catch (e) {
      this.failures.set(label, problem(e));
    }
  }

  private definitions(label: string, cmd?: GgbCommand): readonly Definition[] {
    if (!cmd) {
      const source = this.sheet.expressions.get(label);
      if (source && source.length > 2048) throw new Error('Expression exceeds the import limit.');
      return [{ label, formula: independent(this.item(label), source, this) }];
    }
    if (cmd.name.length > 128 || cmd.inputs.some((s) => s.length > 2048))
      throw new Error('Command exceeds the import limit.');
    if (this.sheet.macros?.has(cmd.name)) throw new Error('Custom GeoGebra tool ' + cmd.name + '.');
    const definitions = translateCommand(cmd, this);
    if (!definitions.length)
      throw new Error('Unsupported ' + cmd.name.slice(0, 80) + ' command or inputs.');
    if (cmd.name === 'Intersect' && definitions.length === 2) {
      const [a, b] = definitions.map((d) => this.point(d.label));
      if (a && b && a.x === b.x && a.y === b.y) {
        const pair = definitions.map((d) => this.id(d.label)).join(' and ');
        this.warnings.add(`Intersections ${pair} coincide. Drag an input and check their order.`);
      }
    }
    return definitions;
  }

  private build(label: string): void {
    if (this.checks.has(this.id(label)) || this.failures.has(label)) return;
    if (this.pending.size >= 128) throw new Error('Too many nested dependencies.');
    const cmd = this.producer(label);
    const labels = cmd ? cmd.outputs.filter(Boolean) : [label];
    for (const key of labels) this.pending.add(key);
    let reason = 'This output is not supported.';
    try {
      for (const d of this.definitions(label, cmd)) this.define(d);
    } catch (e) {
      reason = problem(e);
    }
    for (const key of labels) {
      if (!this.checks.has(this.id(key)) && !this.failures.has(key)) this.failures.set(key, reason);
      this.pending.delete(key);
    }
  }

  run(fallback: string): GeoGebraImport {
    const cells: string[] = [];
    for (const key of this.names.keys()) {
      const item = this.sheet.items.get(key);
      if (
        this.sheet.spreadsheet &&
        item?.type === 'numeric' &&
        !item.fields.has('slider') &&
        /^[A-Z]+[1-9]\d*$/u.test(key)
      )
        cells.push(key);
      else this.build(key);
    }
    // Numeric inputs actually referenced by a drawing were built transitively.
    // An ordinary point A1 or a slider keeps its meaning, even in a sheet.
    for (const key of cells) {
      if (!this.checks.has(this.id(key)) && !this.failures.has(key))
        this.failures.set(key, 'Spreadsheet cell.');
    }
    const skipped = Array.from(this.failures, ([key, reason]) => key + ' — ' + reason);
    if (!this.checks.size)
      throw new Error('No supported 2D objects were found. ' + skipped.slice(0, 3).join(' '));
    const title = (this.sheet.title.trim() || fallback.trim() || 'GeoGebra')
      .replace(/\p{Cc}/gu, ' ')
      .slice(0, 160);
    addMarks(this.sheet, this.drawing, this.checks, this.warnings);
    const doc = this.drawing.finish(title, this.checks);
    if (doc.objects.every((object) => object.style.hidden))
      this.warnings.add('Every imported object is hidden. Use Objects to show the ones you need.');
    return {
      doc,
      imported: this.checks.size,
      skipped,
      warnings: [...this.warnings],
    };
  }
}

export function convert(sheet: Worksheet, registry: Registry, fallback: string): GeoGebraImport {
  return new Converter(savedVisibility(sheet), registry).run(fallback);
}
