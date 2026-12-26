# Circles, tangents and conics

The **Circles** and **Two circles** groups cover constructions from a single arc to a common tangent of two conics. The key decision is what should stay fixed when an input moves.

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

## Radical axes and centers of similitude

For circles u and v, choose **Two circles → Radical axis** or use `r = radical_axis(u, v)`. Points of r have equal powers to the circles, even when the circles have no real intersection. For three circles try `R = radical_center(u, v, w)`. A unique finite radical center needs independent axes. Concentric circles do not determine a unique radical axis.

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

## Work with an ellipse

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

For a noncircular ellipse or hyperbola, choose one focus with `F = foci(k, near(A))` and the second with `G = foci(k, other(F))`. Use `conic_center(k)` for the center. A parabola has one focus and its center is at infinity along the axis. A circle’s focus is its center.

To change the way a conic looks while preserving incidences, try [conic_to_circle](functions.html#fn-conic_to_circle). The first defining point determines the contact of the image circle.
