/**
 * Law K3 (ADR-0281): `repeat` is only a way of writing. Random commands with loops, names taken
 * again and results inside come back from print and parse as they are, and equal the command with
 * its steps written out, over the doubles and Q.
 */
import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { evalContextFor } from '@geomira/kernel/context';
import type { Document } from '@geomira/kernel/document';
import { evaluate } from '@geomira/kernel/evaluate';
import type { Field } from '@geomira/num/field';
import { FloatField } from '@geomira/num/float-field';
import { RationalField } from '@geomira/num/rational-field';
import { formatDiagnostic } from '../../src/diagnostic';
import { parse } from '../../src/parse';
import { print } from '../../src/print';
import { LAW_TIMEOUT, registry, runs } from '../helpers/lang';

const NAMES = ['A', 'B', 'C', 'P', 'Q', 'P_1'] as const;
/** A step: its name, whether it is a result, and what it is made of (indices of names in sight). */
const step = fc.record({
  name: fc.constantFrom(...NAMES),
  result: fc.boolean(),
  tool: fc.constantFrom('midpoint', 'centroid', 'reflect'),
  from: fc.tuple(fc.nat(), fc.nat(), fc.nat()),
});
interface Step {
  readonly name: string;
  readonly result: boolean;
  readonly tool: string;
  readonly from: readonly number[];
}
const body = fc.array(step, { minLength: 1, maxLength: 4 });
const blocks = fc.array(fc.record({ times: fc.integer({ min: 0, max: 4 }), body }), {
  minLength: 1,
  maxLength: 3,
});

/** The lines of the command; a step outside a loop never takes a name in sight. */
function source(list: readonly { times: number; body: readonly Step[] }[]) {
  const seen = ['A', 'B', 'C'];
  const out: string[] = ['command f(A: point, B: point, C: point)'];
  for (const { times, body: steps } of list) {
    if (times > 0) out.push(`  repeat ${String(times)}`);
    let kept = 0;
    for (const s of steps) {
      if (times === 0 && (seen.includes(s.name) || s.name === 'P_1')) continue;
      const args = s.from.slice(0, s.tool === 'centroid' ? 3 : 2).map((i) => seen[i % seen.length]);
      out.push(`  ${s.result ? 'result ' : ''}${s.name} = ${s.tool}(${args.join(', ')})`);
      kept += 1;
      if (!seen.includes(s.name)) seen.push(s.name);
    }
    if (times > 0) out.push(kept === 0 ? '    M = midpoint(A, B)' : '', '  end');
  }
  return [...out.filter((l) => l !== ''), '  result Z = midpoint(A, B)', 'end'];
}

const USE = ['A = (0, 0)', 'B = (7, 1)', 'C = (2, 5)', 'X = f.Z(A, B, C)', 'Y = f(A, B, C)'];

function values<S>(F: Field<S>, doc: Document): string {
  const c = evalContextFor(doc);
  if (!c.ok) return 'none';
  const v = evaluate(doc, registry, F, c.ctx).values;
  return JSON.stringify(
    doc.objects.map((o) => {
      const x = v.get(o.id);
      return x?.kind === 'undefined' ? x.kind : x;
    }),
    (_, x: unknown) => (typeof x === 'bigint' ? `${String(x)}n` : x),
  );
}

describe('law K3: a loop is what its rounds are', () => {
  it(
    'print and parse keep it, and writing it out changes no value',
    () => {
      let loops = 0;
      fc.assert(
        fc.property(blocks, (list) => {
          const text = `${['@version 1', ...source(list), ...USE].join('\n')}\n`;
          const r = parse(text, registry);
          fc.pre(r.diagnostics.every((d) => d.severity !== 'error'));
          const [def] = r.doc.commands ?? [];
          if (def === undefined) throw new Error('no command');
          if (def.loops !== undefined) loops += 1;
          const shown = print(r.doc);
          expect(shown.match(/^ {2}repeat /gmu)?.length ?? 0, text).toBe(def.loops?.length ?? 0);
          const again = parse(shown, registry);
          expect(again.diagnostics.map(formatDiagnostic), shown).toEqual([]);
          expect(again.doc.commands, shown).toEqual(r.doc.commands);
          const { loops: gone, ...flat } = def;
          expect(gone === undefined || gone.length > 0).toBe(true);
          const out = parse(print({ ...r.doc, commands: [flat] }), registry);
          expect(out.diagnostics.map(formatDiagnostic)).toEqual([]);
          expect(out.doc.commands?.[0]?.steps).toEqual(def.steps);
          for (const F of [FloatField, RationalField] as Field<unknown>[])
            expect(values(F, out.doc)).toBe(values(F, r.doc));
        }),
        { numRuns: runs(300), seed: 20261226 },
      );
      expect(loops).toBeGreaterThan(runs(100));
    },
    LAW_TIMEOUT,
  );
});
