# ADR-0104 Direct access to ISL Examples

## Context

The calculator had two ways to open a figure in More actions. Quick open listed only the smaller original collections. The searchable browser held all 178 examples. The maintainer wants one visible button labelled **ISL Examples** and direct access to the IMO Shortlist.

## Decision

Replace the overflow entries from [ADR-0078](0078-unify-workspace-toolbar.md) and [ADR-0103](0103-shortlist-examples.md) with a native button next to the Geomira logo. Open the existing browser on the Shortlist first, as the `#shortlist` link does. The collection control also offers IMO, Others and All examples. Preserve the current search and selection on reopening during a session.

Keep the text label on phones. Use the site's circle and triangle mark on narrow screens while keeping the Geomira heading accessible. Place the button before the document title to leave the draft and download notices readable. A container query keeps the year and problem number when the full contest name would be clipped. The File button retains its full accessible name. Observe the toolbar’s outer border for menu positioning. Observing its content instead can trigger a second resize in WebKit when the phone layout changes its padding.

Dismissal returns focus to the button. Completing a choice closes the dialog before the editor focuses the canvas. Browsing and loading retain [the recovery policy](0028-pre-beta-review-round-2.md).

## Consequences and alternatives

Keeping a second picker would send users to different subsets and allow a native select to change documents on a keystroke. Opening a classic example now goes through the same preview as a contest problem. The browser still works in the offline file.

Three frozen tests relied on the removed select. The shared helper in `e2e/helpers.ts` uses the visible dialog. `e2e/flows-keyboard.spec.ts` exercises typing and navigation on the new button and checks that the document stays unchanged. `test/examples-keys.test.ts` checks the rendered control and keyboard routing in place of the deleted select's event filter. The Shortlist, IMO and workspace flows check filtering, focus, reachability and touch sizes. No visual or numeric tolerance changes.
