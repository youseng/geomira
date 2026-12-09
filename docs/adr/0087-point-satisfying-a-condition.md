# ADR-0087 · Point satisfying a condition

## User interaction

The Points palette and the command bar accept the same construction. A location may be a segment, a ray, a line or a named circle. Two glued endpoints by themselves specify a segment. The default shows every isolated solution. Each point is available to later commands and tools.

```text
P lies on segment BD such that PA = PE
Q lies on segment BC such that ∠AQB = 45°
R lies on circle ω such that ∠ARB = ∠XYZ, closest to B
S such that SA = SE
```

Without a location, Geomira draws the locus and places a draggable representative at a reproducible position. With a location, a coincident solution set is highlighted. **Place P** lets the user click the desired component. Placement records the component and its relative parameter. A strict endpoint cannot be selected. **Show locus** also draws the underlying condition locus as a named construction.

## Constructions

| Condition                                | Construction                                                                                                          | Implementation difficulty |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `PA = PE`                                | Intersect the carrier with the perpendicular bisector of AE.                                                          | Low                       |
| `PA = 3`, `PA = BC`                      | Use a circle centered at A. A radius of zero produces A.                                                              | Low                       |
| `PA = 2·PB`, `PA/PB = 2`                 | Use an Apollonius circle. Ratio one gives a perpendicular bisector. Division excludes B.                              | Moderate                  |
| `∠ABP = 45°`, `∠ABP = ∠XYZ`              | Rotate the fixed ray BA to obtain the two possible rays from B.                                                       | Moderate                  |
| `∠APB = 45°`, `∠APB = ∠XYZ`              | Use the two inscribed-angle arcs on chord AB, with the endpoints excluded. Zero and straight angles have linear loci. | High                      |
| `collinear(A,P,B)`, `PA ∥ BC`, `PA ⟂ BC` | Intersect with AB or with the required line through A.                                                                | Low                       |

## Selection and identity

`closest to B` and `near(B)` rank all admissible solutions. `PB < PC` keeps every point satisfying that inequality. The existing intersection conventions `along(+)` and `along(-)` use the line direction for line–circle pairs. `orient(+)` and `orient(-)` use the oriented pair of circle centers. Ties and inapplicable selectors give an explanation.

A branch is identified by its locus component and its signed intersection on the supporting curves. Carrier bounds, excluded points and distance filters are applied after the intersections are computed. An unseen branch may claim the next available name when it first appears. An observed branch keeps its identity through clipping and tangency.

The first visible solution is labelled P. On discovering another, its label becomes P₁ and the second is labelled P₂. Earlier constructions referencing P continue to reference the first branch. Canonical document definitions record the branch keys, aliases, label state and any chosen position for ordinary save, reopen and undo.
