# Claims and assumptions

A claim asks whether a relation holds in the displayed figure. An assumption describes a restriction on the inputs. A construction specifies how to obtain the objects. These have different effects when a point moves.

## Follow a conjecture

[Open the arc midpoint](example:guide/arc). D is the second intersection of the angle bisector with the circumcircle. I is the incenter. Enter each line separately in the command bar.

```geo
claim DB = DI
claim DC = DI
```

Open **Objects → Claims**. Move A without collapsing the triangle. Compare the marked lengths as the drawing changes. Can you explain both equalities from the arc midpoint and the angle bisectors?

![Two True results next to a triangle with equal segments marked](../guide/facts.png 'A claim remains part of the file. Its current result follows the figure.')

## Read the result

If a check is ill-conditioned, try a larger triangle closer to the origin. Zooming in alone leaves the coordinates unchanged. For a very short chord or nearly parallel lines, move a free input until the angles are easier to distinguish and check again.

A new or changed result appears briefly on the canvas. Its row remains in **Objects**. Reopening a saved drawing restores the marks quietly. Edit or remove the corresponding `claim` line in **Text** to change the question.

| Result                    | What to check next                                                                                                                          |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| True                      | Test a different configuration. Identify which givens force the relation.                                                                   |
| False                     | Compare the marks. Check the order of the vertices and the selected intersections before looking for a counterexample.                      |
| Undefined                 | Read the reason and inspect the first missing input. Two coincident points can leave an angle or a line undefined.                          |
| Conditions no longer hold | A numerical placement in an archive example failed its check. Read **See conditions** and use **Snap back** to restore the affected inputs. |

The verdict describes this configuration. The [Discovery](discover.html) sample count is a separate result. When a claim supplies marks, they follow the geometry into diagram exports. Matching ticks, angle arcs and a dashed circle for a cyclic claim help you locate the relation even if its value changes.

## Recover a contest position

[Open ISL 2007 G3](../#examples/isl-2007-g3) and move Q. The problem requires ∠AQD = ∠CQB. Geomira pauses the goal while this premise fails. Expand **See conditions** to read the equality. Choose **Snap back** once. Undo returns to the position you were experimenting with.

![A failed angle condition on Q, a paused goal in Objects and the Snap back button](../manual/move-conditions.png 'A changed premise needs attention before the conclusion can be interpreted.')

Snap back uses the last valid inputs it can recover. After reopening a file it can use the original archive positions. The check reads the recorded placements, including multiple Move commands. Keep the caption and Move comments if you want this behavior in a copy. Writing, style changes and unrelated objects stay in place.

If input names or definitions have changed, read the diagnostic in **Objects** or **See conditions**. Check locks, repair the construction or explore a new placement using [Move such that](conditions.html). You still need to check unrecorded hypotheses such as side and order. Claims you add independently keep their own results.

## State the relation precisely

| Question                                               | Try                                                                    |
| ------------------------------------------------------ | ---------------------------------------------------------------------- |
| Do four points lie on one circle?                      | `claim ABCD cyclic`                                                    |
| Are three lines concurrent?                            | `claim concurrent(l, m, n)`                                            |
| Are two ordinary angles equal?                         | `claim angle ABC = angle DEF`                                          |
| Are the directed angles equal modulo 180°?             | `claim ∡ABC = ∡DEF`                                                    |
| Does a length product agree?                           | `claim AB·CD = EF·GH`                                                  |
| Is the order of the corresponding vertices consistent? | `claim similar_direct(ABC, DEF)` or `claim similar_opposite(ABC, DEF)` |

Try [lengths and cross ratios](example:benchmarks/manual-ratios). Change `AB/AE = 3` to `AB/AE = 4`. Then try [similarity and congruence](example:benchmarks/manual-triangles) and swap H and J in `similar_opposite(ABC, GHJ)`. Use the [full list of claim forms](language.html#claims) for tangencies, harmonic ranges, conics and other relations.

## Check three relations on one triangle

[Open a fresh triangle](example:manual/triangle). Append this block in **Text** and choose **Apply text**. Drag A and check the midline, Euler line and incenter relations.

```geo
M = midpoint(AB)
N = midpoint(AC)
G = CM ∩ BN
O = circumcenter(ABC)
H = orthocenter(ABC)
I = incenter(ABC)
claim MN || BC
claim OH = 3OG
claim ∠BIC = 90° + ∠BAC/2
```

The medians CM and BN meet at G. The symbol `∩` takes the intersection of the two lines. For two possible answers, name both points or [choose a branch](intersections.html). Type `||` for parallel. In a length equality, `3OG` means three times the distance OG. In a calculation you can use `k = 3OG` for `k = 3 * dist(O, G)`.

The last line uses ordinary angles between 0° and 180°. You can also type `claim angle BIC = 90 + angle BAC/2` or `claim 2∠BIC = 180° + ∠BAC`. The two sides may each have up to two terms. Use two angles in total with nonzero numerical factors. A collapsed arm makes the result undefined. For equality modulo 180°, use the directed symbol `∡`.

## Record a hypothesis

Write an open condition such as `assume acute(A, B, C)`, `assume H inside polygon(A, B, C)` or `assume AB < AC`. Other choices include scalene, convex, in order, greater than and unequal. See [Assumptions](language.html#assumptions) for syntax.

An assumption leaves the point draggable. The numerical placement search checks the hypotheses when testing a candidate. To require equality, construct the relation. For example, put A on the perpendicular bisector of BC to keep AB = AC. Equality, ≤ and ≥ are unavailable as assumptions.
