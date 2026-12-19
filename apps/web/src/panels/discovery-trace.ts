/**
 * ADR-0114. Project the engine's ordered witnesses onto the original figure. This is a
 * display vocabulary only. The editable statement always comes from the tested expressions.
 */
import type { DerivationStep, Fact, FindResult, FoundFact } from '@geomira/discovery/types';
import type { Document } from '@geomira/kernel/document';
import { lit, ref, type Expr } from '@geomira/kernel/expr';
import { formatExpr } from '@geomira/kernel/selector';
import { parseRational } from '@geomira/num/rational';
import { reportable } from '../discovery-actions';
import { factText, foundText } from './discovery-text';

/** Never separate arguments of a nested construction or a selector. */
function split(text: string, delimiter: string): string[] {
  const fields: string[] = [];
  let depth = 0,
    i = 0;
  for (let j = 0; j < text.length; j++) {
    if (text[j] === '(') depth++;
    if (text[j] === ')') depth--;
    if (depth || text[j] !== delimiter) continue;
    fields.push(text.slice(i, j));
    i = j + 1;
  }
  fields.push(text.slice(i));
  return fields;
}

function angle(points: string[]): string {
  return points.some((p) => p.includes('('))
    ? '∠(' + points.join(', ') + ')'
    : '∠' + points.join('');
}

function numeral(n: number): string {
  return String(n).replace('-', '−');
}

/** Each witness names its actual inputs. An earlier output is referenced by its row number. */
export class TraceText {
  private readonly names = new Map<number, string>();
  private readonly expressions = new Map<number, Expr>();
  private readonly statements = new Map<string, Fact | FoundFact>();
  private readonly rows = new Map<string, number>();

  constructor(
    private readonly doc: Document,
    result: FindResult,
    f: FoundFact,
  ) {
    for (const { id, name } of doc.objects) {
      this.names.set(id, name);
      this.expressions.set(id, ref(id));
    }
    for (const { id, expression } of result.inlineTerms ?? []) {
      this.names.set(
        id,
        formatExpr(expression, (i) => this.names.get(i)),
      );
      this.expressions.set(id, expression);
    }
    for (const x of [...result.facts, f]) {
      if (!reportable(result, x)) continue;
      this.statements.set(x.key, x);
      for (const link of x.chain ?? []) this.statements.set(link.key, link);
    }
    f.derivation?.steps.forEach((s, i) => this.rows.set(s.output, i + 1));
  }

  inputText(step: DerivationStep, index: number): string {
    const rows: number[] = [];
    const given: string[] = [];
    for (const input of step.inputs) {
      const row = this.rows.get(input);
      if (row !== undefined && row <= index) rows.push(row);
      else given.push(this.show(input));
    }
    if (rows.length) given.unshift((rows.length === 1 ? 'step ' : 'steps ') + rows.join(', '));
    return given.length ? 'From ' + given.join(' · ') : '';
  }

  outputText({ output, coefficient }: DerivationStep): string {
    if (coefficient === undefined) return this.show(output);
    const prefix = String(coefficient) + ' × (';
    const row = output.startsWith(prefix) ? output.slice(prefix.length, -1) : output;
    return `${numeral(coefficient)} × (${this.show(row)})`;
  }

