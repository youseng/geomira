/** ADR-0114. Render the public result surface with the same values a finder job returns. */
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import type { Verdict } from '@geomira/claims/verdict';
import type { InspectedFact } from '@geomira/discovery/inspect';
import { claimArgsOf, type Fact, type FoundFact, type Recognition } from '@geomira/discovery/types';
import { call, lit, ref } from '@geomira/kernel/expr';
import { print } from '@geomira/lang/print';
import { fromInteger } from '@geomira/num/rational';
import { addFact } from '../src/discovery-actions';
import { FactCard } from '../src/panels/DiscoveryFacts';
import { identificationText } from '../src/panels/discovery-text';
import { DiscoverySection } from '../src/panels/DiscoveryPanel';
import { checked, fact, finder, FIGURE } from './discovery-card-fixture';

const EULER: FoundFact = {
  ...checked(fact('collinear', 4, 5, 6)),
  tier: 4,
  standard: {
    triangle: [1, 2, 3],
    name: 'Euler line',
    reason: 'The circumcenter, orthocenter and centroid are collinear.',
    parents: [],
  },
};
const MID = fact('collinear', 2, 3, 7);
const CENTER: Recognition = {
  point: 5,
  triangle: [1, 2, 3],
  expression: call('orthocenter', [ref(1), ref(2), ref(3)]),
  role: 'orthocenter',
  byDefinition: false,
};

function identified(r: Recognition): FoundFact {
  return {
    ...checked({
      kind: 'equal',
      key: r.role,
      objects: [r.point, ...r.triangle],
      args: [],
      expressions: [ref(r.point), r.expression],
    }),
    identification: r,
    tier: 3,
  };
}

function results(facts: readonly FoundFact[]) {
  const ctx = finder({
    facts,
    construction: { count: 1, shown: [MID] },
    caps: ['checked 24 base triangles (limit reached)'],
  });
  return renderToStaticMarkup(<DiscoverySection {...ctx} state={ctx.store.current()} />);
}

function card(f: FoundFact | InspectedFact) {
  const ctx = finder({ facts: [f] });
  return renderToStaticMarkup(<FactCard {...ctx} fresh claims={[]} fact={f} />);
}

