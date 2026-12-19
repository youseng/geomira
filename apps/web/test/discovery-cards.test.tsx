/** ADR-0114. Render the public result surface with the same values a finder job returns. */
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { newCollector, type Verdict } from '@geomira/claims/verdict';
import type { InspectedFact } from '@geomira/discovery/inspect';
import type { Fact, FoundFact, Recognition } from '@geomira/discovery/types';
import { call, lit, ref } from '@geomira/kernel/expr';
import { print } from '@geomira/lang/print';
import { fromInteger } from '@geomira/num/rational';
import { addFact } from '../src/discovery-actions';
import { FactCard } from '../src/panels/DiscoveryFacts';
import { DiscoverySection } from '../src/panels/DiscoveryPanel';
import { fact, finder, FIGURE } from './discovery-card-fixture';

const verdict: Verdict = {
  regime: 'local',
  kind: 'holds',
  text: 'holds in this configuration',
  seed: 7,
  n: 200,
  tested: 200,
  attempts: 200,
  rungs: { 'exact over Q': 200 },
  tally: { ...newCollector().tally, true: 200 },
  reasons: [],
  current: { value: 'true', rung: 'exact over Q' },
};

function checked(f: Fact): FoundFact {
  return { ...f, verdict, rungs: 'exact over Q, 200/200', exact: true };
}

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
      { ...checked(fact('equal', 1, 2)), tier: 1 },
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
      group('Medians', 'median 2'),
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
    expect(card(EULER)).toContain(standard.reason);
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
    const kimberling = card(identified({ ...numbered, role: 'kimberling', point: 6 }));
    expect(kimberling).toContain('G is X(110) of ABC');
    expect(kimberling).toContain('claim G = kimberling(A, B, C, 110)');
    const side = { ...CENTER, vertex: 1, point: 7 };
    const midpoint = card(
      identified({ ...side, role: 'midpoint', expression: call('midpoint', [ref(2), ref(3)]) }),
    );
    expect(midpoint).toContain('M is the midpoint of BC');
    expect(midpoint).toContain('claim M = midpoint(B, C)');
    expect(card(identified({ ...side, role: 'arc_midpoint' }))).toContain('arc BC opposite A');
    expect(card(identified({ ...side, role: 'arc_midpoint_other' }))).toContain('arc BC through A');
    expect(card(identified({ ...side, role: 'foot' }))).toContain('altitude from A');
    expect(card(identified({ ...side, role: 'excenter' }))).toContain('excenter opposite A');
  });

  it('never shows a failed or degenerate check as a finding', () => {
    const v: Verdict = {
      ...verdict,
      current: { value: 'undefined', status: 'degenerate', reason: 'points coincide' },
    };
    const html = results([
      { ...checked(fact('equal', 1, 3)), verdict: v },
      { ...checked(fact('equal', 2, 3)), verdict: { ...verdict, kind: 'mixed' } },
    ]);
    expect(html).not.toContain('Add as claim');
    expect(html).not.toContain('holds in this configuration');
  });
});

describe('statements and local evidence', () => {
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
