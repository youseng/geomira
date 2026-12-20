# ADR-0251 • Test both sides of a contact

## Context

An exact check can support a different branch at each sample. Two quick
changes of branch can then leave every sampled answer unchanged. One
[regression](../../packages/discovery/test/contact-crossing.test.ts) uses
a glider with parameter $1000u^2 - 0.001$. The selected tangent point
coincides with a known point at $u=0.072$ but moves away at $u=0$.
Both the coincidence and a parallelism passed 200 checks over the
rationals before failing over the rationals at zero. An independent
50-sample check with seed 611 also found the disagreement.

In another drawing eight sliders used only by the selector exhausted
the motion budget. The input moving the point relative to the circle
was never tried. A coincidence and an incidence slipped through.
Rewriting an intersection or rescaling a pair of homogeneous coordinates
could also change which contacts the finder checked.

## Decision

Extend [the contact challenge](0250-nearby-contacts.md) to examine the
separation of the arguments themselves. Collect the dependencies of those
arguments and the free inputs nested inside them. Exclude sibling calls
and selectors from that budget. Still evaluate **the whole claim**, with
the selector and hypotheses, at each proposed placement.

- Follow the angle of a circular glider independently of the magnitude of
  its homogeneous coordinates.
- For a point and circle, use the distance from the center minus the
  radius. For a line and circle, use the radius minus the distance from
  the line to the center. For two circles, test both limiting distances
  between centers, the sum of the radii and their absolute difference.
  At the sum, intersection and common tangents approach from opposite
  sides.
- In each of at most eight rounds, use quadratic interpolation at two
  levels, half and fifteen sixteenths of the existing length band.
  An assumption can exclude one level and allow the other. Refine near
  the closest sampled quarter when necessary. A pole at one sample
  leaves the other finite samples available.
- Try the approach to contact, including sampled minima and the middle
  of a final unresolved interval. From a point inside the band, look for
  the first separated placement on each side in the original motion.
  Start at one part in $4^8$ of that motion and double the step at most
  16 times per side. Publish the bounds in **Search limits**.

These are proposals for an ordinary evaluation. Only an actual false
answer on an admissible placement vetoes the finding. No proposal counts
toward the local tally. The kernel, its tolerances and the random streams
are unchanged. The [original controls](../../packages/discovery/test/near-contact-motion.test.ts)
include ambiguous incidences, excluded hypotheses and stable contacts.

## Consequences and alternatives

This costs more than interpolating a single point inside the band. Cache
the samples within a motion, and reuse proposed placements per named
call and search. Yield between evaluations to keep cancellation effective.

Increasing the random sample count alone can still miss an arbitrarily
short interval. Suppressing every relation involving a tangent would
also lose stable identities. The bounded search can miss other short
intervals, simultaneous changes or unsupported curves. Results describe
the positions checked.