describe('ranked results', () => {
  it('orders tiers, folds the standard library by triangle and leaves candidates out of the DOM', () => {
    const long: FoundFact = {
      ...checked(fact('collinear', 1, 6, 7)),
      tier: 2,
      derivation: { rule: 'angles', cost: 12, parents: [EULER.key], steps: [] },
      consequences: {
        count: 1,
        shown: [{ ...fact('collinear', 2, 3, 1), rule: 'part', parents: [] }],
      },
    };
    const html = results([
      EULER,
      identified(CENTER),
      long,
      { ...checked(fact('collinear', 3, 7, 2)), tier: 1 },
    ]);
    const names = [
      'Unexplained',
      'Long derivation',
      'Identification',
      'Standard facts of triangle ABC',
      'construction fact hidden',
    ];
    let last = -1;
    for (const label of names) {
      const i = html.indexOf(label);
      expect(i, label).toBeGreaterThan(last);
      last = i;
    }
    expect(html).toContain('angle chasing');
    expect(html).toContain('cost 12');
    expect(html).toContain('1 consequence');
    expect(html).toContain('checked 24 base triangles (limit reached)');
    expect(html).not.toContain('collinear(B, C, M)');
    expect(html).not.toContain('collinear(B, C, A)');
    expect(html).not.toContain('collinear(O, H, G)');
    expect(html).toContain('class="standard-facts"');
    expect(html).not.toContain(' open=""');
  });

  it('deduplicates theorem names and counts members without coalescing different base triangles', () => {
    const standard = EULER.standard;
    if (!standard) throw new Error('Euler group required');
    const group = (name: string, key: string): FoundFact => ({
      ...EULER,
      key,
      standard: { ...standard, name },
    });
    const html = results([
      EULER,
      group('Medians', 'median 1'),
      {
        ...EULER,
        key: 'median 2',
        standard: { ...standard, name: 'Medians', triangle: [2, 3, 1] },
      },
      { ...EULER, key: 'HAB', standard: { ...standard, triangle: [5, 1, 2] } },
      {
        ...EULER,
        key: 'axes',
        standard: { name: 'Radical axis', reason: 'Equal powers.', parents: [] },
      },
    ]);
    expect(html).toContain('Standard facts of triangle ABC');
    expect(html).toContain('Standard facts of triangle HAB');
    expect(html).toContain('Euler line, Medians');
    expect(html).toContain('3 facts');
    expect(html.match(/Medians/gu)).toHaveLength(1);
    expect(html).toContain('Radical axis');
    expect(card(EULER)).toContain('>Euler line</strong>');
    expect(card(EULER)).not.toContain(standard.reason);
    expect(card(EULER)).toContain('claim collinear(O, H, G)');
    expect(card(EULER)).toContain('data-tier="4"');
  });

  it('reports a real role and its exact editable expression, including X(i) and side roles', () => {
    const numbered = {
      ...CENTER,
      index: 110,
      expression: call('kimberling', [ref(1), ref(2), ref(3), lit(fromInteger(110))]),
    };
    expect(card(identified(CENTER))).toContain('H is the orthocenter of ABC');
    const kimberling = card(identified({ ...numbered, role: 'kimberling', point: 8 }));
    expect(kimberling).toContain('X is X(110) of ABC');
    expect(kimberling).toContain('claim X = kimberling(A, B, C, 110)');
    const side = { ...CENTER, vertex: 1, point: 7 };
    const midpoint = card(
      identified({ ...side, role: 'midpoint', expression: call('midpoint', [ref(2), ref(3)]) }),
    );
    expect(midpoint).toContain('M is the midpoint of BC');
    expect(midpoint).toContain('claim M = midpoint(B, C)');
    expect(identificationText(FIGURE, { ...side, role: 'arc_midpoint' })).toContain(
      'arc BC opposite A',
    );
    expect(identificationText(FIGURE, { ...side, role: 'arc_midpoint_other' })).toContain(
      'arc BC through A',
    );
    expect(identificationText(FIGURE, { ...side, role: 'foot' })).toContain('altitude from A');
    expect(identificationText(FIGURE, { ...side, role: 'excenter' })).toContain(
      'excenter opposite A',
    );
  });

  it('requires current-figure confirmation even if every local sample held', () => {
    const { current, ...samplesOnly } = checked(MID).verdict;
    expect(current?.value).toBe('true');
    const f = { ...checked(MID), verdict: samplesOnly };
    const ctx = finder({ facts: [f] });
    expect(results([f])).not.toContain('claim collinear(B, C, M)');
    const hidden: InspectedFact = {
      ...f,
      inspection: { owner: 'construction', index: 0, source: MID },
      rule: 'incidence',
      parents: [],
    };
    expect(card(hidden)).toBe('');
    addFact(ctx, f);
    expect(ctx.store.current().doc).toBe(FIGURE);
  });

  it('does not offer a result checked under a different sampling budget', () => {
    const f = { ...checked(MID), verdict: { ...checked(MID).verdict, n: 19 } };
    const ctx = finder({ facts: [f] });
    expect(results([f])).not.toContain('Add as claim');
    addFact(ctx, f);
    expect(ctx.store.current().doc).toBe(FIGURE);
  });

  it('never shows a failed or degenerate check as a finding', () => {
    const v: Verdict = {
      ...EULER.verdict,
      current: { value: 'undefined', status: 'degenerate', reason: 'points coincide' },
    };
    const html = results([
      { ...checked(fact('equal', 1, 3)), verdict: v },
      { ...checked(fact('equal', 2, 3)), verdict: { ...EULER.verdict, kind: 'mixed' } },
    ]);
    expect(html).not.toContain('Add as claim');
    expect(html).not.toContain('holds in this configuration');
  });
});

describe('statements and local evidence', () => {
  it('describes each keyboard action with its own statement, including an identification', () => {
    const html = results([checked(MID), identified(CENTER)]);
    const labels = [...html.matchAll(/role="group" aria-labelledby="([^"]+)"/gu)].map((m) => m[1]);
    expect(new Set(labels).size).toBe(2);
    const [statement, role] = labels;
    expect(html).toContain(
      `id="${statement}" class="card-head fact-claim"><code>claim collinear(B, C, M)`,
    );
    expect(html).toContain(
      `id="${role}" class="card-head fact-reason"><span class="math">H is the orthocenter`,
    );
    for (const id of labels) expect(html).toContain(`aria-describedby="${id}">Add as claim`);
  });

  it('prints every link of a length class and edits them together', () => {
    const radius = (p: number): Fact => {
      const row = fact('length', 4, 1, 4, p);
      return { ...row, args: [...row.args, { lit: fromInteger(1) }] };
    };
    const chain: FoundFact = { ...checked(radius(2)), key: 'radii', chain: [radius(2), radius(3)] };
    const html = card(chain);
    for (const label of ['OA = OB = OC', 'claim OA = OB', 'claim OA = OC', 'Add as claims'])
      expect(html).toContain(label);
    const ctx = finder({ facts: [chain] });
    addFact(ctx, chain);
    expect(print(ctx.store.current().doc)).toContain('claim OA = OB\nclaim OA = OC');
    expect(ctx.store.apply({ kind: 'undo' }).state.doc).toBe(FIGURE);
    const first = radius(2);
    ctx.store.apply({ kind: 'addClaim', claim: { kind: first.kind, args: claimArgsOf(first) } });
    const before = ctx.store.current().doc;
    addFact({ ...ctx, run: ctx.again() }, chain);
    expect(ctx.store.current().doc.claims).toHaveLength(2);
    expect(print(ctx.store.current().doc)).toContain('claim OA = OB\nclaim OA = OC');
    expect(ctx.store.apply({ kind: 'undo' }).state.doc).toBe(before);
  });

  it('labels a different drawing rung without attributing an exact check to the samples', () => {
    const f = {
      ...checked(MID),
      verdict: { ...checked(MID).verdict, rungs: { numeric: 200 } },
      rungs: 'numeric, 200/200',
      exact: false,
    };
    const html = card(f);
    expect(html).toContain('holds in this configuration (numeric, 200/200)');
    expect(html).toContain('Drawing · exact over Q');
  });

  it('keeps checked expressions, earlier names, evidence and a disabled action after a rename', () => {
    const h = identified(CENTER);
    const ctx = finder({ facts: [h] });
    addFact(ctx, h);
    expect(print(ctx.store.current().doc)).toContain('claim H = orthocenter(A, B, C)');
    ctx.store.apply({ kind: 'undo' });
    ctx.store.apply({ kind: 'rename', id: 5, name: 'J' });
    const html = renderToStaticMarkup(<DiscoverySection {...ctx} state={ctx.store.current()} />);
    expect(html).toContain('claim H = orthocenter(A, B, C)');
    expect(html).toContain('held in the earlier figure (exact over Q, 200/200)');
    expect(html).toContain('disabled="">Add as claim</button>');
    expect(html).not.toContain('claim J =');
  });

  it('reports the tested rung and hidden rule on a checked member', () => {
    const inspected: InspectedFact = {
      ...checked(MID),
      inspection: { owner: 'construction', index: 0, source: MID },
      rule: 'incidence',
      parents: [],
    };
    const html = card(inspected);
    expect(html).toContain('data-tier="5"');
    expect(html).toContain('By construction');
    expect(html).toContain('incidences and lengths');
    expect(html).toContain('holds in this configuration (exact over Q, 200/200)');
    expect(html).toContain('Add as claim');
  });
});

