# ADR-0100 · Constructed traces and line envelopes

## Context

A student studying IMO 2018 P1 can move D along AB and watch the midpoint X of FG. The useful questions include where X can go, what figure contains its path and which positions of D give a particular X. A trail of screen pixels loses this information when the figure is changed or saved. The maintainer requested a construction, inspection of several paths together, reverse lookup, shape recognition and envelopes.

## Decision

Amend SPEC §§1, 7 and 18 to introduce the reserved locus kind as `trace`, with one moving input and a sweep control. The editor stores a normal named definition. `k = trace(X, D)` uses a named glider D. `k = trace(X, P, c)` takes a named free point P and an independent path c. A line target requests its envelope. A fixed point has a singleton locus. A fixed line or a parallel family has no distinguished finite envelope. Multiple targets become separate objects in a single edit.

### Evaluation and bounds

Only the outer trace constructor binds a named input. Intermediates may be inline. Re-evaluate the changing ancestors of the target in document order, using a local value map with the driver substituted. Do not edit the document to sample it. Keep all selectors. Refuse a path depending on its driver, nested changing traces, malformed motion recipes and more than 600 changing definitions. With comparable scale and registry, a driver-only edit can reuse samples after checking the carrier, component, definition order and other dependencies. A temporary ideal or undefined target need not make the path unavailable.

The parameter runs from 0 to 1. Include the endpoints of segments and arcs and the full turn of a circle. Use the anchored conic chart where available. Infinite lines use parameters −2 to 3 in their defining direction. Rays span four direction vectors from the endpoint. Two outside rays have a break halfway. Conditional gliders keep their selected component. The source parameter stays attached to each sample.

Use adaptive subdivision with at most 297 target evaluations in the sampler, reduced to fit a budget of 22,500 changing object evaluations for long chains. Line contacts use neighbouring members of the family, with a three-evaluation allowance per contact. Retain separate strokes at missing inputs, suspected jumps and unresolved discontinuities. A run may consist of one isolated contact. Use the ordinary scene clipping, hit testing, labels and export paths. Limit the influence of samples accumulating at a pole on automatic view fitting. A synthesized SVG, TikZ or Asymptote export carries the visible numerical drawing. A saved Geomira document carries only the recipe and normal style metadata.

Near a tangent, successive lines through a fixed point can rotate so slowly that estimating the derivative introduces a small wobble. For these families, intersect two well-separated members. Use the common point only if every sampled line, including the neighbours used for differentiation, contains it within rounding error and every contact is already within the decision band. Retain the source fractions and any breaks. The [sampling tests](../../packages/kernel/test/trace-sample.test.ts) distinguish this case from a genuinely small moving envelope.

Near a cusp, a final subdivision can find an abrupt change in speed with no probes left to distinguish a smooth turn from a jump. For quadratic motion ending at rest, the first half of the time interval covers three times the distance of the second. Give bends exceeding this ratio priority over ordinary curvature. The tests check the contact formula and continuity at 90 rotations of a Simson envelope and require a break when the moving line actually switches families.

### Interaction and interpretation

- **Recognition.** Test a fixed point, line, circle and nonsingular conic, in order, with spread, conditioning and residual checks. Otherwise leave the drawing unclassified. `trace_fit(k)` is a live construction of the full fitted point, line, circle, ellipse, hyperbola or parabola. A fit can extend outside the attained set. Suggest relations to independent objects in this figure. A user may store one as an ordinary claim on the fit. This uses the current-figure annotations, without enabling the retired testing or discovery engine.
- **Reverse lookup.** Search nearby strokes separately. Refine local minima by reevaluating the construction in bounded parameter intervals. Recover a position of the moving point and offer alternative configurations when found. The slider and automatic sweep use the existing drag protocol and undo as one gesture. A free point remains free.
- **Multiple targets.** The same driver can move several targets together. Each trace has a name, colour, layer, width, dash and optional label. Drawing a batch either succeeds as a whole or leaves the input figure untouched.
- **Envelopes.** For a moving line, estimate the contact of neighbouring lines instead of drawing a dense set of lines. Nearby parallelism and cusps may reduce accuracy. A line through the feet in the Simson example gives the three-cusped envelope in the export fixture.

A point `on(k, t)` interpolates the visible strokes by source fraction with no interpolation across a gap. Use the fitted construction for ordinary intersections, perpendiculars or tangents. Apply a transformation to a target before tracing it. Arbitrary intersections and transformations of raw sampled polylines are outside this constructor's contract. The only exact trace is an independent stationary point. Changing traces return Inexact in exact fields.

### Using a fit in further constructions

The general `trace_fit(k)` may later give a circle or conic, so the existing branch rules require a selector for its intersection with a line. **Draw line** records `trace_fit(k, "line")`. Both static kind checks use that literal, which lets the Intersection tool and `intersect(h, l)` build the ordinary single intersection. The runtime checks the requested shape on every reevaluation. If it changes, the object becomes undefined until it matches again. The same rule applies to a point, circle, ellipse, hyperbola or parabola. Drawing the same shape again reuses its object. A user-defined general fit remains separate.

## Consequences and alternatives

Finite samples can miss narrow branches or small gaps. A fit is numerical evidence for exploration. The control shows a sampling warning when refinement is cut short. The editor never silently adds a supporting curve, replaces a moving definition with a cached sample or stores a claim without a user action. Symbolic elimination and arbitrary animation timelines remain separate work. A raster trail would require less evaluation but could not support geometric editing, inverse lookup or a reproducible file.

## Frozen tests and verification

Extend the registry, overload, capability, differential and export checks for the new kind. In `packages/kernel/test/cline.test.ts` the exact error for three arguments on a line lists every supported overload. Append `on(trace, number)` to that literal. The input, kind expectation and exact equality assertion stay intact. The other existing tests gain cases or dispatch branches. New kernel, editor, scene, export and Playwright suites exercise fixed points, standard curves, the IMO midpoint, a double traversal, a Simson envelope, singularities, motion, undo, file round trips and the hosted and offline builds.
