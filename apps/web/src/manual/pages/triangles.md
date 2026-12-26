# Triangle geometry

Most triangle tools take the three vertices directly. The first vertex matters for an excircle or a symmedian. The **middle** point is the vertex of an angle. Try these on [triangle ABC](example:manual/triangle).

## Start with the right triangle shape

In an empty command bar, enter `A B C acute` for an acute scalene starting triangle. `A B C right` puts the right angle at A. `A B C isosceles` makes AB and AC equal. Change the order to choose another vertex. Existing vertices keep their coordinates. Check **Text** for the actual dependencies before assuming a later drag will keep a relation.

## Centers and circles

Open **Triangle** and pick A, B, C, or enter one of these definitions. The center and the circle are separate objects. Use `O = center(w)` when you already have a circle w.

| Goal                | Center                          | Circle                          |
| ------------------- | ------------------------------- | ------------------------------- |
| Circumcircle        | `O = circumcenter(A, B, C)`     | `w = circumcircle(A, B, C)`     |
| Incircle            | `I = incenter(A, B, C)`         | `i = incircle(A, B, C)`         |
| Excircle opposite A | `I_a = excenter(A, B, C)`       | `i_a = excircle(A, B, C)`       |
| Nine-point circle   | `N = ninepoint_center(A, B, C)` | `n = ninepoint_circle(A, B, C)` |

Use `G = centroid(A, B, C)` and `H = orthocenter(A, B, C)` for the intersections of the medians and altitudes. **Find a tool → Euler line** walks through O, H and their join. For the Fermat point, Spieker center and other named or numbered constructions, see [Kimberling centers](kimberling.html).

## Bisectors and isogonal conjugates

For the angle at A, pick B, A, C in that order with **Angle bisector** or **External bisector**. In text use `bisector(B, A, C)` or `ext_bisector(B, A, C)`. The A-symmedian, by contrast, is `symmedian(A, B, C)`.

[Open the median and symmedian](example:manual/symmedian). M is the midpoint of BC and G the centroid. The blue line segment is AM. Construct the isogonal conjugate of G with **Isogonal conjugate**, picking G before A, B, C. Then construct the A-symmedian independently.

```geo
M = midpoint(B, C)
G = centroid(A, B, C)
K = isogonal(G, A, B, C)
m = segment(A, M)
s = symmedian(A, B, C)
D = intersect(s, line(B, C))
b = bisector(B, A, C)
claim on(K, s)
claim angle BAM = angle DAC
```

![The median and symmedian on either side of the dashed angle bisector with two checks in Objects](../manual/symmedian.png 'The isogonal image of the centroid is the symmedian point K, also called the Lemoine point.')

Drag C and compare BD/DC with the square of AB/AC using [measurements](measure.html). The two values should track each other. For K alone use `K = symmedian_point(A, B, C)`, search for `Lemoine` or enter `X(6)` in tool search.

## Build common auxiliaries

- For the altitude from A, use `F = foot(A, B, C)`. F lies on the full line even when the triangle is obtuse.
- Use `M = divide(B, C, 1/2)` for the midpoint, `divide(B, C, 1/3)` for a trisection point and `divide(B, C, 2)` for the reflection of B in C.
- For a single [arc midpoint](circles.html#bisect-the-right-arc), specify the circle and both endpoints. Add a point on the arc to choose a semicircle or the longer arc.
- Search for [Median, Altitude, Both arc midpoints, Antipode, Midline, Medial triangle, Orthic triangle, Simson line or Miquel point](palette.html#recipes). For a reusable construction, see [My tools](custom.html).
- To exchange B and C, inspect the [√(bc) inversion](inversion.html). To exchange all three vertices with their altitude feet, see **Orthocenter inversion** on the same page.
