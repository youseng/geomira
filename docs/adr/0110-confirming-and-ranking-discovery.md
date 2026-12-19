# ADR-0110 • Confirm the displayed statement and preserve the complete list

## Context

The [benchmark](../benchmarks/discovery-metrics.md) found a directed angle in a displayed class that failed on an independent draw. A nearest intersection switched branches. The old local samples could all agree despite that switch. Furthermore, the test of a spanning forest in ADR-0039 need not include a particular link that the reader sees and can add. The old lists kept only the first 200 construction facts and 100 consequences per owner.

## Decision

- A class key names every link. An extra member discovered in a later scan changes that key even if the first link stays the same. Within the standard library only combine statements with the same entry, reason and base triangle. Keep the union of identification premises used by each group.
- Use the existing local job for every displayed statement. A class pays for the union of its independent checks and the actual links from its first member. Never display a rebuilt class with an untested link. Require the current verdict to be true as well. A degenerate or undecided current drawing cannot qualify. Retain the verdict summary without sample documents.
- Before grouping, also screen on three shared local draws using noise alone, respecting all claim frames and the sampler’s domain checks. A false decision on an admissible draw rules out an accidental alignment before it can consume a test or merge unrelated classes. A nondecision casts no vote.
- A supplementary check can reject a candidate. For undirected angles, or where a selector other than `other` occurs in the claim's construction, displace each of the first eight relevant free points in turn by four local standard deviations, in eight evenly spaced directions. Also move the first eight dependent gliders or parameters in both directions. Use distances along lines and arcs, respecting both angular and stereographic charts, and fractions of the slider range clamped to its endpoints. This tests the tails of the local sampling neighborhood without changing a selector. The distance uses the same figure diameter and `LOCAL_SIGMA` as the sampler. Evaluate each admissible drawing with the ordinary current-figure test and reject on any false decision. A rejected hypothesis, degeneracy or nondecision supplies no evidence. These probes never add to the local success tally.
- Carry an explicit expression for an inline argument through evaluation, display, editing and printing. Refer to original objects by ID. Temporary probes never become document objects.
- Keep each distinct hidden statement under its first owner. A page size limits how much the browser renders at once. The job keeps the complete list, as a preview of up to 200 entries and its lossless continuation. Both parts participate in benchmark scoring. Maximal construction groups head the preview. This supersedes the truncation in ADR-0039 decision 8. The frozen consequence test now requires all 105 entries, including the last derivation.
- Opening a hidden page addresses entries by the original result, owner and position. An incremental inspector runs a fresh local test and returns only checked statements, with their source identity, evidence and derivation. A rejected check gives a reason without claiming the statement. Inspection has no claim or regime parameter. It neither dispatches a separate Test job to the worker nor creates a counterexample document in the interface.

## Consequences

Random sampling provides evidence for a configuration. It cannot certify every possible variation. The directional checks can withhold a true relation on one branch when another nearby branch violates it. Testing more links also leaves fewer attempts for other candidates under the same budget. Keeping all derivations costs memory proportional to the number found. The candidate caps still bound the search.

## Alternatives

Increasing the random sample count alone can still miss a narrow branch. Claiming the aggregate count while omitting the tail of the list prevents inspection. Conditioning discovery on the stored goal would change the question being asked.
