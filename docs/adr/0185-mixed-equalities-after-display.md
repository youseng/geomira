# ADR-0185 • Shorten mixed equalities after earlier findings

## Context

A finding can be a chain such as OX = OP = OQ = OR. At grouping time there may be three new comparisons. By the time a solver sees the card, two previous findings may already put P and R on the circle with center O through X. Repeating both radii in the short title makes the new equality hard to see.

## Decision

Refine the [construction representatives](0123-equality-card-titles.md) before adding the class to the displayed knowledge. Consult the same derivation search used for ranking on each possible title link, including long chains. Retain unexplained and costly links. Keep the original title if none would remain, if the class is a library entry or if the search is stopped. Yield between searches and check for cancellation within them.

## Consequences

In the example the title shows OX = OQ. The expansion still lists every checked claim. The class key, members, cost, premises, tier, added claims and retrieval score are unchanged. There is no new inference from the class to itself.

## Alternatives

Pruning the class itself would discard checked evidence. Regrouping in the view would require reproducing the geometric knowledge there.
