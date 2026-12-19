/** Offline analysis only. The finder receives the original drawing stripped of every goal. */
import { evalClaim } from '../../packages/claims/src/eval-claim';
import { claimKindRegistry } from '../../packages/claims/src/kind-registry';
import {
  claimArgsOf,
  type Fact,
  type FindResult,
  type FoundFact,
} from '../../packages/discovery/src/types';
import type { Registry } from '../../packages/kernel/src/registry';
import { printClaim } from '../../packages/lang/src/print-claim';
import { combine, inspectLink } from './precision';
import { audit } from '../discovery-benchmark/audit';
import { matcher } from '../discovery-benchmark/match';
import { readFigure, run, score } from '../discovery-benchmark/measure';

export interface Selection {
  readonly figure: string;
  readonly source: string;
  readonly page: number | null;
  readonly solution: string;
  readonly step: string;
  readonly claim: string | null;
  readonly limit: string | null;
}

function text(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function selection(x: unknown): x is Selection {
  if (!x || typeof x !== 'object') return false;
  return (
    'figure' in x &&
    text(x.figure) &&
    'source' in x &&
    text(x.source) &&
    'page' in x &&
    (x.page === null
      ? x.source.startsWith('https://')
      : typeof x.page === 'number' && Number.isSafeInteger(x.page) && x.page > 0) &&
    'solution' in x &&
    text(x.solution) &&
    'step' in x &&
    text(x.step) &&
    'limit' in x &&
    (text(x.limit) || x.limit === null) &&
    'claim' in x &&
    (x.claim === null ? x.limit !== null : text(x.claim) && !x.claim.includes('\n'))
  );
}

export function catalogue(rows: unknown, expected: string[]): Selection[] {
  if (!Array.isArray(rows) || !rows.every(selection)) throw new Error('Invalid citation');
  const index = new Map(rows.map((r) => [r.figure, r]));
  if (index.size !== rows.length || rows.length !== expected.length)
    throw new Error('Check for duplicate, missing or extra citations');
  return expected.map((f) => {
    const row = index.get(f);
    if (!row) throw new Error('Missing citation for ' + f);
    return row;
  });
}

type Drawing = ReturnType<typeof readFigure>;

function reference(
  source: string,
  item: Selection,
  input: Drawing,
  registry: Registry,
  r: FindResult,
) {
  if (item.claim === null) return undefined;
  const { doc, goals } = input;
  const extended = readFigure(source + '\nclaim ' + item.claim + '\n', registry);
  const g = extended.goals.at(-1);
  if (
    !g ||
    extended.goals.length !== goals.length + 1 ||
    extended.doc.objects.length !== doc.objects.length
  )
    throw new Error('Not one additional claim on the original objects for ' + item.figure);
  const fact = { kind: g.kind, args: [], objects: [], expressions: g.args, key: '' };
  const m = matcher(doc, registry, claimKindRegistry(), g);
  if (goals.some((x) => m.matches({ ...fact, kind: x.kind, expressions: x.args })))
    throw new Error('Reference is a duplicate of the saved goal in ' + item.figure);
  const [found] = score({ doc, goals: [g] }, registry, r);
  if (!found) throw new Error('Missing score for ' + item.figure);
  const result = evalClaim({ ...extended.doc, claims: [g] }, g.id, registry);
  // Index zero has its own stream. Displayed links use 1, 2, ... in the original protocol.
  const diagnostic = audit(doc, registry, fact, 0);
  return {
    ...found,
    value: result.value,
    rung: result.value === 'undefined' ? result.reason : result.rung,
    diagnostic,
  };
}

function saved(input: Drawing, registry: Registry, r: FindResult) {
  const { doc, goals } = input;
  const scores = score(input, registry, r);
  return goals.map((g, i) => {
    const s = scores[i];
    if (!s) throw new Error('Missing goal score');
    const fact = { kind: g.kind, args: [], objects: [], expressions: g.args, key: '' };
    return { ...s, diagnostic: audit(doc, registry, fact, 0) };
  });
}

/** Join only after rating. Match the collapsed tier 1 placements and short class titles. */
export function presentation(f: Pick<FoundFact, 'tier' | 'carrierKnown' | 'tag' | 'focusLinks'>) {
  return {
    tier: f.tier ?? 1,
    placement: f.carrierKnown === true && (f.tier ?? 1) === 1,
    configuration: f.tag !== undefined,
    focusLinks: f.focusLinks ?? null,
  };
}

export function review(source: string, item: Selection, registry: Registry) {
  const input = readFigure(source, registry);
  const { doc } = input;
  const { result: r } = run(doc, registry);
  const print = (f: Fact) => printClaim(doc, f.kind, claimArgsOf(f));
  const links = r.facts.flatMap((f) => f.chain ?? [f]);
  const checks = links.map((f, i) => ({
    ...inspectLink(doc, registry, f, i + 1),
    statement: print(f),
  }));
  const failures = checks.flatMap(({ failure, statement }) =>
    failure === undefined ? [] : [statement + ' (' + failure + ')'],
  );
  const conflicts = checks.flatMap(({ tally, statement }) =>
    tally.excluded ? [statement + ' (' + String(tally.excluded) + ' interval conflicts)'] : [],
  );
  const top = r.facts.filter((f) => (f.tier ?? 1) <= 2);
  const units = top.map((f) => (f.chain ?? [f]).map(print));
  return {
    item,
    reference: reference(source, item, input, registry, r),
    goals: saved(input, registry, r),
    tested: links.length,
    precision: combine(checks.map((c) => c.tally)),
    conflicts,
    failures,
    packet: { figure: item.figure, source, units },
    presentation: top.map(presentation),
  };
}

export type Row = ReturnType<typeof review>;
