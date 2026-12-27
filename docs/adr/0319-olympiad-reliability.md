# ADR-0319 Reliability while exploring olympiad figures

## Context

A solver should be able to move a vertex through a right angle, choose an intersection, test a relation and export the whole construction. During a release rehearsal, a later dot eight pixels from the pointer intercepted the intended vertex. A foot could also trap a vertex exactly under it. An unrelated moving point could identify a branch just because it happened to lie at the other crossing.

The checks also exposed unreliable numerical decisions and a stack overflow in the Asymptote export of USA TST 2025 P3. Its 2,025 vertices and 2,024 rounds are part of the exercise.

## Decisions

### Board input

Keep the scene's drawing order and hit list (L8). At the board, rank competing point hits by the distance from the pointer to the dot center. Preserve draw order on a tie. Keep the other slots, including curves, handles and labels. The same choice feeds the preview, hover, tap, construction tools, context menu and long press.

For a drag, only consider alternatives at the same location in world coordinates. Prefer an explicitly selected movable point there, then a movable point in hit order. An ordinary tap can still inspect the derived point. Moving a free point can separate a right-angle vertex from its two feet without hiding either one first.

The first paint of a selection now includes the tools that accept the current objects and wait for the next pick. Previously, the menu sometimes appeared after the toolbar was already visible, shifting controls while the user was reaching for them. A WebKit test caught the change between entering and leaving Present. Trial constructions that can create new objects still run after paint. Only show their results while the same figure, tool and selection remain active.

### Coincidence and incidence

Keep the selector priorities of §7. Check the response of the candidate and its witness to moving each independent input before automatically relying on incidence. Treat a literal glider parameter the same whether the carrier is written inline or named. Include free inputs inside calls and the current value of a parameter slider. Perturb a clamped endpoint from the displayed position into its permitted range. A step that only pushes against an endpoint would leave the construction untested.

Once the incidence check passes, rank competing selectors using the controls that move on the board. Perturbing every coordinate literal in a line or a five-point conic at this stage can discard a stable side witness or all the common tangents. The coordinates inside the carrier have no independent drag handle.

These are local checks. They cannot ensure that a chosen witness stays useful in a different configuration. A user-entered selector still has the meaning written in the file. For example, two points picked by their side of an auxiliary line can exchange names when the reference point crosses that line.

### Claims and assumptions

- Keep the exact rungs. A numeric verdict needs a resolvable perturbation. If adding the nominal step to a relevant point coordinate, line anchor or circle center rounds back to the same magnitude, the finder uses the ordinary exact check over the rationals where possible. This keeps the two circles of a direct spiral similarity after a large translation. Evaluate the exact drawing once, apply a fresh algebra budget to each affected candidate and keep the usual nondegeneracy, local and independent checks. If no exact decision is available, report ill-conditioning. Unaffected candidates still use the numeric screen.
- Preserve the residuals and tolerances in §3.1. Before accepting a numeric circle test, also check all three chord pairings for each quadruple against BAND. A very short chord can give small subtended angles even for three distinct collinear points and a fourth off the line. A small determinant of nearly parallel lines also needs corroboration. Intersect the pair with largest absolute sine, in coordinates local to one line, and check its distance from every line against BAND times the scale. Apply this to concurrency and the two line cross-ratio predicates. Disagreement with a positive numeric verdict gives ambiguity.
- Reduce a directed line-angle literal by whole turns as a rational before converting to doubles. Normalize each floating angle factor before multiplying the two, so the squared norm of the product cannot overflow for large ordinary arms. Exact arithmetic and the zero-arm checks stay in place.
- For strict convexity, require every other vertex to be on the same open side of the first edge, along with the existing turn and fan checks. That places the fan in a half-plane and prevents it winding twice. Consecutive signs alone can accept a star polygon.

### Small residuals and close roots

A remote free point can enlarge the perturbation used for a claim. For example, AB has length 1, AP has length 1.00002 and AT is a 60° rotation of AP. Adding an unrelated point at (5000,0) used to make the numeric comparison of AB and AT pass. For floor-only checks, withhold a positive result whose dimensionless residual exceeds BAND. For direct lengths and ratios, also require agreement to EPS relative to the mean of the two nonnegative terms. Original thresholds, the incidence and tangency bands, and the exact rungs stay in place. A borderline disagreement becomes ambiguous.

