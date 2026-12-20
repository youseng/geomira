# ADR-0253 • Count completed checks and queued retries

## Context

An independent review stopped the finder during the first local test of a
triangle with its orthocenter, centroid and circumcenter. The returned
report said one fact had been tested. No test had completed. In a separate
check, the failed collinearity of four points queued four triples. Progress
could reach “testing 5 of 1”.

## Decision

[Confirmation](../../packages/discovery/src/confirm.ts) uses the count of
completed checks as the index of the next test. Increment that count when
the check returns a decision or a reason for withholding the fact. A stop
or cancellation during the check leaves the count alone.

When a failed group adds individual tests to the queue, extend the progress
total by the number of queued parts, capped by the full allowance
including tests already completed. This total is an upper bound. Checks
may still be skipped when the construction or a new fact accounts for
a candidate.

## Consequences

This changes progress and the count reported after an interruption. It
preserves the budget, request order and sampling seeds. The
[regression](../../packages/discovery/test/confirmation-progress.test.ts)
stops the search on its first and second tests. It also forces retries
with allowances below, equal to and above the number of tests in the queue.

## Alternatives

An attempted check can be the only one a search starts. Reporting it as
complete would tell a solver that a decision had been reached.
