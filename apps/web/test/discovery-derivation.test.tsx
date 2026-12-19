/** ADR-0114. Representative witness keys from the finder, including temporary lines. */
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import type { InspectedFact } from '@geomira/discovery/inspect';
import type { Derivation, FoundFact } from '@geomira/discovery/types';
import { call, ref } from '@geomira/kernel/expr';
import { parse } from '@geomira/lang/parse';
import { fromInteger } from '@geomira/num/rational';
import { FactCard } from '../src/panels/DiscoveryFacts';
import { registry } from './helpers';
import { DerivationView, Replay } from '../src/panels/DiscoveryDerivation';
import { TraceText } from '../src/panels/discovery-trace';
import { checked, fact, finder, FIGURE } from './discovery-card-fixture';

const LINE = { id: 9, expression: call('line', [ref(2), ref(3)]) };
const EULER = checked(fact('collinear', 4, 5, 6));
const MEDIAN = checked(fact('collinear', 1, 6, 7));
const MIDPOINT = checked(fact('collinear', 2, 3, 7));
const KEY = 'on(#2,#9)';
const RAW = 'recorded(' + KEY + ')';
const ROW = '-1·t:~eq:#4:#1|#4:#2 + -1·t:~eq:#4:#1|#4:#3 + 1·P:#9 ≡ 90°';
const WEIGHTED = '-2 × (' + ROW + ')';
const DERIVATION: Derivation = {
  rule: 'angles',
  cost: 12,
  parents: [MEDIAN.key],
  steps: [
    { rule: 'By construction (line)', inputs: [], output: RAW },
    { rule: 'Read incidence', inputs: [RAW], output: KEY },
    { rule: 'Chord direction', inputs: [KEY], output: WEIGHTED, coefficient: -2 },
    {
      rule: 'Add directed angles modulo 180°',
      inputs: [WEIGHTED],
      output: 'sum(-2·P:#9 + 1·S:#2|#4 + 1·S:#3|#4 ≡ 0°)',
    },
  ],
};

/**
 * A condensed replay of ∠BOM + ∠BHC = 180° on FIGURE, including the two orientation
 * checks. Keep a stable card fixture even if a later search finds a shorter route.
 */
function longChase(): FoundFact {
  const f = fact('angle_sum', 2, 4, 7, 2, 5, 3);
  const key = 'angle_sum(#2|#4|#7|#2|#5|#3|q180)';
  const setup = [
    'orientation(#2,#5,#3)=1',
    'orientation(#2,#4,#7)=1',
    'on(#4,perp_bisector(#2,#3;))',
    'on(#7,perp_bisector(#2,#3;))',
    'direction(line(#1,#5;),perp_bisector(#2,#3;))',
  ];
  const rows = [
    '1 × (-1·t:~eq:#4:#1|#4:#1 + -1·t:~eq:#4:#1|#4:#2 + 1·P:line(#1,#2;) ≡ 90°)',
    '-1 × (-1·P:line(#3,#5;) + 1·P:line(#1,#2;) ≡ 90°)',
    '1 × (-1·P:line(#2,#3;) + 1·P:line(#1,#5;) ≡ 90°)',
    '1 × (-1·t:~eq:#4:#1|#4:#2 + -1·t:~eq:#4:#1|#4:#3 + 1·P:line(#2,#3;) ≡ 90°)',
    '-1 × (-1·t:~eq:#4:#1|#4:#1 + -1·t:~eq:#4:#1|#4:#3 + 1·P:line(#1,#3;) ≡ 90°)',
    '1 × (-1·P:line(#2,#5;) + 1·P:line(#1,#3;) ≡ 90°)',
    '-1 × (-2·t:~eq:#4:#1|#4:#2 + 1·S:#2|#4 ≡ 0°)',
  ];
  const sum = 'sum(-1·P:line(#2,#5;) + -1·S:#2|#4 + 1·P:line(#1,#5;) + 1·P:line(#3,#5;) ≡ 0°)';
  const steps = [
    ...setup.map((output) => ({ rule: 'In this drawing', inputs: [], output })),
    ...rows.map((output) => ({
      rule: 'Chord, radius or altitude direction',
      inputs: [],
      output,
      coefficient: output.startsWith('-') ? -1 : 1,
    })),
    { rule: 'Add directed angles modulo 180°', inputs: rows, output: sum },
    { rule: 'Angle chasing', inputs: [...setup, sum], output: key },
  ];
  return {
    ...checked({ ...f, key, args: [...f.args, { lit: fromInteger(180) }] }),
    tier: 2,
    derivation: { rule: 'angles', cost: 15, parents: [], steps },
  };
}

