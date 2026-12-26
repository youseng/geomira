# ADR-0292 • Run both browser suites in parallel

## Context

[ADR-0236](0236-browser-job-budget.md) allowed both suites 90 minutes on a single
runner. [Run 51891016077](https://github.com/youseng/geomira/actions/runs/51891016077/job/160432214753)
needed 43.4 minutes for the public browsers and 37.6 for the internal engine, just over
83 minutes with setup. That run predated the projector and lesson tests. When the public
suite consumes most of the shared budget, the internal suite can lose its final tests and
diagnostics even when each individual case finishes in time.

## Decision

Keep the [same-revision release graph](0076-validated-release-artifacts.md) and give the
two suites separate Ubuntu jobs, each with the existing 90-minute cap. Both run on the
caller's source revision with the same base, Node and browser setup. Preserve all test
commands, workers, timeouts, retries, screenshots, coverage and performance checks.

The public job still builds, exercises, checks the bytes and uploads the single public
candidate. The internal job builds only the internal variants. Its failure report includes
its own browser and font inventory. Packaging explicitly needs verification, public
browsers, internal browsers and export compilation. A failure or cancellation in any one
blocks publication. There is no change to release permissions or deployment.

## Consequences and alternatives

Duplicating setup costs another browser install. The independent jobs can diagnose failures
on either build even if the other build fails early. Increasing the shared timeout again
would still delay internal results and let a slow public run consume their budget.
