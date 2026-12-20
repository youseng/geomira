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
   **Special positions** (`hunt`) from `CLAIM_TESTING`. Both actions are
   available in hosted, PWA and single-file builds. This partially supersedes
   [ADR-0065](0065-retire-public-claim-testing.md) and the former public
   release boundary in SPEC §§1, 15 and 16 for these two jobs alone. No user
   preference, URL parameter or document field selects either capability.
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

4. Place both actions in **Objects → Claims**, immediately below the
   current-figure judgments ([ADR-0098](0098-imo-examples-and-object-claims.md)).
   Even an empty figure offers both searches. Hovering a fact or moving focus
   into it rings its objects. The stored claim appears only after an explicit
   **Add as claim**, in one undoable edit.
5. Put **Find facts** and **Find positions** in a foldable **Discover**
   group just before **Measure** in the roving palette
   ([ADR-0091](0091-palette-by-task.md)). Keeping the measurement group
   last lets the whole group fit when a phone scrolls to the final tool.
   Show the full action names in their descriptions and in tool search
   ([ADR-0089](0089-toolbar-findability.md)). These actions take no picks
   and leave the selected construction tool alone. The command bar accepts
   standalone `find`, `discover` and `hunt` commands. The same words in
   definitions are ordinary identifiers.
6. The palette, command bar and tool search open the appropriate panel,
   focus its action and reuse a running search. Tab reaches Cancel during
   a search. The start button stays in place while progress changes. Viewing
   a position focuses **Close view**. Activating it or pressing Escape there
   restores the previous focus where possible. Native dialogs retain
   exclusive keyboard control ([ADR-0068](0068-native-modal-interaction.md)).
   Phone layouts use the existing panel and tool strip
   ([ADR-0074](0074-responsive-workspace.md)).

## Verification and changes to public absence checks

The discovery-only tests exercise direct host calls, the time-sliced page
fallback, the worker receiver and the boundaries between search and test
subscriptions. They include invalid envelopes, retired jobs and sample
counts that cannot produce a local check.

The browser projects exercise both actions on the hosted page, on a PWA
after stopping its server and reloading offline, and from the single HTML
file. They cover desktop and a 390 × 664 touch viewport in Chromium, Firefox
and WebKit. Keyboard-only runs exercise the full path from entering a figure
to adding a claim, undoing it, viewing a position and opening it. Separate
pointer runs cover cancellation, visible stale controls and modal isolation.
The worker message recorder rejects retired jobs even when the same session
also completes valid searches.

The empty-claims case in `apps/web/e2e/object-claims.spec.ts` checks for
zero judgment rows and requires both search actions. The PWA fixture selects
the matching site build for each run. In `apps/web/test/public-claims-off.test.tsx`
and `apps/web/e2e/public-release.spec.ts`, the former discovery absence
assertions now require the two actions, an idle worker and no unsolicited
search results. Explicit tests and branch diagnosis remain unavailable.
`apps/web/test/public-discovery.test.ts` checks the actual release build
capabilities without a mock. In `apps/web/e2e/shortlist.spec.ts` both builds
now require the persistent actions and an empty list of verdicts when
switching to an example with no claims (ADR-0136). The generated language
guide reads the new release boundary from `packages/lang/src/docs.ts`.

The Pages smoke test in `apps/web/e2e/pages-smoke.spec.ts` opens the
Euler-line example, checks both actions and requests a search. On this
supported Chromium path the worker must load from the site, run only
`find` and return the checked collinearity inside the configuration.
Run the same test on the local release candidate and deployed page.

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