In **Move such that**, scaling both sides of an equality down, or adding the same large number to each side, could make an incorrect position pass the acceptance test in ADR-0090. Evaluate the original sides to preserve domain checks. For a common literal offset or nonzero factor, also evaluate the comparison without it. Compare two small quantities relative to the larger magnitude. Keep the absolute tolerance for a literal zero target. The plot, the accepted position and later checks of a recorded placement use the same calculation. The input text is unchanged. The search remains approximate and can miss isolated solutions.

Retain the side of a line while finding a zero distance, including after a change of units. For an ordinary angle of 0° or 180°, orient the search residual by the cross product of the two arms. This gives the solver a crossing at a straight angle. Its magnitude still comes from the requested angle. A point on the wrong extension fails the check. An optional final local correction can reach an exactly representable point such as the midpoint of (−1, 0) and (1, 0).

The preview identifies approximate coordinates. A snap records a free point, so checking the saved coordinates exactly can still reject an apparent equality. For instance, a triangle's pedal points can appear collinear to the nearest hundredth of a degree. Rounding the angle to 180° does not put the original point on the circumcircle. Keep exact decisions independent of the search and of display rounding. An alternative that treated a successful search as a new assumption could hide a false claim in the saved drawing.

For a line and a circle or two circles, the structural root count can coalesce two near-tangent crossings. If the single representative fails the tighter incidence test on a support, the conditional point reports an ambiguous crossing. Reporting no solution in that case could exclude two real roots. The kernel's structural multiplicity and selector contracts are unchanged.

### Deep exports

Use an explicit dependency stack when planning Asymptote declarations. Visit the references the expression mapper actually requests, in order, and allocate identifiers after the dependencies. A numeric fallback can stop partway through a definition. Including every reference without consulting the mapper could expose unnecessary hidden objects.

One expansion may request thousands of variations of a single helper name. The set of taken names only grows during expansion. Remember the next available search position per stem for that expansion alone. This skips the occupied prefix without changing the names or the order of the objects. The single-name API retains its behavior.

### Finding the statement in the archive

A WebKit run reached the right shortlist year but scrolled to the preceding question when the screenshots above it loaded late. Both dimensions of the screenshots were set to automatic in CSS. Three images had a combined height of zero before decoding. Reserve their size at build time using the PNG header, the width of the article and the existing height limit. Keep the natural image for zoom and the print sizing rules for paper. This also avoids pulling a reader back to a search result after they have started scrolling.

### Resizing a handout diagram

When a typeface finishes loading, the handout measures its content again. Replacing the entire preview could discard a resize handle just as the user reached it. Continue measuring all the pages. Reuse an existing figure only when both its section ID and its full DOM match the new figure. Changes to the diagram, layers, warnings, caption or size still replace it. The existing focus restoration runs after pagination.

## Alternatives

Making the touch target smaller would make small points harder to grab. Selecting any nearby movable point could move a different vertex. Replacing all selectors by an orientation can change the meaning of a construction. Raising a global tolerance can increase false positives. Raising the stack limit would still leave some devices unable to export a long chain. Dropping intermediate constructions would lose dependencies.

## Consequences and checks

- `gestures-coincident.test.ts` covers hover, menu targets, taps, tools, hidden objects and dragging a vertex away from coincident points. `choice-free-motions.test.ts` covers sliders, endpoints, inline carriers and stable witnesses.
- `translation-resolution.test.ts`, `precision-screen.test.ts`, `angle-resolution.test.ts`, `incidence-resolution.test.ts` and `convex-winding.test.ts` exercise the numerical outcomes and the assumption filter. A numeric decision is evidence in a particular figure. Very ill-conditioned figures can now have fewer available results.
- `asy-long-chain.test.ts` plans a chain of 5,000 hidden helpers and checks repeat naming across output dialects. The export still has to materialize the full figure and can be large.
- `metric-precision.test.ts`, `angle-derived-range.test.ts`, `condition-tangency.test.ts` and `move-scale.test.ts` cover the size and resolution checks. `olympiad-picking.spec.ts` uses the public palette on phones and desktops.
- `move-straight.test.ts` covers the midpoint, extensions and the two sides of a non-straight angle. `move-preview-accuracy.spec.ts` checks the warning before and after a snap. `archive-images-about-page.spec.ts` holds back the images, opens a link and then checks layout after decoding.
- `handout-reflow.spec.ts` checks the resize handle and keyboard focus when fonts finish loading. The handout export tests also resize a figure and compare the preview with the printed pages.
- No document syntax changes, new dependencies or changes to earlier tests.
