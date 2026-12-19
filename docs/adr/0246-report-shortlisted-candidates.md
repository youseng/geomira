# ADR-0246 • Distinguish shortlisted candidates from confirmed positions

## Context

Stop a hunt on the triangle A=(1,5), B=(−3,0), C=(4,1) while it checks the original positions. The shortlist holds four candidates. The first move has yet to be tried. The panel said it had solved for four of four. The output cap can also end the search before all targets are tried.

## Decision

Keep the hunt result and its counts compatible. [Describe the retained targets as a shortlist](../../apps/web/src/panels/DiscoveryPanel.tsx) and count confirmed positions directly. Show a time stop alongside those totals and give nonzero reasons for skipping a move or a check. As in [ADR-0035](0035-finder-and-special-positions.md) decision 13, display the target cap. Group the actual tuple, candidate, target, position and time limits in the same disclosure used by the finder.

## Consequences

A [test](../../apps/web/test/discovery-position-evidence.test.tsx) stops the generator at the original-position check and checks the totals. Another case has two targets and one position. The [browser check](../../apps/web/e2e/discovery-evidence.ts) compares the reported number with the cards and expands the limits on desktop and phone.

## Alternatives

Counting every shortlisted candidate as an attempt would still overstate partial runs. Counting all true relations at the moved points would count some positions more than once.