function replay(f: FoundFact | InspectedFact) {
  const { run } = finder({ facts: [EULER, MEDIAN], inlineTerms: [LINE] });
  return renderToStaticMarkup(<Replay run={run} fact={f} />);
}

describe('the text of a replay', () => {
  it('shows the tier, checked claim, rule, cost and replay of a long derivation together', () => {
    const f = longChase();
    const ctx = finder({ facts: [f] });
    const card = renderToStaticMarkup(<FactCard {...ctx} fresh claims={[]} fact={f} />);
    for (const text of [
      'data-tier="2"',
      'Tier 2 · Long derivation',
      'claim ∠BOM + ∠BHC = 180',
      'Follows by angle chasing (cost 15)',
      'Derivation · 14 steps',
      'Add as claim',
    ])
      expect(card).toContain(text);
    const open = replay(f);
    expect(open).toContain('−d(line(B, H)) − d(BO) + d(line(A, H)) + d(line(C, H)) ≡ 0°');
    expect(open).toContain('From steps 1, 2, 3, 4, 5, 13');
    expect(open).toContain('∠BOM + ∠BHC = 180');
    expect(open).not.toMatch(/#\d|~eq|NaN|undefined/u);
  });

  it('resolves claims, selectors, temporary objects, construction aliases and class substitutions', () => {
    const { run } = finder({ facts: [EULER], inlineTerms: [LINE] });
    const text = new TraceText(FIGURE, run.result, MIDPOINT);
    for (const [key, expected] of [
      [EULER.key, 'collinear(O, H, G)'],
      [MIDPOINT.key, 'collinear(B, C, M)'],
      [RAW, 'on(B, line(B, C))'],
      ['#7=midpoint(#2,#3;)', 'M = midpoint(B, C)'],
      ['point(#7,midpoint(#2,#3;))', 'M = midpoint(B, C)'],
      ['class(length,P#4,P#1,P#4,P#2,Pq1)', 'OA = OB'],
      ['length(#1|#4,#2|#4)', 'AO = BO'],
      ['rename(#1|#4,#2|#4)', 'AO = BO'],
      ['radii(#4,#1,#2)', 'OA = OB'],
      ['perpendicular to one(line(#1,#5;),#9)', 'line(A, H) ∥ line(B, C)'],
      ['parallel lines(line(#2,#3;),#9)', 'line(B, C) = line(B, C)'],
      ['tangent(Ccircle(#4,#1;)&L#9)', 'tangent(circle(O, A), line(B, C))'],
      ['s"orange"', '"orange"'],
      ['length(#1|#5&#4|#7&q2)', 'AH = 2·OM'],
      ['dangle(q1|#2|#3|#4|#4|#2|#3)', '∡BCO = ∡OBC'],
      ['perpendicular(line(#1,#5;),#9)', 'perpendicular(line(A, H), line(B, C))'],
      ['intersect(#9,circle(#4,#1;);other(#2))', 'intersect(line(B, C), circle(O, A), other(B))'],
      ['intersect(#9,circle(#4,#1;);along-1)', 'intersect(line(B, C), circle(O, A), along(-))'],
      ['on(#2,~eq:#4:#1|#4)', 'on(B, circle(O, A))'],
      ['center(~eq:#4:#1|#4)=#4', 'center(circle(O, A)) = O'],
      ['center(~dia:#1|#4)=#7', 'center(diameter_circle(A, O)) = M'],
      ['on_arc!(#2,#3,#1)', 'on_arc(B, C, not A)'],
      ['sum(#4,#1,#7,#1,#7,#2)<180°', '∠OAM + ∠AMB < 180°'],
      ['difference(#4,#1,#7,#1,#7,#2)>0°', '∠OAM − ∠AMB > 0°'],
      [WEIGHTED, '−2 × (−t(B, circle(O, A)) − t(C, circle(O, A)) + d(line(B, C)) ≡ 90°)'],
      ['on(#2,~dia:#1|#4)', 'on(B, diameter_circle(A, O))'],
    ] as const)
      expect(text.show(key), key).toBe(expected);
  });

  it('distinguishes infinite carriers, circles, auxiliary points and collinear lines', () => {
    const { run } = finder();
    const text = new TraceText(FIGURE, run.result, MIDPOINT);
    const segment = parse('@version 1\nA=(0,0)\nB=(1,0)\ns=segment(A,B)', registry).doc;
    const edge = checked(fact('on', 2, 3));
    const bounded = new TraceText(segment, run.result, edge);
    expect(bounded.show('carrier(on(#2,#3))')).toBe('on(B, carrier(s))');
    expect(bounded.show('on(#2,#3)')).toBe('on(B, carrier(s))');
    expect(bounded.show('recorded(on(#2,#3))')).toBe('on(B, s)');
    expect(bounded.show('range(on(#2,#3))')).toBe('on(B, s)');
    expect(bounded.show(edge.key)).toBe('on(B, s)');
    expect(text.show('~cyc12')).toMatch(/circle/u);
    expect(text.show('~col12')).toMatch(/line/u);
    expect(text.show('~meet12')).toMatch(/intersection/u);
    expect(text.show('~col13')).not.toBe(text.show('~col12'));
    expect(text.show('on(#2,~col13)')).toContain(text.show('~col13'));
    expect(text.show('on(#2,~col13)')).not.toMatch(/#|~/u);
    expect(text.show('orientation(#1,#2,#3)=-1')).toContain('orientation(A, B, C)');
  });

  it('shows each signed multiplier once, numbered inputs, and the sum in directions of real lines', () => {
    const html = replay({ ...MIDPOINT, derivation: DERIVATION });
    expect(html.match(/−2 ×/gu)).toHaveLength(1);
    expect(html).toContain('−t(B, circle(O, A)) − t(C, circle(O, A)) + d(line(B, C)) ≡ 90°');
    expect(html).toContain('−2·d(line(B, C)) + d(BO) + d(CO) ≡ 0°');
    expect(html).toContain('carrier');
    expect(html).toContain('range');
    expect(html).toContain('From step 2');
    expect(html).toContain('From step 3');
    expect(html).toContain('Add directed angles modulo 180°');
    expect(html).not.toMatch(/#[0-9]|~eq|recorded\(|class:|\bP:|\bS:|\bt:/u);
  });

  it('spells out map directions only when they occur in the replay', () => {
    const output = '1·phi:rotate(#2,q90;) + -1·alpha:rotate(#2,q90;) + 1·psi:rotate(#2,q90;) ≡ 90°';
    const steps = [{ rule: 'Similarity of segments', inputs: [], output }];
    const html = replay({ ...MIDPOINT, derivation: { ...DERIVATION, steps } });
    expect(html).toContain('φ(rotate(B, 90)) − α(rotate(B, 90)) + ψ(rotate(B, 90)) ≡ 90°');
    expect(html).toContain('α = d(XY) − d(PX)');
    expect(html).not.toContain('carrier');
  });

  it('keeps every used parent but excludes the legacy prefix of available earlier statements', () => {
    const m: InspectedFact = {
      ...MIDPOINT,
      derivation: DERIVATION,
      rule: 'angles',
      parents: [EULER.key, MEDIAN.key],
      inspection: { owner: 1, index: 0, source: MIDPOINT },
    };
    const html = replay(m);
    expect(html).toContain('collinear(A, G, M)');
    expect(html).not.toContain('collinear(O, H, G)');
    expect(html).not.toContain('collinear(#');
  });

  it('distinguishes a displayed parent from a premise derived earlier in this replay', () => {
    const s = { rule: 'Shown fact', inputs: [MEDIAN.key], output: 'collinear(#1,#6,#7)' };
    const html = replay({ ...MIDPOINT, derivation: { ...DERIVATION, steps: [s] } });
    expect(html).toContain('Shown fact');
    expect(html).toContain('collinear(A, G, M)');
    expect(html).not.toContain('From step 1');
    expect(html).not.toContain('#');
  });

  it('defers rendering all steps until opening and bounds the first render of a large trace', () => {
    const { run } = finder({ facts: [EULER, MEDIAN], inlineTerms: [LINE] });
    const steps = Array.from({ length: 200 }, (_, i) => ({
      rule: 'Route ' + String(i + 1),
      inputs: [],
      output: MIDPOINT.key,
    }));
    const f = { ...MIDPOINT, derivation: { ...DERIVATION, steps } };
    const closed = renderToStaticMarkup(<DerivationView fact={f} run={run} />);
    expect(closed).toContain('200 steps');
    expect(closed).not.toContain('Route 1');
    const page = replay(f);
    expect(page).toContain('Route 1');
    expect(page).not.toContain('Route 200');
    expect(page).toContain('Show next');
  });
});
