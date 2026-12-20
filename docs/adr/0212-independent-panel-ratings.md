# ADR-0212 • Separate card ratings from the audit of individual statements

## Context

A finding can be a class whose short title highlights only one new link. A student can regard the remaining links as immediate, or a point on a segment as given when only the supporting line is fixed. Scoring each link as a separate finding would change the [frozen measurement](../benchmarks/discovery-metrics.md).

## Decision

Use the twenty numbered sources and first ten ordered units from the seeded benchmark. Provide all links to an independent simulated reader, withhold tier labels, and join the ratings to tiers afterward. Keep one category per unit. A separate list inside the rating names the routine links in a mixed class. Preserve the original [results](../benchmarks/discovery-panel.md), including low ratings, when the product changes. The later [all-drawing review](../benchmarks/discovery-solution-protocol.md) is a separate measurement.

With `discovery:review --panel packet.json --presentation display.json`, distribute only the first file. The second records each tier 1 or 2 unit's tier, placement fold, configuration label and zero-based short-title indices. Join on drawing and position to distinguish a repeated claim in expanded details from one a solver reads on first opening results. A null index list means the full class is in view. Neither file changes goal or solution-step scoring.

## Consequences

The number of trivial statements in classes can exceed the number of trivial cards. The review covers all links, including ones behind an expansion control. A subjective rating is insufficient to remove an item. A rule that hides a fact must supply an actual derivation on the tested drawing. Develop rules from general causes and development examples only.

## Alternatives

Reading just card headings would miss redundant members. Reporting only helpful items would conceal the cost of finding them.
