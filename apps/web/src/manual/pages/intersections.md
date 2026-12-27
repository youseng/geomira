# Choose an intersection

A construction can have two correct-looking crossings today. After a drag, only one may satisfy the statement. Encode the geometric condition that identifies the intended point.

## Pick one or both crossings

Move the givens after picking a crossing. If a selector names a point or line you did not intend to use, check its definition in **Objects**. A point that happens to sit on a circle now may leave it when a slider moves. Use a named common point when the construction guarantees it lies on both curves.

Use **Point** at a visible crossing to pick that particular point. Use **Intersection** and choose two curves to create all their available new common points. Existing shared points can be reused. Two independent points at the same coordinates can still have different dependencies.

If you already know one common point, choose **Intersection → Second intersection**. Pick the two curves, then the common point you already know. If your third pick is rejected, keep the curves and try the correct shared point. You can pick by name in **Objects**.

![The Second intersection card showing first curve, second curve and common point](../manual/pin.png 'The direct form other(a, b, A) takes two curves and a known intersection.')

## Use the arc midpoint

[Open the arc midpoint](example:guide/arc). Line l passes through vertex A and the incenter I. Circumcircle g also passes through A. The construction reads

```geo
D = intersect(l, g, other(A))
k = circle(D, I)
```

D is the intersection other than A. The bisector chooses the arc BC away from A even when angle BAC is obtuse. By contrast, [`arc_midpoint(g, B, C)`](circles.html#bisect-the-right-arc) always chooses the shorter arc. The equivalent direct call is `D = other(l, g, A)`. Choose one definition for D. Drag B until ABC becomes obtuse and watch the red circle through I. Check `claim DB = DI` and `claim DC = DI`. The [worked example](../guide.html#intersection) continues with a condition on BC.

![The red circle centered at the second intersection passes through B, I and C](../guide/arc.png 'Use the named common point to keep the intended branch when the picture changes.')

## Translate a condition into a selector

A selector goes at the end of the call, after the two objects. Filters narrow the candidates. A ranking chooses among the survivors. Keep reference points independent of the answer.

| Given in the statement                                          | Selector                                   |
| --------------------------------------------------------------- | ------------------------------------------ |
| Again, after P                                                  | `other(P)`                                 |
| On the same or opposite side of line l as Q                     | `same_side(Q, l)` or `opposite_side(Q, l)` |
| On the arc BC through or away from A                            | `on_arc(B, C, A)` or `on_arc(B, C, not A)` |
| Between the perpendiculars to AB through A and B                | `between(A, B)`                            |
| Inside or outside circle c                                      | `inside(c)` or `outside(c)`                |
| Nearest to or farthest from P                                   | `near(P)` or `far_from(P)`                 |
| Further along or earlier on an oriented line                    | `along(+)` or `along(-)`                   |
| On a chosen side of the ordered centers or contact construction | `orient(+)` or `orient(-)`                 |
| Fourth intersection of two conics through P, Q and R            | `other(P, Q, R)`                           |

For two circles, `orient(+)` takes the left side looking from the first center toward the second. Swapping the arguments reverses that choice. Similarly, reversing the two points in a line reverses `along(+)`. Prefer an incidence or side condition whenever the statement supplies one. See [common tangents](circles.html) for a case with four candidates.

## Diagnose a missing point

- If the statement allows an extension, replace `segment(B, C)` with `line(B, C)`. A segment clips the candidates to its endpoints.
- A bare numeric branch index cannot describe the choice. Use a [selector](language.html#selectors). If two candidates tie, change the reference or add a filter.
- At tangency two crossings can coalesce. With no surviving candidate, the row in **Objects** explains what failed. For parallel lines, the meeting point may be [at infinity](projective.html).
- For a conic and a conic or circle, up to four intersections can occur. Use known shared points or enough filters to isolate one. A conic pair has no general left-to-right ordering.
