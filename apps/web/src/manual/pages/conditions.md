# Constrain a point or move it once

Use **Point satisfying a condition** for a dependency that must survive future drags. Use **Move such that** to try a configuration by moving an existing free point. Use a [claim](claims.html) when you only want to check a relation.

## Construct a point on a side

[Open triangle ABC](example:manual/triangle). Choose **Conditions → Point satisfying a condition** or press **=**. Enter **P** in Point name, **segment BC** in Where it lies and **PA = PB** in Condition. Check **Show locus** and choose **Construct**.

![Point satisfying a condition set to P on segment BC with PA equal to PB](../manual/condition.png 'Which solutions defaults to all solutions. The optional selector can isolate a branch.')

The command bar equivalent is

```geo
P lies on segment BC such that PA = PB, show locus
```

The perpendicular bisector of AB crosses segment BC at P. In **Text**, Geomira has written definitions for the paths and the chosen member. Drag A. P follows the crossing until it leaves the segment. If the statement allows the extension, use `line BC`.

For an internal angle bisector, enter `Q on segment BC such that BQ/QC = AB/AC`, then `r = segment(A,Q)`. Drag A across the perpendicular bisector of BC. Q passes through the midpoint and keeps its name. Use the segment when you want only the internal division. The full line can have a second solution outside BC.

![Equidistant point P on BC with the perpendicular bisector of AB drawn](../manual/equidistant.png 'The path is visible because Show locus was checked. The chosen member follows the moving vertices.')

## Choose the locus and branch

You can name a segment, ray, line or circle as the carrier. Leaving the location blank creates the locus with a movable representative. If infinitely many positions satisfy the condition, choose a position on the displayed path.

| Condition                | Example                                     |
| ------------------------ | ------------------------------------------- |
| Equal or fixed distances | `PA = PB`, `PA = BC`, `PA = 3`              |
| Fixed ratio              | `PA/PB = 2`                                 |
| Ordinary angle           | `angle APB = 45` or `angle ABP = angle XYZ` |
| Direction                | `PA ∥ BC` or `PA ⟂ BC`                      |
| Incidence                | `collinear(A, P, B)`                        |

Expand **Which solutions** to keep, for example, `closest to B` or `PB < PC`. Ordered choices such as `along(+)` and `orient(-)` depend on how the objects are defined. See [intersection selectors](intersections.html). The rule remains in the document when you save it.

## Move a free point

[Open two possible vertices](example:guide/snap). Here B = (−1, 0), C = (1, 0) and M is the midpoint of AB. Find the two positions of A that make AB = AC and 2AM = 2.

1. Choose **Conditions → Move such that** or press **+**. Select the free point A.
2. Enter `AB = AC`. Choose **Add condition** and enter `2AM = 2`. You can have up to four conditions. Use **×** to remove one.
3. Choose **Plot conditions**. The figure fades so the paths stand out. Match each color and line pattern to its condition. Minimize the legend if it covers a crossing.

![Move such that with A selected and two color-coded conditions](../manual/move.png 'You can edit the conditions individually, or join them with and in the command bar.')

You can also go straight to the plot with this single command.

```geo
Move A such that AB = AC and 2AM = 2
```

![A solid perpendicular bisector and a dashed circle meet in two possible positions for A](../guide/snap.png 'Since 2AM = AB, the second condition gives a circle of radius 2 about B. The solutions are A = (0, ±√3).')

Select a crossing in **Found positions**, or click or drag near it. Choose **Snap point**. Check the reported error for each condition. **Edit conditions** returns to the form. See the [worked comparison](../guide.html#conditions).

## Understand the numerical search

The search runs over the visible region and can miss positions. Pan or zoom out before trying again. A condition that holds throughout the view may have no visible curve. Geomira checks the rebuilt drawing before accepting the placement. Snap records coordinates in one undoable edit. A later drag can break the equalities.

Snap gives a numerical approximation. Even when a measured angle rounds to 180.00°, a claim about the exact coordinates can still be false. For example, in a Simson line diagram, construct P on the circumcircle of ABC to keep the three feet collinear as you drag. To explore collinearity once with **Move such that**, try `dist(X, line(Y, Z)) = 0` with distinct Y and Z. The more specific `angle XYZ = 180` also requires Y to lie between X and Z.

The search checks all original operands. Dividing both sides by the same nonzero literal or adding the same constant to both sides cannot hide a difference in length. Write a space before the multiplication sign in `PA * PA = PB * PB`. A star attached to A can name an image point.

Try [IMO 2026 P2](../#examples/imo-2026-p2). Open the example, drag K slightly and try to restore all three angle conditions.

```geo
Move K such that angle KBA = angle ACL and angle LBK = angle LNC and angle LCK = angle BMK
```

For an incidence condition, a distance to a full line can equal zero. In [ISL 2007 G4](../#examples/isl-2007-g4), drag F slightly, then enter `Move F such that dist(F, line(D, C)) = 0 and E on w`. Choose the crossing between D and C. The line also includes both extensions.

## Vary a number

Use `k = param(1, 5, 2)` to declare a free number between 1 and 5, initially 2. Use k in later definitions, then open **Objects → Parameters**. Drag the slider or enter an exact value such as `7/3` and press **Enter**. Each drag takes one Undo. The reset arrow restores the starting value. You can also change the third argument in **Text**.

In **Present**, open **⋯ → Parameters**. Try a value and close the menu to see the whole drawing. Your changes last for this presentation. In a lesson, only unlocked parameters on visible layers appear. If the value depends on another object, change that object instead.

[IMO 2022 P4](../#examples/imo-2022-p4) uses the same parameter in rotations of opposite sign. To watch how a point or a line varies over a path, use [Trace](trace.html).
