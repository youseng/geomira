# ADR-0173 • Configurations and identifications behind length equalities

## Context

Adding similarity rows can shorten a derivation after a checked length
class enters the display. The equality of two segments may then be
assigned to an angle relation without showing the symmetry in the
figure. An identification of a midpoint may disappear under a much
larger set of equal lengths.

## Decision

Use the following additional explanations at ranking time. Both take a
statement that has already passed its own local check. They consume no
extra test allowance. Results count against the ordinary display limit.
An interrupted ranking stops searching for both.

### Parallel chords

Let XY and UV be distinct parallel chords of one circle. Require four
distinct finite marks and a proper circle. Reflection in the diameter
normal to both chords swaps X and Y and swaps U and V. Hence XU = YV and
XV = YU. If XU and YV meet at a finite point D apart from the four marks,
then D is fixed under that reflection. Hence DX = DY and DU = DV. The
other pairing is identical after swapping U and V. This argument does
not require that D lie between the endpoints of either segment.

For a single checked length equality, look for these two pairings of
the given marks, or for the other chord through the two secants. In the
latter case use at most the first 30 marks on a common circle, the same
limit as for the angle rows. Read the direction, membership, line
identities and aliases from the current closure. Require D off both
chord lines and two distinct secants. The [configuration](../../packages/discovery/src/parallel-chords.ts)
goes in a fold after the displayed premises. Omit this route if one
of its premises belongs to another fold. It cannot supply a reason for
an entire class when it accounts for only one link.

### Identified midpoint

Retain a checked M = midpoint(X, Y) as a tier 3 identification when
the derivation uses a displayed class with at least two links containing
both MX and MY. The individual identification keeps its full derivation
and actual parents. Require a class of unit length equalities and
exclude hypotheses inside a fold. This is a display decision. The
ordinary derivation still has to establish the midpoint. Equal distances
alone do not imply collinearity.

## Consequences

[Tests](../../packages/discovery/test/parallel-chords.test.ts) check both
types of intersection and both pairings over 48 seeded rational figures,
including the exact values of the hypotheses and all four conclusions.
They exercise missing incidences, a collapsed chord, parallel secants,
wrong scales, an omitted parent, limits, a mixed class and a fold.

## Alternatives

Keeping the first expensive explanation would miss a shorter one.
Showing all consequences of a checked class would add its routine
transitive equalities to the result list. The two decisions above
preserve the geometric meaning while leaving those equalities in
the inspector.
