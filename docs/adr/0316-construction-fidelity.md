# ADR-0316 • Preserve the hypotheses of each contest diagram

## Context

We checked the 710 problem files and 637 paired lessons. A drawing can open with
every claim true and still lose an admissible configuration. For example, the
intersection of the excenter lines in USAMO 2016 P3 can lie beyond F, the two
normals used in ISL 2023 G6 can coincide, and the sign of a center's distance
from a side matters in EGMO 2018 P5 and 2023 P6. An exact slider endpoint can
also produce an undefined numeric badge when an internal noise sample leaves
the range.

## Decision

1. Preserve the statements, paper links, search entries and paired lessons.
   Change the construction when the same givens can directly determine the
   objects, including the valid exceptional positions. Keep segment, ray, arc
   and branch choices in the commands wherever possible. State the remaining
   order and nondegeneracy conditions next to the diagram.
2. Offer other cases through a Construction control in the preview. Each
   alternative in `examples/variants` is a complete portable drawing. The
   filename pairs it with one paper. Its first two comments give the option
   label and instructions. Opening uses the ordinary example path, including
   autosave protection. The preview and Write-up use the selected instructions.
   A trusted paper link still comes from the catalogue. Saving can put a command
   ahead of the labels, so recognize the matching pair of comments anywhere.
3. Keep the 31 recorded numerical placements and their existing recovery
   commands. A constrained alternative, a free trial or another branch can be
   explored separately. In a trial, check the hypothesis before interpreting a
   target. Keep solution examples separate from the original givens of a
   construction problem. A finite illustration of a universal question is
   identified as an example.
4. In the noise-floor calculation only, use the inward magnitude of the same
   normal draw at an exact slider endpoint. For displacements below BAND, cap
   it at EPS/2 to stay within the kernel's endpoint tolerance after rounding.
   This avoids the ambiguous region between EPS and BAND. Preserve larger
   displacements and the signed draws at interior points. Both live checks and
   the discovery screen use this calculation. The base figure still goes
   through the original checks, as do all exact verdicts. No tolerance or
   random stream changes.
5. Test reopening and the original hypotheses separately. Exercise inputs
   that distinguished the old and new versions. Any changed frozen expectations
   are listed in STATUS. In particular the IGO 2020 E3 endpoint pairs follow
   the booklet's y and z labels. In ISL 2006 G6 two memberships at the
   intersection of the first line with the transversal express all four
   incidences when three lines coincide. ISL 2010 G1 checks the second root
   as well. ISL 2016 G3 adds the product check for two assignments of
   the fixed base. Lesson parameter tests retain the old positions under
   the new parametrizations.
6. Test all 710 openings and every choice at five sizes after a portable
   save. For IMO 2023 P6, its Shortlist twin, and ISL 2010 G7, apply the
   archive preview's existing arc bounds to the initial presentation too.
   This changes the camera alone. The complete circles are still drawn,
   saved cameras take priority and Fit still includes every object.

## Portable construction choices

For several questions with arbitrary size, generate the same portable commands
that a reader would enter by hand. The size list stays finite and the generator
runs on demand. A saved choice has no dependency on the generator. Constrain
the closing edge explicitly when building a chain of unit sides. Make the
trial triangle independently movable. Allow arbitrary directions for unit
vectors in a half-plane and test the sum with the actual endpoints. Where the
question asks for disjoint disks, expose their controls and calculate lengths
with the chosen radii. A single fan, an ellipse or a chosen triangulation is
still one member of a larger family.

In APMO 2018
P4, enumerate coprime positive pairs (p, q) with p − q divisible by three. The
edge crossings in the triangular lattice come in time order from the integer
levels of pt, qt and (p + q)t. Color (i, j) by i − j modulo three to identify
the sides after folding. Construct each reflection in the editor. Independently
check each angle, including the final return to A.

In APMO 2023 P3 let r and s be the two adjacent lengths in a corner triangle
and c the cosine at the corner. The contact distance from that corner is
(r + s − √(r² + s² − 2rsc))/2. The drawing uses the rationalized form.
In a parallelogram, the two pairs of opposite internal bisectors give two
independent directions. Equating the incenter diagonal midpoints is equivalent
to equal contact distances at opposite corners. Solve one of these equations
for CY in terms of AZ. The difference of the other two distances increases
strictly from negative to positive as AZ increases and CY falls to zero.
Two blocks of 22 bisections keep each command within the language limits.
Recompute all four incenters from their triangles and check the midpoints.

