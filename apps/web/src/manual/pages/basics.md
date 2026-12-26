# Basics

Start with a triangle inscribed in a semicircle. A and B will be free, M will be fixed by A and B, and C will slide on the circle. These three kinds of point behave differently when you drag them.

## Make a drawing

[Open the editor](../) and use the document name at the top left to start a new document. On a computer, the tools are on the left. On a [phone](phone.html), look below the drawing. Choose **Show names** on desktop if you prefer labels to icons.

1. Choose **Point** and click two empty places for A and B. Use **Midpoint** and pick A and B. Call the new point M. You can rename a point in [Properties](objects.html).
2. Choose **Circle (center, point)**. Pick M first and A second. Equivalently, **Circle on a diameter** takes the two endpoints A and B.
3. Choose **Point on object** and pick the upper part of the circle. Call that point C. Choose **Polygon**, pick A, B and C in order and click A again or press **Enter**.
4. Switch to **Move**. Drag C around the circle. Then drag B. The circle changes size and M stays halfway between A and B.

[Open the finished triangle](example:manual/diameter). In this copy, the [claim](claims.html) `∠ACB = 90°` is already entered. Drag C near A. What happens if C coincides with A?

![Triangle ABC on diameter AB with a live angle check in Objects](../manual/diameter.png 'A and B are free. The definition on(w, 64) starts C at 64 degrees on the circle w.')

## Enter the same drawing as text

On a fresh canvas, open **Text**, paste this block below the document metadata and choose **Apply text**. Press **0** to fit. Use the command bar for one new definition at a time.

```geo
A = (-4, 0)
B = (4, 0)
M = midpoint(A, B)
w = circle(M, A)
C = on(w, 64)
abc = polygon(A, B, C)
claim ∠ACB = 90°
```

You can switch between clicks and [commands](commands.html) throughout the construction. After drawing with the mouse, read the generated definitions in **Text**. The names may differ from the ones in this example.

## Points and lines

| Choose                    | Pick                                    | Result                                                                         |
| ------------------------- | --------------------------------------- | ------------------------------------------------------------------------------ |
| Point                     | Empty space, a curve or a crossing      | A free point, a glider or an intersection, depending on the hit                |
| Point on object           | A position on a supported curve or side | A point that can slide on it                                                   |
| Intersection              | Two curves                              | Their available new common points                                              |
| Second intersection       | Both curves, then the shared point      | The other crossing                                                             |
| Midpoint                  | Two points                              | Their midpoint                                                                 |
| Foot                      | A point and a line                      | The perpendicular projection                                                   |
| Line, Segment or Ray      | Two points                              | The full line, the closed segment or the ray from the first through the second |
| Parallel or Perpendicular | A point and a line in either order      | The required line through the point                                            |
| Perpendicular bisector    | Two points                              | The line equidistant from the endpoints                                        |
| Polygon                   | Vertices around the boundary            | A closed polygon                                                               |

For a line input, many tools also accept two points defining the line. Read the current prompt after each pick. If you need a point on the extension of a side, use the full line.

## Circles and arcs

Choose **Circle (center, radius)** for a typed radius or **Circle (3 points)** for the circumcircle of three noncollinear points. For **Arc (3 points)** the picks give the start, a point on the desired arc and the end. Reversing the middle point to the other side of the chord chooses the complementary arc. More choices are in [Circles and conics](circles.html).

## Finish and save

**Escape** cancels unfinished picks. **V** chooses Move. Undo takes back the latest edit. A right-drag pans, the wheel zooms and **0** fits. If a point disappears, inspect its definition in **Objects**. Save a transferable copy with **Save / Download .geo**. The [file guide](files.html) explains the difference between a downloaded file and a browser recovery copy.
