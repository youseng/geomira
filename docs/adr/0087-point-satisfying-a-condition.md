# ADR-0087 · Point satisfying a condition

## User interaction

The Points palette and the command bar accept the same construction. A location may be a segment, a ray, a line or a named circle. Two glued endpoints by themselves specify a segment. The default shows every isolated solution. Each point is available to later commands and tools.

```text
P lies on segment BD such that PA = PE
Q lies on segment BC such that ∠AQB = 45°
R lies on circle ω such that ∠ARB = ∠XYZ, closest to B
S such that SA = SE
T lies on line BC such that angle ATB = angle ATC
```

Without a location, Geomira draws the locus and places a draggable representative at a reproducible position. With a location, a coincident solution set is highlighted. **Place P** lets the user click the desired component. Placement records the component and its relative parameter. A strict endpoint cannot be selected. **Show locus** also draws the underlying condition locus as a named construction.

The script stores an isolated or pending hosted solution as `condition_member(branch_P, "choose")`. Clicking the locus records a component and a position, for example `condition_member(branch_P, 0.37, "0")`. Automatically placed and dragged points use the shortest decimal that reads back to their computed position.

## Constructions

| Condition                                | Construction                                                                                                          | Implementation difficulty |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `PA = PE`                                | Intersect the carrier with the perpendicular bisector of AE.                                                          | Low                       |
| `PA = 3`, `PA = BC`                      | Use a circle centered at A. A radius of zero produces A.                                                              | Low                       |
| `PA = 2·PB`, `PA/PB = 2`                 | Use an Apollonius circle. Ratio one gives a perpendicular bisector. Division excludes B.                              | Moderate                  |
| `∠ABP = 45°`, `∠ABP = ∠XYZ`              | Rotate the fixed ray BA to obtain the two possible rays from B.                                                       | Moderate                  |
| `∠APB = 45°`, `∠APB = ∠XYZ`              | Use the two inscribed-angle arcs on chord AB, with the endpoints excluded. Zero and straight angles have linear loci. | High                      |
| `collinear(A,P,B)`, `PA ∥ BC`, `PA ⟂ BC` | Intersect with AB or with the required line through A.                                                                | Low                       |

Ordinary angles accept keyboard notation. For example, `angle APB = 45` uses degrees, and `angle APB = angle XYZ` compares two ordinary angles.

When a ratio is close enough to one that the Apollonius circle needs the kernel’s local equation, fitting the view uses the circle’s internal division point on AB. This keeps the reference points visible when a file opens. Other full circles contribute their whole extent.

For `angle APB = angle APC` on a segment, ray or line along BC, the open exterior rays satisfy the equality. Between B and C the only possible solution is the perpendicular foot from A. The angle endpoints A, B and C are excluded. Geomira clips these pieces to the specified carrier and distance filter. **Show locus** draws the resulting pieces for this construction. This shared-angle case has moderate implementation difficulty.

The kernel condition module exposes `componentAt` so dragging and saved placements resolve the same component key. It also exposes `sharedAngleHost` so the language reports an unsupported carrier before adding the construction, using the same diagnostic as reevaluation.

The language builder, placement button and editor use `positionLiteral` from the same module to store a generated locus position as a decimal literal.

## Selection and identity

`closest to B` and `near(B)` rank all admissible solutions. `PB < PC` keeps every point satisfying that inequality. The existing intersection conventions `along(+)` and `along(-)` use the line direction for line–circle pairs. `orient(+)` and `orient(-)` use the oriented pair of circle centers. Ties and inapplicable selectors give an explanation.

A branch is identified by its locus component and its signed intersection on the supporting curves. Carrier bounds, excluded points and distance filters are applied after the intersections are computed. An unseen branch may claim the next available name when it first appears. An observed branch keeps its identity through clipping and tangency.

The first visible solution is labelled P. On discovering another, its label becomes P₁ and the second is labelled P₂. Earlier constructions referencing P continue to reference the first branch. Canonical document definitions record the branch keys, aliases, label state and any chosen position for ordinary save, reopen and undo.
