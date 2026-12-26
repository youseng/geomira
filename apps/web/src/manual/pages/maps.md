# Transformations

When one image is enough, choose the object and the defining data. When several objects share a transformation, save the map, then apply it by name. A whole [layer](layers.html) can follow the same map.

## Make a single image or keep the map

In **Maps**, the similarity tools usually ask for an object first. Enable **Transformation only** to skip that pick. A named map appears in **Objects**. Choose **Apply transformation** and pick the map in **Objects** and the object to map. You can pick them in either order.

| Tool                                       | Image of P              | Map to reuse         |
| ------------------------------------------ | ----------------------- | -------------------- |
| Reflect in line l                          | `reflect(P, l)`         | `reflect(l)`         |
| Half-turn about O                          | `reflect(P, O)`         | `reflect(O)`         |
| Rotate 60° around O                        | `rotate(P, O, 60)`      | `rotate(O, 60)`      |
| Translate by vector AB                     | `translate(P, A, B)`    | `translate(A, B)`    |
| Homothety about G                          | `homothety(P, G, -1/2)` | `homothety(G, -1/2)` |
| Spiral similarity taking A to C and B to D | `spiral(P, A, B, C, D)` | `spiral(A, B, C, D)` |

Positive angles turn counterclockwise and use degrees. A negative scale factor puts the image on the other side of the center. A zero scale gives no invertible homothety. As a quick check, `homothety(A, centroid(A, B, C), -1/2)` gives the midpoint of BC.

## Map an ordered pair

[Open the spiral similarity](example:manual/spiral). The blue triangle ABP maps to the purple triangle CDQ. Move C and predict how the image of P will move before checking Q.

```geo
t = polygon(A, B, P)
f = spiral(A, B, C, D)
Q = apply(f, P)
u = apply(f, t)
O = spiral_center(A, B, C, D)
```

![A direct similarity maps triangle ABP to CDQ. Dashed segments join the center to P and its image](../manual/spiral.png 'The ratio OQ/OP equals CD/AB. The ordered pairs also determine the rotation.')

Use **Spiral center** for O alone. Select A, B, then their images C, D in the same order. If the source and destination vectors agree, the map is a translation or the identity. There is no unique finite spiral center. Each defining pair must have two distinct points.

## Compose and reverse

With `f = rotate(O, 90)` and `g = translate(A, B)`, the map `h = compose(g, f)` rotates first, then translates. For an image `Q = apply(h, P)` use `R = apply(inverse(h), Q)` to return to the source. Changing the order usually changes the result.

**Apply transformation** can also act on curves, polygons, marks and text when the map supports their images. Check [apply](functions.html#fn-apply) for valid types. Similarities preserve the form of a circle or a line. An inversion may exchange the two, and a projective map can send a finite intersection to infinity.

## Transform a configuration

Choose **Layer from transform** to keep images of a source layer together. That also picks up later additions. Use a single `apply` call when only one object belongs in the image. Continue with [whole-figure inversion](inversion.html) or [projective maps](projective.html).
