# ADR-0324 Local scale for circle contacts and claims

## Context

A unit circle through A and its 0.1° rotation B has a short chord AB. Adding
an unrelated hidden point at (4, 0) made the two intersections coincide at
the chord midpoint. The editor then called the chord tangent. Constructing
the same hidden point by homothety preserved the endpoints. Only the free
point enlarged the drawing scale.

Two unit circles with centres 2.5 units apart also acquired a spurious
intersection when a free point was added at (10000000, 0). A numeric
tangency claim after rotating the second centre disagreed with the exact
answer on the original pair.

In the example library, a point at 10000 times the drawing diameter made
41 true claims undefined. It enlarged the perturbations, made distinct
points appear coincident and zeroed a nonzero inversion power in the
2023 TSTST P6 figure.

## Decision

Amend the circle contact rules in ADR-0006, ADR-0027 and ADR-0045.
Use the smaller of the drawing scale and the radii involved when comparing
a circular gap with EPS and BAND in floating point. This applies to point
incidence on a circle, line and circle crossings, pairs of circles, tangents
from a point and common tangents. Preserve the existing double point inside
the local band and the special treatment of nearly coincident circles.
For internal contact, use the midpoint of the two facing points. The
radical axis can miss both circles by more than the band when their radii
are close. Keep the radical axis for external contact.
Keep exact field decisions and the drawing scale for determining whether
the input objects are defined.

After computing the intersection candidates, check each against both
supports before choosing a branch. A large coordinate offset can round a
candidate off its support. If a candidate misses the local band, report an
ambiguous crossing. Silently discarding one candidate could select the
wrong branch. The standalone other tool and the other(P) selector bypass
the square root calculation. Apply the same check to their computed
points. Asymptote uses the same local limits for line and circle pairs
in both export modes.

For each claim, use its dependency closure, including hidden dependencies,
to determine the nondegeneracy thresholds, coordinate resolution and
residual units. Perturb only the inputs in that closure at its own scale.
The exact checks, sample count and tolerance constants stay the same.
Keep evaluating the constructions with the canvas context so the claim
cannot use a different branch from the one drawn.

For the float value of power(P, c), retain the diameter of the union of P
and the circle. This is the larger of the circle diameter and its radius
plus the distance from P to its centre. Cap the length scale of the zero
power test for inversion at this diameter, retaining the unit floor of
SPEC §3.1. The preset inversion_swap and its expansion using the diameter
circle have identical power checks. Literal powers keep their exact test.

## Alternatives

Ignoring hidden points would make correctness depend on visibility.
Using only the radius could widen the tolerance of a large derived circle.
Changing the global scale would alter unrelated tools and selector rules.

## Consequences and checks

- `local-circle-claims.test.ts` compares the two operand orders, the
  alternate crossing selected by a known point, unit changes and the
  rotated circle pair. `local-circle-intersections.test.ts` checks a hidden
  point, a large derived circle and translated crossings by both square
  roots and known points.
- `selectors.band.test.ts` and `laws/l11-continuity.test.ts` used the
  whole drawing to predict contact. Keep the original probes and add
  samples around the tighter local limits. The continuity bound uses
  the half chord at that local limit.
- `asy-near-tangent.test.ts` follows the updated helpers and checks that
  close, distinct crossings stay separate. The standalone and AoPS
  snapshots for fixture-constructions, incenter-excenter and miquel
  change only in the helper code.
- In `metric-precision.test.ts`, the 1.00002 length comparison from
  ADR-0319 now stays false when a distant point is added. A mixed-scale
  claim that references the distant point still abstains near degeneracy.
- `local-inversion.test.ts` checks a nonzero power, the expanded expression
  and an exact zero.
- The library check adds an unrelated hidden point at 4, 10, 100, 1000
  and 10000 times the scale of each of the 1517 examples. All 7585 runs
  preserve claim verdicts, point locations and defined objects.
- Other construction degeneracy checks and the finder's shared screen
  use the drawing scale. Extremely disparate sizes can still make a
  judgement unavailable.

## Compatibility checks

The near-tangent export fixture places a circle of radius 5 at the origin
and a circle of radius 4.0000001 at (0, 1). For their internal contact V,
the old radical axis gave y = 4.9999996. This misses the second support
by about 0.0000005, outside its local band of about 0.0000004. The facing
points are at 5 and 5.0000001. Their midpoint at 5.00000005 misses each
support by just 0.00000005. Update this one ordinate in the Run 16a and
16b baselines and exercise both operand orders in the kernel.

The incidence module exposes `circleGapSign` to the claim evaluator and
`countFromGap` and `crossingIssue` to the construction tools. Record the
names in the exact surface check. Move the nightly mutation split after
`inversionSwap` to match its new line number, keeping every statement
in exactly one shard.

## Discovery contact probes

Apply the same radius cap to both interpolation levels and the band
classification in the contact search of ADR-0251. The sum and difference
of the radii still locate the two possible contacts. Using the drawing
band to choose probes can jump over a narrow interval where the kernel
returns a double point. For the diameter construction in
`contact-crossing.test.ts`, all 200 ordinary trials passed, yet the
radius comparison failed near contact. The corrected search finds the
disagreement and reports the contact as unresolved.

Keep both original probes and test the numerical verdict on either side
of the local limits. In that test, the tangent parameter t gives
|OA| = 3√(1 + t²).

- At t = 0.0004, both the polar and diameter constructions have a gap
  of about 0.00000024. The polar still merges at a band of 0.0000003.
  The diameter circle has radius |OA|/2, so its band is about
  0.00000015. Its two crossings are resolved and lie on the circle.
- At t = 0.00031, both common tangent families use a band of 0.00000015.
  The gap for `along(+)` is about 0.000000216 and its contact points
  separate. The gap for `along(−)` is about 0.000000072 and the contact
  points still merge.

The added probes retain a failing radius comparison in the merged band
and a passing one on the separated side for all four constructions. The
motion budget and the requirement for an actual counterexample on an
admissible drawing are unchanged.
