/**
 * Law K1 (ADR-0279): a command changes nothing about what is constructed. Any object of a
 * generated figure, made into a command together with the objects it is built from, has the same
 * value over every field, bit for bit, and so do the figure written out and the figure with the
 * command written into its objects. Law K2: such figures survive print and parse.
 */
import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { expandDocument, inlineCommands, usesCommand } from '@geomira/kernel/command-expand';
import { evalContextFor } from '@geomira/kernel/context';
import type { Document } from '@geomira/kernel/document';
import { evaluate } from '@geomira/kernel/evaluate';
import { checkInvariants } from '@geomira/kernel/invariants';
import type { Value } from '@geomira/kernel/value';
import type { Field } from '@geomira/num/field';
import { FloatField } from '@geomira/num/float-field';
import { ModPField } from '@geomira/num/modp';
import { RationalField } from '@geomira/num/rational-field';
import { sameUpToIds } from '../../src/canonical';
import { formatDiagnostic } from '../../src/diagnostic';
import { parse } from '../../src/parse';
import { print } from '../../src/print';
import { printShort } from '../../src/print-short';
import { asCommand } from '../helpers/commands';
import { docArb } from '../helpers/gen-doc';
import { LAW_TIMEOUT, registry, runs } from '../helpers/lang';

/**
 * Values as text. Of an Undefined or Inexact value only the kind counts: its reason names the
 * object it comes from ("P is undefined"), and a step inside a command is not one, so the use
 * gives the first cause instead.
 */
function plain<S>(v: Value<S> | undefined): string {
  if (v === undefined || v.kind === 'undefined' || v.kind === 'inexact') return v?.kind ?? 'none';
  return JSON.stringify(v, (_, x: unknown) =>
    typeof x === 'bigint' ? `${String(x)}n` : Object.is(x, -0) ? '-0' : x,
  );
}

function agree<S>(F: Field<S>, a: Document, b: Document): void {
  const c = evalContextFor(a);
  const d = evalContextFor(b);
  expect(d).toEqual(c);
  if (!c.ok) return;
  const [va, vb] = [evaluate(a, registry, F, c.ctx).values, evaluate(b, registry, F, c.ctx).values];
  for (const o of a.objects) expect(plain(vb.get(o.id)), o.name).toBe(plain(va.get(o.id)));
}

/** A generated figure with one object made by a command, or undefined when none can be. */
function commanded(doc: Document, pick: number, depth: number): Document | undefined {
  const candidates = doc.objects.filter((o) => o.managedBy === undefined);
  for (const i of candidates.keys()) {
    const o = candidates[(i + pick) % candidates.length];
    const made = o === undefined ? undefined : asCommand(doc, o.id, depth, registry);
    if (made !== undefined && checkInvariants(made).length === 0) return made;
  }
  return undefined;
}

const figures = fc.tuple(docArb(registry), fc.nat({ max: 50 }), fc.integer({ min: 1, max: 4 }));

describe('law K1: a command constructs what its steps construct', () => {
  it(
    'has equal values over the doubles, Q and mod p, used, written out and written in',
    () => {
      let made = 0;
      fc.assert(
        fc.property(figures, ([doc, pick, depth]) => {
          const used = commanded(doc, pick, depth);
          if (used === undefined) return;
          made += 1;
          const out = expandDocument(used, registry).doc;
          const inside = inlineCommands(used, registry);
          expect(checkInvariants(out)).toEqual([]);
          expect(out.objects.some((o) => usesCommand(o.def, registry.forDocument(used)))).toBe(
            false,
          );
          for (const other of [used, out, inside]) {
            agree(FloatField, doc, other);
            agree(RationalField, doc, other);
            agree(ModPField, doc, other);
          }
        }),
        { numRuns: runs(150), seed: 20261224 },
      );
      console.warn(`K1: ${String(made)} figures with a command`);
      expect(made).toBeGreaterThan(runs(60));
    },
    LAW_TIMEOUT,
  );
});

describe('law K2: parse(print(doc)) = doc with commands', () => {
  it(
    'holds in the full and the short notation',
    () => {
      fc.assert(
        fc.property(figures, ([doc, pick, depth]) => {
          const used = commanded(doc, pick, depth);
          if (used === undefined) return;
          for (const t of [print(used), printShort(used, registry)]) {
            const r = parse(t, registry);
            expect(r.diagnostics.map(formatDiagnostic), t).toEqual([]);
            expect(sameUpToIds(used, r.doc), t).toBe(true);
          }
        }),
        { numRuns: runs(150), seed: 20261225 },
      );
    },
    LAW_TIMEOUT,
  );
});
