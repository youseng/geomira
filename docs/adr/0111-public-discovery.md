# ADR-0111. Discovery in Objects and the public job boundary

## Context

[ADR-0065](0065-retire-public-claim-testing.md) withdrew the search tools
along with multi-figure claim testing after the unequal-radii regression.
[ADR-0073](0073-preserve-sampling-inputs.md) repaired the sampler and
[ADR-0106](0106-discovery-result-identity.md) bound results and previews to
the original inputs. The maintainer has authorized a narrower release in the
[Olympiad discovery task](../prompts/discovery-for-olympiad-solvers.md).
Students should be able to look for relationships and explore nearby positions
where new relationships hold. Current-figure judgments must remain distinct
from the evidence collected by a search.

## Decision

1. Separate the build capability for **What is special?** (`find`) and
   **Special positions** (`hunt`) from `CLAIM_TESTING`. During development
   only the internal builds enable discovery. The change to the public
   release boundary in SPEC §§1, 15 and 16 takes effect at the release gate.
   There is no user preference, URL parameter, environment option or document
   field for either capability.
2. Keep the Claim tool and shortcut, claim test box, separate Claims tab,
   local and global tests, automatic follow-up, counterexample documents and
   branch diagnosis internal. Public discovery never subscribes to the
   test store. Current-figure results retain their own coalescing evaluator
   ([ADR-0093](0093-visible-claim-annotations.md)).
3. Start the discovery worker on the first explicit request. Only an internal
   build can warm it. The host, page fallback and worker receiver each check
   the request against the build capabilities. An unknown kind or a mismatched
   envelope cannot select a runner. In particular `discover` alone grants
   no access to `branchFix`, and the public build rejects `run` even when
   the payload describes a valid claim test. Local checks performed inside
   the finder are part of `find`.

## Consequences

A workspace without Web Workers uses the same time-sliced fallback and
cancellation protocol as before. The existing performance limits in
[ADR-0037](0037-find-on-150-objects-budget.md) still apply. Search state is
local to the open figure. The document format and saved workspace preferences
are unchanged.

## Alternatives

Enabling the existing testing capability would expose every retired action.
Hiding controls with CSS would leave the host and worker callable. A runtime
switch could accidentally restore testing when a student opened someone
else's figure. The narrower build boundary lets the existing internal
browser suite continue to exercise those paths independently.
