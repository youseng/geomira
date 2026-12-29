import { evalContextFor } from '@geomira/kernel/context';
import { emptyDocument, type Document, type Style } from '@geomira/kernel/document';
import { addObject } from '@geomira/kernel/edit';
import { evaluate, evaluateFrom, expressionValue, type Evaluation } from '@geomira/kernel/evaluate';
import { selectorExprs, type Expr } from '@geomira/kernel/expr';
import { gliderParameter } from '@geomira/kernel/glider';
import type { Registry } from '@geomira/kernel/registry';
import type { Value } from '@geomira/kernel/value';
import { commandExpression } from '@geomira/lang/command-expression';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { FloatField } from '@geomira/num/float-field';
import { bitSize } from '@geomira/num/rational';
import { matches } from './matches';
import { coordinates, decimal } from './objects';
import type { Item } from './worksheet';

function context(doc: Document) {
  const result = evalContextFor(doc);
  if (!result.ok) throw new Error(result.reason);
  return result.ctx;
}

/** Float evaluation also retains exact arithmetic on literals. A chain of
 * squarings can grow very large rationals while the displayed value stays near
 * one. Charge each reference at its actual size before evaluating the next row. */
function literalCost(expr: Expr, values: Evaluation<number>): number {
  if (expr.kind === 'lit') return bitSize(expr.value);
  if (expr.kind === 'str') return 1;
  if (expr.kind === 'ref') {
    const value = values.values.get(expr.id);
    return value?.kind === 'number' && value.exact ? bitSize(value.exact) : 1;
  }
  const args = [...expr.args, ...expr.selectors.flatMap(selectorExprs)];
  return args.reduce((total, arg) => total + literalCost(arg, values), 1);
}

/** Build via normal editor operations. Testing a branch never commits it. */
export class Drawing {
  private doc = emptyDocument();
  private values: Evaluation<number>;

  constructor(private readonly registry: Registry) {
    this.values = evaluate(this.doc, registry, FloatField, context(this.doc));
  }

  private definition(formula: string) {
    if (formula.length > 16384 || /[\r\n]/u.test(formula))
      throw new Error('Construction exceeds the import limit.');
    const def = commandExpression(this.doc, formula, this.registry);
    if (def && literalCost(def, this.values) > 16384)
      throw new Error('Expression exceeds the arithmetic limit.');
    return def;
  }

  private value(formula: string): Value<number> | undefined {
    const def = this.definition(formula);
    return def && expressionValue(def, this.values);
  }

  choose(item: Item, forms: readonly string[]): string {
    const hasValue =
      item.fields.has('coords') || item.fields.has('matrix') || item.fields.has('value');
    const candidates: string[] = [];
    const saved = item.type === 'point' ? coordinates(item) : undefined;
    let best: { distance: number; formula: string } | undefined;
    for (const formula of forms) {
      const v = this.value(formula);
      if (v && matches(item, v, this.values.ctx.scale)) {
        // A distant input can bring two distinct roots within the export
        // tolerance. Prefer the one closest to the saved coordinates.
        if (saved && v.kind === 'point') {
          const distance = Math.hypot(v.x - saved.x, v.y - saved.y);
          if (distance === 0) return formula;
          if (!best || distance < best.distance) best = { distance, formula };
        } else if (hasValue) return formula;
        else candidates.push(formula);
      }
    }
    if (best) return best.formula;
    if (candidates.length === 1 && candidates[0]) return candidates[0];
    throw new Error('Could not identify the saved branch.');
  }

  glider(item: Item, path: string): string {
    const carrier = this.value(path),
      p = coordinates(item);
    if (!carrier || !p) throw new Error('Missing path or point position.');
    const form = carrier.kind === 'line' ? 'line' : carrier.kind === 'circle' ? 'angle' : 'stereo';
    const param = gliderParameter(FloatField, carrier, p, form, this.values.ctx);
    if (!('form' in param)) throw new Error('Cannot keep the point on its path.');
    const args =
      param.form === 'line'
        ? [param.t]
        : param.form === 'angle'
          ? [param.degrees]
          : [param.u, param.v];
    return 'on(' + path + ', ' + args.map(decimal).join(', ') + ')';
  }

  add(name: string, formula: string, style: Style, check?: Item): void {
    const def = this.definition(formula);
    if (!def) throw new Error('Cannot construct this object.');
    const result = addObject(this.doc, { name, def, style });
    if (!result.ok) throw new Error(result.error);
    const values = evaluateFrom(
      this.values,
      result.doc,
      this.registry,
      FloatField,
      context(result.doc),
      [result.id],
    );
    const value = values.values.get(result.id);
    if (!value || value.kind === 'undefined' || value.kind === 'inexact')
      throw new Error('The construction is undefined here.');
    if (check && !matches(check, value, values.ctx.scale))
      throw new Error('The result differs from the saved geometry.');
    this.doc = result.doc;
    this.values = values;
  }

  /** Use the document that the normal .geo reader would open, and check again at
   * its final geometric scale, including objects created before the last input. */
  finish(title: string, checks: ReadonlyMap<string, Item>): Document {
    const data = printPortable({ ...this.doc, meta: { title } });
    const { doc, diagnostics } = parsePortable(data, this.registry);
    const error = diagnostics.find((d) => d.severity === 'error');
    if (error || doc.objects.length !== this.doc.objects.length || printPortable(doc) !== data)
      throw new Error('Could not save the imported drawing. ' + (error?.message ?? ''));
    const read = evaluate(doc, this.registry, FloatField, context(doc));
    for (const obj of doc.objects) {
      const v = read.values.get(obj.id);
      const item = checks.get(obj.name);
      if (
        !v ||
        v.kind === 'undefined' ||
        v.kind === 'inexact' ||
        (item && !matches(item, v, read.ctx.scale))
      )
        throw new Error('Could not recover ' + obj.name + ' after saving the drawing.');
    }
    return doc;
  }
}
