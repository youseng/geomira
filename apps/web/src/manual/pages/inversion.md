# Invert a whole figure

Use **Maps → Layer from transform** to invert a configuration in one step after defining the map. The original and the image remain connected. You can continue drawing on either layer.

[Open the starter](example:guide/inversion) or [open the completed inversion](example:guide/images). The [illustrated walkthrough](../guide.html#inversion) lets you switch between source, both layers and image.

## Choose the source and the inversion

In the starter, w is the gray circle with center O and radius 3. The blue circle g goes through O, B and C. The red line l goes through B and C.

1. Open **Layers**. Check the **dot** beside **main**. It selects the active layer. The checkbox controls visibility.
2. Search for **Inversion** with **Ctrl+K** or **⌘K**, or use **Maps → Inversion**. Pick w near the bottom of the drawing. A new map f appears in **Objects**. The original drawing stays in place.
3. Choose **Maps → Layer from transform**, or press **Shift+J** with the canvas active. In **Objects**, click the name **f**. The new image layer includes the eligible source objects and future additions to main.

![The Layer from transform tool waits for the inversion f in Objects](../guide/pick.png 'Choose the map by its name in Objects. Choosing the inversion circle again would supply a circle.')

## Inspect the images

With both layers visible, g becomes a blue line through B* and C*. The red line becomes a red circle through O. The inversion circle w maps to itself, so the two copies are drawn once while they coincide.

![The source and inverted configuration together with the image of the blue circle now a line](../guide/both.png 'Compare shapes by color. The image of a circle through the center of inversion is a line.')

Open **Layers**, select the dot on **image** and uncheck **main**. Choose **Midpoint**, then pick B* and C*. In the finished drawing the orange point M belongs to the image layer. Turn both layers back on and drag B* in **Move**. Its free source B follows the inverse map. Here OB × OB* = 9.

![The image layer alone with an orange midpoint of the image points](../guide/inverted.png 'Constructing a midpoint after inversion usually gives a different point from inverting the original midpoint.')

## Write the same construction in Text

In the starter, add this declaration after the title. The layer name on the left is your choice. The two arguments on the right are the map and source layer.

```geo
@layer image = image(f, main)
```

Append these two definitions after the source objects and choose **Apply text**.

```geo
f = inversion(w)
M = midpoint(B*, C*) [color=orange, layers=image]
```

Geomira manages the starred names. To take the new point M back, use `P = apply(inverse(f), M)`. For this inversion, f is its own inverse. For a single object, skip the layer rule and enter `Q = apply(f, B)`.

## Choose the inversion for the problem

| Goal                                           | Map                                                                                    |
| ---------------------------------------------- | -------------------------------------------------------------------------------------- |
| Use a given circle w                           | `inversion(w)`                                                                         |
| Use center O and signed power k                | `inversion(O, k)`                                                                      |
| Send a circle w to itself, centered at O       | `inversion_fixing(O, w)` uses the power of O with respect to w                         |
| Interchange collinear A and B about O          | `inversion_swap(O, A, B)`                                                              |
| Exchange B and C at vertex A                   | `sqrt_bc(A, B, C)`                                                                     |
| Send B and C to the midpoints of AC and AB     | `sqrt_bc2(A, B, C)`                                                                    |
| Send B and C to the altitude feet from C and B | `feet_inversion(A, B, C)`                                                              |
| Exchange each vertex with its altitude foot    | `orthocenter_inversion(A, B, C)` also exchanges the circumcircle and nine-point circle |

The two **√(bc)** tools include a reflection in the angle bisector at A. For plain inversion of power AB × AC use `inversion(A, dist(A, B) * dist(A, C))`. For radius 3, supply power 9. A negative power includes a half-turn. Zero power is invalid.

## Read shared point labels

[Open the three-layer example](example:manual/swapped). Choose **Layers** and try the three saved views.

1. **source** shows the triangle and its circumcircle.
2. **swap** adds the image under `sqrt_bc(A, B, C)`. Read `B/C*` as “B is also the image of C”. The other label is `C/B*`. Drag A and watch the two names stay together.
3. **repeat** applies the same map again. At B you now see `B/C*/B**`. Uncheck **image** to see `B/B**`. The construction still uses the hidden layer.

![The starred first and second images share the labels at B and C on the base of the triangle](../manual/inversion-labels.png 'One point, three names. In Layers, alternate between swap and repeat to compare the first and second images.')

A slash joins the visible names. The stars mean the same thing here as in **Objects** and **Text**. A prime you type yourself stays a prime. Each object keeps its own definition and style.

Labelled lines and circles can share names too. If inversion sends circle `g` to line `l` and back, you’ll see `l/g*` on the line and `g/l*` on the circle. Hide the image layer to see just `l` and `g`.

## If something disappears

The center O has no finite image. Seeing O\* listed as unavailable is expected. The line through B\* and C\* still exists. A segment may become an arc or a ray. Use the full line for its entire image circle. Check **Objects** for a reason, **Layers** for hidden coincident images, and **Properties → More** for the **No image** setting. If your configuration spans multiple source layers, each rule acts on its named source. See [Layers and views](layers.html) for exclusions and chaining.

![The Objects panel showing why the center has no finite image while the other images are available](../manual/image-objects.png 'O* has no finite position. Inspect the other rows to see which images you can use for further construction.')
