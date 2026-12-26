# Measurements, marks and notes

A measured value changes when its inputs move. A tick or arc is a visual annotation. Construct a midpoint before giving its two halves equal marks.

[Open the altitude and midpoint](example:manual/marks). Move A sideways. H follows the perpendicular, M remains halfway from B to C and the height changes. The angle at C changes even when A moves horizontally at constant height.

![A perpendicular foot, a right-angle square, equal ticks and live measurements](../manual/marks.png 'Two ticks distinguish the halves of BC. The blue number measures AH.')

## Read a moving value

| Tool             | Pick in order                      | Equivalent definition       |
| ---------------- | ---------------------------------- | --------------------------- |
| Distance         | A, H                               | `d = dist(A, H) [show]`     |
| Angle            | A, C, B                            | `a = angle(A, C, B) [show]` |
| Ratio            | A, B, A, C                         | `k = ratio(A, B, A, C)`     |
| Area             | A, B, C                            | `s = area(A, B, C)`         |
| Power of a point | Point P and circle w, either order | `p = power(P, w)`           |

Read the result in **Objects** and use its name in another construction. The distance and angle tools can also put numbers on the drawing. In the value’s properties, toggle its display and choose **More → Decimals** from 0 to 10. Leaving it empty restores two decimals. Rounding the label leaves the number used by other constructions unchanged.

![Properties for a displayed measurement with the decimals field](../manual/decimals.png 'Increase Decimals when a small difference is hard to see. Use a claim to check the relation.')

## Choose the right quantity

- `angle(A, B, C)` is the ordinary angle at B from 0° through 180°. `dangle(A, B, C)` measures the counterclockwise turn from line BA to line BC modulo 180°. If the ordinary angle is 30°, the directed result can be 30° or 150°.
- `dist(P, line(A, B))` gives perpendicular distance. `radius(w)` returns the radius. Power is OP² − r² for a circle of center O and radius r. A negative value places P inside the circle.
- `area(abc)` uses the polygon abc. The result is unsigned. The length ratio AB/AC is undefined when A and C coincide.
- Use [Functions](functions.html) for the accepted arguments to each measurement, including cross ratios and calculations with numbers.

## Mark the diagram

For **Angle mark** and **Right-angle mark**, the second pick is the vertex. For **Segment mark**, pick the endpoints. A fourth argument in `mark_angle(A, B, C, 2)` draws two arcs. A third argument in `mark_segment(B, M, 2)` draws two ticks. The count can be 1, 2 or 3.

`mark_right(A, H, C)` requires a right angle. If a square disappears, check for a coincident point, a zero-length arm or a foot placed by eye. To investigate a relationship independently, see [Claims](claims.html).

## Add words or ink

**Text** attaches a short label to a point. For example, `t = text(H, "Foot of the altitude")` follows H. **Add Text** opens an editable box. Mix prose with formulas such as `$$AH \perp BC$$`. Drag its handle to reposition it and double-click to edit. The properties include font, size, fill and box width.

Use **Draw** for freehand ink. Choose a swatch or **Colour**, then **Width**. Drag for a stroke or tap for a dot. Undo removes the latest edit. The editor saves this ink with the file. For temporary work in a lesson, use [Present’s Pen](present.html). For a full solution with equations and figures use [Write-up](writeup.html).
