# Moving from GeoGebra

## Open a GeoGebra figure

1. In **File**, choose **GeoGebra Import…** and select a `.ggb` file. The regular file picker also accepts it. Conversion happens on your device.
2. Read the object count, warnings and skipped names. Cancel to keep the current figure. Choose **Import figure** or **Import and replace** when ready.
3. Check the construction in **Objects**. Drag a free point and check that the right intersections and tangents move with it. **Save / Download .geo** keeps the editable result. Keep the original `.ggb` for anything you still need in GeoGebra.

The importer understands common 2D olympiad constructions. These include points on paths, perpendiculars, parallels, bisectors, circles, conics, intersections, tangents, polygons, triangle centers, angles, sliders and transformations such as reflection in a circle. It uses the saved geometry to check which branch was drawn. If it cannot recover a dependent object, the report identifies it and any objects that require it.

An unnamed path works too. For example, `Point[Circle[A, 5]]` gives a point you can drag around a circle of radius 5. Move A and the circle follows it. You do not have to create a separate circle first.

Point captions can show Greek letters, subscripts, powers and simple square roots. Some expressions and dynamic captions appear as text. Check the warnings, then drag a label to fine-tune its position in a crowded figure.

### Keep an answer hidden

An unchecked GeoGebra box can hide a construction even when the object itself is marked visible. The importer uses the saved checkbox values and understands combinations of **and**, **or** and **not**. It leaves an object hidden when its condition cannot be read. The report warns you before import, including when the entire figure will start hidden. Use **Objects** to show individual items afterward.

GeoGebra checkboxes do not become controls. Hidden constructions can still be read in **Text** and in a saved file. If the class should only see the question, remove the solution objects from a separate copy or print just the visible drawing.

### When something is missing

| In the report                                 | What to do                                                                                                                                                                                          |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A point is undefined or its branch is unclear | Move the inputs in GeoGebra away from a coincidence or tangency, save again and reopen. For a second intersection, see the example below.                                                           |
| A custom tool or formula was skipped          | Open GeoGebra’s Construction Protocol. Expand the tool into its elementary steps, or rebuild just the missing steps in **Text**. For a numbered triangle center, try [Kimberling](kimberling.html). |
| A locus or a moving construction was skipped  | Import the moving point and dependent point, then choose [Trace](trace.html) in Geomira.                                                                                                            |
| A mark or style changed                       | Check hidden objects and label placement. Vectors keep their displacement as hidden points. Some arrows, angle decorations, fills and labels have no exact visual equivalent.                       |

Spreadsheet layout, scripts, 3D objects, CAS sessions and images do not carry over. Scripts never run. Use a standard unencrypted file up to 16 MiB with up to 1,000 objects and an uncompressed construction of at most 8 MiB.

## Match your usual controls

| In GeoGebra           | In Geomira                                                                                                                                           |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Input bar             | Press `/` on the canvas. **Enter** runs a line. Use semicolons to separate commands in a single entry.                                               |
| Algebra View          | [Objects](objects.html) shows definitions and values. Use a name here as a tool input when a map or an ideal point has no ordinary canvas target.    |
| Construction Protocol | [Text](commands.html) lists the construction in dependency order. Use [views](layers.html) to present selected stages.                               |
| Move Graphics View    | Right-drag with a mouse or choose **View → Pan canvas**. Dragging on empty space with the left button in Move selects a box.                         |
| Object Properties     | Right-click an object or long-press it. Use **More** for label offsets, drawing order and image settings.                                            |
| Intersect             | Use [Second intersection](intersections.html) if a known point is already shared.                                                                    |
| Point on Object       | Use a glider such as `D = on(segment(A, B), 1/3)`.                                                                                                   |
| Reflect about Circle  | Create `f = inversion(w)`. Apply it to one object with `Q = apply(f, P)` or [transform a layer](inversion.html).                                     |
| Ellipse / Hyperbola   | Pick both foci and a point on the curve with [Ellipse or Hyperbola](circles.html#draw-a-conic-from-its-foci). Search **Focus** to recover both foci. |
| Parabola              | Choose [Parabola](circles.html#use-a-focus-and-directrix) and select the focus and directrix in either order.                                        |
| Circular Arc          | Use `a = arc(A, P, B)` to pass through P. Then use [Arc midpoint](circles.html#bisect-the-right-arc) on a.                                           |
| Locus                 | In [Trace](trace.html), choose the target first and the moving point second.                                                                         |
| Slider                | Enter `k = param(1, 5, 2)` and use k in a construction.                                                                                              |
| Create New Tool       | Select the results and choose [Make a tool](custom.html).                                                                                            |
| Export graphics       | Use [Export](exports.html) for drawing files or [PDF handout](pdf.html) for pages with the solution.                                                 |

If a secant and circle share a point B by construction, look for `near(B)` and `other(B)` in **Text** after importing both intersections. If the points are too close for a distance comparison, the importer can use a second `other` selector to recover B. Drag the secant across the tangent at B. One point stays at B while the other travels around the circle.

When both intersections were saved at the point of tangency, the report names them. Their saved positions cannot tell you which label belongs on each branch. Drag an input to separate them and check any dependent objects. To preserve a particular order, move the line away from tangency in GeoGebra before saving.

## Transfer an arc midpoint

Suppose the other figure uses a triangle ABC, its incircle center I, the circumcircle and the second intersection D of AI with the circumcircle. Use GeoGebra’s Construction Protocol to distinguish the three free points from the constructed ones.

1. Begin a new document. Enter this block in **Text** below any document metadata, then choose **Apply text**.
2. Open **Objects**. Check that I depends on A, B and C. The line depends on A and I. The selector `other(A)` tells Geomira which of the two intersections to keep.
3. Drag A past the perpendicular bisector of BC. D should stay at the midpoint of the arc BC away from A. Check that the circle centered at D through I passes through both B and C.

```geo
A = (-1, 4)
B = (-4, 0)
C = (3, 0)
abc = polygon(A, B, C)
g = circumcircle(A, B, C)
I = incenter(A, B, C)
l = line(A, I)
D = intersect(l, g, other(A))
k = circle(D, I)
```

[Open the completed figure](example:guide/arc) or [follow the click-by-click construction](../guide.html#intersection). If one point jumps when dragged, inspect that point’s selector first. If a midpoint stays still, check whether you copied its coordinates into a free point.

![A highlighted intersection on the circumcircle and a second circle centered there](../guide/arc.png 'The two circles make it easy to see when the wrong branch was chosen.')

## Learn the names by searching

Use **Ctrl+K** or **⌘K** with a familiar term such as `Lemoine`, `perp` or `circumcentre`. A result shows the tool and its input form. The [palette reference](palette.html) includes aliases and pick order.

![Lemoine leads to Symmedian point with its keyboard shortcut and command](../guide/lemoine.png 'Use a familiar name to find the corresponding command.')

## Try these olympiad workflows next

- Use [one numbered center](kimberling.html) as an input to another construction, then check several claims together.
- Keep a transformation as a named map. [Build its image layer](inversion.html) and continue constructing with the image points.
- [Search for relations and special positions](discover.html) or [move a point onto several conditions](conditions.html).
- Open a [contest problem](archive.html), add a solution in **Write-up** and make a [handout](pdf.html) with different diagrams between paragraphs.
- Put questions and private notes on saved views, then [present the figure](present.html) with a separate audience display.
