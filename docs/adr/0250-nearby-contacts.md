# ADR-0250 • Challenge a tangent between sampled positions

## Context

In [the construction kernel](0006-branch-selection.md) a point within the
decision band of a circle gives one contact at the midpoint of the chord
of contact. When the point lies slightly outside the circle, that midpoint
can be off the circle. The represented tangent can then give a different
angle from the limiting geometry. Changing the current drawing or taking
200 local samples does not necessarily catch a disagreement on a narrow
interval of motion.

Replay the two tangents in [the regression](../../packages/discovery/test/near-contact-motion.test.ts).
The directed angles agree in the starting picture. Moving the glider from
0.06 to 0.00031 makes the current numerical comparison fail. Earlier versions
could promote the hidden relation to a checked result on expansion. This
also occurs after central projection of a glider, where a linear change in
the parameter produces nonlinear motion.

## Decision

Add a veto to the [motion checks](0131-motion-for-every-checked-link.md)
on every checked link, including [hidden entries](../../packages/discovery/src/inspect.ts).
It applies to the point and circle forms of `tangent_from` and `tangent_point`,
including nested calls in the dependencies or in the claim itself.

For a point $P$ and a circle with center $O$ and radius $r$, let $h$ be
half the existing length band at the test placement. Search for small
positive separation by sampling $OP^2-(r+h)^2$ at the start, middle and
end of each ordinary motion of one input. A quadratic through these values
suggests interior trials. For nonlinear paths, refine a bracket or an
interior extremum, with at most eight fits per motion. Report the bound
in **Search limits**. Re-evaluate the moved drawing for every trial.

Only use a new placement where the kernel finds a positive gap in the
ambiguous part of the band. Respect every assumption. Apply the ordinary
[claim evaluation](0143-rechecking-motions.md) independently on that
placement. Withhold the link on a false verdict. An undefined value,
a rejected placement or a missed root contributes no evidence. Leave the
local tally, random seeds, independent audit, kernel rules and tolerances
unchanged.

Remember proposed motions for a named object's call at a particular
syntax path only within one run. Inline claim expressions are specific
to that link. Yield between trials so the caller can stop or cancel.

## Consequences

The numerical disagreement blocks display of the finding even if the
ideal geometric identity holds. Inspecting an affected entry explains
the unresolved contact. The extra work is confined to dependencies that
can use these tangents. A finite search can still miss a contact, especially
on a highly nonlinear path or one requiring joint motion.

## Alternatives

A larger random sample can miss the same neighborhood. Changing the
construction band would affect existing drawings. Discarding every
statement about tangents would suppress well-separated and exact cases
that the [control tests](../../packages/discovery/test/near-contact-motion.test.ts)
retain.
