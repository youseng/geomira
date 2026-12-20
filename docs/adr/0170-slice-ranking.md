# ADR-0170 • Return control while ranking large classes

## Context

Ranking a confirmed class used to be synchronous until its final link,
including all previous snapshots for every link. An inline expression
can also need a search for a shorter route using an earlier choice of
line representative. A host stop sent during this work could not take
effect until the entire explanation had been chosen.

## Decision

Keep the ordering, hypotheses, cost comparisons, budgets and local
evidence of [ADR-0107](0107-discovery-derivations.md). During ranking,
return control between links of a class, before every fourth snapshot
in each of the geometric and ratio searches, before every second
inline shortcut, and between delayed long candidates. The synchronous
knowledge query drains the same iterator. The one-snapshot bulk lookup
still uses only the current knowledge.

On a stop, abandon the unfinished derivation, as for the unfinished
knowledge rebuild in [ADR-0052](0052-what-is-special-budget-fairness.md).
A checked statement can be displayed with the time-limit disclosure.
A partial explanation cannot send it to the hidden list or introduce
a new premise. On cancellation discard the unfinished run.

## Consequences

The [ranking tests](../../packages/discovery/test/rank-slices.test.ts)
count lookups on a class of twelve radii. They check that interruption
ends the ranking in the next step, that the rest of the class is never
read after a stop, and that a complete run returns the same witnesses
as the unsliced query. Step counts on large drawings can increase.
The 150-object first-look, timing and cancellation gates are unchanged.

## Alternatives

Cutting off prefix search could make a more recent basis lose an
earlier, shorter explanation. Testing fewer links could leave a
displayed equality without its own evidence.
