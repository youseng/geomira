# ADR-0215 • Show the roles of one point together

## Context

Several triangle centers may coincide on the same drawing. Repeating the complete card for every role can fill a phone screen before a solver reaches the other findings. The [simulated panel](../benchmarks/discovery-panel.md) rated all 24 identifications in its sample as familiar or trivial. An identification is still a checked premise for later results.

## Decision

Use the **Configuration** badge on tier 3, including a lone identification, extending [ADR-0135](0135-configuration-tags.md). When adjacent confirmed identifications name the same point, [list their full statements](../../apps/web/src/panels/DiscoveryResults.tsx) together in a single heading. Keep the original order and identifiers. Expand to reach the evidence, highlighting, editable expression and consequences of each individual role. Other points and placements break a group. A lone identification retains its full card.

## Consequences

Every role remains visible with the group closed. Search, ranking, local confirmation and the benchmark still count each tested identification separately. The [rendering tests](../../apps/web/test/discovery-cards.test.tsx) check the label, three different positions in a run of identifications, a break between points and the absence of a badge on untagged first- and second-tier findings.

## Alternatives

Picking a preferred center would lose other checked statements. Grouping identifications from different parts of the list would change the order the solver reads.
