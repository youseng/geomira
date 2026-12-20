# ADR-0258 • Give the discovery mutation runner time to collect coverage

## Context

[Each discovery job](0256-discovery-mutation-groups.md) first runs the full
discovery test suite with instrumentation to learn which tests cover which
mutants. Stryker 10 defaults to five minutes for that step. During a local
dry run of the six files in `discovery-incidences`, this step reached that
limit before the runner could test any of the 632 mutants. The tests
and coverage collection share a single runner process.

A separate default stopped the unchanged corpus case
`collinear(A, midpoint(B, B), B)` at five seconds. In isolation, the
Vitest run measured 8,061 ms on this machine and reported a timeout.
The [package project](../../vitest.config.ts) already runs this same
test with a 15-second hang guard under [ADR-0055](0055-package-test-timeout.md).
The [mutation test project](../../vitest.discovery.config.ts) does not
inherit that setting.

## Decision

Set `dryRunTimeoutMinutes` to 10 in
[the discovery configuration](../../stryker.discovery.json). The extra
time applies only to running the unmutated suite at startup.

Use the package project's 15-second default for individual tests in
the discovery mutation project. Explicit test timeouts still take
precedence. The same corpus case completed in 7,233 ms with its original
assertions. Keep the test selections, [per-mutant timeout](0058-cheaper-mutation-timeouts.md),
[150-minute limit](0059-cold-shard-limit-150-minutes.md), 170-minute job
limit and score gate. The [configuration checks](../../scripts/stryker-timeouts.test.ts)
cover the distinct timeouts. With both settings, the same six-file
dry run passed all 488 tests in 7 minutes and 20 seconds. This measures
startup only. The nightly workflow measures detection.

## Consequences

A stalled startup can now consume five more minutes of the same job.
A test without its own timeout can now block the runner for ten more
seconds, subject to the existing per-mutant limit. A failed test or a
timeout at startup still fails the job. The browser, search limits and
performance tests are unaffected.

## Alternatives

Reducing the initial test set would leave some covering tests unknown
when Stryker chooses tests for each mutation.
