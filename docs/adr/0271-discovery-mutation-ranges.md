# ADR-0271 • Split long discovery mutation jobs into smaller ranges

## Context

The [nightly on `7d9ee1f`](https://github.com/youseng/geomira/actions/runs/50613110828) exercised the
[49 discovery jobs](0256-discovery-mutation-groups.md) after the search changes.
The jobs below passed their initial test run but reached the
[150-minute limit](0059-cold-shard-limit-150-minutes.md) before producing
a report. Exit code 124 comes from the job's `timeout` command.
The [aggregate job](https://github.com/youseng/geomira/actions/runs/50613110828/job/156289008174)
failed because all 17 of these reports were missing. The last progress line
counts planned changes for this run after any reuse of cached results.

| Job                                                                                                     | Last reported progress | New parts |
| ------------------------------------------------------------------------------------------------------- | ---------------------: | --------: |
| [discovery-angle-closure](https://github.com/youseng/geomira/actions/runs/50613110828/job/156173893297) |              538 / 574 |         4 |
| [discovery-angle-lattice](https://github.com/youseng/geomira/actions/runs/50613110828/job/156173893197) |              549 / 652 |         4 |
| [discovery-angle-sources](https://github.com/youseng/geomira/actions/runs/50613110828/job/156173893411) |              458 / 607 |         4 |
| [discovery-aux-search](https://github.com/youseng/geomira/actions/runs/50613110828/job/156173893285)    |              387 / 539 |         6 |
| [discovery-d](https://github.com/youseng/geomira/actions/runs/50613110828/job/156173893284)             |              344 / 489 |         4 |
| [discovery-i](https://github.com/youseng/geomira/actions/runs/50613110828/job/156173893250)             |              378 / 462 |         4 |
| [discovery-j](https://github.com/youseng/geomira/actions/runs/50613110828/job/156173893236)             |              496 / 523 |         4 |
| [discovery-l](https://github.com/youseng/geomira/actions/runs/50613110828/job/156173893187)             |              404 / 548 |         5 |
| [discovery-lattice](https://github.com/youseng/geomira/actions/runs/50613110828/job/156173893289)       |              500 / 749 |         6 |
| [discovery-mapping](https://github.com/youseng/geomira/actions/runs/50613110828/job/156173893288)       |              526 / 603 |         4 |
| [discovery-paths](https://github.com/youseng/geomira/actions/runs/50613110828/job/156173893210)         |              397 / 614 |         4 |
| [discovery-precision](https://github.com/youseng/geomira/actions/runs/50613110828/job/156173893536)     |              460 / 565 |         4 |
| [discovery-provenance](https://github.com/youseng/geomira/actions/runs/50613110828/job/156173893271)    |              420 / 486 |         4 |
| [discovery-radii](https://github.com/youseng/geomira/actions/runs/50613110828/job/156173893509)         |              572 / 586 |         3 |
| [discovery-ratio-rows](https://github.com/youseng/geomira/actions/runs/50613110828/job/156173893346)    |              444 / 489 |         4 |
| [discovery-ratios](https://github.com/youseng/geomira/actions/runs/50613110828/job/156173893237)        |              421 / 508 |         4 |
| [discovery-search](https://github.com/youseng/geomira/actions/runs/50613110828/job/156173893522)        |              340 / 528 |         6 |

Three jobs finished with less room for a cold run.
[Discovery e](https://github.com/youseng/geomira/actions/runs/50613110828/job/156173893251) took 141.8 minutes for 486 of its
503 mutations. [Discovery b](https://github.com/youseng/geomira/actions/runs/50613110828/job/156173893200) took 103.7 minutes
even with only 213 of its 438 mutations scheduled for testing.
[Discovery m](https://github.com/youseng/geomira/actions/runs/50613110828/job/156173893244) took 141.3 minutes for 275 of 379. The 150-minute budget includes startup. The three reports remain
valid. We divide b into three parts, e into two and m into four.

## Decision

Split these 20 groups into smaller jobs, using whole files where possible.
For a large file, give the inclusive last lines of the sections to
[the group builder](../../scripts/mutation-groups.ts).
The next section starts on the following line. The last covers the rest of
the file, as in the kernel. Keep functions and class members intact so a
mutation cannot straddle a cut.

The first part retains the old id. Further parts append a number and can
restore a cache from the coarser group. Each report contributes only the
mutations within its assigned paths and ranges. The [final discovery
job](../../scripts/mutation-shards.ts) excludes each assigned path once,
including files split across jobs. It still picks up a new source file.

This changes an existing test in
[mutation-discovery.test.ts](../../scripts/mutation-discovery.test.ts).
Keep the inventory of all 49 original ids. Check the expanded ids and
cache parents, then verify exactly one owner of every line, the score
reader's choice of owner and the location of cuts in the TypeScript
syntax tree. The earlier whole-file ownership assertion would reject
a complete partition of a file. The 75% package threshold, required reports,
individual test cases, timeouts and workflow triggers stay in place.

## Consequences

The [matrix](../../scripts/mutation-shards.ts) has 112 discovery jobs and
128 jobs overall. Each additional job runs startup checks and needs
a runner slot. This can increase queueing time. The limits apply to each
job separately. Only a full run can establish actual times and scores.

With Stryker 10, the unsplit package and the generated jobs instrumented
the same 26,138 mutations. We compared relative paths, operator names,
source positions including columns, replacements and multiplicities.
[Verification output](../STATUS.md#acceptance-command-output) also checks
that each mutation is scored in exactly one job. These are coverage checks
on the job definitions. The nightly evaluates the mutations.

## Alternatives

Longer job timeouts would increase the cost of rerunning a failed job.
Moving ten sets of fixtures from test collection into individual test cases
allowed more precise test selection in a local trial, but added repeated
searches to ordinary runs. The smaller jobs preserve all of those tests.