  /** Whole claims, their aliases, then intermediate equations or terms. */
  show(raw: string): string {
    const f = this.statements.get(raw);
    if (f) return 'verdict' in f ? foundText(this.doc, f) : factText(this.doc, f);
    if (raw.startsWith('class:'))
      return split(raw.slice(6), ';')
        .map((k) => this.show(k))
        .join(' · ');
    const bound = /^(sum|difference)\((.*)\)([<>])(\d+°)$/u.exec(raw);
    if (bound?.[2]) {
      const args = split(bound[2], ',').map((k) => this.show(k));
      const lhs = angle(args.slice(0, 3));
      const rhs = angle(args.slice(3, 6));
      return `${lhs} ${bound[1] === 'sum' ? '+' : '−'} ${rhs} ${bound[3]} ${bound[4]}`;
    }
    if (raw.startsWith('sum(') && raw.endsWith(')')) return this.show(raw.slice(4, -1));
    const weighted = /^(-?\d+) × \((.*)\)$/u.exec(raw);
    if (weighted?.[2]) return numeral(Number(weighted[1])) + ' × (' + this.show(weighted[2]) + ')';
    if (raw.includes(' ≡ ')) return this.equation(raw);
    const key = raw.replace(/^[PLC](?=[#@~a-z])/u, '');
    if (/^#\d+$/u.test(key)) return this.names.get(Number(key.slice(1))) ?? 'unnamed object';
    if (/^q-?\d/u.test(key) || key.startsWith('s"')) return key.slice(1);
    const equality = split(key, '=');
    if (equality.length > 1) return equality.map((e) => this.show(e)).join(' = ');
    if (key.startsWith('~')) return this.auxiliary(key);
    if (key.startsWith('@')) return this.definition(key);
    const call = /^([\w !]+)\((.*)\)$/u.exec(key);
    if (call?.[1] && call[2]) return this.call(call[1], call[2]);
    if (/^(along|orient)-?1$/u.test(key))
      return key.replace(/-?1$/u, key.endsWith('-1') ? '(-)' : '(+)');
    return key
      .replace(/#(\d+)/gu, (_, id: string) => this.names.get(Number(id)) ?? '?')
      .replace(/;\)/gu, ')')
      .replace(/[|&]/gu, ', ');
  }

  /** A free subexpression is indexed by its containing object and path. */
  private definition(key: string): string {
    const [id, ...path] = key.slice(1).split('.');
    const object = this.doc.objects.find((o) => o.id === Number(id));
    let expr = object?.def;
    for (const part of path) expr = expr?.kind === 'call' ? expr.args[Number(part)] : undefined;
    return expr ? formatExpr(expr, (i) => this.names.get(i)) : 'auxiliary construction';
  }

  private auxiliary(key: string): string {
    const match = /^~(col|cyc|meet|cnc)(\d+)$/u.exec(key);
    if (match?.[1] && match[2]) {
      const labels: Record<string, string> = {
        col: 'line',
        cyc: 'circle',
        meet: 'intersection',
        cnc: 'conic',
      };
      return 'auxiliary ' + (labels[match[1]] ?? 'object') + ' ' + match[2];
    }
    const [kind, x, y] = split(key, ':');
    if (kind === '~dia' && x) return this.call('diameter_circle', x);
    if (kind === '~eq' && x && y) {
      const pair = split(y, '|');
      const other = pair.find((p) => p !== x);
      const radius = pair.includes(x) && other ? this.show(other) : this.call('dist', y);
      return `circle(${this.show(x)}, ${radius})`;
    }
    const [type, ...args] = split(key, '|');
    const title =
      type === '~proj' ? 'image line' : type === '~cimg' ? 'image circle' : 'auxiliary object';
    return title + ' ' + args.map((k) => this.show(k)).join(', ');
  }

  private expr(s: string): Expr | undefined {
    if (/^#\d+$/u.test(s)) return this.expressions.get(Number(s.slice(1)));
    if (!s.startsWith('q')) return undefined;
    const r = parseRational(s.slice(1));
    return r.ok ? lit(r.value) : undefined;
  }

  private call(kind: string, body: string): string {
    if (kind === 'known' || kind === 'carrier') return this.show(body);
    // A bare on(P,k) in the closure only places P on the supporting curve. Recorded and
    // range-checked incidences, and final claim keys on(P|k), respect endpoints (ADR-0107).
    if ((kind === 'recorded' || kind === 'range') && body.startsWith('on('))
      return (
        'on(' +
        split(body.slice(3, -1), ',')
          .map((s) => this.show(s))
          .join(', ') +
        ')'
      );
    const [main = '', selectors] = split(body, ';');
    const args = split(main, ',');
    if (
      kind === 'on' &&
      args.length === 2 &&
      args[0] &&
      args[1] &&
      !args[1].startsWith('~') &&
      selectors === undefined
    )
      return 'on(' + this.show(args[0]) + ', carrier(' + this.show(args[1]) + '))';
    const terms = args.length === 1 && !main.startsWith('~') ? split(main, '|') : args;
    if (selectors === undefined && kind !== 'on_arc!') {
      const relation = this.relation(kind, main, args, terms);
      if (relation) return relation;
      const expressions = terms.map((s) => this.expr(s));
      if (expressions.every((e) => e !== undefined))
        return factText(this.doc, { kind, args: [], expressions });
    }
    const names = terms.map((s) => this.show(s));
    if (selectors) names.push(...split(selectors, ',').map((s) => this.show(s)));
    if (kind === 'on_arc!') return `on_arc(${names[0]}, ${names[1]}, not ${names[2]})`;
    return `${kind}(${names.join(', ')})`;
  }

  private relation(
    kind: string,
    body: string,
    args: string[],
    terms: string[],
  ): string | undefined {
    if (kind === 'tangent' && body.includes('&'))
      return (
        'tangent(' +
        split(body, '&')
          .map((s) => this.show(s))
          .join(', ') +
        ')'
      );
    if (kind === 'class' && args[0]) {
      const plain = args.slice(1).map((s) => s.replace(/^[PLC]/u, ''));
      return this.call(args[0], plain.join(','));
    }
    if (kind === 'length' && body.includes('&'))
      return this.call('length', body.replaceAll('&', '|'));
    if ((kind === 'length' || kind === 'rename') && args.length === 2)
      return args.map((s) => this.segment(s)).join(' = ');
    if (kind === 'radii' && args.length === 3)
      return args
        .slice(1)
        .map((p) => this.segment(`${args[0]}|${p}`))
        .join(' = ');
    if (
      ['point', 'line', 'circle', 'merge', 'centres', 'parallel lines'].includes(kind) &&
      terms.length === 2
    )
      return terms.map((s) => this.show(s)).join(' = ');
    if (kind === 'direction' || kind === 'perpendicular to one')
      return terms.map((s) => this.show(s)).join(' ∥ ');
    return undefined;
  }

  private segment(s: string): string {
    const [a, b] = split(s, '|');
    if (!a || !b) return this.show(s);
    const points = [this.show(a), this.show(b)];
    return points.some((p) => p.includes('('))
      ? 'dist(' + points.join(', ') + ')'
      : points.join('');
  }

  /** Signed integer rows modulo 180°. The sign of each source multiplier is significant. */
  private equation(row: string): string {
    const [lhs = '', rhs = ''] = row.split(' ≡ ');
    const terms = lhs.split(' + ').map((term, i) => {
      const [scale, v] = term.split('·');
      if (!v) return term;
      const k = Number(scale);
      const sign = k < 0 ? (i ? ' − ' : '−') : i ? ' + ' : '';
      const weight = Math.abs(k) === 1 ? '' : String(Math.abs(k)) + '·';
      return sign + weight + this.variable(v);
    });
    return terms.join('') + ' ≡ ' + rhs;
  }

  private variable(v: string): string {
    const [type, ...rest] = split(v, ':');
    const key = rest.join(':');
    if (type === 'P') return 'd(' + this.show(key) + ')';
    if (type === 'S') return 'd(' + this.segment(key) + ')';
    if (type === 't') {
      const point = rest.pop() ?? '';
      return `t(${this.show(point)}, ${this.show(rest.join(':'))})`;
    }
    if (type !== 'phi' && type !== 'alpha' && type !== 'psi') return this.show(v);
    const symbol = type === 'phi' ? 'φ' : type === 'alpha' ? 'α' : 'ψ';
    return symbol + '(' + this.show(key) + ')';
  }
}
