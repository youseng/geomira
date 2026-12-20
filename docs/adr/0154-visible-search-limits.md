# ADR-0154 • Limits in a completed or interrupted search

## Context

A cap message describes a scan that ran out of budget. It gives no
indication of the scope of a scan that finished or that the page stopped
early. On a small drawing the center and pattern limits were invisible.

## Decision

Record the configured search limits in the result of the worker or page
job. Use the same functions for the derived triangle and neighborhood
bounds as the search itself. Include the tuple and first-look bounds,
triangle and standard point counts, point comparisons, library scans,
auxiliary candidates, [ratio search](0112-ratio-chasing.md), local tests and output limit. Keep these separate
from the counts of hits and the cap sentences. The latter remain visible
on the page and unchanged in the benchmark.

Present the scope under a native **Search limits** disclosure next to
the search seed. The page gives its own time limit as the time it will
request a stop. The job can still be finishing its current step.
The text describes the maximum work allowed even on an early stop.

## Consequences

No persistent setting or document data is added. A small fixed amount of
text travels with the finder result. See the
[budget tests](../../packages/discovery/test/search-limits.test.ts),
[panel test](../../apps/web/test/discovery-limits.test.tsx) and
[phone keyboard check](../../apps/web/e2e/discovery-evidence.ts).

## Alternatives

Listing every possible limit beside the actual stops would make them
harder to find. Printing the application defaults in the interface could
misstate the job's parameters or diverge from a worker calculation.