For ISL 2020 G1 use A = (−1, 0), B = (1, 0), D = (−d, 0) and C = (0, h)
in a local frame. The ordinate divided by h gives rational expressions for
the coordinates of P, E and F in s = h². Clearing (1 + s)(1 + d²s) in
their collinearity determinant gives a quadratic in s. Evaluate the polynomial
at 0, 2 and 4 to recover its coefficients and select its positive root. The
points are then constructed again from the geometric definitions. Neither
solver uses the requested conclusion as an input.

## Angle range in IMO 2022 P4 and ISL 2022 G1

Orient the convex chain B, C, D, E counterclockwise about T, reflecting
if necessary. Write β = ∠BTC = ∠DTE, γ = ∠CTD, u = ∠TCD, v = ∠CDT.
Thus u + v = 180° − γ. Put x = β − α where α is the common angle at
B and E. The two forward cuts require x > 0. Parallelism with CD is reached
at x = u and x = v. The intersections on the two backward rays require
x < min(u, v). For example, relative to TB the directions of BA and CD
are 180° + α and 180° + β − u. The condition at E is its mirror.

For A to lie on both rays from B and E, α must also exceed the two signed
base angles of TBE. These are positive if T and A are on opposite sides
of BE, negative on the same side. Their sum is 2β − u − v. Their absolute
difference is |∠TBE − ∠TEB|. Combining both pairs of bounds gives

    k = max(|u − v|, |∠TBE − ∠TEB|)
    max(0, β − (u + v − k)/2) < α < β.

The bounds also put Q and S beyond A. For example, TQ = TB sin α / sin x.
The side test of Q against EA reduces to TB sin(γ + x) > TE sin x.
Substitute TB/TE = sin u / sin v and simplify to sin γ sin(u − x) > 0.
Interchanging u and v gives the other test. The slider interpolates the open
interval, with both exterior ray pairs still checked in the drawing. Keep
B, C, D and E convex and in their stated order around T. The method never
uses the target circle.

## Keeping line crossings visible

The incidence value and the visible stroke are checked separately. For
ISL 2015 G3 draw the full lines through AD and CQ. For ISL 2022 G5 show
the three supporting lines, including the parts outside the triangle. For
ISL 2023 G6 reuse MP and NQ all the way to the second intersections.

ISL 2015 G7 has a finite example with T = PQ ∩ RS. The alternate construction
keeps the parallel case without requiring a finite T. To see why it works,
write u, v, w, z for OU, OV, OW, OZ and let c and s be the cosine and sine
of half the crossing angle. The bisectors at P are perpendicular, so P
lies on the circle with diameter UV. Projecting U and V on OP gives
OP = uc + vs. The other three distances are OQ = wc + vs, OR = wc + zs
and OS = uc + zs. Parallelism requires OP · OS = OR · OQ. Subtracting
gives (u − w)c((u + w)c + (v + z)s) = 0. All factors except u − w are
positive. Reflecting U in O gives precisely this branch, with V and Z still
independent. AC is constructed separately and its direction checked.

## A coincidence and a shorter construction

In IGO 2022 Intermediate P5, ME and NF can coincide when AB is a diameter.
The direct similarity taking A, B to E, F sends O to a candidate T even
then. Check all three incidences separately. Taking Q off OP in the test
leaves T on both lines but off the bisector of CD. The bisector plays no
part in the construction. The chords and named lines must still exist.

CMO 2022 P5 keeps just the two unit-separated points in the exercise.
The ten-object walkthrough is still available. The separate nine-object
solution reuses two compass openings to obtain a perpendicular through B.
With A = 0 and B = 1, the circles with centers 1 and −3 and radii 3 and 5
meet on this perpendicular. The final radius 45 uses two marked points.
The squared length on the perpendicular is 45² − 2² = 2021. Counting
the baseline and the final line gives seven circles and two lines. See
Method 1 in [Mathematical Olympiad in China (2021–2022)](https://doi.org/10.1142/13614),
pp. 130–131, for the problem held in 2021.

## Consequences

The same paper can have several views of its hypotheses without adding search
duplicates or changing portable syntax. Some controls can leave the intended
domain, for example by making a triangle obtuse or putting a required
intersection at infinity. The accompanying instructions identify those limits.
A true reading at a particular position does not establish the general result.
The extra drawings add to the size of both the hosted and the offline app.

## Alternatives

Replacing every numerical placement would lose the user's ability to repeat
the recorded commands and to recover a moved drawing. Hard-coding a desired
conclusion could make the check circular. Extending all segments to lines would
allow spurious roots. Changing the kernel's ambiguity band would affect unrelated
geometry. Keeping the ordinary diagrams alongside explicit choices lets a reader
inspect each hypothesis and the intended conclusion independently.
