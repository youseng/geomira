# Projective geometry

Projective points and lines can be used in the same construction as ordinary ones. When a result lies at infinity, pick its name in **Objects**. A canvas dot cannot represent that direction.

## A harmonic range and a pencil

[Open the harmonic example](example:manual/harmonic). A, B and C are collinear. P is off their line. The following two constructions should agree on the position of D.

1. In **Projective Geometry**, choose **Harmonic conjugate (points)**. Pick A and B as the reference pair, then C. This gives D with (A, B; C, D) = −1.
2. Draw the lines a = PA, b = PB and c = PC. Choose **Harmonic conjugate (lines)**. Pick a, b, c to get d. The new line d passes through P and D.
3. Use the two **Cross ratio** tools with A, B, C, D and then a, b, c, d. Read both values in **Objects → Measurements**.

![The harmonic range ABCD and four lines through P have cross ratios of minus one in Objects](../manual/harmonic.png 'The point and line constructions are independent. Moving C along AB changes both, with the two cross ratios still equal to −1.')

For already defined A, B, C and P, the essential steps are

```geo
D = harmonic_conjugate(A, B, C)
a = line(P, A)
b = line(P, B)
c = line(P, C)
d = harmonic_conjugate(a, b, c)
x = cross_ratio(A, B, C, D)
y = cross_ratio(a, b, c, d)
claim harmonic(A, B; C, D)
claim harmonic(a, b; c, d)
```

The order matters. Geomira computes the signed cross ratio (a − c)(b − d) / ((a − d)(b − c)) on a line. Four distinct concyclic points also have a cross ratio. The lines of a pencil must be concurrent, including the case of four parallel lines.

## Work at infinity

In the example, change the parameter in `C = on(segment(A, B), 3/4)` to `1/2`. D becomes the point at infinity of AB. The harmonic line d becomes parallel to AB. Pick P and D with **Line** to draw the same parallel directly.

Use **Line at infinity** or `j = line_at_infinity()` to create that line in **Objects**. Intersect a finite line with j for its direction. Two distinct ideal points determine j. For a hyperbola, use a selector to distinguish the two real directions where it meets j.

## Poles and polars

[Open the ellipse example](example:manual/contacts). Choose **Polar** with P and the conic k, or enter `p = polar(P, k)`. **Pole** with p and k recovers P. The same operations work with a circle. The polar of a point on the curve is its tangent. For an exterior point, it joins the two contact points.

The polar of the center is the line at infinity. Conversely the pole of the line at infinity is the conic center. For a parabola that center is an ideal point.

## Make a projective map

Open **Maps → Projective map (4 → 4 points)**. Pick the four source points first, then their images in corresponding order. Each quadruple must have no three collinear. A source may be its own image. Choose **Apply transformation** for a single object or [Layer from transform](layers.html) to transform the source layer.

- `f = projective(A, B, C, D, E, F, G, H)` takes A, B, C, D to E, F, G, H.
- **Send line to infinity** gives `f = send_to_infinity(l)`. Apply it to a pair of lines meeting on l. Their images are parallel when both images are finite.
- `f = conic_to_circle(k)` maps a conic to its circle of curvature at the first defining point. It fixes that point and its tangent.
- `f = circle_to_centre(w, P)` preserves w and sends an interior point P to its center. Note the spelling of `centre` in this command.

Check incidence and cross ratios after a projective change of coordinates. Lengths, ordinary midpoints and angles can change.