it('tags the configuration in the closed summary and each expanded result', () => {
  const nine: FoundFact = {
    ...checked(fact('concyclic', 1, 2, 3, 4)),
    tier: 4,
    standard: {
      triangle: [1, 2, 3],
      name: 'Nine-point circle',
      reason: 'The marked midpoints and feet share a circle.',
      parents: [],
    },
  };
  const badge = 'class="configuration-tag">Configuration</span>';
  const folded = results([nine, EULER]);
  expect(folded).toContain(badge);
  expect(folded.match(/class="configuration-tag"/gu)).toHaveLength(1);
  expect(folded).toContain('Nine-point circle, Euler line');
  expect(card(nine)).toContain(badge);
  expect(card(nine)).toContain('>Nine-point circle</strong>');
  expect(card(nine)).not.toContain('The marked midpoints and feet share a circle.');
  expect(card(nine)).not.toContain('Nine-point circle ·');
  expect(card(nine)).toContain('holds in this configuration (exact over Q, 200/200)');
  expect(card(nine)).toContain('Add as claim');
  expect(card(identified(CENTER))).not.toContain('Matched by position.');
  expect(card(EULER)).toContain(badge);
  expect(card(identified(CENTER))).toContain(badge);
  expect(card({ ...checked(MID), tier: 2 })).not.toContain(badge);
  expect(card({ ...checked(MID), tier: 1 })).not.toContain(badge);
});

it('lists every adjacent role of one point under a single configuration heading', () => {
  const numbered = (index: number, point = 8) => ({
    ...identified({
      ...CENTER,
      role: 'kimberling',
      point,
      index,
      expression: call('kimberling', [ref(1), ref(2), ref(3), lit(fromInteger(index))]),
    }),
    key: 'named-' + String(index),
  });
  const html = results([numbered(110), numbered(111), numbered(112, 5), numbered(113)]);
  expect(html.match(/class="point-facts"/gu)).toHaveLength(1);
  expect(html).toContain('X is X(110) of ABC');
  expect(html).toContain('X is X(111) of ABC');
  expect(html).toContain('claim H = kimberling(A, B, C, 112)');
  expect(html).toContain('claim X = kimberling(A, B, C, 113)');
  expect(html).not.toContain('claim X = kimberling(A, B, C, 110)');
  expect(html.match(/class="configuration-tag"/gu)).toHaveLength(3);
});

it('names a configuration once without its hint, preserving time and cost information', () => {
  const tag = { name: 'Euler line', hint: 'Three distinguished points are collinear.' };
  const labeled: FoundFact = { ...checked(MID), tier: 4, tag };
  const html = card(labeled);
  expect(html.match(/Euler line/gu)).toHaveLength(1);
  expect(html).toContain('>Euler line</strong>');
  expect(html).not.toContain(tag.hint);
  const incomplete = card({ ...labeled, tier: 1, rankingIncomplete: true });
  expect(incomplete).toContain('The time limit interrupted');
  expect(incomplete).not.toContain(tag.hint);
  const long = card({
    ...labeled,
    tier: 2,
    derivation: { rule: 'angles', cost: 25, parents: [], steps: [] },
  });
  expect(long).toContain('Follows by angle chasing (cost 25)');
  expect(long).not.toContain(tag.hint);
});
