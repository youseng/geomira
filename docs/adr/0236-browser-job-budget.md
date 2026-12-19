# ADR-0236 • Allow the two complete browser suites to finish in one CI job

## Context

[ADR-0076](0076-validated-release-artifacts.md) schedules both browser suites on the same runner. [Push run 50544459211](https://github.com/youseng/geomira/actions/runs/50544459211/job/155959390009) passed 1,371 public tests in 30.4 minutes. The shared 60-minute job expired after internal test 1,139 of 1,228. Both suites had completed on [the preceding push](https://github.com/youseng/geomira/actions/runs/50538859327). Public discovery adds coverage across delivery formats and engines.

## Decision

Allow 90 minutes for the combined [web job](../../.github/workflows/validate.yml) on slower runners. Keep both suites, every test and timeout, the device and engine matrix, performance gates, retries and screenshot limits intact. Keep the current verification and export budgets.

## Consequences

A slow run can consume up to 30 more runner minutes. Both suites and the final byte comparison still have to pass before packaging. Cancellation, timeout or any failing test still blocks publication.

## Alternatives

Separate jobs could run the suites concurrently but would duplicate setup, complicate diagnostics and require changes to the tested artifact and job dependency graph. A single adjustment preserves the release procedure.
