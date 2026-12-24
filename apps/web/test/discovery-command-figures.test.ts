/** Discovery on a figure that uses a command (ADR-0279): it reads the steps, returns the figure. */
import { describe, expect, it } from 'vitest';
import { runDiscoveryJob, type DiscoveryJob, type DiscoveryOutcome } from '@geomira/discovery/job';
import { createRegistry } from '@geomira/kernel/registry';
import { parse } from '@geomira/lang/parse';
import { matchesRequest } from '../src/discovery-identity';

const registry = createRegistry();

function figure(text: string) {
  const r = parse(text, registry);
  expect(r.diagnostics).toEqual([]);
  return r.doc;
}

function run(job: DiscoveryJob): DiscoveryOutcome {
  const g = runDiscoveryJob(job, { registry });
  for (let r = g.next(); ; r = g.next()) if (r.done === true) return r.value;
}

const HEAD = `@version 1
command feet(A: point, B: point, C: point)
  result D = foot(A, B, C)
  result E = foot(B, C, A)
end
A = (1, 4)
B = (-2, 0)
C = (5, 0)
D, E = feet(A, B, C)
`;
const PLAIN = `@version 1
A = (1, 4)
B = (-2, 0)
C = (5, 0)
D = foot(A, B, C)
E = foot(B, C, A)
`;

const facts = (text: string): string[] => {
  const doc = figure(text);
  const job: DiscoveryJob = { kind: 'find', doc, seed: 11 };
  const r = run(job);
  if (r.kind !== 'found') throw new Error(r.kind);
  expect(matchesRequest(job, r)).toBe(true);
  return [...r.facts, ...r.construction.shown].map((f) => f.key).sort();
};

describe('discovery on a figure with a command', () => {
  it('finds what it finds on the steps written as objects', () => {
    const found = facts(HEAD);
    expect(found.length).toBeGreaterThan(0);
    expect(found).toEqual(facts(PLAIN));
  });

  it('gives special positions of the figure as written', () => {
    const doc = figure(HEAD);
    const job: DiscoveryJob = { kind: 'hunt', doc, seed: 5 };
    const r = run(job);
    if (r.kind !== 'positions') throw new Error(r.kind);
    expect(r.positions.length).toBeGreaterThan(0);
    for (const p of r.positions) expect(p.doc.commands).toEqual(doc.commands);
    expect(matchesRequest(job, r)).toBe(true);
  });
});
