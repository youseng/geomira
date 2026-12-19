# ADR-0171 • Share local checks between configurations and auxiliary incidences

## Context

A single pair of projection diagrams can supply four checked pedal
circles. With a finite allowance two of their repeated radius equalities
displaced the second of two suggested circle incidences in a development
drawing. Both incidences had passed the initial screens.

## Decision

The [auxiliary queue](../../packages/discovery/src/priority.ts) gives
unclassified alignments, directions, circles, incidences and lengths
their usual early turns. Schedule a tagged configuration no earlier than
the round for perpendicularity. Use the usual round-robin rule within
that round and the same later turns for angles. Only this queue changes.
The main library, local checks, result count and all caps are unchanged.

## Consequences

The [ordering checks](../../packages/discovery/test/auxiliary-order.test.ts)
exercise two incidences against two to 24 tagged results in either input
order. In an exhausted queue, an extra radius might now be absent.
A missing configuration gives no premise to any subsequent step.

## Alternatives

Increasing the test count increases latency across the entire job.
Removing additional configuration members would hide useful comparisons
on smaller drawings where the budget has room for every check.
