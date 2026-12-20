# ADR-0256 • Divide the discovery mutation tests by file group

## Context

The [nightly](../../.github/workflows/nightly.yml) mutates all discovery
source files except the package entry point. An unlisted file goes into
the last job. The [size rule](0059-cold-shard-limit-150-minutes.md)
allows Stryker 150 minutes per job. At the base of this work the
[last job](https://github.com/youseng/geomira/actions/runs/50474001952/job/155741361319)
instrumented nine files with 1,326 mutants and took 63 minutes.

On the new code the same job would have taken 115 files with 17,877
mutants. That would put most of the discovery work into one job.
The counts below come from instrumenting the source with the locked
Stryker 10.0.0 instrumenter. Each count includes generated mutants
before the type checker, coverage analysis or incremental filtering.
Runtime also depends on which tests exercise a mutation.

| Source                | Layout   | Jobs for discovery | Files | Mutants | Largest job | Last job |
| --------------------- | -------- | ------------------ | ----- | ------- | ----------- | -------- |
| `247868d`             | Previous | 14                 | 38    | 7,167   | 1,326       | 1,326    |
| `ffee5fa`             | Previous | 14                 | 144   | 25,405  | 17,877      | 17,877   |
| Same discovery source | Revised  | 49                 | 144   | 25,405  | 632         | 395      |
| `fa1e598` with Reim   | Revised  | 49                 | 145   | 25,529  | 632         | 516      |

## Decision

Keep all previous job identifiers. Separate the files of the positions,
angle, map and scan groups that grew the most. Give the new triangle,
incidence, measurement and ranking code named groups in the
[file table](../../scripts/mutation-groups.ts). Leave the catch-all glob
in place for new files.

The [partition tests](../../scripts/mutation-discovery.test.ts) require
each source file to be owned and scored exactly once. The updated
inventory pins all 49 job identifiers and the absence of parent caches.
An additional test checks six representative files, a hypothetical new
file and the entry point. The [score gate](../../scripts/mutation-summary.ts)
still requires every report and 75% detection across discovery.
The test selection, per-mutant timeout, job limits and workflow triggers
stay the same.

## Consequences

The matrix has 65 jobs across all packages, up from 30. More jobs repeat
the initial test run and compete for runner slots. Each saves its own
incremental results. Changing the grouping leaves the shipped application
and the drawing benchmarks unchanged.

To check a group, take its comma-separated `mutate` entry from
`pnpm exec tsx scripts/mutation-shards.ts` and use it as `FILES` below.

```sh
pnpm exec stryker run stryker.discovery.json --mutate "$FILES" --dryRunOnly
```

This checks the initial test run and reports the instrumentation count.
Only a full mutation run measures detection and actual job duration.

## Alternatives

Increasing the overall time limit would leave most of the work in a
single job. Excluding new files or the most expensive tests would lose
coverage. File groups keep the same set of mutations and allow the
nightly to schedule independent work.
