# ADR-0270 • Exercise both valid counts in the global claim flow

## Context

The [first deployment check after PR #69](https://github.com/youseng/geomira/actions/runs/50613110841/job/156173721262)
failed in the internal browser suite. The flow asks whether
∠BHC + ∠BAC = 180° for the orthocenter H of ABC. It expected the short
verdict for a run in which all 200 figures were valid. The global test
uses a fresh seed, and [the sampler](../SPEC.md#104-samplers) rounds
coordinates to a rational grid.

With the reported seed `3058024150`, figure 169 had the following coordinates.

| Point | x       | y       |
| ----- | ------- | ------- |
| A     | 427/256 | 507/128 |
| B     | 427/256 | 431/128 |
| C     | 741/128 | 431/128 |

AB is vertical and BC is horizontal. H coincides with B, so ∠BHC is
undefined. [The verdict](../../packages/claims/src/verdict-line.ts) must
then give the counts for the other 199 figures and say how many were
valid. Replaying the seed in a local browser reproduced the mismatch.

## Decision

Use two reproducible global runs in the [internal browser tests](../../apps/web/e2e/flows-claims.spec.ts).
Seed `12035` gives 123 true and 77 false. Keep the original assertions
and require those exact counts. The new case replays the failing seed
and requires 129 true, 70 false, one invalid and the reason for the
degeneracy. Both flows check that the counterexample opens with a
false badge.

A Playwright helper supplies the next one-word seed in the page and
immediately restores the browser source. The worker still samples,
evaluates and reports each figure. Other requests and the worker's
own randomness are unchanged.

## Consequences

The test exercises both verdicts on every run. A future sampler change
that affects these specific drawings requires reviewing the counts.
The application, public feature boundary, timeouts and sample size stay
unchanged.

## Alternatives

Accepting an optional suffix would miss an incorrect valid count or a
missing degeneracy report. Drawing another sample to replace the
right triangle would conceal a genuine degeneracy. Retrying an
uncontrolled run would leave the original failure intermittent.
