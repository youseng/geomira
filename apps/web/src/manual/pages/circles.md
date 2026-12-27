# Circles, tangents and conics

The **Circle**, **Conic**, **Triangle circles** and **Tangent** buttons cover constructions from a single arc to a common tangent of two conics. The key decision is what should stay fixed when an input moves.

## Choose how to define the curve

| Use                                          | Definition                                           |
| -------------------------------------------- | ---------------------------------------------------- |
| Center O through a point A                   | `w = circle(O, A)`                                   |
| Center O with radius AB                      | `w = circle(O, dist(A, B))`                          |
| Through three points                         | `w = circle(A, B, C)` or `w = circumcircle(A, B, C)` |
| Diameter AB                                  | `w = diameter_circle(A, B)`                          |
| From A through B to C                        | `w = arc(A, B, C)`                                   |
| Circle or line through three distinct points | `w = cline(A, B, C)`                                 |
| Through five points                          | `k = conic(A, B, C, D, E)`                           |

Use `cline` if the three points can become collinear and you want a line in that case. A five-point conic needs five distinct points with no three on one line. Add a glider with **Point on object** on a circle or use `X = on(w, 60)` for a starting angle in degrees. See [on](functions.html#fn-on) for the two-parameter forms.

## Bisect the right arc

[Open two midpoints of AB](example:manual/arc-halves). Pick **Circles → Arc midpoint** (`|`) and click the circle c and the endpoints A and B. M is halfway along the shorter arc. To choose the other arc, first use **Arc (3 points)** to draw the arc from A through P to B. Then click that arc once with **Arc midpoint**.

```geo
M = arc_midpoint(c, A, B)
N = arc_midpoint(c, A, B, P)
```

![Two equal chords from M below AB and two longer equal chords from N above AB](../manual/arc-halves.png 'Move orange P across A or B along the circle. N follows the arc containing P. M follows the shorter arc.')

- If AB is a diameter, supply P to choose a semicircle. P must lie on the circle and be distinct from both endpoints. For a full circle the two endpoints must also be distinct.
- For a previously drawn circular arc a, enter `N = arc_midpoint(a)`. To define the circle and choose the arc in one step, enter `N = arc_midpoint(A, P, B)`. Here the middle argument is the point the arc passes through.
- For a triangle problem that specifies the arc BC **away from A**, [use the second intersection of AI](intersections.html#use-the-arc-midpoint). The desired arc can be the longer one. Search **Both arc midpoints** for the two intersections of the perpendicular bisector with the circle.

Arc midpoint works on circles and circular arcs. A general conic has no such tool.

## Draw a conic from its foci

[Open the confocal pair](example:manual/confocal). Choose **Circles → Ellipse** (`)`) and pick F, G and P. Choose **Hyperbola** (`>`) and pick the same three points. Both branches appear even though only one contains P.

```geo
e = ellipse(F, G, P)
h = hyperbola(F, G, P)
t = tangent(P, e)
u = tangent(P, h)
claim perpendicular(t, u)
```

![Blue ellipse and teal hyperbola sharing F and G with perpendicular tangents at P](../manual/confocal.png 'Drag P and watch the right-angle mark. The two tangents bisect the angles between the focal lines.')

On the ellipse, XF + XG is constant. On the hyperbola, the absolute difference of XF and XG is constant. Drag P onto the perpendicular bisector of FG and the difference becomes zero. The hyperbola then disappears. It also degenerates at a focus or on an exterior ray of FG. The ellipse degenerates on the segment FG. Coincident foci and a distinct P give a circular ellipse.

## Use a focus and directrix

[Open the equal-distance construction](example:manual/parabola). Choose **Circles → Parabola** (`<`) and select F and l in either order. A segment or ray supplies its entire supporting line. Keep F off that line.

```geo
q = parabola(F, l)
V = on(q, 1, 0)
P = on(q, 2, 1)
H = foot(P, l)
claim PF = PH
```

![A point P on a parabola joined to focus F and to its perpendicular foot H on the directrix](../manual/parabola.png 'V is the vertex. Drag P along the parabola or tilt the directrix by moving B. The ticks mark the two equal distances.')

## Recover the foci

Search **focus** or **foci**, or use **Circles → Focus** (`&`). Pick a curve once. Geomira selects the named defining foci when available. On a five-point ellipse or hyperbola it constructs both foci in one undo step. A parabola has one focus. For a circle you get its center.

For a noncircular ellipse or hyperbola in Text, write `F = foci(k, near(A))` and `G = foci(k, other(F))`. Choose A closer to one focus than the other. Use `conic_center(k)` for the center. A parabola has its center at infinity along the axis. Use `foci(c)` directly on a circle c.

## Radical axes and centers of similitude

For circles u and v, choose **Tangent → Radical axis** or use `r = radical_axis(u, v)`. Points of r have equal powers to the circles, even when the circles have no real intersection. For three circles try `R = radical_center(u, v, w)`. A unique finite radical center needs independent axes. Concentric circles do not determine a unique radical axis.

**Exsimilicenter** and **Insimilicenter** give the external and internal homothety centers. The corresponding commands are `exsimilicenter(u, v)` and `insimilicenter(u, v)`. For equal radii the external center lies at infinity in the direction of the centers. Pick it in **Objects**.

## Choose tangents

**Tangent** accepts a point and a curve in either order, or two curves. For two circles there can be four common tangents. For an external point and a circle there are two. An interior point of a circle has no real tangent.

| You need                                       | Enter                                          |
| ---------------------------------------------- | ---------------------------------------------- |
| The tangent at P on w                          | `t = tangent(P, w)`                            |
| One tangent from P to w                        | `t = tangent_from(P, w, orient(+))`            |
| Its contact point on w                         | `T = tangent_point(P, w, orient(+))`           |
| One external common tangent of circles u and v | `t = tangent(u, v, along(-), orient(+))`       |
| Its contact on the first circle                | `T = tangent_point(u, v, along(-), orient(+))` |

For a pair of circles, `along(-)` selects the external pair and `along(+)` selects the internal pair. The sign in `orient` distinguishes sides of the line of centers. The selector refers to the contact point on the first curve. For general conics, use geometric [filters](intersections.html) to single out a contact.

## Construct a chord of contact

[Open the chord of contact](example:manual/contacts). The ellipse k passes through five given points. P is outside. U and V are its two tangent contacts. The purple line is defined independently as the [polar of P](projective.html).

```geo
k = conic(A, B, C, D, E)
U = tangent_point(P, k, orient(+))
V = tangent_point(P, k, orient(-))
p = polar(P, k)
claim on(U, p)
claim on(V, p)
```

![Two tangents from P touch an ellipse at U and V and a purple polar passes through them](../manual/contacts.png 'Drag P into the ellipse. The real contacts disappear while the polar can still be constructed.')

To change the way a conic looks while preserving incidences, try [conic_to_circle](functions.html#fn-conic_to_circle). The first defining point determines the contact of the image circle.
